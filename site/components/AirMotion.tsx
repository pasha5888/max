'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

const targets = [
 '#main .section:not(.privacy) .section-top',
 '#main .section:not(.privacy) > h2',
 '#main .feature-grid > .product-card',
 '#main .values-grid > article',
 '#main .method-preview > article',
 '#main .split > *',
 '#main .pb-product-layout > *',
 '#main .pb-system-grid > article',
 '#main .pb-model-grid > article',
 '#main .academy-team-grid > article',
 '#main .calc-teaser > *',
 '#main .consult > *'
].join(',');

export default function AirMotion(){
 const pathname=usePathname();
 useEffect(()=>{
  if(!('IntersectionObserver' in window)||typeof Element.prototype.animate!=='function')return;
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  let observer:IntersectionObserver|undefined;
  const animations=new Set<Animation>();
  const seen=new WeakSet<Element>();
  let frame=0;
  function stop(){
   observer?.disconnect();
   observer=undefined;
   animations.forEach(a=>a.cancel());
   animations.clear();
   cancelAnimationFrame(frame);
  }
  function start(){
   stop();
   if(preference.matches)return;
   frame=requestAnimationFrame(()=>{
    const mobile=window.matchMedia('(max-width:760px)').matches;
    observer=new IntersectionObserver(entries=>{
     for(const entry of entries){
      if(!entry.isIntersecting)continue;
      observer?.unobserve(entry.target);
      seen.add(entry.target);
      if(preference.matches||entry.target.matches(':focus-within')||entry.boundingClientRect.top<0)continue;
      const animation=entry.target.animate(
       [{opacity:.72,translate:'0 '+(mobile?8:14)+'px'},{opacity:1,translate:'0 0'}],
       {duration:mobile?380:540,easing:'cubic-bezier(.22,1,.36,1)'}
      );
      animations.add(animation);
      animation.onfinish=animation.oncancel=()=>{animations.delete(animation)};
     }
    },{threshold:0,rootMargin:'0px 0px -24px 0px'});
    const nodes=Array.from(document.querySelectorAll(targets));
    for(const node of nodes){
     // No nested double animation, no replay, no hiding of already-visible content.
     if(seen.has(node)||nodes.some(parent=>parent!==node&&parent.contains(node)))continue;
     if(node.getBoundingClientRect().top<=window.innerHeight){seen.add(node);continue;}
     observer.observe(node);
    }
   });
  }
  function onFocus(e:FocusEvent){
   if(!(e.target instanceof Element))return;
   for(const a of animations){
    const target=(a.effect as KeyframeEffect|null)?.target;
    if(target?.contains(e.target))a.cancel();
   }
  }
  start();
  preference.addEventListener('change',start);
  document.addEventListener('focusin',onFocus);
  return ()=>{stop();preference.removeEventListener('change',start);document.removeEventListener('focusin',onFocus)};
 },[pathname]);
 return <style>{`
 /* PROBUNGEE AIR V2.6 / light interaction, no persistent moving backgrounds */
 @media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){
  #main .primary,#main .outline-light,#main .pb-zoom,.pb-header-cta{transition:transform .23s cubic-bezier(.22,1,.36,1),box-shadow .23s ease,background .23s ease,border-color .23s ease}
  #main .outline-light:hover,#main .pb-zoom:hover{transform:translateY(-2px);border-color:#0078df;box-shadow:0 6px 16px #0078df18}
  #main .primary:active,#main .outline-light:active,#main .pb-zoom:active,.pb-header-cta:active{transform:translateY(0) scale(.98)}
  #main .product-card img{transition:transform .5s cubic-bezier(.22,1,.36,1)}
  #main .product-card:hover img{transform:scale(1.025)}
  #main .pb-system-grid article,#main .pb-model-grid article{transition:transform .28s cubic-bezier(.22,1,.36,1),box-shadow .28s ease,border-color .28s ease}
  #main .pb-model-grid article:hover{transform:translateY(-3px);border-color:#b9daf2;box-shadow:0 14px 34px #08244812}
  #main .pb-detail-list details{transition:background .22s ease,border-color .22s ease}
  #main .pb-detail-list details:hover{border-color:#a9d2ef}
  #main .text-link,#main .pb-model-grid a{transition:color .2s ease}
  #main .text-link:hover,#main .pb-model-grid a:hover{color:#004f9b;text-decoration:underline;text-underline-offset:4px}
 }
 @media(prefers-reduced-motion:reduce){#main *,#main *::before,#main *::after{animation:none!important;transition:none!important}}
 `}</style>
}
