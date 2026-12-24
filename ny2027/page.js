'use strict';
const units=[
['ИИ в ежедневной работе бухгалтера','Документы, письма, таблицы и проверка ответов ИИ','8 уроков',[
'С чего начать. Выбор нейросети, учебные данные и безопасность.',
'Персональные настройки, память и проекты для разных задач.',
'Как написать задание для ИИ, сохранить навык и подключить инструменты.',
'Выбор модели, ограничения чата и расходы на работу с ИИ.',
'Из записи консультации в текст и понятный конспект для клиента.',
'Как программы общаются через API, где хранить ключи и код.',
'Как распределить задачи по сотрудникам в таблице и заполнить договор по шаблону.',
'Свой регламент работы с ИИ и чек-лист проверки результата.'
],'Подготовьте документ по шаблону на вымышленных данных и сверьте заполненные поля с исходной таблицей.'],
['Калькуляторы и обработки','От формулы расчёта до коммерческого предложения в PDF','5 уроков',[
'Как описать задачу, чтобы ИИ написал первый вариант программы.',
'Калькулятор стоимости бухгалтерского обслуживания по вашему прайсу.',
'Сравнение налоговых режимов и разбор шаблонов для ОФД и АУСН.',
'Публикация инструмента и настройка доступа.',
'Самопроверка на контрольных примерах. Уроки 2.4 и 2.5 объединены в одну запись.'
],'Соберите калькулятор услуг. Проверьте стоимость вручную, измените число операций и сравните результат с PDF. Обработки ОФД и АУСН — редактируемые учебные шаблоны для самостоятельной доработки.'],
['Контент и продвижение','От фирменного стиля до публикаций по расписанию','6 уроков',[
'Свой брендбук. Логотип, цвета, шрифты и правила оформления.',
'План публикаций на примерах из бухгалтерской практики.',
'Монтаж видео с ИИ и подготовка короткого ролика.',
'Копия собственного голоса для озвучки.',
'Автомонтаж. Как подготовить исходник и проверить результат.',
'Отложенные публикации и анализ отклика аудитории.'
],'Выберите один частый вопрос клиента, подготовьте тему поста и сценарий ролика, оформите их в своём стиле и запланируйте публикацию.'],
['Свой ИИ-помощник в Telegram','Регламенты, права доступа и поручения в чате','6 уроков',[
'Задачи, ограничения и техническое задание для помощника.',
'Сервер, установка помощника Hermes и подключение модели.',
'Настройка Telegram и проверка прав пользователей.',
'Как передать помощнику ваши инструкции и проверить источники ответа.',
'Голосовые сообщения и реакции в Telegram.',
'Демонстрация работы с изображением, голосом и поручениями в Telegram.'
],'Проверьте на учебной переписке, нашёл ли помощник нужный пункт регламента и отметил ли вопрос, который нужно передать человеку.'],
['ИИ-первичник для 1С','Бот в MAX, учебная база и проверка счёта','AI-Практик + 1С',[
'Создание бота в MAX и получение ключа GigaChat.',
'Техническое задание, проверка совместимости с 1С и выбор виртуального сервера.',
'Пробный ответ GigaChat в MAX через сервер. На этом шаге доступ к 1С ещё не нужен.',
'Подключение к учебной 1С и проверка прав. Урок готовится.',
'Предпросмотр, подтверждение и сверка счёта в учебной базе. Урок готовится.'
],'В первых занятиях проверьте ответ бота в MAX. Для продолжения запланирован пример со счётом на две консультации. Проверить предстоит организацию, покупателя, услугу и сумму.']
];
const one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
one('#lessons').innerHTML=units.map(([title,desc,count,list,result],i)=>
 '<details><summary><span class="num">0'+(i+1)+'</span><span class="mod"><strong>'+title+'</strong><span>'+desc+'</span></span><span class="count">'+count+'</span><i></i></summary><div class="content">'+
 list.map((v,j)=>'<div class="lesson"><b>'+(i===4?['5.1','5.2','5.2.2','5.3','5.4'][j]:(i+1)+'.'+(j+1))+'</b><span>'+v+'</span></div>').join('')+
 '<p class="result"><b>Практика.</b> '+result+'</p></div></details>').join('');
