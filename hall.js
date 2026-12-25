const rooms=[
['Стартап','Соберите паспорт проекта','Опишите проблему одного клиента, покажите продукт и укажите стадию. Добавьте команду, выручку и основания владения разработкой.','Загрузите презентацию. Проверьте найденные цитаты, заполните пробелы и сохраните разбор.','Паспорт с подтверждёнными данными и списком вопросов.'],
['ОСП МФТИ','Договоритесь о пилоте','Выберите одну гипотезу и заказчика. Зафиксируйте исходное значение метрики, срок эксперимента и критерий успеха. Для EcoSense это расход воды на квадратный метр при той же урожайности.','Подготовьте трёхминутный питч. Сформулируйте для куратора один запрос, например знакомство с площадкой для испытаний.','План пилота и запрос эксперту. Участие ОСП моделируется.'],
['MB Hub','Составьте календарь поступлений','Разделите прогноз продаж и платежи по заключённым договорам. Для каждого платежа запишите плательщика, срок, сумму, условия приёмки и возможные расходы.','Проверьте, хватит ли денег на текущие расходы при задержке крупнейшего платежа. Подготовьте договоры и акты для специалиста.','Реестр требований и оценка кассового разрыва.'],
['Секьюритизация','Проверьте, какие требования можно объединить','Код, патент и будущие продажи сами по себе не подтверждают поступления. Выделите договорные денежные требования, проверьте историю оплат, концентрацию на одном клиенте и ограничения уступки.','Обсудите с юристом и организатором возможность передачи пула требований специальной компании, выпуск бумаг и порядок распределения платежей. Сопоставьте издержки и объём пула. Без подходящих требований вернитесь к пилоту или рассмотрите другой способ финансирования.','Перечень активов для проверки. Секьюритизация и выпуск ЦФА могут рассматриваться отдельно.'],
['Выпуск ЦФА','Подготовьте вопросы оператору','Определите предполагаемого эмитента, содержание денежного требования, сроки, источник выплат и риски. Обсудите с юристом и оператором информационной системы допустимость конструкции и условия для инвесторов.','Сверьте график выплат с календарём поступлений. Подготовьте проект условий и сценарий задержек. Название «ЦФА-вексель» остаётся рабочей гипотезой MB Hub.','Черновик для обсуждения. Выпуск и привлечение средств в демо не выполняются.']]
let activeRoom=0
const ext=(url,t)=>'<a target="_blank" rel="noopener" href="'+url+'">'+t+' ↗</a>'
function guide(i){
let [title,h,a,b,c]=rooms[i]
return '<div class="guide"><small>Шаг 0'+(i+1)+' / 05 · '+title+'</small><h2>'+h+'</h2>'+listenButton([1,3,5,8,6][i])+'<p>'+a+'</p><p>'+b+'</p><strong>'+c+'</strong>'+
(i===3?'<div class="resources"><b>Другие способы привлечения капитала</b><p>'+ext('https://brainbox.vc/welcome-founder','Brainbox.VC')+' · Поиск инвесторов для IT-проекта</p><p>'+ext('https://jetlend.ru/borrower/kreditovanie-biznesa/','JetLend')+' · Заём для бизнеса с возможностью погашения</p>'+ext('https://www.cbr.ru/finm_infrastructure/oper/','Проверить оператора платформы')+'</div>':i===4?'<p>'+ext('https://cbr.ru/admissionfinmarket/navigator/ois/','Банк России · Операторы информационных систем')+'</p>':'')+
'<div class="tabs">'+primary('upload','Разобрать файл','Upload')+(data.document?btn('report','Моя оценка','','secondary'):'')+(i===1?btn('events','Программы ОСП','','secondary'):i>=2?btn('cash','Проверить поток','','secondary'):'')+'</div></div>'}
function gallery(){return '<div class="journey"><div class="spread"><h2>Путь стартапа</h2>'+btn('walk','Войти в 3D','Play','secondary')+'</div><p>Пять залов Ангелины · MB Hub × ОСП МФТИ</p><div class="path">'+rooms.map((r,i)=>btn('room'+i,'<b>0'+(i+1)+'</b><span>'+r[0]+'</span>','','node '+(activeRoom===i?'selected':''))).join('')+'</div><div class="stage">'+guide(activeRoom)+'</div></div>'}
function evaluation(){
let d=data.document||[],hit=d.map(x=>!!x.trim()),n=hit.filter(Boolean).length
let hints=['Сформулируйте, чью проблему решает продукт.','Покажите прототип и укажите стадию.','Назовите ответственного за пилот.','Выберите первого заказчика и метрику пилота.','Разделите поступления по договорам и прогнозы.','Укажите правообладателя и основания передачи прав.']
return '<div class="review"><h2>'+esc(data.sourceName||'Ваш проект')+'</h2><p>Полнота описания · '+n+' из 6 полей. Оценка по заполненности, без проверки достоверности и стоимости бизнеса.</p><div class="progress"><div style="width:'+n/6*100+'%"></div></div>'+['ОСП МФТИ · Продукт и пилот','MB Hub · Подготовка к финансированию'].map((t,j)=>'<h3>'+t+'</h3><p>'+(hints.filter((x,i)=>!hit[i]&&(j?i>=4:i<4)).join(' ')||(j?'Сопоставьте договоры с поступлениями и проверьте основания прав с юристом.':'Согласуйте сроки пилота и критерий успеха с заказчиком.'))+'</p>').join('')+'<div class="tabs">'+primary('room'+(!hit[0]?0:!hit[3]?1:2),'Открыть следующий шаг')+btn('cash','Календарь поступлений','','secondary')+'</div></div>'}
function cash(){modal('Поток за месяц','<p>Проверьте, как задержка оплаты повлияет на деньги проекта. Расчёт в рублях без учёта начального остатка.</p>'+['Ожидаемые платежи','Расходы','Из них поступит позже · % от платежей'].map((x,i)=>'<label>'+x+'<input type="number" min="0" '+(i===2?'max="100"':'')+' value="'+(i===2?20:0)+'" class="money"></label>').join('')+'<div id="net"></div>');let inputs=[...dlg.querySelectorAll('.money')];function calc(){let [a,b,c]=inputs.map(el=>Number(el.value));$('#net').textContent=Math.min(a,b,c)<0||c>100?'Проверьте суммы и процент':'По плану '+rub(a-b)+' · С задержкой '+rub(Math.round(a*(1-c/100)-b))}inputs.forEach(el=>el.oninput=calc);calc()}
document.addEventListener('click',e=>{
let a=e.target.closest('[data-a]')?.dataset.a||''
if(a==='walk')walk()
if(/^room[0-4]$/.test(a)){activeRoom=+a.slice(-1);go('home');$('.journey').scrollIntoView({block:'start'})}
if(a==='report')modal('Оценка описания',evaluation()+fields.map((t,i)=>'<div class="text"><b>'+t+'</b><p>'+esc(data.document[i]||'Пробел')+'</p></div>').join(''))
if(a==='cash')cash()
})

