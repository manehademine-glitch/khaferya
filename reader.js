const NOVELS = [
  { id: "novel-1", title: "قرار" },
  { id: "novel-2", title: "ما لا يمس الوضوء" },
  { id: "novel-3", title: "نبض بلا صوت" }
];

function getLS(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch (e) { return fallback; }
}
function setLS(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

function renderList(ul, ids, emptyText) {
  ul.innerHTML = "";
  if (!ids.length) {
    const li = document.createElement("li");
    li.className = "muted";
    li.textContent = emptyText;
    ul.appendChild(li);
    return;
  }
  ids.forEach(id => {
    const novel = NOVELS.find(n => n.id === id);
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "index.html";
    a.textContent = novel ? novel.title : id;
    li.appendChild(a);
    ul.appendChild(li);
  });
}

const lists = getLS("lists", { fav: [], later: [], bought: [] });
renderList(document.getElementById("listBought"), lists.bought, "لا توجد روايات مشتراة بعد");
renderList(document.getElementById("listFav"), lists.fav, "لا توجد روايات في المفضلة");
renderList(document.getElementById("listLater"), lists.later, "قائمتكِ فارغة");

const profile = getLS("profile", { nick: "" });
const nickInput = document.getElementById("nickInput");
const nameEl = document.getElementById("readerName");
const avatarEl = document.getElementById("readerAvatar");

function showProfile(nick) {
  nameEl.textContent = nick || "القارئ";
  avatarEl.textContent = nick ? nick.charAt(0) : "؟";
  nickInput.value = nick || "";
}
showProfile(profile.nick);

document.getElementById("saveNick").addEventListener("click", () => {
  const nick = nickInput.value.trim();
  if (!nick) {
    document.getElementById("nickMsg").textContent = "اكتبي اسماً مستعاراً أولاً.";
    return;
  }
  setLS("profile", { nick });
  showProfile(nick);
  document.getElementById("nickMsg").textContent = "تم حفظ الاسم ✓";
});
