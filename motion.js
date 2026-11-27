"use strict";
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)'),stage=document.querySelector('.art-stage');
 let artVisible=true,framePending=false;
 reduced.addEventListener('change',()=>window.dispatchEvent(new Event('studio-motion-change')));
 const updateIdentity=setupIdentitySplit(reduced);
 function updateScroll(){framePending=false;updateIdentity();const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.reading-progress').style.width=`${max>0?Math.min(100,scrollY/max*100):0}%`;if(!reduced.matches){stage.style.setProperty('--art-y',`${Math.min(scrollY*.07,36)}px`);stage.style.setProperty('--art-r',`${Math.min(scrollY*.004,3)}deg`);}}
 addEventListener('scroll',()=>{if(!framePending){framePending=true;requestAnimationFrame(updateScroll);}},{passive:true});
 const grid=document.querySelector('#competition-grid');
 let pointerFrame=0, activeCard=null, point=null;
 function clearCard() {
  cancelAnimationFrame(pointerFrame);pointerFrame=0;
  if(activeCard) activeCard.classList.remove('lit');
  activeCard=null;
 }
 grid.addEventListener('pointermove',e=>{
  if(grid.classList.contains('in-flight')||reduced.matches||!fine.matches||e.pointerType!=='mouse')return;
  const card=e.target.closest('.competition:not(.leaving)');
  if(card!==activeCard){clearCard();activeCard=card;}
  if(!card)return;
  point=[e.clientX,e.clientY];
  if(pointerFrame)return;
  pointerFrame=requestAnimationFrame(()=>{
   pointerFrame=0;
   const r=card.getBoundingClientRect();
   const x=Math.max(0,Math.min(1,(point[0]-r.left)/r.width));
   const y=Math.max(0,Math.min(1,(point[1]-r.top)/r.height));
   for(const [key,val] of Object.entries({mx:x*100+'%',my:y*100+'%',rx:(.5-y)*2+'deg',ry:(x-.5)*2+'deg',shift:(x-.5)*5+'px'}))card.style.setProperty('--'+key,val);
   card.classList.add('lit');
  });
 });
 grid.addEventListener('pointerout',e=>{if(activeCard&&!activeCard.contains(e.relatedTarget))clearCard();});
 setupArchiveFlight(grid,reduced);
 updateScroll();
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){if(!reduced.matches)e.target.classList.add('entered');observer.unobserve(e.target);}}),{threshold:.12});document.querySelectorAll('.direction-list button,.section-heading,.about h2,.guide-grid article,.footer-word').forEach(el=>observer.observe(el));new IntersectionObserver(([e])=>{artVisible=e.isIntersecting;window.dispatchEvent(new Event('studio-motion-change'));}).observe(stage);}
 async function loadCubeRuntime(){
  if(location.protocol==='file:'){
   await new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.onload=resolve;script.onerror=reject;
    script.src='assets/models/dmt-digital-cube/offline-runtime.js';
    document.head.append(script);
   });
   return loadOfflineCube();
  }
  const [THREE,{GLTFLoader},{RoomEnvironment}]=await Promise.all([
   import('./assets/vendor/three/three.module.min.js'),
   import('./assets/vendor/three/GLTFLoader.js'),
   import('./assets/vendor/three/RoomEnvironment.js')
  ]);
  return {THREE,GLTFLoader,RoomEnvironment};
 }
 loadCubeRuntime().then(runtime=>mountDigitalCube({stage,reduced,fine,isVisible:()=>artVisible},runtime))
  .catch(error=>{stage.dataset.cubeState='unavailable';console.warn('Creative Compass cube:',error);});
})();

