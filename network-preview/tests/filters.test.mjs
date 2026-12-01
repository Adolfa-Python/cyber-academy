import test from 'node:test';import assert from 'node:assert/strict';import {filterRecords} from '../public/filters.js';
const rows=[{time:990000,source:'10.1.1.1',protocol:'TCP',status:'blocked',level:'Atenção'},{time:600000,source:'10.1.1.2',protocol:'UDP',status:'allowed',level:'Informação'}];
test('filtros combinam protocolo, estado, período e busca',()=>{assert.deepEqual(filterRecords(rows,{protocol:'TCP',status:'blocked',minutes:'1',query:'10.1'},1000000),[rows[0]]);assert.equal(filterRecords(rows,{protocol:'UDP',minutes:'1'},1000000).length,0);});
test('filtro de nível e ausência de filtro preservam dados',()=>{assert.equal(filterRecords(rows,{level:'Informação'}).length,1);assert.equal(filterRecords(rows).length,2);assert.equal(rows.length,2);});
