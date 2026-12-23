import fs from 'node:fs';
const stream='BT /F1 30 Tf 0.09 0.24 0.23 rg 52 740 Td (Form & Field) Tj /F1 12 Tf 0 -30 Td (Brand Study / Visual Direction 02) Tj 0 -35 Td (WahidChat creative workspace - concept preview) Tj ET';
const objects=[
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Length '+Buffer.byteLength(stream)+' >>\nstream\n'+stream+'\nendstream'
];
let pdf='%PDF-1.4\n', offsets=[0];
for(let i=0;i<objects.length;i++){offsets.push(Buffer.byteLength(pdf));pdf+=(i+1)+' 0 obj\n'+objects[i]+'\nendobj\n';}
const xref=Buffer.byteLength(pdf);
pdf+='xref\n0 6\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
fs.writeFileSync(new URL('../public/brand-concept.pdf',import.meta.url),pdf);
