const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
const previous=process.argv[2],recent=process.argv[3]
if(!previous)throw Error('Pass the path to v2.10 and optionally the previous release. See README.md.')
const files=fs.readdirSync(__dirname).filter(n=>n.endsWith('.cjs')&&n!=='run.cjs').sort()
let failures=0,count=0
function run(name,...args){
 console.log('Running',name,...args)
 const job=spawnSync(process.execPath,[path.join(__dirname,name),...args],{stdio:'inherit'})
 count++
 if(job.status!==0){failures++;console.error('FAIL',name,job.error||job.status)}
}
for(const name of files){
 if(name==='upgrade.cjs'){
  run(name,previous)
  if(recent)run(name,recent)
 }else if(name==='hill.cjs'&&recent)run(name,recent)
 else run(name)
}
console.log(count+' runs, '+failures+' failures')
process.exitCode=failures?1:0
