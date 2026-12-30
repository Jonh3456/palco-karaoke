// Somente metadados. A chave fica no servidor.
const buckets=new Map()
module.exports=async function(req,res){
 const send=(n,x)=>{res.statusCode=n;res.setHeader('Content-Type','application/json; charset=utf-8');res.end(JSON.stringify(x))}
 const params=new URL(req.url,'https://local').searchParams
 if(req.method==='GET'&&params.get('status')==='1'){
 res.setHeader('Cache-Control','no-store')
 return send(200,{configured:!!process.env.YOUTUBE_API_KEY?.trim()})
 }
 const q=params.get('q')?.trim()
 if(req.method!=='GET'||!q||q.length<2||q.length>130)return send(400,{error:'Digite de 2 a 130 caracteres.'})
 if(!process.env.YOUTUBE_API_KEY?.trim())return send(503,{error:'Busca por nome ainda sem chave. Cole o link do YouTube.'})
 const ip=(req.headers['x-forwarded-for']||'local').split(',')[0],now=Date.now()
 for(let [k,x] of buckets)if(x.until<now)buckets.delete(k)
 if(!buckets.has(ip))buckets.set(ip,{count:0,until:now+60000})
 if(++buckets.get(ip).count>12)return send(429,{error:'Muitas consultas. Aguarde um minuto.'})
 async function api(path,args){
 const r=await fetch('https://www.googleapis.com/youtube/v3/'+path+'?'+new URLSearchParams(args),{headers:{'X-Goog-Api-Key':process.env.YOUTUBE_API_KEY.trim()},signal:AbortSignal.timeout(6500)})
 if(!r.ok)throw Error()
 return (await r.json()).items||[]
 }
 try{
 let found=await api('search',{part:'snippet',type:'video',videoEmbeddable:'true',q,maxResults:8,relevanceLanguage:'pt',regionCode:'BR',safeSearch:'moderate'})
 let ids=found.map(x=>x.id.videoId).filter(x=>/^[\w-]{11}$/.test(x))
 if(!ids.length)return send(200,[])
 let rows=await api('videos',{part:'snippet,contentDetails,status',id:ids.join(',')})
 let out=[]
 for(let id of ids){
 let item=rows.find(x=>x.id===id)
 if(!item?.status?.embeddable||item.snippet.liveBroadcastContent==='live')continue
 let m=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(item.contentDetails.duration)
 let duration=m?(+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0):0
 if(duration)out.push({id,title:item.snippet.title,channel:item.snippet.channelTitle,duration})
 }
 res.setHeader('Cache-Control','public, s-maxage=600')
 send(200,out)
 }catch{send(502,{error:'Confira a chave e a cota do YouTube ou cole o link.'})}
}
