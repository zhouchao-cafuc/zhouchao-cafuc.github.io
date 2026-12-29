'use strict';
const translations=[
'面向城市多无人机协同配送的自适应多目标蚁群优化算法',
'QA2FDet 无人机可见光与热红外微小行人检测的质量感知自适应对齐融合网络',
'空铁联运电磁兼容性评估——电气化铁路受电弓电弧对航向信标信号的干扰',
'磁悬浮电弧放电干扰与 VDB 信号的电磁兼容性研究',
'高强度辐射场下机载导航设备机箱的屏蔽效能研究',
'自贡机场有人机与无人机融合运行的碰撞风险研究',
'基于改进遗传算法的多无人机协同任务分配方法',
'基于无人机与有人机事件建模的融合运行侧向安全间隔研究',
'基于四架无人机到达时差与频差的民航无线电干扰源定位方法',
'中大型支线物流无人机驾驶员操控能力研究'
];
const patents=[
[2026,'CN121799634B','一种具备主动触发机制的eVTOL飞行器降落伞安全系统','An eVTOL parachute safety system with active triggering'],
[2025,'CN119131364B','一种基于无监督对抗学习的无人机小目标检测方法','Small object detection for UAVs using unsupervised adversarial learning'],
[2023,'CN116382352B','无人机绕行禁飞区航迹规划方法','UAV route planning around no-fly zones'],
[2020,'CN210143069U','一种空中无线电监测系统','An airborne radio monitoring system'],
[2019,'CN208921105U','一种基于无人机的高度测量装置','A UAV-based height measurement device']
];
const teaching=[
[2022,'微机原理与应用','Microcomputer Principles and Applications','课程负责人 · 四川省一流本科课程（线上线下混合式）','Course lead · Sichuan First-Class Undergraduate Course, blended learning','https://www.xcc.edu.cn/jwc/jxyjyzljs/kcjs7/688368/2023051118043575418.pdf#page=21'],
[2016,'民用无人机驾驶员训练手册与训练大纲','Civil UAV Pilot Training Manual and Syllabus','周超、刘长华共同编制 · 中国民用航空飞行学院','Training materials prepared by Chao Zhou and Changhua Liu at CAFUC','https://www.cafuc.edu.cn/info/1127/42466.htm']
];
const talks=[
[2026,'民用无人机低空飞行与运行安全','Low-altitude flight and operational safety of civil UAVs','第九届中国航空科学技术大会 · 低空与气象论坛（会议议程）','9th China Aeronautical Science and Technology Conference (program)','https://cam.cafuc.edu.cn/info/1141/4140.htm'],
[2026,'因地制宜探索应用场景助推低空经济高质量发展','Developing low-altitude aviation through locally tailored applications','赣东学院 · 第三十六期才子大讲堂（讲座公告）','Gandong University · Caizi Lecture Series, No. 36 (announcement)','https://kjc.gdc.edu.cn/2026/0525/c1307a9700/page.htm'],
[2024,'加快新技人才培养探索助推低空经济高质量发展','Training skilled professionals for the low-altitude economy','第八届世界无人机大会','8th World Drone Congress','https://caeee.cafuc.edu.cn/info/1010/2179.htm'],
[2023,'低空空域无人机有人机混合运行探索与实践','Integrating unmanned and crewed aircraft in low-altitude airspace','世界无人机大会 · 运输机场无人机安全应用与防范治理创新技术论坛','World Drone Congress · UAV safety at transport airports','https://caeee.cafuc.edu.cn/info/1029/1732.htm']
];
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
let en=false,category=0,expanded=false;
const lang=(cn,eng)=>en?eng:cn;
const bilingual=all('[data-en]').map(el=>[el,el.textContent]);
const links=all('#nav a');
const menu=$('#menu'),nav=$('#nav'),more=$('#more');
const buttons=all('.switch button');
function render(){
 const data=[papers,patents,teaching,talks][category];
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(category===i)));
 more.hidden=data.length<=5;
 more.setAttribute('aria-expanded',String(expanded));
 $('#more span').textContent=expanded?lang('收起论文','Show fewer'):lang('查看全部 '+data.length+' 篇代表论文','Show all '+data.length+' selected papers');
 const entries=data.slice(0,expanded?data.length:5).map((r,i)=>{
   const link=document.createElement('a');
   link.target='_blank';link.rel='noopener noreferrer';link.className='entry';
   let title,meta,url,year,journal='',sub='',label=lang('来源','Source');
   if(category===0){
     title=lang(translations[i],r.title);year=r.year;sub=lang(r.title,'');journal=r.journal;
     meta=r.authors;url='https://doi.org/'+r.doi;label='DOI';
   }else if(category===1){
     year=r[0];title=lang(r[2],r[3]);url='https://patents.google.com/patent/'+r[1]+lang('/zh','/en');
     const kind=r[1].endsWith('B')?lang('发明专利','Invention patent'):lang('实用新型专利','Utility model');
     meta=kind+' · '+r[1]+lang(' · 共同发明人周超',' · Co-inventor Chao Zhou');
   }else{year=r[0];title=lang(r[1],r[2]);meta=lang(r[3],r[4]);url=r[5]}
   link.href=url;
   link.innerHTML='<span class="year"></span><div><h3></h3><p class="title-en" lang="en"></p><div class="meta"></div><span class="journal"></span></div><span class="external"><svg><use href="#i-arrow"/></svg></span>';
   const put=(key,value)=>{const el=link.querySelector(key);el.textContent=value;el.hidden=!value};
   put('.year',year);put('h3',title);put('.title-en',sub);put('.journal',journal);
   const m=link.querySelector('.meta');
   if(category===0){
    const [before,after]=meta.split('Chao Zhou');const bold=document.createElement('b');bold.textContent='Chao Zhou';m.append(before,bold,after||'');
   }else m.textContent=meta;
   link.querySelector('.external').prepend(label);
   return link;
 });
 $('#list').replaceChildren(...entries);
}
buttons.forEach((b,i)=>b.onclick=()=>{category=i;expanded=false;render()});
more.onclick=()=>{expanded=!expanded;render();if(!expanded)$('#works').scrollIntoView()};
function setMenu(open){menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});
function setLang(){
 document.documentElement.lang=lang('zh-CN','en');
 document.title=lang('周超教授 | 中国民用航空飞行学院','Prof. Chao Zhou | Civil Aviation Flight University of China');
 bilingual.forEach(([el,cn])=>el.textContent=lang(cn,el.dataset.en));
 menu.setAttribute('aria-label',lang('导航菜单','Navigation menu'));
 $('#copy').setAttribute('aria-label',lang('复制邮箱','Copy email address'));
 $('[role=status]').textContent='';render();markSection();
}
$('#language').onclick=()=>{
 const anchor=links.find(l=>l.classList.contains('active'));
 const section=document.querySelector(anchor.hash),y=section.getBoundingClientRect().top;
 en=!en;setLang();
 if(anchor.hash!=='#home')window.scrollBy({top:section.getBoundingClientRect().top-y,behavior:'instant'});
 try{localStorage.setItem('zhou-language',en?'en':'zh')}catch{}
};
let timer;
$('#copy').onclick=async()=>{
 const status=$('[role=status]'),mail=$('.address a').textContent;
 try{await navigator.clipboard.writeText(mail);status.textContent=lang('已复制','Copied')}
 catch{
   const sel=window.getSelection();sel.selectAllChildren($('.address a'));
   if(document.execCommand('copy')){sel.removeAllRanges();status.textContent=lang('已复制','Copied')}
   else status.textContent=lang('请复制选中的邮箱','Copy the selected text');
 }
 clearTimeout(timer);timer=setTimeout(()=>status.textContent='',3000);
};
function markSection(){
 let current=links[0];
 for(const link of links)if(document.querySelector(link.hash).getBoundingClientRect().top<=$('header').offsetHeight+50)current=link;
 if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-3)current=location.hash==='#honors'&&$('#honors').getBoundingClientRect().top>0?links.find(l=>l.hash==='#honors'):links.find(l=>l.hash==='#contact');
 for(const link of links){link.classList.toggle('active',link===current);if(link===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')}
}
addEventListener('hashchange',markSection);addEventListener('scroll',markSection,{passive:true});addEventListener('resize',markSection);
try{en=localStorage.getItem('zhou-language')==='en'}catch{}
setLang();
