// Run with Node from any directory. Test the actual functions shipped in the single-file game.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8')
const code=html.split('<script id="proof-desk-code">')[1].split('</script>')[0]
const core=code.slice(code.indexOf('function makePressCases'),code.indexOf('const g=id=>'))
const {flights,makePressCases,pressCheck,explainSwap}=new Function(core+';return {flights,makePressCases,pressCheck,explainSwap}')()
assert.deepEqual(flights.map(x=>[x.ft,x.s]),[[120,12],[175,12],[200,15],[852,59]])
const deck=makePressCases(Object.freeze(flights.map(Object.freeze)))
assert.equal(deck.length,18)
const order=JSON.parse(code.match(/seq=(\[[\d,]+\])/)[1])
assert.deepEqual(order.slice().sort((a,b)=>a-b),Array.from(deck.keys()))
let tested=0
for(const n of order){
 const {rows,clues,solution}=deck[n]
 const field=clues[0].field
 let correct=0
 Object.freeze(rows.map(Object.freeze))
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){
  if(a===b)continue
  let fixed=rows.map(r=>({...r}))
  ;[fixed[a][field],fixed[b][field]]=[fixed[b][field],fixed[a][field]]
  const restored=JSON.stringify(fixed)===JSON.stringify(flights)
  const result=explainSwap(rows,clues,a,b)
  assert.deepEqual(result.values,fixed.map(r=>r[field]))
  assert.equal(pressCheck(rows,clues,a,b),restored)
  assert.equal(result.checks.every(c=>c.ok),restored)
  assert.equal(result.unchanged,rows[a][field]===rows[b][field])
  for(const [j,q] of clues.entries()){
   const actual=fixed[q.a][field]+(q.op==='+'?1:-1)*fixed[q.b][field]
   assert.equal(result.checks[j].actual,actual)
   assert.equal(result.checks[j].delta,actual-q.value)
  }
  if(restored&&a<b){correct++;assert.deepEqual([a,b],solution)}
  tested++
 }
 assert.equal(correct,1)
}
console.log('Passed 18 unique-solution cases and',tested,'ordered swaps, including feedback for each clue.')

const classProof=new Function(core+';return classProof')()
for(const r of deck){
 const {correct,near}=classProof(r)
 assert.deepEqual(correct.pair,r.solution)
 assert(correct.checks.every(q=>q.ok))
 const alternatives=[]
 for(let i=0;i<3;i++)for(let j=i+1;j<4;j++){
   const e=explainSwap(r.rows,r.clues,i,j)
   if(e.unchanged || e.checks.filter(q=>q.ok).length!==1)continue
   alternatives.push({pair:[i,j],checks:e.checks,score:e.checks.reduce((n,q)=>n+Math.abs(q.delta),0)})
 }
 const best=alternatives.sort((a,b)=>a.score-b.score)[0]
 assert.deepEqual(near.pair,best.pair)
 assert.deepEqual(near.checks,best.checks)
}
console.log('PASS 18 classroom comparisons')

const {makeLesson,lessonCode}=new Function(core+';return {makeLesson,lessonCode}')()
for(const bad of [null,undefined,NaN,12,{},[1],[1,2,3,4,5],[1,2,3,3],[0,2,3,4],[1.5,2,3,4],[1,2,3,1000],['1',2,3,4],[-1,2,3,4]]){
 assert.equal(makeLesson(bad),null)
 assert.equal(lessonCode(bad),null)
}
for(const bad of ['', '#!','----','0000-0000-00','ZZZZ-ZZZZ-ZZ','abcd-efgh-@@','000A-0003-ZZ'])assert.equal(lessonCode(bad),null)
let exercises=0, count=0;const frequencies={}
function exercise(nums){
 Object.freeze(nums)
 const code=lessonCode(nums)
 assert.match(code,/^[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{2}$/)
 assert.deepEqual(lessonCode(code.toLowerCase().replaceAll('-',' ')),nums)
 assert.deepEqual(lessonCode(code.replaceAll('-','')),nums)
 for(let k=0;k<code.length;k++)if(code[k]!=='-'){
  const corrupt=code.slice(0,k)+(code[k]==='A'?'B':'A')+code.slice(k+1)
  assert.equal(lessonCode(corrupt),null)
 }
 const p=makeLesson(nums)
 assert.ok(p,JSON.stringify(nums));frequencies[p.solution]=(frequencies[p.solution]||0)+1
 assert.deepEqual(makeLesson(lessonCode(code)),p)
 assert.notDeepEqual(p.rows.map(r=>r.s),nums)
 assert.ok(p.clues.some(c=>(p.rows[c.a].s+(c.op==='+'?1:-1)*p.rows[c.b].s)!==c.value))
 const wins=[], alt=classProof(p).near
 assert.ok(alt)
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){
  const vals=p.rows.map(r=>r.s)
  ;[vals[i],vals[j]]=[vals[j],vals[i]]
  const pass=p.clues.every(c=>(vals[c.a]+(c.op==='+'?1:-1)*vals[c.b])===c.value)
  assert.equal(pressCheck(p.rows,p.clues,i,j),pass)
  assert.equal(pass,nums.every((x,i)=>vals[i]===x))
  if(pass&&i<j)wins.push([i,j])
  count++
 }
 assert.deepEqual(wins,[p.solution])
 if(exercises===0)console.log(JSON.stringify({code,p,alt}))
 exercises++
}
exercise([18,24,30,42]); exercise([999,998,997,996]); exercise([1,2,998,999])
function permutations(arr=[]){
 if(arr.length===4) return exercise(arr)
 for(let n=1;n<=8;n++)if(!arr.includes(n))permutations([...arr,n])
}
permutations()
let seed=123456
for(let n=0;n<317;n++){
 const nums=new Set()
 while(nums.size<4){seed=seed*16807%2147483647;nums.add(1+seed%999)}
 exercise([...nums])
}
console.log('Passed',exercises,'class exercises,',count,'ordered swaps, plus typo and range checks')

console.log(frequencies);assert.equal(Object.keys(frequencies).length,6)

// Check the same class code lookup and landing feedback used in the demo.
const lookup = html.slice(html.indexOf('const classEditions='), html.indexOf('</script>', html.indexOf('const classEditions=')))
const findEdition = new Function(lookup + ';return findEdition')()
assert.equal(findEdition('APOLLO-11'), 'apollo')
assert.equal(findEdition(' wright 1903 '), 'wright')
assert.equal(findEdition('APOLLO-12'), undefined)
assert.equal(findEdition('0GS5-1QTT-24'), undefined)
const feedback = html.slice(html.indexOf('function apolloRetry('), html.indexOf('function addWhy('))
for (const lang of [0,1]) {
  const {apolloRetry, apolloWhy} = new Function('tr', feedback + ';return {apolloRetry, apolloWhy}')((id,en) => lang ? en : id)
  assert.match(apolloRetry(0,1,0), lang ? /60 minutes/ : /60 menit/)
  for (const wrong of [0,1,3]) {
    const hint = apolloRetry(0,1,wrong)
    assert.ok(hint.length > 0)
    assert.doesNotMatch(hint, /20[.:]17/)
  }
  assert.match(apolloWhy(0)[1], /20[.:]17/)
}
console.log('Passed class edition lookup and bilingual Apollo landing feedback checks')
