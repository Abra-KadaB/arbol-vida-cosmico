// SOPH IA · intro
(function(){var o=document.getElementById('intro-overlay'),v=document.getElementById('intro-video'),e=document.getElementById('intro-enter'),k=document.getElementById('intro-skip'),snd=document.getElementById('intro-sound');
if(new URLSearchParams(location.search).has('nointro')){o.remove();return;}
document.body.style.overflow='hidden';
function showEnter(){e.classList.add('show');k.style.display='none';snd.style.display='none';}
function enter(){try{v.pause();}catch(_){} o.classList.add('gone');document.body.style.overflow='';setTimeout(function(){o.remove();var t=document.getElementById('tiradas');if(t)t.scrollIntoView();},650);}
v.src=window.SOPH_INTRO_SRC||'intro.mp4';
v.muted=false;var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;var q=v.play();if(q&&q.catch)q.catch(showEnter);});
function soundOn(){v.muted=false;v.volume=1;snd.style.display='none';var q=v.play();if(q&&q.catch)q.catch(function(){});}
snd.addEventListener('click',function(ev){ev.stopPropagation();soundOn();});
v.addEventListener('ended',showEnter);
v.addEventListener('error',showEnter);
v.addEventListener('click',function(){if(v.muted){soundOn();return;} try{v.currentTime=Math.max(0,v.duration-0.05);}catch(_){} v.pause();showEnter();});
setTimeout(showEnter,17000);
k.addEventListener('click',enter);
e.addEventListener('click',enter);})();

