(() => {
  const sparks = document.querySelector('.embers');
  for (let i=0; i<24; i++) {
    const spark = document.createElement('i');
    spark.style.left = (i*37%100)+'%';
    spark.style.setProperty('--delay', -(i*3.13%11)+'s');
    spark.style.setProperty('--duration', (7+i%6)+'s');
    sparks.append(spark);
  }
  const chapters = [...document.querySelectorAll('.chapter')];
  // Anchors follow the story. Related dates share a group when the prose looks back.
  const timeline = {
    prolog: [
      ['',2022,'5 апреля','Пишу Кирюхе, почему мне так трудно уйти.']
    ],
    'tri-imeni': [
      ['',2020,'14 мая','Дима предлагает сыграть на Stay Home. «Может попробуем?»'],
      ['Отбор должен',2020,'16 мая','Первый турнир AID. Я, Тоха и Димон.'],
      ['В тех матчах уже',2020,'17 мая','Смотрим запись. Нас почти не показали.','19 мая','Говорим о том, как тренироваться втроём.']
    ],
    raznoglasiya: [
      ['',2020,'Лето','Я опять между Тохой и Димой.'],
      ['13 июля',2020,'13 июля','Пишу Тохе, что больше не хочу играть.'],
      ['В сентябре мы',2020,'Сентябрь','Снова спорим с Тохой о том, что пошло не так.'],
      ['Позднее я называл',2020,'14 октября','Мой день рождения. Тоха поздравляет меня, и мы снова начинаем общаться.']
    ],
    alterego: [
      ['',2020,'Октябрь','Пробую играть за AlterEgo.'],
      ['17 октября',2020,'17 октября','Обсуждаю с WeakQ и Roubibi, стоит ли идти в TRIADA.'],
      ['На следующий день он',2020,'18 октября','WeakQ зовёт третьим на скримы.'],
      ['24 октября',2020,'24 октября','Мы с MinMarselin уходим из AlterEgo и продолжаем играть вместе.']
    ],
    dorogi: [
      ['',2020,'Ноябрь','Снова играем с Тохой.'],
      ['29 ноября',2020,'29 ноября','AID поздравляют с победой на скримах. В тот день я заменял Тоху.'],
      ['С MinMarselin игра',2020,'Декабрь','С MinMarselin берём шестое место на дуотурнире.']
    ],
    vybor: [
      ['',2021,'4 января','Хочу дойти до финала GLL. С кем идти, ещё не решил.'],
      ['12 января',2021,'12 января','Пишу MinMarselin, что решил играть со своими.'],
      ['30 января',2021,'30 января','MinMarselin пересылает мне сообщение об уходе Shinada.']
    ],
    'ne-soshlis': [
      ['',2021,'Февраль','Опять ищем третьего.'],
      ['3 февраля я',2021,'3 февраля','Зову Roubibi попробовать с нами.'],
      ['Мы всё-таки попробовали',2021,'8 февраля','С Ромой обсуждаем, пойдём ли вместе на ALGS.'],
      ['11 февраля я',2021,'11 февраля','Решаем с Тохой, что с Ромой дальше играть не будем.'],
      ['11 февраля Антон',2021,'11 февраля','Тоха сообщает, что Forever с нами.','12 февраля','Кирюха пишет, что готов остаться.'],
      ['Первым турниром',2021,'13–14 февраля','Первый турнир втроём с Кирюхой. В финале Love Apex & Voka мы тринадцатые.'],
      ['Через два дня, 16',2021,'16 февраля','Четвёртое место на кулачном турнире на Олимпе.'],
      ['18 февраля он',2021,'18 февраля','Кирюха возвращается в 24K.'],
      ['После его ухода',2021,'27 февраля','Тоха уже называет Sativa нашим третьим.']
    ],
    'dva-vospominaniya': [
      ['',2021,'1 мая','Пата хочет увидеть наш первый турнир. Тоха находит запись.'],
      ['13 мая',2021,'13 мая','Пата уже в команде, а у меня на сайте его всё ещё не видно.'],
      ['19 мая',2021,'19 мая','Пата спрашивает, откуда взялась буква F в FAID.'],
      ['Из этих скримов',2021,'На скримах','У вагонов остаюсь один против Кирюхи и MinMarselin.'],
      ['Позже, восстанавливая',2021,'7 июня','Пата пишет, как ему запомнился тот же бой.'],
      ['У меня самого тоже',2021,'Июль','Пишу Кирюхе, что хочу передохнуть.']
    ],
    sobratsya: [
      ['',2021,'Август','Снова зову Кирюху играть с нами.'],
      ['Обсуждали и Пату',2021,'22 августа','Обсуждаем с Кирюхой, кто будет давать коллы.','27 августа','Тоха говорит, что уже написал Пате о замене.'],
      ['К сентябрю тройка',2021,'К сентябрю','Снова втроём. Geniusz, TOSHIK и Forever.']
    ],
    'mezhdu-matchami': [
      ['',2021,'Сентябрь','Учимся вместе выбирать маршрут и договариваться по ходу игры.']
    ],
    'algs-2021': [
      ['',2021,'Сентябрь','Отборы, заявки и споры за место в следующем раунде.'],
      ['На Katana Events',2021,'23 сентября','Пропускаем Katana Events. Кто-то не подтвердил готовность.'],
      ['25 сентября мы',2021,'25 сентября','Вторая квалификация ALGS. Последняя игра первого раунда.'],
      ['Мы выиграли карту',2021,'25 сентября','Выигрываем карту и проходим в четвертьфинал!'],
      ['Осенью и зимой',2021,'29 сентября','Кирюха предлагает играть GLL и ALGS без стрима.'],
      ['29 ноября',2021,'29 ноября','На Opera GX × VNM #4 играем основной тройкой.','24 декабря','С Кирюхой и 9Esh берём седьмое место на Damage Inc.']
    ],
    'pervye-prizovye': [
      ['',2022,'Январь','Пока получается совмещать игру с учёбой, хочу пробовать дальше.'],
      ['Говорили о компьютере',2022,'15 февраля','На VNM Circuit #4 мы с Тохой и Кирюхой набираем 11 очков.'],
      ['На Stakecube',2022,'Февраль','Stakecube. Первое место и наши первые 200 долларов на троих.'],
      ['После турнира мы',2022,'26 февраля','Спорим с WeakQ, стоило ли переигрывать турнир.'],
      ['Деньги ещё',2022,'1 марта','На VNM Circuit #5 вместо меня играет 9Esh.','4 марта','Пишу Кирюхе про призовые. Он отвечает «Ура».'],
      ['7 марта я',2022,'7 марта','Спрашиваю WeakQ, сколько ещё ждать выплату.']
    ],
    'ne-posledniy-vecher': [
      ['Весной менялось',2022,'18 марта','Обсуждаю, как дальше играть на ALGS и во что обойдётся переезд.'],
      ['29 марта',2022,'29 марта','Разбираемся с расписанием. Говорю, что следующий турнир пропущу.'],
      ['В том же разговоре',2022,'5 апреля','Тот самый разговор из пролога. Признаюсь Кирюхе, что давно играю через силу.'],
      ['После этого мы',2022,'Весна','Ещё несколько игр вместе. Дату последнего турнира я не помню.'],
      ['Рейтинг продолжался',2022,'Лето','Зову Кирюху в Apex.','Август','Теперь уже он предлагает вернуться.'],
      ['Одно из последних',2022,'Ноябрь','Даже нарезки по Apex больше не смотрю.','Декабрь','«ранкед?»'],
      ['По моей памяти',2023,'Весна','Тоха уходит в армию. До этого мы всё ещё играли рейтинг.'],
      ['С Кириллом я продолжаю',2024,'Новогодние выходные','Снова собираемся поиграть и сидим до утра.']
    ]
  };
  const rail=document.createElement('aside');
  rail.className='story-date';
  rail.setAttribute('aria-label','Хронология AID');
  document.querySelector('.reading-layout').append(rail);
  const markers=chapters.map(chapter=>{
    const paragraphs=[...chapter.querySelectorAll('p')];
    return (timeline[chapter.id] || []).flatMap(([start,year,...events])=>{
      const el=start ? paragraphs.find(p=>p.textContent.trim().startsWith(start)) : chapter;
      if(!el){ console.warn('Пропущена дата AID',start); return []; }
      return [{el,year,events}];
    });
  });
  const desktop=matchMedia('(min-width:1200px)');
  let current;
  function updateDate(index){
    if(!desktop.matches) return;
    const point=markers[index]?.findLast(({el})=>el.getBoundingClientRect().top<=innerHeight*.44);
    if(current===point) return;
    current=point;
    rail.replaceChildren();
    if(!point) return;
    const year=document.createElement('strong');
    year.textContent=point.year;
    rail.append(year);
    for(let i=0;i<point.events.length;i+=2){
      const label=document.createElement('span'),note=document.createElement('p');
      label.textContent=point.events[i];
      note.textContent=point.events[i+1];
      rail.append(label,note);
    }
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      rail.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
  }

  const layers = [...document.querySelectorAll('.scenery div')];
  // Frames from the team's highlights, independent of the clip cards.
  const breaks = {
    'ne-soshlis':['Через два дня, 16','ring'],
    'dva-vospominaniya':['Из этих скримов','wagons'],
    'mezhdu-matchami':['Мы начали вместе','routes'],
    'algs-2021':['25 сентября мы','final'],
    'pervye-prizovye':['Первое место досталось','win'],
    'ne-posledniy-vecher':['Рейтинг продолжался','quiet']
  };
  const cues=chapters.map(chapter=>{
    const cut=breaks[chapter.id];
    if(!cut) return null;
    return {el:[...chapter.querySelectorAll('p')].find(p=>p.textContent.startsWith(cut[0])),name:cut[1]};
  });
  let active='', requested='', layer=0, pending=false;
  async function changeScene(name){
    requested=name;
    if(name===active) return;
    const frame=new Image();
    frame.src='assets/scenes/'+name+'.webp';
    try { await frame.decode(); } catch { if(requested===name) requested=''; return; }
    if(requested!==name || active===name) return;
    active=name;
    layer=1-layer;
    layers[layer].style.backgroundImage='url("'+frame.src+'")';
    layers[layer].classList.add('on');
    layers[1-layer].classList.remove('on');
  }
  function showChapter() {
    pending=false;
    const line=innerHeight*.44;
    const index=chapters.findLastIndex(c=>c.getBoundingClientRect().top<=line);
    updateDate(index);
    const cue=cues[index];
    const name=cue?.el && cue.el.getBoundingClientRect().top<=line ? cue.name : chapters[Math.max(0,index)].id;
    if(name!==requested) changeScene(name);
  }
  function queue(){if(!pending){pending=true;requestAnimationFrame(showChapter)}}
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  showChapter();
})();
