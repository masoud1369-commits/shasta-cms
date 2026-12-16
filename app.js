"use strict";

const digits = new Intl.NumberFormat("fa-IR");
const number = value => digits.format(value);
const get = id => document.getElementById(id);

const companies = [
    { name: "پارسینه", region: "فارس" },
    { name: "دانه‌پرداز", region: "گیلان" },
    { name: "سازه‌آرا", region: "یزد" }
];
const products = [
    { id: 401, name: "پوشش محافظ صنعتی", company: 0, kind: 0 },
    { id: 402, name: "فیلم بسته‌بندی", company: 1, kind: 1 },
    { id: 403, name: "کاشی پرسلان", company: 2, kind: 2 },
    { id: 404, name: "رزین پایه آب", company: 0, kind: 0 },
    { id: 405, name: "ورق بازیافتی", company: 1, kind: 1 }
];
const groups = [
    ["◒", "شیمیایی", "#d2f2e4", "#146755"],
    ["▤", "بسته‌بندی", "#fff0cd", "#99501c"],
    ["◈", "ساختمانی", "#e6e4ff", "#5643b9"]
];
let selected = products[0];
companies.forEach(({ name, region }, index) => {
    get("company").add(new Option(name, index));
    get("region").add(new Option(region, region));
});

function preview() {
    const company = companies[get("company").selectedIndex];
    get("headline").textContent = get("product").value.trim() || "بدون عنوان";
    get("byline").textContent = company.name + " · " + company.region;
}

function draw() {
    const region = get("region").value;
    const visible = products.filter(item => !region || companies[item.company].region === region);
    if (!visible.includes(selected)) selected = visible[0];
    get("catalog").replaceChildren();
    get("count").textContent = number(visible.length) + " محصول";
    for (const item of visible) {
        const [symbol, category, tint, tone] = groups[item.kind];
        const company = companies[item.company];
        const button = document.createElement("button");
        button.className = "item";
        button.setAttribute("aria-pressed", item === selected);
        button.innerHTML = '<span class="icon" aria-hidden="true"></span><span><strong></strong><small></small></span><span class="pill"></span>';
        button.style.setProperty("--tint", tint);
        button.style.setProperty("--tone", tone);
        button.querySelector(".icon").textContent = symbol;
        button.querySelector("strong").textContent = item.name;
        button.querySelector("small").textContent = company.name + " · " + company.region;
        button.querySelector(".pill").textContent = category;
        button.onclick = () => {
            selected = item;
            draw();
            get("product").focus({preventScroll: true});
            get("edit").scrollIntoView({block:"nearest"});
        };
        get("catalog").append(button);
    }
    get("code").textContent = "SKU · " + selected.id;
    get("product").value = selected.name;
    get("company").selectedIndex = selected.company;
    get("status").textContent = "";
    preview();
}

get("edit").oninput = () => {
    get("status").textContent = "ذخیره نشده";
    preview();
};
get("edit").onsubmit = event => {
    event.preventDefault();
    selected.name = get("product").value.trim();
    selected.company = get("company").selectedIndex;
    if (get("region").value) get("region").value = companies[selected.company].region;
    draw();
    get("status").textContent = "تغییرات در این صفحه ثبت شد.";
};
get("region").onchange = draw;
draw();
