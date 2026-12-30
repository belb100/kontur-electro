"use strict";
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const icon = (k) => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${icons[k]}</svg>`;
const rub = (v) => v.toLocaleString("ru-RU") + " ₽";
const options = (list) => list.map((x) => `<option>${x}</option>`).join("");
const photo = (name, alt) => `<img loading="lazy" src="${name}" alt="${alt}">`;
const { demo, brand, services, projects, prices, reviews, sections, seo } = site;
const tel = site.phone.replace(/[^+0-9]/g, "");
const enabled = (id) =>
  sections[id] !== false &&
  (!Array.isArray(site[id]) || site[id].length > 0) &&
  (id !== "portfolio" || projects.length) &&
  (id !== "prices" || Object.keys(prices).length);
const link = (id, text, cls = "") => (enabled(id) ? `<a href="#${id}" class="${cls}">${text}</a>` : "");
const logo = link("top", '<img src="mark.svg" alt="">' + brand, "brand");
const nav = Object.entries({
  about: "О мастере",
  services: "Услуги",
  portfolio: "Работы",
  prices: "Цены",
  reviews: "Отзывы",
  contacts: "Контакты",
})
  .map(([id, t]) => link(id, t))
  .join("");
const contact = (url, t) =>
  url ? (demo ? `<button data-demo>${t}</button>` : `<a href="${url}">${t}</a>`) : "";
const phone = site.phone ? contact("tel:" + tel, site.phone) : "";
const email = site.email ? contact("mailto:" + site.email, site.email) : "";
const small = (t) => `<div class="eyebrow">${t}</div>`;
const arrows = (id) =>
  `<div class="arrows" id="${id}"><button aria-label="Назад">${icon("arrow-left")}</button><span></span><button aria-label="Вперёд">${icon("arrow-right")}</button></div>`;
const label = demo ? " · Пример" : "";
const pad = (n) => String(n).padStart(2, "0");
const row = (text, content, ico = "") =>
  `<div class="row"><button aria-expanded="false">${ico}${text}${icon("plus")}</button><div class="fold" inert><div>${content}</div></div></div>`;
const stats = site.stats
  .map(
    ([n, t, s = "", p = ""]) =>
      `<div><strong>${p}<span data-count="${n}">${n}</span>${s}</strong>${t}</div>`,
  )
  .join("");
const title = [seo.title, site.city, brand].join(" — ");
document.title = title;
$("meta[name=description]").content = seo.description;
$('meta[property="og:title"]').content = title;
$("header").innerHTML =
  (demo ? '<div class="notice">Демоверсия · Все данные, фото и отзывы — примеры</div>' : "") +
  `<div class="wrap bar">${logo}<nav id="menu">${nav}<div class="mobile">${site.city} · ${phone}</div></nav><div class="call"><div class="number">${phone}<small>${site.city}</small></div>${link("contacts", "Связаться " + icon("arrow-up-right"), "btn outline")}</div><button id="burger" aria-controls="menu" aria-expanded="false" aria-label="Меню">${icon("menu")}</button></div>`;
const slides = site.slides;
const hero = `<section class="hero dark"><div class="back" aria-hidden="true">${slides.map(([img, alt], i) => `<img class="${i ? "" : "active"}" src="${img}" alt="${alt}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`).join("")}</div>
<div class="wrap front"><div class="location">${icon("map-pin")}${site.city}</div>
<h1>${site.hero[0]}<br><em>${site.hero[1]}</em></h1><p>${site.intro}</p>
<div class="actions">${link("calc", "Рассчитать стоимость " + icon("arrow-up-right"), "btn")}${link("portfolio", "Смотреть работы " + icon("arrow-right"), "btn outline")}</div>
</div><div class="wrap baseline"><div class="promises">${site.promises.map(([i, t]) => `<span>${icon(i)}${t}</span>`).join("")}</div>${slides.length > 1 ? arrows("slides") : ""}</div></section>`;
function section(id, body, cls = "") {
  return enabled(id)
    ? `<section id="${id}" class="block ${cls}"><div class="wrap">${body}</div></section>`
    : "";
}
function form() {
  return `<form><h3>Обсудить задачу</h3><div class="fields"><label>Имя<input name="person" required maxlength="60" placeholder="Ваше имя" autocomplete="given-name"></label><label>Телефон<input name="phone" type="tel" required maxlength="22" placeholder="+7 (___) ___-__-__" autocomplete="tel"></label></div>
