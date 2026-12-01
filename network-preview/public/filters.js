export function filterRecords(records,filters={},now=Date.now()){
 return records.filter(r=>{
  const text=[r.text,r.device,r.level,r.source,r.destination,r.protocol,r.port].join(' ').toLowerCase();
  if(filters.query&&!text.includes(filters.query.toLowerCase()))return false;
  if(filters.protocol&&filters.protocol!=='all'&&r.protocol!==filters.protocol)return false;
  if(filters.status&&filters.status!=='all'&&r.status!==filters.status)return false;
  if(filters.level&&filters.level!=='all'&&r.level!==filters.level)return false;
  if(filters.minutes&&filters.minutes!=='all'&&r.time<now-Number(filters.minutes)*60000)return false;
  return true;
 });
}
