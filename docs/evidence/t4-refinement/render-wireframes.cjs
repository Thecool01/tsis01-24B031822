/* Existing sharp only. Rasterizes the two authorized current wireframe SVGs. */
const sharp=require('sharp'),path=require('node:path'),fs=require('node:fs');
const repo=path.resolve(__dirname,'../../..');
(async()=>{for(const name of ['desktop','mobile']){const source=path.join(repo,'docs/diagrams',`wireframe-${name}.svg`);await sharp(source).png().toFile(source.replace(/\.svg$/,'.png'));const m=await sharp(source.replace(/\.svg$/,'.png')).metadata();console.log(name,m.width,m.height)}const pkg=JSON.parse(fs.readFileSync(path.join(path.dirname(require.resolve('sharp')),'../package.json'),'utf8'));console.log('sharp',pkg.version);})().catch(e=>{console.error(e);process.exitCode=1});