// Each transform is relative to that article's own measured layout centre.
// The ribbon keeps moving while the individual landing weights take over.
function setupArchiveFlight(grid, reduced) {
 const compact = matchMedia('(max-width:600px)');
 if (compact.matches || reduced.matches || !Element.prototype.animate) return;
 const duration = 3980;
 const section = grid.closest('#competitions');
 const controls = new AbortController();
 const options = {signal:controls.signal};
 const animations = [];
 let running = false;
 let startScroll = 0;
 const coversReady = Promise.allSettled(Array.from(grid.querySelectorAll('img'),image=>image.decode()));
 const entry = new IntersectionObserver(async entries => {
  if (!entries.some(item=>item.isIntersecting)) return;
  entry.disconnect();
  if (grid.getBoundingClientRect().top < -80) return settle();
  await coversReady;
  if (controls.signal.aborted) return;
  // Hold the measured first pose for a paint before advancing its clock.
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if (controls.signal.aborted) return;
   running=true;
   startScroll=scrollY;
   const firstFrame=document.timeline.currentTime+180;
   for(const animation of animations) {
    animation.play();
    animation.startTime=firstFrame;
   }
  }));
 }, {rootMargin:'0px 0px -46% 0px'});
 // Observe the layout grid, whose bounding box stays fixed during playback.
 entry.observe(grid);

 function settle() {
  entry.disconnect();
  controls.abort();
  for (const animation of animations) animation.cancel();
  grid.classList.remove('in-flight');
 }
 grid.addEventListener('archive-before-render',settle,options);
 section.addEventListener('focusin',settle,options);
 section.addEventListener('pointerdown',settle,{...options,capture:true});
 reduced.addEventListener('change',settle,options);
 window.addEventListener('resize',settle,options);
 window.addEventListener('scroll',()=>{
  if (running && Math.abs(scrollY-startScroll)>innerHeight*.62) settle();
 },{...options,passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)settle();},options);

 const ease = value => {
  const t=Math.min(1,Math.max(0,value));
  return t*t*(3-2*t);
 };
 prepare();
 function prepare() {
  if (grid.children.length!==competitions.length || document.hidden) return settle();
  const bounds=grid.getBoundingClientRect();
  // A deep link into the grid should be readable immediately.
  if (bounds.top < -80) return settle();
  const measurements=Array.from(grid.children,(card,index)=>{
   const art=card.querySelector('.archive-art');
   return {card,index,art,slot:card.getBoundingClientRect(),cover:art.getBoundingClientRect()};
  });
  grid.classList.add('in-flight');

  function animate(el,frames) {
   const animation=el.animate(frames,{duration,fill:'both'});
   animation.pause();
   animation.currentTime=0;
   animations.push(animation);
  }
  for (const {card,index,art,slot,cover} of measurements) {
   const targetX=slot.left+slot.width/2, targetY=slot.top+slot.height/2;
   const centreX=bounds.left+bounds.width*.5;
   const centreY=bounds.top+Math.min(innerHeight*.23,bounds.width*.19);
   const artOffset=targetX-cover.left-cover.width/2;
   const frames=[],coverFrames=[];
   const release=.35+index*.020;
   const landing=.82+index*.18/(measurements.length-1);
   for(let step=0;step<=72;step++) {
    const t=step/72;
    const angle=index*.57-2.9+t*6.1;
    const near=Math.cos(angle);
    const weight=ease((t-release)/(landing-release));
    const free=1-weight;
    const bend=Math.sin(Math.PI*weight);
    const arcX=centreX+bounds.width*.43*Math.sin(angle);
    const arcY=centreY+(near*.48-Math.sin(angle)*.32-t*.5)*Math.min(270,bounds.width*.19);
    const dx=(arcX-targetX)*free+Math.sin(index*1.8+.6)*bounds.width*.13*bend;
    const dy=(arcY-targetY)*free-(58+index*10)*bend;
    const approach=Math.sin(Math.PI*Math.min(1,t/.62));
    const depth=(near*265-240+approach*300)*free+(index%3-1)*125*bend;
    const yaw=-Math.sin(angle)*64*free+Math.sin(index*2+.8)*48*bend;
    const roll=(Math.sin(angle)*11+near*7)*free+(index%2?12:-14)*bend;
    const pitch=(near*9-4)*free+(index%3-1)*13*bend;
    const scale=1+(-.16+near*.12+approach*.18)*free;
    const clip=29*free;
    frames.push({offset:t,transform:'translate('+dx+'px,'+dy+'px) perspective(950px) translateZ('+depth+'px) rotateY('+yaw+'deg) rotateX('+pitch+'deg) rotateZ('+roll+'deg) scale('+scale+')',
     clipPath:'inset(0 '+clip+'% round 12px)',zIndex:Math.round(500+depth)});
    coverFrames.push({offset:t,transform:'translateX('+artOffset*free+'px) scale('+(1+.19*free)+')',
     clipPath:'polygon('+8*weight+'% 0,100% 0,100% 100%,0 100%)'});
   }
   animate(card,frames);
   animate(art,coverFrames);
   for(const content of card.querySelectorAll('.card-info,.archive-index')) {
    animate(content,[{opacity:0},{opacity:0,offset:release+.18},{opacity:1,offset:landing},{opacity:1}]);
   }
  }
  animations[0].onfinish=settle;
 }
}

function setupIdentitySplit(reduced) {
 const story=document.querySelector('.identity-story');
 const panel=story.querySelector('#directions'), fields=panel.querySelector('.brand-fields');
 const icons=[...fields.querySelectorAll('img')];
 const word=document.createElement('span');
 word.className='identity-word';
 word.setAttribute('aria-hidden','true');
 fields.append(word);
 // Visible bounds in the official 4027 × 908 transparent horizontal lockup.
 const bounds={blue:[42,43,381],purple:[474,43,397],yellow:[42,476,381],green:[474,476,397]};
 const clamp=n=>Math.min(1,Math.max(0,n));
 const smooth=n=>{const t=clamp(n);return t*t*(3-2*t);};
 let previous=-1;
 function measure(){
  story.classList.toggle('identity-active',!reduced.matches);
  if(reduced.matches)return;
  const width=fields.clientWidth;
  const scale=Math.min(width*.77/4027,.16);
  const left=(width-4027*scale)/2;
  const top=Math.max(4,(Math.min(fields.clientHeight,232)-908*scale)/2);
  icons.forEach(img=>{
   const color=Object.keys(bounds).find(key=>img.parentElement.classList.contains(key));
   const [x,y,w]=bounds[color];
   img.style.setProperty('--dx',(left+x*scale-img.offsetLeft)+'px');
   img.style.setProperty('--dy',(top+y*scale-img.offsetTop)+'px');
   img.style.setProperty('--initial-scale',w*scale/img.offsetWidth);
  });
  Object.assign(word.style,{width:4027*scale+'px',height:908*scale+'px',left:left+'px',top:top+'px'});
  previous=-1;update();
 }
 function update(){
  if(reduced.matches||document.body.classList.contains('modal-open'))return;
  const top=story.getBoundingClientRect().top;
  const origin=scrollY+top;
  const start=Math.max(0,origin-innerHeight*.73);
  const finish=origin-innerHeight*.07+story.offsetHeight-panel.offsetHeight;
  const p=clamp((scrollY-start)/Math.max(1,finish-start));
  if(p===previous)return;
  previous=p;
  fields.style.setProperty('--assembled',1-smooth((p-.26)/.62));
  fields.style.setProperty('--intro',smooth(p/.16));
  fields.style.setProperty('--word',smooth(p/.16)*(1-smooth((p-.24)/.18)));
  fields.style.setProperty('--labels',smooth((p-.51)/.40));
 }
 new ResizeObserver(measure).observe(fields);
 reduced.addEventListener('change',measure);
 window.addEventListener('resize',measure);
 measure();
 return update;
}