function walk(){
modal('Залы MB Hub','<div class="world"><canvas tabindex="0" aria-label="Передвижение стрелками или WASD"></canvas><div class="joy"><i></i></div><div class="aim">Джойстик, стрелки или клик по входу</div></div><div class="doors">'+rooms.map((r,i)=>'<button data-door="'+i+'">0'+(i+1)+' · '+r[0]+'</button>').join('')+'</div><div id="inside"></div>')
let cv=dlg.querySelector('canvas'),g=cv.getContext('2d'),stick=$('.joy'),cloud=new Image(),girl=new Image(),keys={},dx=0,dz=0,x=0,z=0,target=null,inside=-1,last=0,rects=[]
girl.src='angelina-portrait.png';cloud.src='cloud.png'
const X=i=>(i-2)*4.5
function launch(i){target=i;inside=-1;$('#inside').innerHTML='';z=Math.min(z,6);cv.focus({preventScroll:true})}
dlg.querySelectorAll('[data-door]').forEach(el=>el.onclick=()=>launch(+el.dataset.door))
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);target=null;move(e)}
function move(e){if(!stick.hasPointerCapture(e.pointerId))return;let b=stick.getBoundingClientRect(),a=e.clientX-b.left-b.width/2,h=e.clientY-b.top-b.height/2,s=Math.max(26,Math.hypot(a,h));dx=a/s;dz=-h/s;stick.firstChild.style.transform='translate('+dx*26+'px,'+-dz*26+'px)'}
stick.onpointermove=move;stick.onlostpointercapture=()=>{dx=dz=0;stick.firstChild.style.transform='none'}
cv.onclick=e=>{let b=cv.getBoundingClientRect(),i=rects.findIndex(([l,t,r,d])=>e.clientX-b.left>=l&&e.clientX-b.left<=r&&e.clientY-b.top>=t&&e.clientY-b.top<=d);if(i>=0)launch(i)}
function key(e){if(!/^((Key[WASD])|Arrow(Up|Down|Left|Right))$/.test(e.code))return;e.preventDefault();target=null;keys[e.code]=e.type==='keydown'?1:0}
dlg.addEventListener('keydown',key);dlg.addEventListener('keyup',key)
function frame(now){
if(!cv.isConnected||!dlg.open){dlg.removeEventListener('keydown',key);dlg.removeEventListener('keyup',key);return}
let w=cv.clientWidth,h=cv.clientHeight,dt=Math.min(.05,(now-last)/1000);last=now
if(cv.width!==w*2||cv.height!==h*2){cv.width=w*2;cv.height=h*2;g.scale(2,2)}
let vx=dx+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),vz=dz+(keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0)
if(target!==null){let gap=X(target)-x;vx=Math.sign(gap)*Math.min(2,Math.abs(gap)*5);vz=Math.abs(gap)<.5?1.6:0}
if(inside<0){x=Math.max(-10,Math.min(10,x+vx*dt*6));z=Math.max(-2,Math.min(11,z+vz*dt*6))}
let near=Math.round(x/4.5)+2
if(z>10&&inside<0){if(Math.abs(X(near)-x)>1.65)z=10;else{inside=activeRoom=near;target=null;$('#inside').innerHTML='<div class="spread"><b>Вы в зале «'+rooms[inside][0]+'»</b>'+btn('backhall','В холл','','secondary')+'</div>'+guide(inside);$('#inside button').onclick=()=>{inside=-1;x=0;z=0;$('#inside').innerHTML='';dlg.scrollTop=0};$('.aim').textContent='Инструкция под сценой';$('#inside').scrollIntoView({block:'nearest'})}}
let f=Math.min(w*.59,h*1.14),P=(a,b,c)=>[w/2+(a-x)*f/(c-z),h*.54+(2.2-b)*f/(c-z)]
function poly(pts,color,edge){g.beginPath();pts.forEach(p=>g.lineTo(...P(...p)));g.closePath();g.fillStyle=color;g.fill();if(edge){g.strokeStyle=edge;g.stroke()}}
let grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#080d27');grad.addColorStop(.55,'#463175');grad.addColorStop(1,'#0e112c');g.fillStyle=grad;g.fillRect(0,0,w,h)
for(let side of [-12,12])poly([[side,0,z+.1],[side,9,z+.1],[side,9,16],[side,0,16]],'#201a48','#a695ff')
for(let j=16;j>z+.05;j-=2)for(let k=-12;k<12;k+=2)poly([[k,0,j],[k+2,0,j],[k+2,0,Math.max(j-2,z+.05)],[k,0,Math.max(j-2,z+.05)]],'#171631','#443c70')
function imageAt(img,a,b,c,width){if(!img.naturalWidth)return;let [l,t]=P(a,b,c),u=f*width/(c-z),v=u*img.naturalHeight/img.naturalWidth;g.save();g.beginPath();g.roundRect(l-u/2,t-v/2,u,v,u*.1);g.clip();g.drawImage(img,l-u/2,t-v/2,u,v);g.restore()}
let phase=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:now/1000
if(inside>=0){g.fillStyle='#171435';g.fillRect(0,0,w,h*.76);f=Math.min(w*.42,h*.68);imageAt(girl,x-1.08,2.58+.045*Math.sin(phase*1.3),z+2,1.68);imageAt(cloud,x+.96,2.58+.055*Math.sin(phase*1.3+.85),z+2,2.12);rects=[]}
else{
$('.aim').textContent=z>3?'Вход · '+rooms[near][0]:'Джойстик, стрелки или клик по входу'
const clearance=h*.54-3.05*f/(14-z)-Math.max(8,.507*f/(14-z))-12
if(clearance>24){
const unit=Math.min(clearance*.78,w*.26,h*.2),k=(16-z)/f,mid=clearance*.5
g.save();g.globalAlpha=Math.min(1,(clearance-24)/42)
imageAt(girl,-1.7,2.2+(h*.54-mid+unit*.055*Math.sin(phase*1.35))*k,16,Math.min(2.75,unit*k))
imageAt(cloud,1.78,2.2+(h*.54-mid+unit*.065*Math.sin(phase*1.35+.95))*k,16,Math.min(3.8,unit*k*1.39))
g.restore()}
rooms.forEach(([name],i)=>{let a=X(i),L=a-1.95,R=a+1.95,color=['#ab90ff','#61dfed','#ffd89c','#f294db','#88f7cf'][i]
for(let k of [L,R])poly([[k,0,14],[k,4.6,14],[k,4.6,16],[k,0,16]],'#37296b',color)
let [l,t]=P(L,4.6,14),[r,b]=P(R,0,14),u=r-l;let [ix,iy]=P(a,5.25,14),sz=Math.max(8,u*.13);g.save();g.translate(ix,iy);g.strokeStyle=color;g.fillStyle='#242044';g.lineWidth=Math.max(1.2,u*.012);g.shadowColor=color;g.shadowBlur=10;g.beginPath();g.arc(0,0,sz,0,Math.PI*2);g.fill();g.stroke();g.shadowBlur=0;g.beginPath();if(i===0){g.moveTo(-sz*.35,sz*.3);g.lineTo(0,-sz*.46);g.lineTo(sz*.35,sz*.3);g.moveTo(-sz*.23,sz*.1);g.lineTo(sz*.23,sz*.1)}else if(i===1){g.moveTo(-sz*.5,-sz*.1);g.lineTo(0,-sz*.4);g.lineTo(sz*.5,-sz*.1);g.lineTo(0,sz*.16);g.closePath();g.moveTo(-sz*.3,sz*.08);g.lineTo(-sz*.3,sz*.34);g.lineTo(sz*.3,sz*.34);g.lineTo(sz*.3,sz*.08)}else if(i===2){g.moveTo(-sz*.42,sz*.34);g.lineTo(-sz*.42,-sz*.34);g.lineTo(0,sz*.1);g.lineTo(sz*.42,-sz*.34);g.lineTo(sz*.42,sz*.34)}else if(i===3){g.rect(-sz*.42,-sz*.3,sz*.58,sz*.48);g.rect(-sz*.12,-sz*.04,sz*.55,sz*.48)}else{g.moveTo(0,-sz*.47);g.lineTo(sz*.4,-sz*.22);g.lineTo(sz*.4,sz*.23);g.lineTo(0,sz*.47);g.lineTo(-sz*.4,sz*.23);g.lineTo(-sz*.4,-sz*.22);g.closePath();g.moveTo(-sz*.2,0);g.lineTo(0,sz*.2);g.lineTo(sz*.24,-sz*.14)}g.stroke();g.restore();rects[i]=[l,t,r,b];g.shadowBlur=15;g.shadowColor=color;g.strokeStyle=color;g.lineWidth=2;g.fillStyle='#251c4e';g.beginPath();g.roundRect(l,t,u,b-t,[u*.43,u*.43,0,0]);g.fill();g.stroke();g.shadowBlur=0;g.lineWidth=1;g.fillStyle=color;g.textAlign='center';g.font='bold '+u*.25+'px sans-serif';g.fillText('0'+(i+1),l+u/2,t+u*.53);g.fillStyle='white';g.font='bold '+Math.min(24,u*.108)+'px sans-serif';g.fillText(name,l+u/2,t+u*.79,u*.93);poly([[L,0,14],[R,0,14],[R,0,11],[L,0,11]],color+'36',color)})}
requestAnimationFrame(frame)}
requestAnimationFrame(frame)}

