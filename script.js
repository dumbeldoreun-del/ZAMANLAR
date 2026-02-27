const text = document.getElementById("text");
const title = document.getElementById("title");
const next = document.getElementById("next");
const bg = document.getElementById("bg");
const music = document.getElementById("music");

let musicStarted = false;
let step = 0;

const scenes = [

{
title:"Tarih: 14 Şubat 2033",
bg:null,
text:`Eğer bunu okuyorsan…
plan işe yaramış demek.

Şu an muhtemelen uykulu uykulu,
kaşlarını hafif dikip ekrana bakıyorsun.

Garip gelecek ama…
sana geçmişten değil, gelecekten yazıyorum.`
},

{
title:"2025",
bg:"fb1.jpg",
text:`Metrodaydık…
kalabalık, gürültü, herkes bir yere yetişiyordu.

Ama ben hiçbir yere yetişmiyordum.

Çünkü ilk defa biriyleyken acelem yoktu.

Gülerken gözlerini kısman var ya…
işte o gün bir şey başladı.`
},

{
title:"Araba",
bg:"fb2.jpg",
text:`Arabadaydık.
Geceydi.

Sen gülmemek için elinle ağzını kapatıyordun.

Ve yine bana “yaaaa şapşik” deyişin…

Ben anıları değil…
seni biriktiriyordum.`
},

{
title:"Bizim Yer",
bg:"fb3.jpg",
text:`Burası sonradan bizim yerimiz oldu.

Mutlu olduğum için yanında değildim.
Yanında olduğum için mutluydum.

Bir gün buraya tek gelmekten korktum.`
},

{
title:"3 Ay Sonra",
bg:"fb4.jpg",
text:`3 ay boyunca seni hiç görememiştim.

Başını öne eğdin…
Gülmemek için yüzünü sakladın.

Özlemek mesafe değilmiş.
Sensizlikmiş.`
},

{
title:"Zaman Sapması",
bg:"future.png",
text:`Zaman koordinatları hatalı…

Belki de bazı gelecekler,
sadece istemekle başlar.`
},

{
title:"Tarih: 14 Şubat 2033",
bg:null,
text:`canımın içi güzelim her şeyim hayatımın anlamı

şimdi biliyosun beni
aklımda ne varsa dilimede yansıtırım

mesela sana aşık olmam
ve seni benden bile daha çok sevmem
hatta söylemesemiydim diye düşündüğüm tek bir anım yok

senin o gülüşün
kokun
sen yanımda olmasanda hala burnumun direğinde sızlar durur bitanem

sarılırım üstümü koklarım
bi bakıyorum sen kokuyosun

uyuyunca bile üstümü koklayıp
yani senin kokunu koklayıp
misss gibi uyku çekiyorum bitanem

yanımda uyuyunca
sen olunca seni koklayıp öpcem tabi orası başkaaa :):)

sen benim herşeyimsin dediğim gibi bi zamanlar basketbol vardı oynadığımda her şeyi unutuyodum şimdi de sen varsın senle olduğumda her şeyi unutuyorum ben tabi SEN NİSAM HARİÇ

I LOVE YOUU SO MUCHH MUCHH MUCHH MUCHHHHHHH

iyi ki sen nisam

SENİ KENDİNDEN ÇOK SEVEN VE DÜŞÜNEN
CEMAL`
}

];

function loadScene(){
let s = scenes[step];
title.innerText = s.title;
text.innerText = s.text;

if(s.bg){
bg.style.backgroundImage = `url(${s.bg})`;
}else{
bg.style.backgroundImage = "none";
}
}

next.onclick = ()=>{

step++;

if(step === scenes.length - 1 && !musicStarted){
music.volume = 0;
music.currentTime = 0;
music.play();
musicStarted = true;

let vol = 0;
let fade = setInterval(()=>{
vol += 0.02;
music.volume = vol;
if(vol >= 0.6) clearInterval(fade);
},200);
}

if(step >= scenes.length) step = 0;

loadScene();
}

loadScene();