const movies=[
["Hera Pheri","Movie","Hasna hai",8.1,"3 dost, galat number, hasi ka dhamaka","YouTube",156,"Akshay, Paresh Rawal"],
["3 Idiots","Movie","Hasna hai",8.4,"College, dosti aur Rancho ka funda","Prime",170,"Aamir Khan"],
["KGF 2","Movie","Action chahiye",8.3,"Rocky bhai ka raj","Prime",168,"Yash"],
["John Wick 4","Movie","Action chahiye",7.7,"Ek aadmi vs puri duniya","Netflix",169,"Keanu Reeves"],
["Inception","Movie","Dimag ghumana hai",8.8,"Sapne ke andar sapna","Netflix",148,"Leonardo DiCaprio"],
["Drishyam","Movie","Dimag ghumana hai",8.2,"Family ko bachane ka perfect plan","Hotstar",163,"Ajay Devgn"],
["Taare Zameen Par","Movie","Rona hai",8.3,"Ek teacher, ek baccha","YouTube",165,"Aamir Khan"],
["ZNMD","Movie","Chill karna hai",8.2,"3 dost, Spain trip","Netflix",153,"Hrithik, Farhan"],
["Spy x Family","Anime","Hasna hai",8.4,"Jasoos papa, killer mummy, mind-reader beti","Crunchyroll",24,"Loid, Yor, Anya"],
["One Punch Man","Anime","Hasna hai",8.7,"Ek punch me khatam","Netflix",24,"Saitama"],
["Demon Slayer","Anime","Action chahiye",8.6,"Tanjiro apni behen ko bachane nikla","Netflix",24,"Tanjiro, Nezuko"],
["Jujutsu Kaisen","Anime","Action chahiye",8.5,"Shraap, ladai aur Gojo sensei","Crunchyroll",24,"Yuji, Gojo"],
["Death Note","Anime","Dimag ghumana hai",8.9,"Naam likho, aadmi mar jaye. L vs Light","Netflix",23,"Light, L"],
["Your Name","Anime","Rona hai",8.4,"Do ajnabi, body badal jati hai","Prime",106,"Taki, Mitsuha"],
["Frieren","Anime","Chill karna hai",8.9,"1000 saal ki elf, shanti bhari yatra","Crunchyroll",24,"Frieren"]
];
const perfumes=[
["Fogg Fresh",299,"Fresh","Garmi","Roz",6],["Wild Stone Edge",499,"Strong","Sardi","Party",8],
["Skinn Raw",999,"Fresh","Garmi","School",7],["Denver Hamilton",449,"Strong","Sardi","Roz",6],
["Engage Yang",349,"Meethi","Sardi","School",5],["Bellavita CEO Man",899,"Meethi","Sardi","Party",9],
["Skinn Nox",1799,"Strong","Sardi","Party",10],["Fascent Yolo",599,"Fresh","Garmi","Roz",6]
];
const watches=[
["Fastrack Reflex",1499,"Digital","Patla","Smartwatch"],["Noise ColorFit",1999,"Digital","Bada","Smartwatch"],
["Casio Vintage",2495,"Classy","Patla","Normal"],["Sonata Poze",899,"Classy","Patla","Normal"],
["Fastrack Trendies",1795,"Sporty","Bada","Normal"],["Timex Expedition",2995,"Sporty","Bada","Normal"],
["Titan Karishma",4495,"Classy","Bada","Normal"],["Fire-Boltt Ninja",1299,"Digital","Patla","Smartwatch"]
];
let store=JSON.parse(localStorage.getItem("pickforme")||'{"points":0,"watchlist":[],"watched":[],"perf":[],"watch":[],"diary":[],"moods":[],"chat":[],"name":"Dost","theme":"#e50914","light":false,"streak":1,"last":""}');
let today=new Date().toDateString();
if(store.last!==today){
  let y=new Date(Date.now()-864e5).toDateString();
  store.streak=(store.last===y)?store.streak+1:1;
  store.last=today;
}
function save(){localStorage.setItem("pickforme",JSON.stringify(store));render()}
function render(){
 points.innerText=store.points; level.innerText=Math.floor(store.points/50)+1;
 streak.innerText=store.streak; nameShow.innerText=store.name;
 document.documentElement.style.setProperty("--main",store.theme);
 document.body.classList.toggle("light",store.light);
 listBox.innerHTML=
 "<div class='item'>🎬 Watchlist: "+(store.watchlist.join(", ")||"Khali")+"</div>"+
 "<div class='item'>✅ Dekh liya: "+(store.watched.join(", ")||"Abhi kuch nahi")+"</div>"+
 "<div class='item'>🌸 Perfume: "+(store.perf.join(", ")||"Khali")+"</div>"+
 "<div class='item'>⌚ Watch: "+(store.watch.join(", ")||"Khali")+"</div>"+
 "<div class='item'>😊 Mood: "+(store.moods.join(", ")||"Khali")+"</div>"+
 "<div class='item'>📔 Diary: "+(store.diary.join(" | ")||"Khali")+"</div>";
 chatBox.innerHTML=store.chat.map(c=>"<div class='item'>"+c+"</div>").join("");
}
function saveName(){store.name=name.value||"Dost";save()}
function setTheme(){store.theme=theme.value;save()}
function toggleMode(){store.light=!store.light;save()}
function showTab(n,btn){
 document.querySelectorAll(".tab").forEach((t,i)=>t.classList.toggle("hide",i!==n));
 document.querySelectorAll(".tabs button").forEach(b=>b.classList.remove("active"));
 btn.classList.add("active");
}
function modeChange(){
 let m=pickMode.value;
 moodBox.classList.toggle("hide",m==="quiz");
 dostBox.classList.toggle("hide",m!=="dost");
 quizBox.classList.toggle("hide",m!=="quiz");
}
function movieCard(m){
 return `<div class="poster">${m[0]}</div><h2>${m[0]}</h2>
 <p>⭐ ${m[3]}/10 | ⏱ ${m[6]} min | 📺 ${m[5]}</p>
 <p>📖 ${m[4]}</p><p>🎭 Cast: ${m[7]}</p>
 <p><a target="_blank" href="https://www.youtube.com/results?search_query=${encodeURIComponent(m[0]+' trailer')}">▶️ Trailer dekho</a></p>
 <button class="big" onclick="addList('watchlist','${m[0]}')">➕ Watchlist</button>
 <button class="big ghost" onclick="addList('watched','${m[0]}')">✅ Dekh liya</button>
 <p><a target="_blank" href="https://wa.me/?text=${encodeURIComponent('Maine PickForMe se '+m[0]+' pick ki!')}">📲 WhatsApp share</a></p>`;
}
function pickMovie(){
 let mode=pickMode.value,moodVal=mood.value,typeVal=type.value,moods=[moodVal];
 if(mode==="quiz"){
   moodVal=q1.value==="Ladai"?"Action chahiye":"Hasna hai"; moods=[moodVal];
   typeVal=q2.value==="Series"?"Anime":"Movie";
 }
 if(mode==="dost")moods=[mood.value,dostMood.value];
 let opts=movies.filter(m=>m[1]===typeVal&&moods.includes(m[2])&&m[6]<=+time.value&&!store.watched.includes(m[0]));
 if(!opts.length){movieBox.innerHTML="<p>Kuch nahi mila. Time badhao ya mood badlo 😄</p>";return}
 let m=opts[Math.floor(Math.random()*opts.length)];
 movieBox.innerHTML=movieCard(m); store.points+=10; save();
}
function searchMovie(){
 let q=search.value.toLowerCase();
 if(!q){searchBox.innerHTML="";return}
 let r=movies.filter(m=>m[0].toLowerCase().includes(q));
 searchBox.innerHTML=r.length?r.map(m=>"<div class='item'><b>"+m[0]+"</b> ⭐"+m[3]+"<br><button class='mini' onclick=\"showMovie('"+m[0]+"')\">Dekho</button></div>").join(""):"<p>Nahi mili</p>";
}
function showMovie(n){movieBox.innerHTML=movieCard(movies.find(m=>m[0]===n))}
function trending(){
 let top=[...movies].sort((a,b)=>b[3]-a[3]).slice(0,5);
 movieBox.innerHTML="<h3>🔥 Trending Top 5</h3>"+top.map((m,i)=>"<div class='item'>"+(i+1)+". <b>"+m[0]+"</b> ⭐"+m[3]+"</div>").join("");
 store.points+=5;save();
}
function addList(k,n){if(!store[k].includes(n))store[k].push(n);store.points+=5;save();alert("Save ho gaya ✅")}
function pickPerfume(){
 let opts=perfumes.filter(p=>p[1]<=+pBudget.value&&p[2]===smell.value)
   .sort((a,b)=>((a[3]!==season.value)+(a[4]!==occasion.value))-((b[3]!==season.value)+(b[4]!==occasion.value)));
 perfumeBox.innerHTML=opts.length?opts.map(p=>
 `<div class="item"><b>${p[0]}</b> - Rs.${p[1]}<div class="small">${p[2]} | ${p[3]} | ${p[4]} ke liye | ${p[5]} ghante chalegi</div>
 <button class="mini" onclick="addList('perf','${p[0]}')">Collection me dalo</button></div>`).join("")
 :"<p>Nahi mila, budget badhao</p>";
 store.points+=10;save();
}
function comparePerfume(){
 let a=perfumes.find(p=>p[0]===pc1.value),b=perfumes.find(p=>p[0]===pc2.value);
 let win=(a[5]/a[1]>b[5]/b[1])?a:b;
 pcBox.innerHTML="<div class='item'><b>"+a[0]+"</b> Rs."+a[1]+", "+a[5]+" ghante<br><b>"+b[0]+"</b> Rs."+b[1]+", "+b[5]+" ghante<br>🏆 Value for money: <b>"+win[0]+"</b></div>";
}
function pickWatch(){
 let opts=watches.filter(w=>w[1]<=+wBudget.value&&w[2]===wStyle.value)
   .sort((a,b)=>((a[3]!==hand.value)+(a[4]!==wKind.value))-((b[3]!==hand.value)+(b[4]!==wKind.value)));
 watchBox.innerHTML=opts.length?opts.map(w=>
 `<div class="item"><b>${w[0]}</b> - Rs.${w[1]}<div class="small">${w[2]} | ${w[3]} haath | ${w[4]}</div>
 <button class="mini" onclick="addList('watch','${w[0]}')">Collection me dalo</button></div>`).join("")
 :"<p>Nahi mili, budget badhao</p>";
 store.points+=10;save();
}
function compareWatch(){
 let a=watches.find(w=>w[0]===wc1.value),b=watches.find(w=>w[0]===wc2.value);
 let win=a[1]<b[1]?a:b;
 wcBox.innerHTML="<div class='item'><b>"+a[0]+"</b> Rs."+a[1]+" "+a[4]+"<br><b>"+b[0]+"</b> Rs."+b[1]+" "+b[4]+"<br>🏆 Sasti aur sahi: <b>"+win[0]+"</b></div>";
}
function surprise(){
 let m=movies[Math.floor(Math.random()*movies.length)];
 let p=perfumes[Math.floor(Math.random()*perfumes.length)];
 let w=watches[Math.floor(Math.random()*watches.length)];
 surpriseBox.innerHTML="<div class='item'>🎬 Dekho: <b>"+m[0]+"</b><br>🌸 Lagao: <b>"+p[0]+"</b> Rs."+p[1]+"<br>⌚ Pehno: <b>"+w[0]+"</b> Rs."+w[1]+"</div>";
 store.points+=20;save();
}
function saveMood(){store.moods.push(todayMood.value);store.points+=5;save();alert("Mood save ho gaya 😊")}
function talk(){
 let msg=chat.value.trim();if(!msg)return;
 let m=msg.toLowerCase(),r;
 if(m.includes("bore"))r="Bore? Surprise dabao ya Trending dekho 🔥";
 else if(m.includes("movie")||m.includes("anime"))r="Movie tab me mood batao, abhi pick karta hu 🎬";
 else if(m.includes("perfume"))r="Perfume tab me budget aur khushboo chuno 🌸";
 else if(m.includes("watch")||m.includes("ghadi"))r="Watch tab me style chuno ⌚";
 else if(m.includes("gift"))r="Gift me perfume best rahega, 500 ke andar Wild Stone Edge 🌸";
 else if(m.includes("exam")||m.includes("tension")||m.includes("padhai"))r="Tension mat lo 💪 25 minute padho, 5 minute break, yahi trick hai";
 else if(m.includes("naruto"))r="Naruto legend hai 🍥 Luffy bhi kam nahi!";
 else if(m.includes("sad")||m.includes("dukhi"))r="Arre, mood theek karte hain. Hasna hai wala mood pick karo 😄";
 else if(m.includes("hi")||m.includes("hello"))r="Hello "+store.name+"! Aaj kya pick karu? 😄";
 else if(m.includes("naam"))r="Mera naam Dost hai, tumhara naam "+store.name+" hai 😄";
 else r=["Hmm interesting, aur batao","Sahi keh rahe ho 😄","Ye sochne wali baat hai","Ha ha, mast!"][Math.floor(Math.random()*4)];
 store.chat.push("<b>Tum:</b> "+msg+"<br><b>Dost:</b> "+r);
 if(store.chat.length>20)store.chat.shift();
 chat.value="";store.points+=2;save();
}
function saveDiary(){if(!diary.value)return;store.diary.push(diary.value);diary.value="";store.points+=5;save();alert("Diary save 📔")}
function shareApp(){window.open("https://wa.me/?text="+encodeURIComponent("Meri app PickForMe try karo: "+location.href))}
function clearAll(){if(confirm("Pakka sab saaf karu?")){localStorage.removeItem("pickforme");location.reload()}}
pc1.innerHTML=pc2.innerHTML=perfumes.map(p=>"<option>"+p[0]+"</option>").join("");
wc1.innerHTML=wc2.innerHTML=watches.map(w=>"<option>"+w[0]+"</option>").join("");
pc2.selectedIndex=1;wc2.selectedIndex=1;
name.value=store.name==="Dost"?"":store.name;
theme.value=store.theme;
save();
