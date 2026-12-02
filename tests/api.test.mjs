import test from 'node:test';import assert from 'node:assert/strict';
import {api,setAccessToken,clearAccessToken} from '../src/services/api.js';
const original=global.fetch;
test('GET API interpreta JSON',async()=>{global.fetch=async(u,opts)=>{assert.equal(u,'/api/v1/videojuegos');assert.equal(opts.credentials,'include');return new Response(JSON.stringify([{id:1}]),{status:200});};try{assert.equal((await api('/api/v1/videojuegos'))[0].id,1);}finally{global.fetch=original;}});
test('incluye token Bearer si existe',async()=>{setAccessToken('ejemplo');global.fetch=async(u,opts)=>{assert.equal(opts.headers.Authorization,'Bearer ejemplo');return new Response(null,{status:204});};try{assert.equal(await api('/api/v1/biblioteca'),null);}finally{clearAccessToken();global.fetch=original;}});
test('propaga error HTTP con mensaje',async()=>{global.fetch=async()=>new Response(JSON.stringify({error:'Prohibido'}),{status:403});try{await assert.rejects(api('/api/v1/videojuegos',{method:'POST'}),/Prohibido/);}finally{global.fetch=original;}});
