'use strict';
const cases={
 chat:{app:'카카오톡',who:'서연',body:'그냥 네가 보고 싶어서',word:'보고',gone:'삭제된 메시지입니다.',before:'아직 안 자?',reply:'응, 무슨 일이야?',hint:'메시지가 지워졌어요. 알림에 뭐라고 떴었죠?'},
 dm:{app:'인스타그램 DM',who:'유진',body:'첫눈 오면 같이 걸을래?',word:'첫눈',gone:'',before:'밖에 봤어?',reply:'왜? 뭐가 있는데?',hint:'마지막 DM이 사라졌어요. 알림에서 본 단어가 기억나나요?'},
 plan:{app:'메시지',who:'지호',body:'퇴근하고 7시에 성수역 3번 출구에서 봐',word:'출구',gone:'',before:'오늘 저녁 괜찮아?',reply:'응! 어디서 볼까?',hint:'채팅 앱이 헷갈려요. 보관한 알림에서 몇 번 출구인지 찾아봐요.'}
};
const $=id=>document.getElementById(id);
const screenBox=$('screen'),next=$('next');
const buttons=[...document.querySelectorAll('[data-case]')];
const initial=new URLSearchParams(location.search).get('case');
let current=Object.hasOwn(cases,initial)?initial:'chat', phase=0;
const install=document.querySelector('.install');
const src=new URLSearchParams(location.search).get('src');
if(src==='ig'||src==='th')install.href=install.href.replace('allimlog_web','allimlog_'+src+'_trial');
function search(){
 const q=$('query').value.trim().normalize('NFC').toLowerCase();
 const matches=Object.values(cases).filter(c=>q&&(c.body+' '+c.who+' '+c.app).toLowerCase().includes(q));
 const list=$('matches');list.replaceChildren();
 for(const c of matches){
  const section=document.createElement('section'),tag=document.createElement('small'),body=document.createElement('p');
  tag.textContent=c.app+' · '+c.who+'  21:14';
  const at=c.body.indexOf(q);
  if(at>=0){
   const mark=document.createElement('mark');mark.textContent=c.body.slice(at,at+q.length);
   body.append(c.body.slice(0,at),mark,c.body.slice(at+q.length));
  }else body.textContent=c.body;
  section.append(tag,body);list.append(section);
 }
 $('count').textContent=!q?'예시 알림 3개에서 찾아보세요.':!matches.length?'일치하는 예시가 없어요. 아래 추천 단어를 눌러 보세요.':matches.includes(cases[current])?'찾았어요! 미리 보관해 둔 문장이에요.':matches.length+'건을 찾았어요.';
 if(matches.includes(cases[current])){
  const a=install.cloneNode(true);a.textContent='알림로그 무료로 받기 ↗';list.append(a);
 }
}
function draw(){
 const c=cases[current];
 for(const btn of buttons)btn.setAttribute('aria-pressed',String(btn.dataset.case===current));
 $('app').textContent=phase===2?'알림로그 검색':c.app;
 $('step').textContent=(phase+1)+' / 3';
 screenBox.className=phase===2?'results':'';
 if(phase===0){
  screenBox.innerHTML='<div class="clock">9:14</div><section class="notice"><b>'+c.who+'</b><small>지금</small><p>'+c.body+'</p></section><p class="saved">✓ 알림로그에 보관됨</p>';
  next.textContent=current==='plan'?'알림 닫아보기 →':'대화방 열어보기 →';
 }else if(phase===1){
  const content=current==='plan'?'<div class="clock">9:15</div><p class="saved">새로운 알림 없음</p>':'<div class="chat"><b>'+c.who+'</b><p>'+c.before+'</p><p class="own">'+c.reply+'</p>'+(c.gone?'<p class="gone">'+c.gone+'</p>':'')+'</div>';
  screenBox.innerHTML=content+'<p class="hint">'+c.hint+'</p>';
  next.textContent='보관한 알림에서 찾기 →';
 }else{
  screenBox.innerHTML='<label for="query">기억나는 단어를 입력하세요</label><input id="query" type="search" placeholder="예시 단어 검색" maxlength="40" autocomplete="off" spellcheck="false"><button id="suggest">‘'+c.word+'’ 검색하기</button><p id="count" role="status"></p><div id="matches"></div>';
  $('query').addEventListener('input',search);
  $('suggest').onclick=()=>{$('query').value=c.word;search()};
  search();$('query').focus({preventScroll:true});next.textContent='↻ 다시 체험하기';
 }
}
buttons.forEach(btn=>btn.onclick=()=>{current=btn.dataset.case;phase=0;draw()});
next.onclick=()=>{phase=(phase+1)%3;draw()};
draw();
