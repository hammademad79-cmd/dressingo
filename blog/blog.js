/* Dressingo Blog — Editorial Magazine Interactions */
(function(){
"use strict";
function nrm(s){return String(s||"").toLowerCase().replace(/[\u064B-\u0652\u0640]/g,"").replace(/[\u0623\u0625\u0622]/g,"\u0627").replace(/\u0629/g,"\u0647").replace(/\u0649/g,"\u064a").replace(/\s+/g," ").trim()}

/* 1) Reading progress bar on article pages */
var prog=document.getElementById("blog-prog");
if(!prog&&document.querySelector("article.post")){
 prog=document.createElement("div");prog.id="blog-prog";prog.className="blog-prog";prog.setAttribute("aria-hidden","true");
 document.body.appendChild(prog);
}
if(prog){
 var updProg=function(){
  var h=document.documentElement,st=window.scrollY||h.scrollTop||0;
  var sh=Math.max(h.scrollHeight,(document.body?document.body.scrollHeight:0))-window.innerHeight;
  prog.style.width=(sh>0?Math.min(100,Math.max(0,(st/sh)*100)):0)+"%";
 };
 updProg();
 window.addEventListener("scroll",updProg,{passive:true});
}

/* 2) Auto Table of Contents for articles */
var body=document.querySelector(".post .post-b");
if(body&&!document.querySelector(".post-toc")){
 var hs=Array.prototype.slice.call(body.querySelectorAll("h2"));
 if(hs.length>=3){
  var toc=document.createElement("details");
  toc.className="post-toc";toc.open=window.innerWidth>=900;
  var items=hs.map(function(h,i){
   var id=h.id||("sec-"+(i+1));h.id=id;
   return '<li><a href="#'+id+'">'+h.textContent.trim()+'</a></li>';
  }).join("");
  toc.innerHTML='<summary>محتويات المقال</summary><ol>'+items+'</ol>';
  body.parentNode.insertBefore(toc,body);
 }
}

/* 3) Share buttons on articles */
var shCopy=document.querySelector(".post-copy");
if(shCopy){
 shCopy.addEventListener("click",function(){
  var u=location.href.split("#")[0];
  var done=function(){var old=shCopy.textContent;shCopy.textContent="✓ تم نسخ الرابط";setTimeout(function(){shCopy.textContent=old},2000)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(done).catch(function(){window.prompt("انسخ الرابط:",u)});
  else window.prompt("انسخ الرابط:",u);
 });
}
var shWa=document.querySelector(".post-share-wa");
if(shWa){
 var t=(document.querySelector(".post-h h1")||{}).textContent||document.title;
 shWa.href="https://wa.me/?text="+encodeURIComponent(t.trim()+"\n"+location.href.split("#")[0]);
}

/* 4) Blog hub search + category filter tabs */
var grid=document.getElementById("blog-grid");
if(grid){
 var q=document.getElementById("blog-q"),tabs=document.querySelectorAll(".btab"),cards=Array.prototype.slice.call(grid.querySelectorAll(".bcard"));
 var cnt=document.getElementById("blog-n"),empty=document.getElementById("blog-empty"),rst=document.getElementById("blog-reset");
 var active="all";
 var filter=function(){
  var vn=q?nrm(q.value):"";
  var shown=0;
  cards.forEach(function(c){
   var cat=c.getAttribute("data-bcat")||"";
   var hay=nrm(c.textContent+" "+(c.getAttribute("data-tags")||""));
   var ok=(active==="all"||cat===active)&&(!vn||hay.indexOf(vn)>-1);
   c.hidden=!ok;
   if(ok)shown++;
  });
  if(cnt)cnt.textContent=shown===cards.length?("عرض جميع المقالات ("+shown+")"):("عرض "+shown+" من "+cards.length+" مقالات");
  if(empty)empty.hidden=shown>0;
 };
 tabs.forEach(function(tb){
  tb.addEventListener("click",function(){
   tabs.forEach(function(x){x.classList.toggle("on",x===tb)});
   active=tb.getAttribute("data-bcat")||"all";
   filter();
  });
 });
 if(q)q.addEventListener("input",filter);
 if(rst)rst.addEventListener("click",function(){
  if(q)q.value="";
  active="all";
  tabs.forEach(function(x){x.classList.toggle("on",x.getAttribute("data-bcat")==="all")});
  filter();
 });
 filter();
}
})();
