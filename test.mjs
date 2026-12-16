import test from 'node:test'
import assert from 'node:assert/strict'
import {evaluate} from './index.mjs'
const row = {query:'q',relevant:['a','b'],ranked:['x','a','b']}
test('cutoff',()=>assert.equal(evaluate([row],2).summary.recall,0.5))
test('rank starts at one',()=>assert.equal(evaluate([row]).summary.mrr,0.5))
test('perfect ranking',()=>assert.equal(evaluate([{...row,ranked:['b','a']}]).summary.ndcg,1))
test('discount second place',()=>assert.equal(evaluate([{...row,relevant:['a']}]).summary.ndcg,1/Math.log2(3)))
test('macro average includes misses',()=>assert.equal(evaluate([row,{...row,ranked:[]}]).summary.recall,0.5))
test('duplicate ranking',()=>assert.throws(()=>evaluate([{...row,ranked:['a','a']}]),/unique/))
