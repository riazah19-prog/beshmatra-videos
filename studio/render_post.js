// usage: node render_post.js page.html out_story.jpg out_feed.jpg
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const [,,html,st,fd]=process.argv;const b=await chromium.launch();
for(const [w,h,out,mode] of [[1080,1920,st,'story'],[1080,1350,fd,'feed']]){
 const p=await b.newPage({viewport:{width:w,height:h}});
 await p.goto('file://'+path.resolve(html)+'#'+mode);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 await p.screenshot({path:out,type:'jpeg',quality:92});await p.close()}
await b.close()})();
