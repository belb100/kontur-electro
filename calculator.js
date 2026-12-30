// Площадь × ставка × коэффициент объекта + выбранные работы
function calculator() {
  const { types, rates, extras, area, max } = site.calc;
  return `<div class="split"><div><h2>Расчёт стоимости</h2>
<div class="fields"><label>Тип объекта<select id="type">${options(Object.keys(types))}</select></label>
<label>Площадь, м²<input id="area" type="number" min="1" max="${max}" step="1" required value="${area}"></label></div>
<label>Вид работ<select id="rate">${options(Object.keys(rates))}</select></label>
<fieldset><legend>Дополнительно</legend>${Object.entries(extras)
    .map(
      ([name, value]) =>
        `<label class="tick"><input type="checkbox" value="${value}">${name}<span>+ ${rub(value)}</span></label>`,
    )
    .join("")}</fieldset></div>
<aside><div class="eyebrow">Предварительно</div><output aria-live="polite"></output><p id="formula"></p><p>Без материалов. Итоговую смету согласуем после осмотра объекта.</p><button class="btn" id="copy">${icon("copy")} Скопировать расчёт</button>${link("contacts", "Обсудить с мастером", "plain")}</aside></div>`;
}
function setupCalc() {
  const root = $("#calc"),
    field = (id) => root.querySelector("#" + id),
    { types, rates, max } = site.calc;
  let previous = "";
  const discuss = root.querySelector("aside a");
  function update() {
    const area = field("area"),
      type = field("type").value,
      rate = field("rate").value;
    const chosen = [...root.querySelectorAll(":checked")].filter((el) => el.type === "checkbox");
    const extra = chosen.reduce((sum, c) => sum + Number(c.value), 0);
    const total = Math.round(area.value * rates[rate] * types[type] + extra);
    const valid = area.validity.valid;
    $("output").textContent = valid ? "≈ " + rub(total) : "—";
    field("formula").textContent = valid
      ? `${area.value} м² × ${rub(rates[rate])} × ${String(types[type]).replace(".", ",")} + ${rub(extra)}`
      : "Введите целую площадь от 1 до " + max + " м².";
    field("copy").disabled = !valid;
    const text = [
      site.demo ? "Демонстрационный расчёт" : "Предварительный расчёт",
      type + ", " + rate,
      ...chosen.map((c) => c.parentNode.innerText),
      field("formula").textContent,
      "Ориентир без материалов: " + rub(total),
    ].join("\n");
    field("copy").onclick = () => copyText(text, field("copy"));
    // Сохраняем комментарий, если посетитель уже начал его заполнять.
    if (discuss)
      discuss.onclick = () => {
        const note = $("form textarea");
        if (note && (!note.value || note.value === previous)) {
          previous = valid ? text : "";
          note.value = previous;
        }
      };
  }
  root.addEventListener("input", update);
  update();
}
