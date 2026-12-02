// Dish card used by Home, Menu and Offers
function card(i) {
  return `<article class="card"><div class="tile" style="--h:${i.h}">${i.o ? `<span class="tag">Save ${Math.round((1 - i.p / i.o) * 100)}%</span>` : ""}${i.e}</div><div class="cb"><h3>${esc(i.n)}</h3><span class="st" aria-label="${i.r} stars">${stars(i.r)} <small>${i.r}</small></span><p>${esc(i.d)}</p><div class="pr"><span><b>${$$(i.p)}</b>${i.o ? `<s>${$$(i.o)}</s>` : ""}</span><button class="btn sm" data-a="add" data-id="${i.id}">Add to cart</button></div></div></article>`;
}
