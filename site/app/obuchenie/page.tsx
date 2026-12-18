import Consultation from '../../components/Consultation';
import PageHero from '../../components/PageHero';
import Faq from '../../components/Faq';
export const metadata={title:'Академия PROBUNGEE — обучение тренеров по банджи-фитнесу',description:'Очное и онлайн-обучение банджи-фитнесу, программа PROBUNGEE BASIC, преподаватели, методика и практическая подготовка.'};
const formats=[
 ['01','LIVE','Очное обучение','Практические занятия с преподавателем, работа с оборудованием и разбор движений.'],
 ['02','VIDEO','Онлайн-обучение','Учебные видео и материалы для самостоятельного изучения. Практическую часть согласуем отдельно.'],
 ['03','MENTOR','Сопровождение','Уточните возможность обучения с куратором, обратной связи и разбора техники.']
];
const trainers=[
 {name:'Ксения Юрьева',initials:'КЮ',place:'Россия · Москва',role:'Мастер-тренер',description:'Фитнес и хореография; методическая работа в банджи-фитнесе.',format:'Очное обучение',photo:'/trainer-yurieva.webp'},
 {name:'Наталья Лукина',initials:'НЛ',place:'Казахстан',role:'Методист',description:'Подготовка инструкторов по банджи-фитнесу и групповым программам.',format:'Очное и онлайн',photo:'/trainer-lukina.webp'},
 {name:'Дарья Климашевская',initials:'ДК',place:'Беларусь',role:'Инструктор Bungee Fitness',description:'Техника упражнений, индивидуальная работа и фитнес-программы.',format:'Очное и онлайн',photo:'/trainer-klimashevskaya.webp'},
 {name:'Алина Белавина',initials:'АБ',place:'Россия · Москва',role:'Мастер-тренер',description:'Подготовка тренеров и внедрение банджи-фитнеса в студиях.',format:'Очное и онлайн',photo:'/trainer-belavina.webp'},
 {name:'Дарья Мердина',initials:'ДМ',place:'Россия · Москва',role:'Инструктор Bungee Fitness',description:'Гимнастика, растяжка и подготовка по банджи-фитнесу.',format:'Очное обучение',photo:'/trainer-merdina.webp'}
];
const pathSteps=[
 ['01','Оборудование','Знакомство с тренажёром и требованиями к занятиям.'],
 ['02','Техника','Базовые элементы и контролируемое освоение движений.'],
 ['03','Методика','Структура тренировки, музыка и комбинации.'],
 ['04','Практика','Отработка элементов и подготовка к работе с группой.'],
 ['05','Экзамен','Проверка знаний и практических навыков по программе.']
];
const styles=`
.pb-academy .academy-nav{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:18px 5%;background:#fff;border-bottom:1px solid #dce9f4}
.pb-academy .academy-nav a{padding:10px 16px;min-height:44px;display:inline-flex;align-items:center;border:1px solid #dce9f4;border-radius:99px;color:#075991;font-size:13px;font-weight:700;transition:background .2s}
.pb-academy .academy-nav a:hover,.pb-academy .academy-nav a:focus-visible{background:#e8f4ff}
.pb-academy .academy-format-grid,.pb-academy .academy-team-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.pb-academy .academy-format-grid article,.pb-academy .academy-team-grid article{min-width:0;background:#fff;border:1px solid #dce9f4;border-radius:20px;overflow:hidden;box-shadow:0 10px 30px #08244809}
.pb-academy .academy-format-grid article{padding:26px;display:flex;flex-direction:column;align-items:flex-start;gap:12px;background:linear-gradient(155deg,#fff,#edf7ff)}
.pb-academy .academy-index{font-size:36px;font-weight:700;letter-spacing:-.06em;line-height:1;color:#0078df}
.pb-academy .academy-code{font-size:11px;font-weight:700;letter-spacing:.13em;color:#41647f}
.pb-academy .academy-format-grid h3,.pb-academy .academy-team-grid h3{font-size:24px;line-height:1.2;letter-spacing:-.035em;margin:0}
.pb-academy .academy-format-grid p,.pb-academy .academy-team-grid p{color:#415b72;line-height:1.65;margin:0;font-size:15px}
.pb-academy .academy-format-grid a{margin-top:auto;padding-top:10px}
.pb-academy .academy-day-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-top:30px}
.pb-academy .academy-day-grid article{background:#fff;border:1px solid #dce9f4;border-radius:22px;padding:clamp(22px,3vw,36px);box-shadow:0 12px 30px #0824480b}
.pb-academy .academy-day-grid h3{font-size:27px;line-height:1.2;margin:16px 0}
.pb-academy .academy-day-grid ul{list-style:none;padding:0;margin:20px 0 0}
.pb-academy .academy-day-grid li{border-top:1px solid #e1edf6;padding:14px 0;color:#415b72;line-height:1.6}
.pb-academy .academy-day-grid li::before{content:'·';color:#0078df;font-weight:800;margin-right:10px}
.pb-academy .academy-path{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
.pb-academy .academy-path article{padding:20px 16px;background:#fff;border:1px solid #dce9f4;border-radius:16px;min-width:0}
.pb-academy .academy-path h3{font-size:18px;margin:14px 0 8px;overflow-wrap:anywhere}
.pb-academy .academy-path p{font-size:14px;line-height:1.6;color:#415b72;margin:0}
.pb-academy .academy-portrait{height:210px;display:grid;place-items:center;position:relative;background:radial-gradient(ellipse at 70% 25%,#d1ebff,#eff8ff 75%);overflow:hidden}
.pb-academy .academy-portrait img{width:100%;height:100%;object-fit:cover;object-position:center 25%}
.pb-academy .academy-portrait .academy-monogram{display:grid;place-items:center;width:92px;height:92px;border:1px solid #b5d7ee;border-radius:50%;background:#ffffffb8;font-size:30px;font-weight:700;color:#006bb9;letter-spacing:-.04em}
.pb-academy .academy-portrait small{position:absolute;bottom:15px;left:18px;color:#41647f;font-size:10px;letter-spacing:.12em;font-weight:700}
.pb-academy .academy-team-copy{padding:23px;display:flex;flex-direction:column;gap:12px}
.pb-academy .academy-team-copy strong{font-size:13px;color:#0065ad}
.pb-academy .academy-team-copy .academy-tag{align-self:flex-start;border-radius:99px;padding:7px 12px;background:#eaf5ff;color:#075991;font-size:12px;font-weight:700}
.pb-academy .academy-video{background:radial-gradient(ellipse at 90% 15%,#164e82,#082448 70%);color:#fff}
.pb-academy .academy-video h2,.pb-academy .academy-video h2 em{color:white}
.pb-academy .academy-video .kicker{color:#9edbff}
.pb-academy .academy-video .academy-video-copy p{color:#d1e6f7;line-height:1.75}
.pb-academy .academy-video-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);align-items:center;gap:40px}
.pb-academy .academy-video-panel{border:1px solid #ffffff30;background:#ffffff0b;border-radius:24px;padding:28px;display:grid;gap:12px}
.pb-academy .academy-video-panel h3{margin:0 0 6px;font-size:20px}
.pb-academy .academy-video-panel div{display:flex;gap:12px;align-items:center;border-radius:12px;padding:14px;background:#ffffff0d;font-size:14px;line-height:1.5}
.pb-academy .academy-video-panel div span{color:#8edbff;font-weight:700}
.pb-academy .academy-video-panel small{color:#c5def3;line-height:1.6}

/* Academy Team V2.7.1 — uniform portraits with initials as fallback until assets are present. */
.pb-academy .academy-portrait{height:auto;aspect-ratio:4/5}
.pb-academy .academy-photo{position:absolute;inset:0;background-size:cover;background-position:center;background-repeat:no-repeat;transition:transform .35s ease}
.pb-academy .academy-portrait small{z-index:1;bottom:auto;top:14px;left:14px;background:#ffffffed;color:#082448;border-radius:99px;padding:8px 11px;letter-spacing:.08em}
.pb-academy .academy-team-grid article{display:flex;flex-direction:column;transition:transform .25s ease,box-shadow .25s ease}
.pb-academy .academy-team-copy{flex:1}
.pb-academy .academy-team-copy .academy-tag{margin-top:auto}
@media(hover:hover) and (prefers-reduced-motion:no-preference){.pb-academy .academy-team-grid article:hover{transform:translateY(-3px);box-shadow:0 16px 38px #08244817}.pb-academy .academy-team-grid article:hover .academy-photo{transform:scale(1.03)}}
@media(prefers-reduced-motion:reduce){.pb-academy .academy-photo,.pb-academy .academy-team-grid article{transition:none!important}}
@media(max-width:1050px){.pb-academy .academy-path{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:760px){.pb-academy .academy-format-grid,.pb-academy .academy-day-grid,.pb-academy .academy-video-grid{grid-template-columns:1fr}.pb-academy .academy-team-grid,.pb-academy .academy-path{grid-template-columns:repeat(2,minmax(0,1fr))}.pb-academy .academy-team-copy{padding:18px}.pb-academy .academy-portrait{height:auto}}
@media(max-width:480px){.pb-academy .academy-team-grid,.pb-academy .academy-path{grid-template-columns:1fr}.pb-academy .academy-nav{justify-content:flex-start}.pb-academy .academy-portrait{height:auto}}
`;
export default function Training(){return <main id="main" className="pb-academy"><style>{styles}</style>
<PageHero kicker="PROBUNGEE ACADEMY / Обучение тренеров" title="Откройте новую" accent="профессию в движении." visual><p>Освойте банджи-фитнес: от знакомства с оборудованием до подготовки к групповым тренировкам. Академия PROBUNGEE объединяет методику движения, практику и опыт преподавателей.</p><div className="actions"><a className="primary" href="/contacts#consultation">Подобрать обучение ↗</a><a className="outline-light" href="#program">Смотреть программу ↓</a></div></PageHero>
<nav className="academy-nav" aria-label="Разделы академии"><a href="#formats">Форматы</a><a href="#program">Программа BASIC</a><a href="#team">Преподаватели</a><a href="#video">Видеоуроки</a><a href="#path">Путь обучения</a></nav>
<section className="section light-section" id="formats"><div className="section-top"><span className="kicker">01 / Форматы</span><h2>Учитесь <em>в своём формате.</em></h2><p>Для будущих инструкторов, действующих тренеров и команд фитнес-студий.</p></div><div className="academy-format-grid">{formats.map(([n,code,t,d])=><article key={n}><span className="academy-index">{n}</span><span className="academy-code">ACADEMY / {code}</span><h3>{t}</h3><p>{d}</p><a className="text-link" href="/contacts#consultation">Уточнить условия ↗</a></article>)}</div><p className="site-note">Даты, стоимость, доступность форматов и условия практической подготовки уточняйте перед записью.</p></section>
<section className="section pale-section" id="program"><div className="section-top"><span className="kicker">02 / PROBUNGEE BASIC</span><h2>Два дня <em>погружения.</em></h2><p>Базовый очный план по опубликованной программе PROBUNGEE. Конкретный график согласуется с преподавателем.</p></div><div className="academy-day-grid">
<article><span className="academy-index">01</span><h3>Основы и техника</h3><ul><li>Знакомство с тренажёром и организацией занятия</li><li>Теоретические основы и структура тренировки</li><li>Особенности направления и противопоказания</li><li>Практическое освоение базовых движений</li></ul></article>
<article><span className="academy-index">02</span><h3>Комбинации и практика</h3><ul><li>Соединение элементов в связки</li><li>Музыкальное сопровождение и варианты программ</li><li>Практическая отработка материала</li><li>Итоговый экзамен</li></ul></article>
</div><p className="site-note">План может корректироваться по уровню подготовки группы. Условия экзамена и выдачи документов уточняйте у академии.</p></section>
<section className="section light-section" id="team"><div className="section-top"><span className="kicker">03 / PROBUNGEE TEAM</span><h2>Люди, которые <em>учат летать.</em></h2><p>Познакомьтесь с преподавателями, представленными на сайте PROBUNGEE. Актуальный состав, города и возможность записи уточняйте у команды.</p></div><div className="academy-team-grid">{trainers.map(t=><article key={t.name}><div className="academy-portrait" role="img" aria-label={t.name}><span className="academy-monogram" aria-hidden="true">{t.initials}</span>{t.photo&&<span className="academy-photo" aria-hidden="true" style={{backgroundImage:"url("+t.photo+")"}}/>}<small aria-hidden="true">PROBUNGEE TEAM</small></div><div className="academy-team-copy"><span className="academy-code">{t.place}</span><h3>{t.name}</h3><strong>{t.role}</strong><p>{t.description}</p><span className="academy-tag">{t.format}</span></div></article>)}</div><a className="text-link" href="https://probungee.ru/" target="_blank" rel="noopener noreferrer">Исходные профили преподавателей ↗</a></section>
<section className="section academy-video" id="video"><div className="academy-video-grid"><div className="academy-video-copy"><span className="kicker">04 / VIDEO ACADEMY</span><h2>Знания, к которым <em>можно вернуться.</em></h2><p>Изучайте теорию и последовательность упражнений по учебным материалам. Доступ к видео и условия практики предоставляются в рамках согласованного формата обучения.</p><div className="actions"><a className="primary" href="/contacts#consultation">Узнать о доступе ↗</a></div></div><div className="academy-video-panel"><h3>Направления видеоподготовки</h3><div><span>01</span> Знакомство с оборудованием</div><div><span>02</span> Базовые движения</div><div><span>03</span> Методика и структура занятия</div><small>Это раздел описания обучения, не открытый видеоплеер. Состав уроков и доступ уточняются у академии.</small></div></div></section>
<section className="section pale-section" id="path"><div className="section-top"><span className="kicker">05 / Методология</span><h2>От первых движений <em>к работе с группой.</em></h2><p>Последовательность подготовки по базовой программе.</p></div><div className="academy-path">{pathSteps.map(([n,t,d])=><article key={n}><span className="academy-index">{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div><p className="site-note">Онлайн-материалы не заменяют необходимую практическую подготовку и проверку навыков. Безопасность системы подвеса требует отдельной инженерной проверки.</p><a className="text-link" href="/uprazhneniya">Познакомиться с методикой →</a></section>
<Faq items={ [['Можно ли обучить команду студии?','Обсудим состав группы, оборудование и формат подготовки.'],['Нужно ли собственное оборудование?','Это зависит от формата. Уточните требования к практической части у команды академии.'],['Сколько длится обучение?','Опубликованная программа BASIC рассчитана на два дня; другие форматы и графики согласуются отдельно.'],['Как получить доступ к видео?','Свяжитесь с академией для уточнения программы, оплаты и условий доступа.'],['Как получить документ об обучении?','Вид документа и условия выдачи уточняйте до записи.'],['Как узнать стоимость и даты?','Свяжитесь с PROBUNGEE: мы уточним актуальные условия.']] }/><Consultation/></main>}
