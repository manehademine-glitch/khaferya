 const novels = [
{
id: "novel-1",
title:" رواية قرار",
description:"وصف قصير يشد القارئ ويعرفه بأجواء الرواية وشخصياتها دون أن يكشف النهاية",
rating: 4.5,
cover: "images/cover1.jpg",
link: "novel1.html"
},
{
    id: "novel-2",
title:" رواية الماء الذي لا يبرد",
description:" وصف قصير آخر لرواية مختلفة، سطران أو ثلاثة يكفيان.",
rating: 4,
cover: "images/cover2.jpg",
link: "novel2.html"
},
{
id: "novel-3",
title:"رواية نبض بلا صوت",
description:"يمكن إضافة أي عدد من الروايات وتعديله في أي وقت",
rating: 5,
cover: "images/cover3.jpg",
link: "novel3.html"
}
];
const container = document.getElementById("books");

function stars(rating) {
 let out ="";
for (let i = 1; i <= 5; i++ ) {
const fill = Math.max(0, Math.min(1, rating - (i - 1))) * 100;
out += `<span class="star" style="--fill:${fill}%">★</span;>`;
}
return out;
}
 function wasStarted(id) {
try { return localStorage.getItem("started-" + id) === "1"; }
catch (e) { return false; }
}
function markStarted(id){
 try { localStorage.setItem("started-" + id, "1"); } catch (e){}
}
novels.forEach(n => {
const started = wasStarted(n.id);
const article = document.createElement("article");
article.className = "book";
article.innerHTML = `
<a class="cover" href="${n.link}" data-id="${n.id}" aria-label="${n.title}">
<img src="${n.cover}" alt=غلاف رواية${n.title}">
<span class="cover-fallback">${n.title}</span>
<a/>
<h3>${n.title}</h3>
<div class="rating" aria-label=" التقييم${n.rating} 5من">
 ${stars(n.rating)}<span class="rating-num">${n.rating}</span>
<div/>
<p class="desc">${n.description}</p>
<a class="btn" href="${n.link}" data-id="${n.id}">${started ?"ابدأ القراءة":"أكمل القراءة"}</a>
;`
container.appendChild(article);

const img = article.querySelector("img");
img.addEventListener("error", () => article.querySelector(".cover").classList.add("no-img"));
});
container.addEventListener("click", e => { 
const link = e.target.closest("a[data-id]");
if (link) markStarted(link.dataset.id);
});
const search = document.getElementById("search");
search.addEventListener("input", () => { 
    const q = search.value.trim();
    document.querySelectorALL(".book").forEach(b => {
        b.style.display = b.querySelector("h3").textContent.includrs(q) ? "" : "none";
        });
    });