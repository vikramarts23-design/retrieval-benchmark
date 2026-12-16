import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'

export function evaluate(rows,k=3) {
  if (!Number.isSafeInteger(k) || k<1 || !rows.length) throw new Error('Invalid cutoff or empty dataset')
  const scores = rows.map(({query,relevant,ranked})=>{
    for (const ids of [relevant,ranked]) {
      if (!Array.isArray(ids) || ids.some(id=>typeof id!=='string'||!id.trim()) ||
          new Set(ids).size!==ids.length) throw new Error('Expected unique string IDs')
    }
    if (!relevant.length) throw new Error('Missing relevance judgments')
    const truth = new Set(relevant)
    const hits = ranked.slice(0,k).map(id=>truth.has(id))
    const first = hits.indexOf(true)
    const gain = i=>1/Math.log2(i+2)
    const dcg = hits.reduce((sum,hit,i)=>sum+(hit?gain(i):0),0)
    const ideal = relevant.slice(0,k).reduce((sum,_,i)=>sum+gain(i),0)
    return {query,recall:hits.filter(Boolean).length/truth.size,
      reciprocalRank:first<0?0:1/(first+1),ndcg:dcg/ideal}
  })
  const mean = key=>scores.reduce((sum,row)=>sum+row[key],0)/scores.length
  return {scores,summary:{k,recall:mean('recall'),mrr:mean('reciprocalRank'),ndcg:mean('ndcg')}}
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  console.log(JSON.stringify(evaluate(JSON.parse(readFileSync(process.argv[2],'utf8')),Number(process.argv[3]??3)),null,2))
