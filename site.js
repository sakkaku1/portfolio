const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const img=(id,label)=>'<img src="media/'+id+'.webp" alt="'+label+'">'
const pic=(id,label)=>'<figure><button data-zoom="'+id+'" aria-label="放大 '+label+'">'+img(id,label)+'</button><figcaption>'+label+'　↗</figcaption></figure>'
const film=(id,title,cover=id)=>'<figure><video controls playsinline preload="metadata" poster="media/'+cover+'.webp" src="media/'+id+'.mp4" aria-label="'+title+'"></video><figcaption>'+title+'</figcaption></figure>'
const pair=(...parts)=>'<div class="pair">'+parts.join('')+'</div>'
const works=[
['music','错觉Mus1c','独立运营 · 说唱短视频','most','账号运营',
'一条海外现场，中文观众为什么会停下来？',
'我从新歌、现场和音乐人动态中选题，独立写文案、翻译中字、剪辑和发布。现场片里保留原声，把台上喊话和台下回应放在一起。竖屏接歌时，封面先交代曲名，字幕跟着人声走。',
'<div class="pair feature">'+film('nine','NINE VICIOUS 直播节选 · 11 月 30 日发布')+'<div><h3>从直播里挑出一句新闻</h3><p>前面说没有合作嘉宾，直播里又透露有一位。把这句改口放到开头，用双语字幕保留原话，标题交代新专辑的悬念。</p>'+pic('proof','视频号助手 · 11 月 30 日发布记录')+'<p><strong>7,213 次播放　360 爱心　66 分享</strong></p>'+pic('profile','在完整后台截图中查看这条视频')+'</div></div><h3>不同内容，不同剪法</h3>'+film('most','《Do The Most》· 错觉 Music 角标与双语字幕 / 24 秒')+pair(film('live','Rolling Loud · 现场喊话与观众反应 / 20 秒'),film('mix','《New Patek》接歌 · 竖屏剪辑 / 23 秒'))+
'<h3>播放、分享与关注，分别看</h3><p>《Gut Genug》单条播放 47.3 万，分享约 1.7 万。全年播放来源中，推荐约占 73%。复盘时，我先看哪条内容被推荐，再看分享与新增关注是否同时上升。</p>'+
pair(pic('logo','错觉 Music · 片头标识画面'),pic('posts','图文列表 · 封面与互动'),pic('trend','播放趋势 · 2025.12.07 至 2026.12.05'),pic('traffic','播放来源 · 推荐与分享')),
'视频号共 278 条视频，累计约 311 万播放、约 16 万爱心、4,288 粉丝。Threads 在 11 月 23 日至 12 月 22 日记录了 611,253 次观看，浏览人数为 383,925，互动 21,470，净增粉丝 78。'],
['off','OFF THE BLOCK','快闪主视觉 · 动态海报','cover','正式采用',
'怎么把街头说唱的阵容，放进三亚湾的一间咖啡店？',
'为 R.O.D COFFEE 曼彻斯特三亚湾店的「街区之外 · 三亚特兰大」快闪设计主视觉。我整理约 64 份素材，用 ChatGPT 将人物照片逐个转绘成插画，借助 Codex 处理素材，再把人物安排进店前街景。用可灵 AI 延展动态画面。',
pair(pic('cover','活动正式采用的主视觉'),film('off','动态海报 · 完整 20 秒','cover'))+pic('materials','人物、场景与动态素材目录'),
'静态海报正式投入快闪活动使用，另完成 20 秒动态版。'],
['ats','After the Set','DJ 竖屏剪辑工作台','desk','迭代中',
'一段连续的 DJ Set，怎样让手机观众看懂现在放到哪首歌？',
'我主导需求、画面布局和验收，与 AI 协作开发。把曲目排成传送带，当前曲放大，候播曲靠后。沿时间轴检查切歌点，再对照导出视频检查歌词和歌卡有没有抢位置。',
pair(film('belt','传送带歌卡 · 早期 V4 动效测试 / 3 秒'),pic('rail','V40 候选画面 · 当前曲与候播队列'))+pic('handoff','V40 候选验收 · 切歌前后的连续帧')+pic('desk','V40 候选工作台 · 左侧设置、竖屏画布、歌卡与底部时间轴')+pair(film('set','V40 实际导出 · 9∶16 / 原片 00:27–01:06'),pic('lyrics','歌词布局 · 验收截图')),
'已有 9∶16 导出样片，可见歌卡轮换和同步歌词。长场识曲、复杂重叠段以及不同版本歌词的自动对时仍需复核。'],
['skins','歌卡皮肤系统','视觉选款 · 组件试作','concept','概念与试作',
'歌名、封面和波形已经很挤，个性还能放在哪里？',
'我把视觉重心放在卡片边角。赤焰面具用红色护角包住封面，滴墨铆钉把墨滴留在底边。再看缩成候播卡时，装饰有没有遮住歌名。',
pic('concept','概念原稿 · 赤焰面具、滴墨铆钉、霸主安兹、圣诞雪枝、鸦片十字')+pair(pic('mask','赤焰面具 · 设计拆解'),pic('ink','滴墨铆钉 · 设计拆解'))+
'<h3>从选款到实际渲染</h3><p>第六个保留方向是链锯波奇，本页仅列选款记录。下方六款图鉴展示另一轮材质与装饰变体。</p>'+pic('album','六款变体 · 独立渲染图鉴')+pair(pic('ghoul','东京食尸鬼 · 九角色概念总图'),pic('kaneki','金木研 · V40 候选界面实测')),
'完成概念对比、变体渲染和金木研候选界面试作。九角色全套接入与导出一致性待验证。'],
['serato','Serato 主题皮肤','DJ 软件配色实验','after','本机实测',
'换掉大面积的默认灰色，怎样保留波形和曲库的层次？',
'我选定暮光紫方向，对照双碟面板、混音区和曲库交替行。下面保留两次真实运行画面，可切换查看。原版为空载，紫色版已载曲。',
'<div class="switch"><button aria-pressed="true">原版深灰</button><button aria-pressed="false">暮光紫</button></div><div id="compare">'+pic('before','原版深灰 · 空载')+'</div>',
'Windows 版 Serato DJ Pro 5.1.0.25 的独立副本已实测暮光紫，部分顶部工具栏仍为原色。其他版本兼容性待核验。'],
['beat','AI Beat Lab','FL Studio · 采样与编曲','studio','音乐实验',
'一段采样反复出现，怎么让主歌与 Hook 听起来有区别？',
'我和 AI 协作拆分采样、编排鼓组，再试听不同段落。《STATIC FM》把吉他和人声切片分轨，另写 808、底鼓、军鼓与踩镲。第 9 小节进入 Hook，第 25 小节转到主歌，可以对比两段低频落点。',
'<div class="sound"><strong>STATIC FM　/　179 BPM</strong><audio controls preload="metadata" src="media/beat.mp3"></audio>00:09 — 00:45　·　本地采样试听</div>'+pic('studio','FL Studio 分轨工作流 · OVERDRIVE 实验，图中可见 Fuse / Hook'),
'《STATIC FM》保留了 FLP 工程、分轨素材与 MP3 试听。采样涉及既有音乐，仅用于本地评审。']
]
const num=i=>'0'+(i+1)
$('#grid').innerHTML=works.map(([id,name,type,cover,status],i)=>'<a href="#'+id+'"><div class="thumb">'+img(cover,name)+'<span>'+num(i)+'</span></div><h3>'+name+' <span>↗</span></h3><p>'+type+'　/　'+status+'</p></a>').join('')
const reels=[['live','Rolling Loud 现场中字','live'],['off','OFF THE BLOCK 动态海报','cover'],['mix','New Patek 竖屏接歌','mix']]
let pos=0
$$('.arrows button').forEach((button,i)=>button.onclick=()=>{
 pos=(pos+(i?1:2))%3
 $('.photo').style.backgroundImage='url(media/'+reels[pos][2]+'.webp)'
 $('.photo').classList.toggle('color',!!pos)
 $('#play small').textContent=num(pos)+' / 03'
 $('#play strong').textContent=reels[pos][1]
})
const box=$('dialog')
function show(content){
 $('dialog div').innerHTML=content
 box.showModal()
 const v=$('dialog video')
 if(v)v.play().catch(()=>{})
}
$('#play').onclick=()=>show(film(...reels[pos]))
box.onclick=e=>{if(e.target.tagName==='IMG')e.target.classList.toggle('enlarged');if(e.target===box||e.target.closest('button'))box.close()}
box.onclose=()=>{$('dialog div').replaceChildren()}
document.addEventListener('play',e=>$$('video,audio').forEach(el=>{if(el!==e.target)el.pause()}),true)
function menu(on){$('nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on);$('#menu').textContent=on?'×':'☰'}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'))
document.onclick=e=>{
 const b=e.target.closest('[data-zoom]')
 if(b)show(img(b.dataset.zoom,b.querySelector('img').alt))
 if(e.target.closest('a'))menu(false)
}
function route(){
 const hash=location.hash.slice(1),i=works.findIndex(w=>w[0]===hash),detail=i>=0
 if(box.open)box.close()
 menu(false)
 $('#home').hidden=detail
 const page=$('#case')
 page.hidden=!detail
 page.replaceChildren()
 document.title=(detail?works[i][1]+' · ':'')+'和楚韩 — 新媒体运营作品集'
 if(!detail){document.getElementById(hash||'home')?.scrollIntoView();return}
 const [id,name,type,cover,status,q,role,media,result]=works[i],next=works[(i+1)%6]
 page.innerHTML='<section class="wrap detail"><a href="#work">← 精选作品</a><div class="kicker">'+num(i)+' / 06　　 '+type+'　 ·　'+status+'</div><h1>'+name+'</h1><h2>'+q+'</h2><p>'+role+'</p>'+media+'<div class="result"><h3>项目结果</h3><p>'+result+'</p></div><div class="end"><a href="#work">全部作品</a><a href="#'+next[0]+'">下一项　'+next[1]+' →</a></div></section>'
 $$('.switch button').forEach((b,n)=>b.onclick=()=>{
 $$('.switch button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 $('#compare').innerHTML=n?pic('after','暮光紫 · 已载曲'):pic('before','原版深灰 · 空载')
 })
 scrollTo(0,0)
}
addEventListener('hashchange',route)
history.scrollRestoration='manual'
route()
