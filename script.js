
"use strict";
var $=function(id){return document.getElementById(id)};
var DEFS=[
 {id:"firewall",name:"Firewall",counters:"Brute Force",desc:"Blocks login-guessing floods."},
 {id:"antivirus",name:"Antivirus",counters:"Malware",desc:"Detects malicious payloads."},
 {id:"training",name:"Staff Training",counters:"Phishing",desc:"People spot fake emails."},
 {id:"patching",name:"Patch Management",counters:"Exploit",desc:"Closes known holes fast."},
 {id:"backup",name:"Offline Backups",counters:"Ransomware",desc:"Restore instead of paying."}];
var MAXLV=5;
var S;
function fresh(){return{budget:600,health:100,wave:0,score:0,blocked:0,breaches:0,levels:{},running:false,paused:false,queue:[],timer:null,over:false};}
DEFS.forEach(function(d){});
function cost(lv){return 150+lv*150;}
function log(msg,cls){var el=document.createElement("div");if(cls)el.className=cls;el.textContent=msg;
 var box=$("log");box.appendChild(el);while(box.children.length>80)box.removeChild(box.firstChild);box.scrollTop=box.scrollHeight;}
function render(){
 $("budget").textContent="₹"+S.budget;
 $("wave").textContent=S.wave+" / 10";
 $("score").textContent=S.score;$("blocked").textContent=S.blocked;$("breaches").textContent=S.breaches;
 $("healthTxt").textContent=Math.max(0,S.health)+"%";
 var bar=$("healthBar");bar.style.width=Math.max(0,S.health)+"%";
 bar.style.background=S.health>50?"#2ea86a":S.health>25?"#ffb020":"#ff6b5e";
 $("defs").innerHTML=DEFS.map(function(d){
  var lv=S.levels[d.id]||0,pips="";
  for(var i=0;i<MAXLV;i++)pips+=i<lv?"<svg width='11' height='11' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' style='margin-right:3px'><circle cx='12' cy='12' r='9'/></svg>":"<svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' aria-hidden='true' style='margin-right:3px'><circle cx='12' cy='12' r='8'/></svg>";
  var btn=lv>=MAXLV?'<button disabled>Max level</button>':
   '<button data-buy="'+d.id+'"'+(S.budget<cost(lv)?" disabled":"")+">"+(lv?"Upgrade":"Buy")+" ₹"+cost(lv)+"</button>";
  return '<div class="def"><h3>'+d.name+'</h3><div class="pips">'+pips+'</div><p>'+d.desc+'</p><p>Counters: <b>'+d.counters+"</b><br>Block chance: "+(lv?Math.min(95,35+lv*13):0)+"%</p>"+btn+"</div>";
 }).join("");
 Array.prototype.forEach.call($("defs").querySelectorAll("[data-buy]"),function(b){b.onclick=function(){buy(b.dataset.buy);};});
 $("startBtn").disabled=S.running||S.over;
 $("startBtn").textContent=S.over?"Game over":"Start Wave "+(S.wave+1);
 $("pauseBtn").disabled=!S.running;
 $("pauseBtn").textContent=S.paused?"Resume":"Pause";
 var best=0;try{best=parseInt(localStorage.getItem("p123-best")||"0",10)||0}catch(e){}
 $("best").textContent=best?"Best score: "+best:"";
}
function buy(id){
 var lv=S.levels[id]||0;
 if(lv>=MAXLV){$("err").textContent="Already at max level.";return;}
 if(S.budget<cost(lv)){$("err").textContent="Not enough budget for that defense.";return;}
 S.budget-=cost(lv);S.levels[id]=lv+1;$("err").textContent="";
 log("Deployed "+id+" level "+(lv+1)+".","warn");render();
}
function startWave(){
 if(S.running||S.over)return;
 S.wave++;S.running=true;S.paused=false;
 var mult=parseFloat($("diff").value);
 var n=Math.round((4+S.wave*2)*mult);
 S.queue=[];
 for(var i=0;i<n;i++){var d=DEFS[Math.floor(Math.random()*DEFS.length)];
  S.queue.push({type:d.counters,def:d.id,dmg:Math.round((4+Math.random()*6+S.wave)*mult)});}
 log("— Wave "+S.wave+": "+n+" simulated attacks incoming —","warn");
 render();
 clearInterval(S.timer);S.timer=setInterval(tick,650);
}
function tick(){
 if(S.paused)return;
 if(!S.queue.length){endWave();return;}
 var atk=S.queue.shift(),lv=S.levels[atk.def]||0;
 var chance=lv?Math.min(95,35+lv*13):0;
 if(Math.random()*100<chance){
   S.blocked++;var reward=40+S.wave*5;S.budget+=reward;S.score+=100;
   log("Blocked "+atk.type+" (+"+"₹"+reward+")","good");
 }else{
   S.breaches++;S.health-=atk.dmg;S.score=Math.max(0,S.score-50);
   log("BREACH: "+atk.type+" hit for "+atk.dmg+" health"+(lv?"":" (no counter deployed)"),"bad");
 }
 if(S.health<=0){S.health=0;gameOver(false);return;}
 render();
}
function endWave(){
 clearInterval(S.timer);S.running=false;
 var bonus=200+S.wave*50;S.budget+=bonus;S.score+=250;
 log("Wave "+S.wave+" survived. Budget bonus ₹"+bonus+".","good");
 if(S.wave>=10){gameOver(true);return;}
 render();
}
function gameOver(won){
 clearInterval(S.timer);S.running=false;S.over=true;
 if(won)S.score+=Math.round(S.health*10);
 var best=0;try{best=parseInt(localStorage.getItem("p123-best")||"0",10)||0;
 if(S.score>best)localStorage.setItem("p123-best",String(S.score))}catch(e){}
 log(won?"VICTORY — all 10 waves defended. Final score "+S.score:"NETWORK DOWN at wave "+S.wave+". Final score "+S.score,won?"good":"bad");
 render();
}
$("startBtn").onclick=startWave;
$("pauseBtn").onclick=function(){S.paused=!S.paused;render();};
$("resetBtn").onclick=function(){if(S&&S.timer)clearInterval(S.timer);S=fresh();
 $("log").innerHTML="<div>Game reset. Buy defenses, then start Wave 1.</div>";$("err").textContent="";render();};
S=fresh();render();