<label>Услуга<select required name="service"><option value="">Выберите услугу</option>${options([...services.map((s) => s[1]), "Другое"])}</select></label>
<label>Комментарий<textarea name="comment" rows="2" maxlength="800" placeholder="Расскажите об объекте"></textarea></label>
<label class="tick"><input type="checkbox" required>Согласен на обработку персональных данных</label>
<button class="sub" type="button" data-policy>Политика конфиденциальности</button>
<button class="btn">Подготовить сообщение ${icon("arrow-up-right")}</button><small>Только черновик, без отправки.${demo ? " Используйте вымышленные данные." : ""}</small></form>`;
}
const filters = ["Все работы", ...new Set(projects.map((p) => p[1]))];
$("main").innerHTML =
  hero +
  section(
    "about",
    `<div class="split portrait">${site.portrait ? photo(site.portrait, site.master) : ""}<div>${small("О мастере")}<h2>${site.master}</h2>${site.bio.map((p) => "<p>" + p + "</p>").join("")}<div class="stats">${stats}</div></div></div>`,
  ) +
  section(
    "services",
    `<h2>Услуги</h2>${services.map(([ico, name, desc, value, detail]) => row(`<span>${name}</span><small>${desc}</small><b>от ${rub(value)}</b>`, `<p>${detail}</p>${link("contacts", "Обсудить услугу " + icon("arrow-up-right"), "plain")}`, icon(ico))).join("")}`,
    "white",
  ) +
  section(
    "benefits",
    `<h2>Как я работаю</h2><div class="grid">${site.benefits.map(([i, t, d]) => `<article>${icon(i)}<h3>${t}</h3><p>${d}</p></article>`).join("")}</div>`,
    "dark",
  ) +
  section(
    "portfolio",
    `<h2>Мои работы</h2><div class="filters">${filters.map((v, i) => `<button aria-pressed="${!i}">${v}</button>`).join("")}</div><div class="grid">${projects.map(([name, type, area, , , , , pics], i) => `<button class="project" aria-label="${name}, ${area} м²${label}" data-index="${i}"><div>${photo(pics[0], name)}</div><span>${name}${icon("arrow-up-right")}</span><small>${type} · ${area} м²${label}</small></button>`).join("")}</div>`,
  ) +
  section(
    "prices",
    `<div class="split"><div><h2>Стоимость работ</h2><p>Цены указаны за работу без материалов. Итог зависит от объёма и условий на объекте.</p>${link("calc", "Калькулятор " + icon("calculator"), "plain")}</div><div>${Object.entries(
      prices,
    )
      .map(([name, list]) =>
        row(
          name,
          `<table><thead><tr><th>Работа</th><th>Ед.</th><th>Цена от</th></tr></thead><tbody>${list.map(([n, u, v]) => `<tr><td>${n}</td><td>${u}</td><td>${rub(v)}</td></tr>`).join("")}</tbody></table>`,
        ),
      )
      .join("")}</div></div>`,
    "white",
  ) +
  section("calc", calculator(), "dark") +
  section(
    "steps",
    `<h2>Этапы работы</h2><div class="grid">${site.steps.map(([t, d], i) => `<article><b>${pad(i + 1)}</b><h3>${t}</h3><p>${d}</p></article>`).join("")}</div>`,
  ) +
  section(
    "reviews",
    `<div class="split"><div><h2>Отзывы</h2>${arrows("reviewNav")}</div><div id="quote" aria-live="polite"></div></div>`,
    "dark",
  ) +
  section(
    "faq",
    `<div class="split"><h2>Частые вопросы</h2><div>${site.faq.map(([q, a]) => row(q, "<p>" + a + "</p>")).join("")}</div></div>`,
  ) +
  section(
    "contacts",
    `<div class="split"><div>${small("Контакты")}<h2>Давайте обсудим ваш объект</h2><div class="direct">${phone}${email}</div><div class="social">${contact(site.telegram, "Telegram " + icon("send"))}${contact(site.whatsapp === "auto" ? (tel ? "https://wa.me/" + tel.replace(/\D/g, "") : "") : site.whatsapp, "WhatsApp " + icon("message-circle"))}</div><p>${site.hours}<br>${site.region}<br>${site.address}</p>${contact(site.mapUrl, "На карте")}</div>${form()}</div>`,
    "dark",
  );
$("footer").innerHTML =
  `<div class="wrap"><div class="bar">${logo}<nav>${nav}</nav>${link("top", icon("arrow-up") + " Наверх", "plain")}</div><div class="legal"><span>© ${new Date().getFullYear()} · ${seo.title} · ${site.city}</span>${phone}${email}<button data-policy>Политика конфиденциальности</button>${site.credits}</div></div>`;

// Навигация
function menu(open) {
  $("#burger").setAttribute("aria-expanded", open);
  $("#burger").innerHTML = icon(open ? "x" : "menu");
  $("#menu").classList.toggle("open", open);
}
$("#burger").onclick = () => {
  menu(!$("#menu").classList.contains("open"));
  $("#menu.open a")?.focus({ preventScroll: true });
};
document.addEventListener("click", (e) => {
  if ($("#menu").classList.contains("open") && !e.composedPath().includes($("#burger"))) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#menu").classList.contains("open")) {
    menu(false);
    $("#burger").focus();
  }
});
const header = () => $("header").classList.toggle("solid", scrollY > 35);
addEventListener("scroll", header, { passive: true });
header();
$$(".row>button").forEach((btn, i) => {
  const fold = btn.nextElementSibling;
  fold.id = "answer" + i;
  btn.setAttribute("aria-controls", fold.id);
  btn.onclick = () => {
    fold.inert = !fold.inert;
    btn.setAttribute("aria-expanded", !fold.inert);
  };
  btn.parentNode.querySelector("a")?.addEventListener("click", () => {
    $("form select").value = services[i][1];
  });
});
// Окна и буфер обмена
const dialog = $("dialog");
function modal(t, html) {
  dialog.innerHTML = `<button class="close" aria-label="Закрыть">${icon("x")}</button><h2 id="modalTitle">${t}</h2>${html}`;
  $(".close").onclick = () => dialog.close();
  dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close();
  }
};
$$("[data-policy]").forEach(
  (b) => (b.onclick = () => modal("Политика конфиденциальности", "<p>" + site.policy + "</p>")),
);
$$("[data-demo]").forEach(
  (b) =>
    (b.onclick = () =>
      modal("Демоверсия", "<p>Контакты вымышлены. Звонки и переходы в мессенджеры отключены.</p>")),
);
async function copyText(value, button) {
  try {
    await navigator.clipboard.writeText(value);
    const old = button.innerHTML;
    button.disabled = true;
    button.textContent = "Скопировано";
    setTimeout(() => {
      button.innerHTML = old;
      button.disabled = false;
      if (button.id === "copy") $("#area").dispatchEvent(new Event("input", { bubbles: true }));
    }, 1800);
  } catch {
    draft(value, "Скопируйте текст вручную", false);
  }
}
function draft(value, title, copy = true) {
  modal(
    title,
    '<textarea readonly aria-label="Текст сообщения" rows="8"></textarea>' +
      (copy ? '<button class="btn" id="save">Скопировать текст</button>' : ""),
  );
  $("dialog textarea").value = value;
  if (copy) $("#save").onclick = () => copyText(value, $("#save"));
  else $("dialog textarea").select();
}
// Один механизм для слайдера, отзывов и галереи
function carousel(id, len, show, surface) {
  if (!len) return;
  let index = 0,
    x,
    y;
  const bar = $(id);
  function move(n) {
    index = (index + n + len) % len;
    show(index);
    bar.querySelector("span").textContent = pad(index + 1) + " / " + pad(len);
    bar.hidden = len < 2;
  }
  bar.firstElementChild.onclick = () => move(-1);
  bar.lastElementChild.onclick = () => move(1);
  surface.ontouchstart = (e) => {
    x = e.touches[0].clientX;
    y = e.touches[0].clientY;
  };
  surface.ontouchend = (e) => {
    const dx = e.changedTouches[0].clientX - x;
    if (Math.abs(dx) > Math.max(45, Math.abs(e.changedTouches[0].clientY - y))) move(dx < 0 ? 1 : -1);
  };
  surface.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) move(e.key === "ArrowLeft" ? -1 : 1);
  };
  move(0);
}
if ($("#slides"))
  carousel(
    "#slides",
    slides.length,
    (i) => $$(".back img").forEach((el, j) => el.classList.toggle("active", i === j)),
    $(".hero"),
  );
if ($("#quote"))
  carousel(
    "#reviewNav",
    reviews.length,
    (i) => {
      const [name, p, t] = reviews[i];
      $("#quote").innerHTML = `<blockquote>«${t}»</blockquote><b>${name}</b> · ${p}${label}`;
    },
    $("#reviews"),
  );
$$(".filters button").forEach(
  (b, i) =>
    (b.onclick = () => {
      $$(".filters button").forEach((v) => v.setAttribute("aria-pressed", v === b));
      $$(".project").forEach((el, j) => (el.hidden = !!i && projects[j][1] !== filters[i]));
    }),
);
$$(".project").forEach(
  (b) =>
    (b.onclick = () => {
      const [name, type, area, time, cost, task, result, pics] = projects[b.dataset.index];
      modal(
        name,
        `${demo ? '<small class="example">Демонстрационный проект</small>' : ""}<div class="gallery"></div>${arrows("galleryNav")}<b>${type} · ${area} м² · ${time} · ${rub(cost)}</b><p>${task}</p><p>${result}</p>`,
      );
      carousel(
        "#galleryNav",
        pics.length,
        (i) => ($(".gallery").innerHTML = photo(pics[i], name + " — фото " + (i + 1))),
        dialog,
      );
    }),
);
if ($("#calc")) setupCalc();
const formEl = $("form");
if (formEl) {
  const { person, phone: mobile, service, comment } = formEl.elements;
  function validate() {
    person.setCustomValidity(
      /^[а-яёa-z][а-яёa-z ’'-]*[а-яёa-z]$/i.test(person.value.trim())
        ? ""
        : "Введите имя буквами, минимум две буквы.",
    );
    const num = mobile.value.replace(/\D/g, "");
    mobile.setCustomValidity(
      /^(?:\+7|7|8)[\d ()-]+$/.test(mobile.value.trim()) &&
        num.length === 11 &&
        !/^(\d)\1{9}$/.test(num.slice(1))
        ? ""
        : "Введите 11 цифр, начиная с +7 или 8.",
    );
  }
  formEl.oninput = validate;
  formEl.onsubmit = (e) => {
    e.preventDefault();
    validate();
    if (!formEl.reportValidity()) return;
    draft(
      ["Здравствуйте!", person.value.trim(), mobile.value, service.value, comment.value.trim()].join(
        "\n",
      ),
      "Черновик · не отправлен",
    );
  };
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      if (target.dataset.count) {
        const start = performance.now();
        function tick(now) {
          let t = Math.min(1, Math.max(0, (now - start) / 900));
          target.textContent = Math.round(target.dataset.count * (1 - (1 - t) ** 3));
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      } else
        target.animate(
          [
            { opacity: 0, transform: "translateY(14px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 500, easing: "ease-out" },
        );
    }),
  );
  $$(".block h2,article,[data-count]").forEach((el) => observer.observe(el));
}