const modules=all('#lessons details');
all('.quiz button').forEach(button=>button.onclick=()=>{
 all('.quiz button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 one('#verdict').textContent=(button.dataset.answer==='same'?'Совпали только итоги. ':'Верно, две разницы компенсировали друг друга. ')+
 'В УПД на две папки меньше (−600 ₽), а цена бумаги выше на 60 ₽ за штуку (+600 ₽). Уточните у поставщика количество папок и цену бумаги. В первом бонусе вы сможете сохранить такой порядок проверки в Codex.';
});
function complete(){return modules.every(el=>el.open)}
function update(){one('.expand').innerHTML=complete()?'Свернуть все <span>−</span>':'Раскрыть все <span>+</span>'}
modules.forEach(el=>el.ontoggle=update);
one('.expand').onclick=()=>{let next=!complete();modules.forEach(el=>el.open=next);update()};
function menu(open){one('#nav').classList.toggle('open',open);one('.burger').setAttribute('aria-expanded',String(open))}
one('.burger').onclick=()=>menu(!one('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.burger'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
for(let j=0;j<45;j++){
 let dot=document.createElement('i'),s=(1+Math.random()*3.3)+'px';
 dot.style.cssText='left:'+Math.random()*99+'%;height:'+s+';width:'+s+';--x:'+(Math.random()*110-55)+'px;--y:min(40vw,520px);animation-duration:'+(5+Math.random()*6)+'s;animation-delay:-'+Math.random()*11+'s';
 one('.snowfield').append(dot);
}
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const deal=window.offer;
const dlg=one('#choice');
let chosen='';
function phase(){const now=Date.now();return now<Date.parse(deal.starts)?'early':now>=Date.parse(deal.until)?'ended':'active'}
function showPlan(){
 const plan=deal.products[chosen], state=phase(),btn=one('#toBot');
 one('#planName').textContent=plan.name;
 one('#amount').textContent=money(plan.rub);
 one('#includes').textContent='Модули 1–'+plan.modules.length+' · '+plan.bonuses.length+' подарка · '+plan.months+' месяцев доступа. Записи без обратной связи.';
 btn.hidden=state==='ended';
 btn.removeAttribute('href');
 if(state==='ended'){one('#checkoutNote').textContent='Новогодняя распродажа завершилась 5 января в 23:59 мск. Предложение больше не действует.';return}
 const direct=state==='active'&&/^https:\/\/t\.me\/TatevProfbuh_bot\?start=[a-zA-Z0-9_-]{1,64}$/i.test(plan.checkout);
 btn.href=direct?plan.checkout:deal.bot;
 btn.textContent=direct?'Перейти к тарифу в Telegram ↗':'Открыть Telegram-бота ↗';
 let lead=state==='early'?'Продажи начнутся 25 декабря в 00:00 мск. ':'';
 one('#checkoutNote').textContent=lead+(direct?'Перед оплатой сверьте сумму, содержание и срок доступа в боте.':'Откроется главное меню бота без выбора тарифа. '+
 (state==='early'?'Дождитесь старта и выберите ':'Найдите ')+ '«'+plan.name+'» за '+money(plan.rub)+'. Если предложения нет, не оплачивайте другой тариф.');
}
function refresh(){
 const done=phase()==='ended';
 if(done){
 one('#dates').textContent='Новогодняя распродажа завершена';
 one('#payHelp').textContent='Срок новогоднего предложения истёк. Покупка по этим ценам закрыта.';
 all('.choose').forEach(b=>{b.disabled=true;b.textContent='Распродажа завершена'});
 one('.actions .btn').textContent='Посмотреть тарифы';
 one('.head .btn').textContent='Тарифы';
 }
 if(dlg.open)showPlan();
}
all('[data-rub]').forEach(el=>el.textContent=money(deal.products[el.dataset.rub].rub));
all('.choose').forEach(btn=>btn.onclick=()=>{
 chosen=btn.closest('article').dataset.plan;showPlan();dlg.showModal()
});
one('#toBot').onclick=e=>{if(phase()==='ended'){e.preventDefault();refresh()}};
one('.close').onclick=one('.back').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}};
refresh();setInterval(refresh,15000);document.addEventListener('visibilitychange',refresh);
let printed=[];
window.onbeforeprint=()=>{printed=all('details:not([open])');printed.forEach(el=>el.open=true)};
window.onafterprint=()=>printed.forEach(el=>el.open=false);
