const demo=document.createElement('div');
demo.className='demo';
demo.innerHTML=`<video muted loop playsinline preload="none" poster="assets/window.jpg" src="assets/window.mp4"></video>
<button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="play" d="M6 3L21 12L6 21Z"/><path class="pause" d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg></button><span class="progress"></span>`;
const video=demo.querySelector('video'),button=demo.querySelector('button'),bar=demo.querySelector('.progress');
const labels={ja:['再生','一時停止','曇った窓にハートが描かれ、晴れたあと再び浮かび上がる様子'],'en-US':['Play','Pause','A heart is traced in the mist, fades and reappears with another breath.'],'zh-Hant':['播放','暫停','在起霧的窗上畫一顆心，霧散後再吹氣，心形再次浮現。'],ko:['재생','일시 정지','김이 서린 창에 그린 하트가 사라졌다가 입김을 불면 다시 나타납니다.']};
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let enabled=!motion.matches,near=false;
function reflect(){
 const words=labels[document.documentElement.lang]||labels['en-US'];
 button.dataset.playing=String(!video.paused);
 button.setAttribute('aria-label',words[video.paused?0:1]);
 video.setAttribute('aria-label',words[2]);
}
function update(){
 if(enabled&&near&&!document.hidden){video.muted=true;video.play().catch(reflect)}
 else video.pause();
 reflect();
}
function mount(){
 const article=document.querySelector('article:not([hidden])');
 article.querySelector('section').append(demo);
 reflect();
}
button.onclick=()=>{enabled=video.paused;near=true;update()};
video.onplay=video.onpause=reflect;
video.ontimeupdate=()=>bar.style.transform='scaleX('+((video.currentTime/video.duration)||0)+')';
document.addEventListener('visibilitychange',update);
window.addEventListener('hashchange',()=>{mount();update()});
motion.addEventListener('change',()=>{enabled=!motion.matches;update()});
mount();
new IntersectionObserver(([entry])=>{near=entry.isIntersecting;update()},{threshold:.1}).observe(demo);
