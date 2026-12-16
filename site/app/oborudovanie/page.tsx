import Consultation from '../../components/Consultation';
import PageHero from '../../components/PageHero';
import Faq from '../../components/Faq';
export const metadata={title:'Купить оборудование для банджи-фитнеса — тренажёры и пояса',description:'Подвесные тренажёры, эластичные тросы и тренировочные пояса PROBUNGEE. Подбор комплектов для фитнес-студий и тренеров в России и Беларуси.'};
const parts=[['01','Потолочная точка крепления','Не входит в комплект; проектируется и проверяется для конкретного перекрытия.'],['02','Регулируемая стропа и карабины','Варианты длины и регулировки под помещение.'],['03','Вертлюг','Стандартный или подшипниковый вариант.'],['04','Эластичный трос','Варианты со строповыми петлями и металлическими кольцами. Характеристики подлежат проверенному подбору.'],['05','Пояс PROBUNGEE','Мягкие элементы, ремни и пряжки оригинального изделия.']];
const models=[
 ['01','STANDARD','Стандартный пояс','Регулируемые стропы, мягкая поясничная накладка и защитные ножные чехлы.'],
 ['02','KIDS','Детский пояс','Отдельный вариант под детские параметры. Возможность занятий и подбор оборудования определяются специалистом.'],
 ['03','COMFORT','Усиленный пояс','Для веса от 90 кг: более широкие и мягкие ножные накладки. Допустимая нагрузка определяется для всего комплекта, а не только пояса.']
];
const equipmentStyles=`
.pb-equipment .pb-equipment-showcase{background:#fff}
.pb-equipment .pb-product-layout{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(28px,5vw,76px);align-items:center}
.pb-equipment .pb-product-stage{position:relative;min-width:0;background:radial-gradient(ellipse at 50% 50%,#dceeff 0%,#f6fbff 72%);border:1px solid #dceaf6;border-radius:28px;padding:clamp(18px,3vw,34px);margin:0;box-shadow:0 16px 42px #0824480b}
.pb-equipment .pb-stage-top,.pb-stage-bottom{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:11px;letter-spacing:.11em;font-weight:700;color:#41647f}
.pb-equipment .pb-stage-top span:first-child{color:#0065ad}
.pb-equipment .pb-product-image{display:grid;place-items:center;min-height:290px;margin:12px 0;overflow:hidden;border-radius:12px;cursor:zoom-in}
.pb-equipment .pb-product-image img{display:block;width:100%;height:auto;max-height:490px;object-fit:contain;transition:transform .35s ease}
.pb-equipment .pb-product-image:hover img{transform:scale(1.035)}
.pb-equipment .pb-zoom{display:inline-flex;gap:8px;align-items:center;letter-spacing:0;font-size:13px;color:#0065ad;padding:9px 12px;border:1px solid #c9e2f5;border-radius:99px;background:white}
.pb-equipment .pb-product-copy h2{margin:14px 0 16px}
.pb-equipment .pb-product-copy>p{font-size:16px;line-height:1.75;color:#415b72}
.pb-equipment .pb-detail-list{display:grid;gap:8px;margin:24px 0}
.pb-equipment .pb-detail-list details{background:#f7fbff;border:1px solid #dceaf5;border-radius:13px;padding:0 15px}
.pb-equipment .pb-detail-list details[open]{background:#eef7ff;border-color:#bddcf2}
.pb-equipment .pb-detail-list summary{display:flex;align-items:center;gap:12px;min-height:52px;padding:10px 0;cursor:pointer;font-weight:700;list-style:none}
.pb-equipment .pb-detail-list summary::-webkit-details-marker{display:none}
.pb-equipment .pb-detail-list summary::after{content:'+';font-size:24px;font-weight:400;margin-left:auto;color:#0072c6}
.pb-equipment .pb-detail-list details[open] summary::after{content:'−'}
.pb-equipment .pb-detail-list summary span{font-size:11px;letter-spacing:.1em;color:#0072c6}
.pb-equipment .pb-detail-list details p{font-size:14px;line-height:1.6;color:#415b72;margin:0 0 15px 26px}
.pb-equipment .pb-product-copy .actions{margin-top:22px}
.pb-equipment .pb-system-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin:30px 0}
.pb-equipment .pb-system-grid article{min-width:0;padding:20px 16px;background:#fff;border:1px solid #dce9f4;border-radius:18px;box-shadow:0 8px 26px #08244808}
.pb-equipment .pb-system-grid article:first-child{border-style:dashed;background:#f8fbff}
.pb-equipment .pb-system-grid .pb-component-icon{display:grid;place-items:center;width:48px;height:48px;background:#edf7ff;color:#0069b8;border-radius:13px;margin:14px 0 18px}
.pb-equipment .pb-system-grid .pb-component-icon svg{width:26px;height:26px}
.pb-equipment .pb-system-grid .pb-component-meta{font-size:10px;letter-spacing:.08em;font-weight:700;color:#0069a6}
.pb-equipment .pb-system-grid h3{font-size:18px;line-height:1.25;margin:0 0 9px;overflow-wrap:anywhere}
.pb-equipment .pb-system-grid p{font-size:14px;line-height:1.6;color:#415b72;margin:0}
.pb-equipment .pb-model-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:30px}
.pb-equipment .pb-model-grid article{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:24px;border:1px solid #dce9f4;border-radius:20px;background:linear-gradient(160deg,#fff,#f0f7ff);box-shadow:0 10px 28px #08244809}
.pb-equipment .pb-model-grid .pb-model-index{color:#0078df;font-size:36px;font-weight:700;letter-spacing:-.06em;line-height:1}
.pb-equipment .pb-model-grid .pb-model-code{font-size:11px;font-weight:700;letter-spacing:.13em;color:#41647f}
.pb-equipment .pb-model-grid h3{font-size:24px;margin:0;letter-spacing:-.04em}
.pb-equipment .pb-model-grid p{margin:0;color:#415b72;line-height:1.65}
.pb-equipment .pb-model-grid a{margin-top:auto;padding-top:12px;color:#0065ad;font-size:14px;font-weight:700}
@media(max-width:1050px){.pb-equipment .pb-system-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:760px){.pb-equipment .pb-product-layout,.pb-equipment .pb-model-grid{grid-template-columns:1fr}.pb-equipment .pb-system-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pb-equipment .pb-product-stage{border-radius:20px}.pb-equipment .pb-product-image{min-height:0}}
@media(max-width:390px){.pb-equipment .pb-system-grid{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.pb-equipment .pb-product-image img{transition:none!important}}
`;
function ComponentIcon({index}:{index:number}){
const shapes=[<path key="a" d="M3 5h18M6 9h12M12 9v8m-3 0a3 3 0 1 0 6 0"/>,<path key="b" d="M7 3v18m10-18v18M7 7h10M7 12h10M7 17h10"/>,<path key="c" d="M8 3h8v6H8zM8 15h8v6H8zM12 9v6"/>,<path key="d" d="M4 5c0-3 5-3 5 0v14c0 3 6 3 6 0V5c0-3 5-3 5 0v14"/>,<path key="e" d="M3 8c5 2 13 2 18 0v7c-5 2-13 2-18 0zM10 10h4v4h-4z"/>];
return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[index]}</svg>
}
export default function Equipment(){return <main id="main" className="pb-equipment">
<style>{equipmentStyles}</style>
<PageHero kicker="PROBUNGEE / Собственное производство" title="Оборудование для" accent="банджи-фитнеса"><p>Подвесные тренажёры PROBUNGEE для фитнес-студий и тренеров. Подберём один комплект для знакомства с направлением или комплектацию целого зала с учётом его особенностей.</p><div className="actions"><a className="primary" href="/contacts#consultation">Узнать стоимость ↗</a><a className="outline-light" href="#harness">Посмотреть оборудование ↓</a></div></PageHero>
<section className="section pb-equipment-showcase" id="harness"><div className="pb-product-layout">
<figure className="pb-product-stage"><div className="pb-stage-top"><span>PROBUNGEE / EQUIPMENT</span><span>01 — HARNESS</span></div><a className="pb-product-image" href="/harness-real.png" target="_blank" rel="noopener noreferrer" aria-label="Открыть фотографию пояса в полном размере (новая вкладка)"><img src="/harness-real.png" alt="Реальный розово-чёрный пояс PROBUNGEE для банджи-фитнеса" loading="lazy"/></a><figcaption className="pb-stage-bottom"><span>ФОТОГРАФИЯ ИЗДЕЛИЯ</span><a className="pb-zoom" href="/harness-real.png" target="_blank" rel="noopener noreferrer">Увеличить фото ↗</a></figcaption></figure>
<div className="pb-product-copy"><span className="kicker">01 / Детали изделия</span><h2>Пояс <em>PROBUNGEE.</em></h2><p>Мягкие элементы, регулируемые ремни и задняя точка присоединения подвеса. Изучите основные особенности конструкции.</p><div className="pb-detail-list">
<details open><summary><span>01</span> Посадка и регулировка</summary><p>Регулируемые ремни помогают подобрать посадку пояса с учётом индивидуальных параметров.</p></details>
<details><summary><span>02</span> Мягкие ножные накладки</summary><p>Мягкие элементы в области ног предусмотрены для комфорта движения.</p></details>
<details><summary><span>03</span> Задняя точка подвеса</summary><p>Точка присоединения подвеса расположена сзади. Подбор и проверка системы выполняются специалистом.</p></details>
</div><div className="actions"><a className="primary" href="/contacts#consultation">Подобрать пояс ↗</a><a className="outline-light" href="#models">Варианты моделей ↓</a></div></div></div></section>
<section className="section pale-section" id="components"><div className="section-top"><span className="kicker">02 / Компоненты</span><h2>Подвесная <em>система.</em></h2><p>Основные элементы оборудования и отдельная потолочная точка крепления. Комплектация подбирается под параметры зала.</p></div><div className="pb-system-grid">{parts.map(([n,t,d],i)=><article key={n}><span className="pb-component-meta">{n} / {i===0?'ОТДЕЛЬНО':'КОМПОНЕНТ'}</span><div className="pb-component-icon"><ComponentIcon index={i}/></div><h3>{t}</h3><p>{d}</p></article>)}</div><p className="notice">Иконки условные. Перечень не является инструкцией по монтажу. Допустимые нагрузки, крепления и страховка требуют инженерной проверки.</p><a className="text-link" href="/calculator">Предварительно рассчитать зал →</a></section>
<section className="section light-section" id="models"><div className="section-top"><span className="kicker">03 / Варианты поясов</span><h2>Посадка и <em>комфорт.</em></h2><p>Три направления подбора пояса. Уточним комплектацию и доступные цвета при консультации.</p></div><div className="pb-model-grid">{models.map(([n,code,t,d])=><article key={n}><span className="pb-model-index">{n}</span><span className="pb-model-code">PROBUNGEE / {code}</span><h3>{t}</h3><p>{d}</p><a href="/contacts#consultation">Уточнить комплектацию ↗</a></article>)}</div></section>
<Faq items={ [["Можно ли заказать один тренажёр?","Да, можно обсудить один комплект или оснащение всего зала."],["Входит ли потолочный анкер в комплект?","Нет. Точка крепления подбирается для конкретной несущей конструкции и требует инженерной проверки."],["Можно ли выбрать цвет?","Обсудим доступные цвета пояса, чехла троса и строп."]] }/><Consultation/></main>}
