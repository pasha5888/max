'use client';
import Link from 'next/link';
import BrandLogo from './BrandLogo';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
const groups=[
{label:'Оборудование',href:'/oborudovanie',items:[['/oborudovanie','Тренажёры PROBUNGEE','Комплекты, пояса и подвесные системы'],['/studii','Оснащение студий','От первого комплекта до целого зала'],['/calculator','Калькулятор зала','Предварительный расчёт подвесов']]},
{label:'Обучение',href:'/obuchenie',items:[['/obuchenie','Академия тренеров','Форматы и программа подготовки'],['/uprazhneniya','Методика тренировок','Техника и контрольные положения']]},
{label:'Студиям',href:'/studii'},{label:'Калькулятор',href:'/calculator'},{label:'О компании',href:'/#about'},{label:'Контакты',href:'/contacts'}
];
function Arrow({down=false}:{down?:boolean}){return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{down?<path d="m6 9 6 6 6-6"/>:<path d="M4 12h15m-6-6 6 6-6 6"/>}</svg>}
export default function SiteHeader(){
const path=usePathname();const [open,setOpen]=useState<number|null>(null);const [mobile,setMobile]=useState(false);const root=useRef<HTMLElement>(null);const mobileButton=useRef<HTMLButtonElement>(null);const buttons=useRef<Record<number,HTMLButtonElement|null>>({});
const close=()=>{setOpen(null);setMobile(false)};
useEffect(()=>{const outside=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node)){setOpen(null);setMobile(false)}};document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[]);
useEffect(()=>{setOpen(null);setMobile(false)},[path]);
const active=(href:string)=>href!=='/#about'&&path===href;
return <header className="pb-nav-shell" ref={root} onKeyDown={e=>{if(e.key==='Escape'){if(mobile){setMobile(false);mobileButton.current?.focus()}else if(open!==null){buttons.current[open]?.focus();setOpen(null)}}}}>
<div className="pb-nav-inner">
<Link href="/" className="pb-brand" aria-label="PROBUNGEE — главная" onClick={close}><BrandLogo className="pb-light-logo"/></Link>
<nav className="pb-desktop" aria-label="Основное меню">{groups.map((g,i)=><div className="pb-nav-item" key={g.href} onPointerEnter={e=>{if(e.pointerType==='mouse')setOpen(g.items?i:null)}} onPointerLeave={e=>{if(e.pointerType==='mouse'&&!e.currentTarget.contains(document.activeElement))setOpen(o=>o===i?null:o)}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setOpen(o=>o===i?null:o)}}>
{g.items?<><button ref={el=>{buttons.current[i]=el}} type="button" className={'pb-nav-link'+(active(g.href)||(g.href==='/obuchenie'&&path==='/uprazhneniya')?' is-active':'')} aria-expanded={open===i} aria-controls={'pb-dropdown-'+i} onClick={()=>setOpen(o=>o===i?null:i)}>{g.label}<span className={open===i?'pb-chevron rotated':'pb-chevron'}><Arrow down/></span></button><div className="pb-dropdown" id={'pb-dropdown-'+i} hidden={open!==i}><div className="pb-dropdown-label">PROBUNGEE / {g.label}</div>{g.items.map(([href,title,desc])=><Link className="pb-dropdown-link" key={href} href={href} onClick={close} aria-current={active(href)?'page':undefined}><span><strong>{title}</strong><small>{desc}</small></span><Arrow/></Link>)}</div></>:<Link className={'pb-nav-link'+(active(g.href)?' is-active':'')} aria-current={active(g.href)?'page':undefined} href={g.href} onClick={close}>{g.label}</Link>}
</div>)}</nav>
<div className="pb-nav-actions"><Link href="/contacts#consultation" className="pb-header-cta" onClick={close}>Подобрать комплект <Arrow/></Link><button className="pb-mobile-toggle" ref={mobileButton} aria-label={mobile?'Закрыть меню':'Открыть меню'} aria-controls="pb-mobile-panel" aria-expanded={mobile} type="button" onClick={()=>{setMobile(v=>!v);setOpen(null)}}><span>{mobile?'Закрыть':'Меню'}</span><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">{mobile?<path d="m6 6 12 12M18 6 6 18"/>:<path d="M4 6h16M4 12h16M4 18h16"/>}</svg></button></div>
</div>
<nav id="pb-mobile-panel" className="pb-mobile-panel" hidden={!mobile} aria-label="Мобильное меню">{[...groups.slice(0,2),{label:'Методика тренировок',href:'/uprazhneniya'},...groups.slice(2)].map(g=><Link key={g.href} href={g.href} aria-current={active(g.href)?'page':undefined} onClick={close}><span>{g.label}</span><Arrow/></Link>)}<Link className="pb-mobile-cta" href="/contacts#consultation" onClick={close}>Подобрать комплект <Arrow/></Link><a className="pb-mobile-phone" href="tel:+79775185414">+7 977 518-54-14</a></nav>
</header>}
