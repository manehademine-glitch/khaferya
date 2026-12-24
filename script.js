window.novels = [
  {
    id: "novel-1",
    title: "قرار",
    genre: "دراما اجتماعية، الحياة اليومية",
    ageRating: "+15",
    description: "أحياناً، لا يحتاج القدر إلى أكثر من قرار واحد ليغيّر حياة الجميع.",
    teaser: "في تفاصيل الحياة اليومية، نمرّ بمواقف نظنها عابرة، ونواجه اختيارات نعتقد أنها تخصّنا وحدنا. لكن ماذا لو كان لقرارك أثر في حياة شخص آخر؟ وماذا لو كانت لحظة واحدة كافية لتغيّر كل شيء، وتفتح أبواباً لم تكن تتوقعها؟ «قرار» رواية درامية تأخذك إلى قلب الحياة كما نعيشها، بمواقفها، ومشاعرها، وأسرارها، وقرارات قد تبدو بسيطة، لكنها تحمل في داخلها ما لا يمكن تصوره.",
    rating: 4.5,
    cover: "images/cover1.jpg",
    link: "novel1.html"
  },
  {
    id: "novel-2",
    title: "ما لا يمس الوضوء",
    genre: "رعب، دراما، رومانسية، ما وراء الطبيعة",
    ageRating: "+18",
    description: "ماذا لو كان الصوت الذي تجاهلته آخر ما ستسمعه في حياتك؟",
    teaser: "كم مرة سمعت صوتاً يناديك من آخر الزقاق، أو شعرت أن أحداً ينادي اسمك رغم أنك وحدك؟ وكم مرة تجاهلت ذلك، وأقنعت نفسك بأنه مجرد خيال، أو أثر من أفلام الرعب التي شاهدتها؟ لكن ماذا لو لم يكن كل ما نسمعه وهماً؟ وماذا لو كان وراء تلك الأصوات عالم لا نراه، وأبواب لا ينبغي أن تُترك مفتوحة؟ في رواية «ما لا يمس الوضوء»، يتشابك الرعب مع تفاصيل الحياة اليومية، ويُكشف جانب من عالم السحر يتجاوز كل ما اعتقدنا أننا نعرفه عنه. بين الغفلة والتحصين، وبين الحب والخوف، تبدأ حكاية قد تجعلك تعيد التفكير في كل صوت تسمعه حين تكون وحدك. بعض الأصوات يمكن تجاهلها... لكن ماذا لو كان الالتفات إليها هو الخطأ الذي لن تستطيع العودة منه؟",
    rating: 4,
    cover: "images/cover2.jpg",
    link: "novel2.html"
  },
  {
    id: "novel-3",
    title: "نبض بلا صوت",
    genre: "خيال، كوميديا رومانسية",
    ageRating: "+15",
    description: "بعض الحكايات لا تبدأ بالحب... بل بالفوضى التي تسبقه!",
    teaser: "ماذا يحدث حين تتشابك المشاعر مع مواقف لا تخلو من الطرافة، وتصبح الحياة سلسلة من المفاجآت التي لم يحسب لها أحد حساباً؟ في عالم مريم ومحمد، لا تسير الأمور دائماً كما ينبغي، ولا تكون المشاعر سهلة التعبير، ولا تخلو اللحظات الصعبة من مواقف قد تنتزع منك ضحكة رغم كل شيء. حكاية خيالية رومانسية كوميدية، تأخذك بين المشاعر والمفاجآت والضحكات، لتكتشف أن بعض القصص لا تحتاج إلى صوت مرتفع كي تترك أثراً عميقاً.",
    rating: 5,
    cover: "images/cover3.jpg",
    link: "novel3.html"
  }
];

const container = document.getElementById("books");

function stars(rating) {
  let out = "";
  for (let i = 1; i <= 5; i++) {
    const fill = Math.max(0, Math.min(1, rating - (i - 1))) * 100;
    out += `<span class="star" style="--fill:${fill}%">★</span>`;
  }
  return out;
}

function wasStarted(id) {
  try { return localStorage.getItem("started-" + id) === "1"; }
  catch (e) { return false; }
}

function markStarted(id) {
  try { localStorage.setItem("started-" + id, "1"); } catch (e) {}
}

novels.forEach(n => {
  const started = wasStarted(n.id);
  const article = document.createElement("article");
  article.className = "book";
  article.innerHTML = `
    <a class="cover" href="${n.link}" data-id="${n.id}" aria-label="${n.title}">
      <img src="${n.cover}" alt="غلاف رواية ${n.title}">
      <span class="cover-fallback">${n.title}</span>
    </a>
    <h3>${n.title}</h3>
    <div class="meta">
      <span class="genre">${n.genre}</span>
      <span class="age">${n.ageRating}</span>
    </div>
    <div class="rating" aria-label="التقييم ${n.rating} من 5">
      ${stars(n.rating)}<span class="rating-num">${n.rating}</span>
    </div>
    <p class="desc">${n.description}</p>
    <p class="teaser">${n.teaser}</p>
    <a class="btn" href="${n.link}" data-id="${n.id}">${started ? "أكمل القراءة" : "ابدأ القراءة"}</a>
  `;
  container.appendChild(article);

  const img = article.querySelector("img");
  img.addEventListener("error", () => article.querySelector(".cover").classList.add("no-img"));
window.novels = novels;
});