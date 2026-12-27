import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const patients = JSON.parse(readFileSync(new URL('../data/pacientes.json', import.meta.url), 'utf8'));
assert.equal(patients.length, 20);
assert.equal(new Set(patients.map(p => p.id)).size, 20);
for (const p of patients) {
  assert.ok(p.consultas.length >= 1 && p.consultas.length <= 5, p.id);
  assert.ok(p.consultas.every(c => c.fecha <= new Date().toISOString().slice(0, 10)), p.id);
  for (const c of p.consultas) for (const key of ['fecha','especialidad','motivo','anamnesis','exploracion','constantes','pruebas','diagnostico','tratamiento','plan']) assert.ok(c[key], `${p.id}: ${key}`);
}
const find = q => patients.filter(p => `${p.id} ${p.nombre} ${p.apellidos}`.toLocaleLowerCase('es').includes(q.toLocaleLowerCase('es')));
for (const q of ['HRC-0001','Robles','Martín']) assert.equal(find(q)[0]?.id, 'HRC-0001');
assert.equal(find('nombre inexistente').length, 0);
const response = await fetch('http://127.0.0.1:8765/');
assert.equal(response.status, 200);
assert.match(await response.text(), /id="patient-rows"/);
assert.equal((await (await fetch('http://127.0.0.1:8765/data/pacientes.json')).json()).length, 20);
console.log(`Validación correcta: ${patients.length} pacientes, ${patients.reduce((n,p)=>n+p.consultas.length,0)} consultas, búsqueda y HTTP local.`);
