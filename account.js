// ====== الإعدادات القابلة للتعديل ======
const CONFIG = {
  pricePerNovel: 250,        // سعر الرواية الكاملة بالأوقية الجديدة
  pricePerChapter: 50,       // سعر الفصل الواحد (سنحدده لاحقاً)
  freeChapters: 1,           // عدد الفصول المجانية
  paymentNumber: "31149908", // الرقم المشترك في كل التطبيقات
  discount: 0,               // نسبة الخصم بالمئة (مثلاً 20 لخصم 20%)
  banks: [
    { name: "بنكيلي", color: "#1e7f5c" },
    { name: "مصرفي", color: "#1d4f91" },
    { name: "سداد", color: "#c0392b" },
    { name: "بيم بانك", color: "#d35400" },
    { name: "كليك أمانتي", color: "#8e44ad" },
    { name: "مشيلي", color: "#16a085" },
    { name: "غزة باي", color: "#2c3e50" }
  ]
};

function finalPrice(base) {
  return Math.round(base * (1 - CONFIG.discount / 100));
}

// ====== الحالة المحفوظة على جهاز القارئ مؤقتاً ======
function getLS(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch (e) { return fallback; }
}
function setLS(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

function getLists() {
  return getLS("lists", { fav: [], later: [], bought: [] });
}
function toggleList(listName, id) {
  const lists = getLists();
  const arr = lists[listName];
  const i = arr.indexOf(id);
  if (i >= 0) arr.splice(i, 1); else arr.push(id);
  setLS("lists", lists);
  return lists;
}

// ====== نافذة الدفع بالتحويل ======
function openPayment(novel) {
  const price = finalPrice(CONFIG.pricePerNovel);
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.innerHTML = `
    <div class="modal-box pay-box">
      <button class="modal-close" aria-label="إغلاق">×</button>
      <h3>شراء رواية: ${novel.title}</h3>
      <p>السعر: <strong>${price} أوقية</strong></p>
      <p>حوّلي المبلغ إلى أحد التطبيقات على الرقم:</p>
      <p class="pay-num">${CONFIG.paymentNumber}</p>
      <div class="banks">
        ${CONFIG.banks.map(b => `<span class="bank" style="background:${b.color}">${b.name.charAt(0)}</span><span class="bank-name">${b.name}</span>`).join("")}
      </div>
      <label>رقم العملية<input type="text" class="op-id" placeholder="رقم العملية"></label>
      <label>إثبات الدفع (صورة)<input type="file" accept="image/*" class="proof"></label>
      <button class="modal-btn send-order">إرسال الطلب</button>
      <p class="order-msg"></p>
    </div>`;
  document.body.appendChild(modal);

  modal.querySelector(".modal-close").onclick = () => modal.remove();
  modal.querySelector(".send-order").onclick = () => {
    const op = modal.querySelector(".op-id").value.trim();
    if (!op) { modal.querySelector(".order-msg").textContent = "أدخلي رقم العملية أولاً."; return; }
    const orders = getLS("orders", []);
    orders.push({ novelId: novel.id, price, opId: op, status: "قيد المراجعة", date: Date.now() });
    setLS("orders", orders);
    modal.querySelector(".order-msg").textContent = "تم إرسال الطلب، سيُفتح بعد التأكد من الدفع.";
  };
}

// ====== إضافة الأزرار إلى كل بطاقة رواية ======
function addActions() {
  document.querySelectorAll(".book").forEach(card => {
    if (card.querySelector(".actions")) return;
    const id = card.querySelector("a[data-id]").dataset.id;
    const lists = getLists();
    const box = document.createElement("div");
    box.className = "actions";
    box.innerHTML = `
      <button class="act" data-list="fav" data-id="${id}">${lists.fav.includes(id) ? "♥ في المفضلة" : "♡ مفضلة"}</button>
      <button class="act" data-list="later" data-id="${id}">${lists.later.includes(id) ? "✓ سأشتريها" : "+ سأشتريها لاحقاً"}</button>
      <button class="act buy" data-id="${id}">اشترِ بـ ${finalPrice(CONFIG.pricePerNovel)} أوقية</button>`;
    card.appendChild(box);
  });
}

document.addEventListener("click", e => {
  const actBtn = e.target.closest(".act");
  if (actBtn && actBtn.dataset.list) {
    toggleList(actBtn.dataset.list, actBtn.dataset.id);
    document.querySelectorAll(".actions").forEach(a => a.remove());
    addActions();
    return;
  }
  const buy = e.target.closest(".buy");
  if (buy) {
    const novel = window.novels.find(n => n.id === buy.dataset.id);
    if (novel) openPayment(novel);
  }
});

// ننتظر ظهور البطاقات من script.js
setTimeout(addActions, 300);