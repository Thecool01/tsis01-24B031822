const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp');
const repo=process.cwd(),out=path.join(repo,'src/assets/images');fs.mkdirSync(out,{recursive:true});
(async()=>{
 const specs=[['personal-photo.JPG','portrait',640],['standing-with-a-certificate..jpg','graduation',766],['22-medals.jpg','medals',360],['gittar.jpg','guitar',640]],report=[];
 for(const [original,name,height] of specs){
  const input=path.join(repo,'personal-photos',original),m=await sharp(input).metadata();
  for(const width of [480,960]){
   let p=sharp(input).rotate();let crop=null;
   if(name==='graduation'){crop={left:Math.floor(m.width*.595),top:Math.floor(m.height*.285),width:Math.floor(m.width*.31),height:Math.floor(m.height*.33)};p=p.extract(crop);}
   const file=path.join(out,`${name}-${width}.webp`);
   await p.resize(width,Math.round(height*width/480),{fit:'cover',position:'centre'}).webp({quality:76,effort:5}).toFile(file);
   const meta=await sharp(file).metadata();if(meta.exif||meta.xmp||meta.iptc)throw Error('Private metadata retained');
   report.push({original,derivative:`src/assets/images/${path.basename(file)}`,width:meta.width,height:meta.height,bytes:fs.statSync(file).size,exif:false,xmp:false,iptc:false,crop,permission:'Student confirmed ownership or publication permission, 2026-12-06; no other-person consent asserted.'});
  }
 }
 fs.writeFileSync('docs/evidence/t5/assets.json',JSON.stringify({sharp:sharp.versions.sharp,assets:report},null,2));console.log(JSON.stringify(report.map(({derivative,width,height,bytes})=>({derivative,width,height,bytes}))));
})().catch(e=>{console.error(e);process.exitCode=1});
