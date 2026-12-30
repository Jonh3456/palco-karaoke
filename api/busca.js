// Apenas metadados e texto. URLs externas fixas.
module.exports=async function(req,res){
 const p=new URL(req.url,'http://localhost').searchParams,id=p.get('id'),q=p.get('q')
 const url=/^[A-Za-z0-9_-]{11}$/.test(id||'')?'https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id):q&&q.length<=160?'https://lrclib.net/api/search?q='+encodeURIComponent(q):null
 res.setHeader('Content-Type','application/json')
 if(!url){res.statusCode=400;return res.end('{}')}
 try{
 const r=await fetch(url,{signal:AbortSignal.timeout(8500),headers:{'User-Agent':'Palco-Karaoke/2.0 (personal desktop app)'}})
 if(!r.ok){res.statusCode=r.status;return res.end('{}')}
 const data=await r.json()
 res.end(JSON.stringify(id?{title:data.title,channel:data.author_name}:data.slice(0,12).map(({trackName,artistName,duration,plainLyrics,syncedLyrics})=>({trackName,artistName,duration,plainLyrics,syncedLyrics}))))
 }catch{res.statusCode=502;res.end('{}')}
}
