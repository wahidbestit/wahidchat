import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { once } from 'node:events';

async function startServer(dataDir) {
  const child = spawn(process.execPath, ['server.js'], { env: { ...process.env, PORT: '0', WAHIDCHAT_DATA_DIR: dataDir }, stdio: ['ignore', 'pipe', 'pipe'] });
  const [chunk] = await once(child.stdout, 'data');
  const base = chunk.toString().match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
  assert.ok(base, 'Server menyediakan alamat lokal');
  return { child, base };
}
async function stopServer(child) {
  child.kill();
  await once(child, 'exit').catch(() => {});
}
function tempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}
function agent(base, cookie = '') {
  let session = cookie;
  const withCookie = extra => ({ ...(session ? { Cookie: 'wahid-session=' + session } : {}), ...extra });
  const read = async response => {
    for (const line of response.headers.getSetCookie?.() || []) {
      if (!line.startsWith('wahid-session=')) continue;
      session = decodeURIComponent(line.split(';')[0].slice('wahid-session='.length));
    }
    let data = null;
    try { data = await response.json(); } catch {}
    return { status: response.status, data };
  };
  return {
    get cookie() { return session; },
    get: async route => read(await fetch(base + route, { headers: withCookie() })),
    post: async (route, body) => read(await fetch(base + route, { method: 'POST', headers: withCookie({ 'Content-Type': 'application/json' }), body: JSON.stringify(body ?? {}) })),
    send: async (route, options = {}) => read(await fetch(base + route, { ...options, headers: withCookie(options.headers) })),
    raw: async (route, options = {}) => {
      const response = await fetch(base + route, { ...options, headers: withCookie(options.headers) });
      return { status: response.status, body: Buffer.from(await response.arrayBuffer()) };
    }
  };
}
async function action(client, values) {
  const r = await client.post('/api/action', values);
  assert.equal(r.status, 200, r.data?.error || 'Aksi seharusnya berhasil');
  return r.data.result;
}
async function register(client, name, username, password = 'rahasia123') {
  const r = await client.post('/api/register', { name, username, password, confirm: password });
  assert.equal(r.status, 200, r.data?.error || 'Pendaftaran seharusnya berhasil');
  return r.data.user;
}

test('Pendaftaran, masuk, dan keluar sesuai PRD (A01–A03)', async () => {
  const dir = tempDir('wahidchat-auth-');
  const { child, base } = await startServer(dir);
  try {
    const guest = agent(base);
    assert.equal((await guest.get('/api/state')).status, 401, 'API ditolak tanpa sesi');
    assert.equal((await guest.get('/api/session')).status, 401, 'Sesi kosong dilaporkan 401');

    let r = await guest.post('/api/register', { name: '', username: '', password: '', confirm: '' });
    assert.equal(r.status, 400, 'Isian kosong ditolak');
    assert.match(r.data.error, /wajib diisi/i, 'Pesan isian tidak lengkap jelas');

    r = await guest.post('/api/register', { name: 'Budi Santoso', username: 'budi', password: 'rahasia123', confirm: 'rahasia999' });
    assert.equal(r.status, 400, 'Konfirmasi berbeda ditolak');
    assert.match(r.data.error, /berbeda/i, 'Pesan konfirmasi berbeda jelas');

    r = await guest.post('/api/register', { name: 'Wahid Palsu', username: 'wahid', password: 'rahasia123', confirm: 'rahasia123' });
    assert.equal(r.status, 400, 'Username terpakai ditolak');
    assert.match(r.data.error, /sudah digunakan/i, 'Pesan username terpakai jelas');

    r = await guest.post('/api/register', { name: 'Budi Santoso', username: 'Budi', password: 'rahasia123', confirm: 'rahasia123' });
    assert.equal(r.status, 200, 'Pendaftaran berhasil');
    const budi = r.data.user;
    assert.ok(guest.cookie, 'Sesi diberikan setelah pendaftaran');

    let state = (await guest.get('/api/state')).data;
    const created = state.users.find(u => u.id === budi);
    assert.equal(created.username, 'Budi');
    assert.ok(!('passwordHash' in created) && !('salt' in created), 'Hash kata sandi tidak ikut dikirim');
    assert.equal(state.conversations.length, 0, 'Akun baru melihat keadaan percakapan kosong');

    const cid = await action(guest, { type: 'conversation', members: ['u2'] });
    await action(guest, { type: 'send', cid, text: 'Pesan sebelum keluar', user: 'u2' });
    state = (await guest.get('/api/state')).data;
    const sent = state.messages.find(m => m.text === 'Pesan sebelum keluar');
    assert.equal(sent.from, budi, 'Identitas pesan dipaksa dari sesi, bukan dari klien');

    r = await guest.post('/api/logout', {});
    assert.equal(r.status, 200, 'Keluar berhasil');
    assert.equal((await guest.get('/api/state')).status, 401, 'Sesi dicabut setelah keluar');

    r = await guest.post('/api/login', { username: 'budi', password: 'salah-sandi' });
    assert.equal(r.status, 400, 'Sandi salah ditolak');
    assert.match(r.data.error, /salah/i, 'Pesan kegagalan masuk jelas');

    r = await guest.post('/api/login', { username: 'BUDI', password: 'rahasia123' });
    assert.equal(r.status, 200, 'Masuk kembali berhasil');
    assert.equal(r.data.user, budi, 'Masuk kembali ke akun yang sama');
    state = (await guest.get('/api/state')).data;
    assert.ok(state.conversations.some(c => c.id === cid), 'Percakapan tetap tersedia setelah masuk lagi');
    assert.ok(state.messages.some(m => m.text === 'Pesan sebelum keluar'), 'Riwayat pesan tetap tersedia');
  } finally {
    await stopServer(child);
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('Dua akun saling menemukan, berkirim pesan dan lampiran (C01–C03)', async () => {
  const dir = tempDir('wahidchat-pair-');
  const { child, base } = await startServer(dir);
  try {
    const citra = agent(base), dodi = agent(base);
    await register(citra, 'Citra Ayu', 'citra');
    await register(dodi, 'Dodi Saputra', 'dodi');

    let state = (await citra.get('/api/state')).data;
    const found = state.users.find(u => u.username === 'dodi');
    assert.ok(found, 'Akun berdasarkan username dapat ditemukan');
    const dodiId = found.id;

    await action(dodi, { type: 'conversation', members: ['u2'] });
    state = (await citra.get('/api/state')).data;
    assert.equal(state.conversations.length, 0, 'Percakapan milik orang lain tidak terlihat');

    const cid = await action(citra, { type: 'conversation', members: [dodiId] });
    await action(citra, { type: 'send', cid, text: 'Halo Dodi, ini Citra' });
    await action(dodi, { type: 'send', cid, text: 'Halo Citra, balasan dari Dodi' });
    state = (await citra.get('/api/state')).data;
    assert.ok(state.messages.some(m => m.text === 'Halo Dodi, ini Citra'), 'Pesan terkirim');
    assert.ok(state.messages.some(m => m.text === 'Halo Citra, balasan dari Dodi'), 'Balasan diterima');

    const bytes = Buffer.alloc(700000, 42);
    const init = await citra.post('/api/uploads', { name: 'Laporan Tahunan.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', size: bytes.length });
    assert.equal(init.status, 200, 'Unggahan dimulai');
    for (const offset of [0, 512 * 1024]) {
      const part = await citra.send('/api/uploads/' + init.data.id + '/part?offset=' + offset, { method: 'POST', body: bytes.subarray(offset, offset + 512 * 1024) });
      assert.equal(part.status, 200, 'Bagian unggahan diterima');
    }
    const completed = await citra.post('/api/uploads/' + init.data.id + '/complete', {});
    assert.equal(completed.status, 200, 'Unggahan selesai');
    const attachment = completed.data.attachment;
    await action(citra, { type: 'send', cid, attachment });

    state = (await dodi.get('/api/state')).data;
    const withFile = state.messages.find(m => m.attachment?.url === attachment.url);
    assert.ok(withFile, 'Pesan lampiran diterima akun lain');
    const download = await dodi.raw(attachment.url);
    assert.equal(download.status, 200, 'Lampiran dapat diunduh');
    assert.deepEqual(download.body, bytes, 'Isi lampiran utuh saat diunduh');
    const denied = await agent(base).raw(attachment.url);
    assert.equal(denied.status, 401, 'Unduhan ditolak tanpa sesi');
  } finally {
    await stopServer(child);
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('Grup: undangan dapat diterima atau ditolak (G01)', async () => {
  const dir = tempDir('wahidchat-group-');
  const { child, base } = await startServer(dir);
  try {
    const alice = agent(base), bob = agent(base), carol = agent(base);
    const bobId = await register(bob, 'Bob Budi', 'bob');
    const carolId = await register(carol, 'Carol Sari', 'carol');
    await register(alice, 'Alice Ananda', 'alice');

    const cid = await action(alice, { type: 'conversation', group: true, title: 'Tim Uji', members: ['u3'] });
    await action(alice, { type: 'invite', cid, targets: [bobId, carolId] });

    let state = (await bob.get('/api/state')).data;
    const invite = state.invitations.find(i => i.target === bobId && i.status === 'pending');
    assert.ok(invite, 'Undangan terlihat oleh penerima');
    assert.equal(state.conversations.find(c => c.id === cid)?.title, 'Tim Uji', 'Judul grup tersedia sebelum diterima');
    assert.ok(!state.invitations.some(i => i.target === carolId), 'Undangan penerima lain tidak bocor');

    const carolState = (await carol.get('/api/state')).data;
    const carolInvite = carolState.invitations.find(i => i.target === carolId);
    assert.ok(carolInvite, 'Undangan terlihat oleh penerimanya');
    const wrong = await bob.post('/api/action', { type: 'invitation', iid: carolInvite.id, accept: true });
    assert.equal(wrong.status, 400, 'Hanya penerima undangan yang boleh menjawab');

    await action(bob, { type: 'invitation', iid: invite.id, accept: true });
    await action(carol, { type: 'invitation', iid: carolInvite.id, accept: false });

    state = (await bob.get('/api/state')).data;
    assert.ok(state.conversations.find(c => c.id === cid)?.members.includes(bobId), 'Penerima menjadi anggota grup');
    await action(alice, { type: 'send', cid, text: 'Pesan grup untuk anggota' });
    state = (await bob.get('/api/state')).data;
    assert.ok(state.messages.some(m => m.text === 'Pesan grup untuk anggota'), 'Anggota melihat pesan grup');

    state = (await carol.get('/api/state')).data;
    assert.equal(state.conversations.find(c => c.id === cid), undefined, 'Penolak tidak menjadi anggota');
    assert.equal(state.invitations.find(i => i.target === carolId)?.status, 'declined', 'Status penolakan tercatat');
  } finally {
    await stopServer(child);
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('Akun dan percakapan tetap ada setelah layanan dimulai ulang (kriteria 7)', async () => {
  const dir = tempDir('wahidchat-restart-');
  let running = await startServer(dir);
  try {
    const user = agent(running.base);
    const uid = await register(user, 'Rina Restarter', 'rina');
    const cid = await action(user, { type: 'conversation', members: ['u2'] });
    await action(user, { type: 'send', cid, text: 'Pesan penting sebelum restart' });
    const cookie = user.cookie;

    await stopServer(running.child);
    running = await startServer(dir);

    const back = agent(running.base, cookie);
    const session = await back.get('/api/session');
    assert.equal(session.status, 200, 'Sesi masih berlaku setelah restart');
    assert.equal(session.data.user, uid, 'Tetap pada akun yang sama');
    const state = (await back.get('/api/state')).data;
    assert.ok(state.messages.some(m => m.text === 'Pesan penting sebelum restart'), 'Pesan bertahan setelah restart');

    const fresh = agent(running.base);
    const login = await fresh.post('/api/login', { username: 'rina', password: 'rahasia123' });
    assert.equal(login.status, 200, 'Masuk ulang setelah restart berhasil');
    const after = (await fresh.get('/api/state')).data;
    assert.ok(after.conversations.some(c => c.id === cid), 'Percakapan tetap tersedia untuk akun yang sama');

    const stored = JSON.parse(fs.readFileSync(path.join(dir, 'workspace.json'), 'utf8'));
    assert.ok(stored.users.find(u => u.username === 'rina')?.passwordHash, 'Kata sandi tersimpan ter-hash di data');
    assert.ok(stored.messages.some(m => m.text === 'Pesan penting sebelum restart'), 'Data percakapan tersimpan di berkas');
  } finally {
    await stopServer(running.child);
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('Fitur inti, alias WinHost, perlindungan sesi dan hak admin', async () => {
  const dir = tempDir('wahidchat-core-');
  const { child, base } = await startServer(dir);
  try {
    const wahid = agent(base);
    const r = await wahid.post('/api/login', { username: 'wahid', password: 'wahid123' });
    assert.equal(r.status, 200, 'Masuk dengan akun contoh');
    const nadia = agent(base);
    assert.equal((await nadia.post('/api/login', { username: 'nadia', password: 'wahid123' })).status, 200);

    const bytes = Buffer.alloc(700000, 42);
    const init = await wahid.post('/api/uploads', { name: 'Video uji.mp4', type: 'video/mp4', size: bytes.length });
    assert.equal(init.status, 200);
    for (const offset of [0, 512 * 1024]) {
      const part = await wahid.send('/api/uploads/' + init.data.id + '/part?offset=' + offset, { method: 'POST', body: bytes.subarray(offset, offset + 512 * 1024) });
      assert.equal(part.status, 200);
    }
    const completed = await wahid.post('/api/uploads/' + init.data.id + '/complete', {});
    assert.equal(completed.status, 200);
    const attachment = completed.data.attachment;
    await action(wahid, { type: 'send', cid: 'c1', attachment });
    assert.ok((await wahid.get('/api/state')).data.messages.some(m => m.attachment?.url === attachment.url));
    const file = await wahid.raw(attachment.url);
    assert.deepEqual(file.body, bytes);

    assert.equal((await wahid.get('/')).status, 200);
    assert.equal((await wahid.get('/wahid-chat/')).status, 200);
    assert.equal((await wahid.get('/wahid-chat/app.js')).status, 200);
    assert.equal((await wahid.get('/wahid-chat/api/state')).status, 200);
    assert.equal((await fetch(base + '/wahid-chat', { redirect: 'manual' })).status, 302, 'Alias WinHost mengalihkan ke garis miring');
    assert.equal((await agent(base).get('/wahid-chat/api/state')).status, 401, 'Alias tetap dilindungi sesi');

    const initialUpdate = (await wahid.get('/api/updates')).data;
    assert.ok(initialUpdate.state);
    const cursor = new URLSearchParams({ instance: initialUpdate.instance, revision: String(initialUpdate.revision), sequence: String(initialUpdate.sequence) });
    assert.equal((await wahid.get('/api/updates?' + cursor)).data.state, null, 'Kursor tanpa perubahan tidak mengirim state');
    await action(wahid, { type: 'send', cid: 'c1', text: 'Pesan pengujian' });
    assert.ok((await wahid.get('/api/updates?' + cursor)).data.state, 'Perubahan terkirim lewat kursor');

    let state = (await wahid.get('/api/state')).data;
    const message = state.messages.find(m => m.text === 'Pesan pengujian');
    await action(wahid, { type: 'edit', mid: message.id, text: 'Pesan diperbarui' });
    await action(wahid, { type: 'react', mid: message.id, emoji: '👍' });
    await action(nadia, { type: 'read', cid: 'c1' });

    const group = await action(wahid, { type: 'conversation', group: true, title: 'Grup pengujian', members: ['u2', 'u3'] });
    await action(wahid, { type: 'send', cid: group, text: 'Halo grup' });
    await action(wahid, { type: 'status', text: 'Status pengujian' });
    await action(wahid, { type: 'profile', bio: 'Profil pengujian' });

    state = (await wahid.get('/api/state')).data;
    assert.equal(state.messages.find(m => m.id === message.id).text, 'Pesan diperbarui');
    assert.ok(state.messages.find(m => m.id === message.id).reads.includes('u2'), 'Penanda dibaca oleh akun penerima');
    assert.ok(state.conversations.find(c => c.id === group).group);
    assert.equal(state.statuses.at(-1).text, 'Status pengujian');
    assert.equal(state.users.find(u => u.id === 'u1').bio, 'Profil pengujian');

    await action(wahid, { type: 'call', callId: 'call-test', from: 'u1', to: 'u2', mode: 'video', result: 'Selesai', duration: 42 });
    await action(wahid, { type: 'call', callId: 'call-test', from: 'u1', to: 'u2', mode: 'video', result: 'Selesai', duration: 42 });
    assert.equal((await wahid.get('/api/state')).data.calls.filter(c => c.callId === 'call-test').length, 1, 'Riwayat panggilan tidak duplikat');

    await action(wahid, { type: 'contact', target: 'u7', add: true });
    await action(wahid, { type: 'invite', cid: group, targets: ['u7'] });
    state = (await wahid.get('/api/state')).data;
    const invite = state.invitations.find(i => i.target === 'u7');
    assert.ok(invite, 'Undangan grup tercatat');
    const wrongAccept = await nadia.post('/api/action', { type: 'invitation', iid: invite.id, accept: true });
    assert.equal(wrongAccept.status, 400, 'Hanya penerima undangan yang boleh menjawab');
    const fajar = agent(base);
    await fajar.post('/api/login', { username: 'fajar', password: 'wahid123' });
    await action(fajar, { type: 'invitation', iid: invite.id, accept: true });
    assert.ok((await wahid.get('/api/state')).data.conversations.find(c => c.id === group).members.includes('u7'), 'Penerima undangan masuk grup');

    await action(wahid, { type: 'send', cid: 'c1', text: 'Sekali saja', clientMessageId: 'test-retry' });
    await action(wahid, { type: 'send', cid: 'c1', text: 'Sekali saja', clientMessageId: 'test-retry' });
    for (let i = 0; i < 62; i++) await action(wahid, { type: 'send', cid: 'c1', text: 'Riwayat ' + i });
    state = (await wahid.get('/api/state')).data;
    assert.equal(state.messages.filter(m => m.cid === 'c1').length, 60, 'Riwayat dimuat bertahap');
    const first = state.messages.find(m => m.cid === 'c1');
    const history = (await wahid.get('/api/history?' + new URLSearchParams({ cid: 'c1', before: first.id }))).data;
    assert.ok(history.messages.length > 0, 'Pesan lebih lama dapat dimuat');
    const search = (await wahid.get('/api/search?q=Sekali%20saja')).data;
    assert.equal(search.messages.length, 1, 'Pencarian riwayat menemukan satu hasil');

    const outsider = agent(base);
    await register(outsider, 'Penyusup', 'penyusup');
    let denied = await outsider.post('/api/action', { type: 'send', cid: 'c1', text: 'nyusup' });
    assert.equal(denied.status, 400, 'Pesan non-anggota ditolak');
    assert.equal((await outsider.get('/api/history?cid=c1')).status, 403, 'Riwayat non-anggota ditolak');
    denied = await outsider.post('/api/action', { type: 'admin-profile', target: 'u3', name: 'Dibajak' });
    assert.equal(denied.status, 400, 'Akses admin ditolak untuk akun biasa');
    assert.match(denied.data.error, /admin/i);
    denied = await outsider.post('/api/action', { type: 'settings', uploadMB: 50 });
    assert.equal(denied.status, 400, 'Pengaturan sistem hanya admin');

    await action(wahid, { type: 'admin-profile', target: 'u3', name: 'Rizky Diperbarui' });
    state = (await wahid.get('/api/state')).data;
    assert.equal(state.users.find(u => u.id === 'u3').name, 'Rizky Diperbarui', 'Admin dapat mengedit profil pengguna');

    const stored = JSON.parse(fs.readFileSync(path.join(dir, 'workspace.json'), 'utf8'));
    assert.ok(stored.users.find(u => u.username === 'wahid')?.passwordHash, 'Kata sandi akun contoh ikut dimigrasikan');
    assert.ok(stored.messages.some(m => m.text === 'Halo grup'), 'Data tersimpan di berkas');
  } finally {
    await stopServer(child);
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
