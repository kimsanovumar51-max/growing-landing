// ОСНОВА (ЛР №8–9): объект developer с контактами, навыками и услугами

const developer = {
  name: "Умар",
  position: "JavaScript Developer",
  age: 20,
  projectCount: 6,
  monthsLearning: 10,
  isAvailable: true,
  status: "Учусь и работаю",
  contacts: {
    email: "umar.demo@example.com",
    phone: "+996 700 000 000",
    city: "Бишкек",
    telegram: null
  },
  // ЛР №9: массив навыков
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
  // ЛР №9: массив объектов-услуг (3 услуги; четвёртая добавляется в задании 15)
  services: [
    { value: "landing", icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
    { value: "layout", icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
    { value: "interactive", icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
  ]
};

// ЛР №8: вывод данных объекта в существующие разделы index.html
document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";
document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;
document.querySelector("#stat-projects").textContent = String(developer.projectCount);
document.querySelector("#stat-experience").textContent = String(developer.monthsLearning);

if (developer.isAvailable) {
  document.querySelector("#developer-availability").textContent = "Открыт к новым проектам";
} else {
  document.querySelector("#developer-availability").textContent = "Сейчас не принимаю проекты";
}

// ЛР №9: количество навыков
document.querySelector("#skills-count").textContent = String(developer.skills.length);
document.querySelector("#stat-skills").textContent = String(developer.skills.length);

// ЗАДАНИЕ 01. Function Declaration: sayHello()
console.log("Задание 01: sayHello()");

function sayHello() {
  console.log("Привет, Growing Landing!");
}

sayHello(); // первый вызов
sayHello(); // второй вызов

// ЗАДАНИЕ 02. Параметр и аргумент: greet(name)
console.log("Задание 02: greet(name)");

// name — параметр (переменная в объявлении функции)
function greet(name) {
  console.log("Привет, " + name + "!");
}

// Два вызова с разными аргументами
greet("Асан");
greet("Усон");

// ЗАДАНИЕ 03. Несколько параметров: calculateTotal(price, quantity)
console.log("Задание 03: calculateTotal()");

function calculateTotal(price, quantity) {
  return price * quantity;
}

const total = calculateTotal(500, 3);
console.log(total);                     // 1500
console.log(calculateTotal(500, 3));    // 1500

// ЗАДАНИЕ 04. Возврат значения: calculateDiscount(price, percent)
console.log("Задание 04: calculateDiscount()");

function calculateDiscount(price, percent) {
  const discount = price * percent / 100; // сумма скидки
  return price - discount;                // цена после скидки
}

const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);                // 850

// ЗАДАНИЕ 05. console.log() против return
console.log("Задание 05: console.log() против return ");

function printNumber() {
  console.log(10);
}

function returnNumber() {
  return 10;
}

// Предупреждение IDE здесь учебное: берём результат функции без return, чтобы показать undefined
const a = printNumber();   // в консоли появится 10, но a === undefined
const b = returnNumber();  // ничего не выводится, b === 10
console.log(a);            // undefined
console.log(b);            // 10

// ЗАДАНИЕ 06. Область видимости: getDeveloperInfo()
console.log("Задание 06: область видимости ");

function getDeveloperInfo() {
  const info = "Разработчик: " + developer.name; // info существует только внутри функции
  console.log("Внутри функции:", info);           // здесь info доступна
  return info;
}

console.log(getDeveloperInfo());   // Разработчик: Умар

// Ошибка здесь намеренная: info существует только внутри функции
try {
  console.log(info);
} catch (error) {
  console.log("Ошибка снаружи функции:", error.name); // ReferenceError
}

// ЗАДАНИЕ 07. Function Expression: getProjectCount
console.log("Задание 07: Function Expression ");
const getProjectCount = function () {
  return developer.projectCount;
};
// Вызов — строго ПОСЛЕ объявления
console.log(getProjectCount());    // 6

// ЗАДАНИЕ 08. Arrow Function: getExperience
console.log("Задание 08: Arrow Function");
const getExperience = () => developer.monthsLearning; // неявный return
console.log(getExperience());      // 10

// ЗАДАНИЕ 09. Сравнение трёх способов объявления функций
console.log("Задание 09: три способа объявления ");
// ДО объявления
console.log("Вызов до объявления:", first()); // JavaScript
// 1) Function Declaration
function first() {
  return "JavaScript";
}
// 2) Function Expression
const second = function () {
  return "JavaScript";
};
// 3) Arrow Function (неявный return)
const third = () => "JavaScript";
console.log(first(), second(), third()); // JavaScript JavaScript JavaScript

// ЗАДАНИЕ 10. showSkills(skills): массив как аргумент
console.log("Задание 10: showSkills(skills)");
function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
  }
}
showSkills(developer.skills);

// ЗАДАНИЕ 11. createSkillTag(skill): создаём и возвращаем один элемент
function createSkillTag(skill) {
  const tag = document.createElement("span");
  tag.classList.add("skill-badge");   // существующий CSS-класс бейджа
  tag.textContent = skill;            // текст берём из параметра
  return tag;
}

// ЗАДАНИЕ 12. renderSkills(skills): вывод навыков на страницу
function renderSkills(skills) {
  const container = document.querySelector("#skills-list");
  container.replaceChildren();                 // очистка — нет дубликатов
  for (let i = 0; i < skills.length; i++) {
    const tag = createSkillTag(skills[i]);
    container.appendChild(tag);
  }
}

renderSkills(developer.skills);

// ЗАДАНИЕ 13. createServiceCard(service, index)
function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.classList.add("service-card");
  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;
  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");
  const title = document.createElement("h3");
  title.textContent = service.title;
  const text = document.createElement("p");
  text.textContent = service.description;
  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";
  // пять дочерних элементов в исходном порядке
  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(text);
  card.appendChild(arrow);
  const orderBtn = document.createElement("button");
  orderBtn.type = "button";
  orderBtn.classList.add("order-btn");
  orderBtn.dataset.service = service.value;
  orderBtn.textContent = "Заказать";
  card.appendChild(orderBtn);
  return card;
}

// ЗАДАНИЕ 14. renderServices(services): список карточек

function renderServices(services) {
  const container = document.querySelector("#services-list");
  container.replaceChildren();                 // очистка — нет дубликатов
  for (let i = 0; i < services.length; i++) {
    const card = createServiceCard(services[i], i);
    container.appendChild(card);
  }
}
renderServices(developer.services);

// ЗАДАНИЕ 15. Добавляем услугу и проверяем проект
console.log("Задание 15: добавляем услугу");
// 1) Если в массиве три услуги — один раз добавляем четвёртую (до рендеринга)
if (developer.services.length === 3) {
  developer.services.push({
    value: "webapp",
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
  });
}
console.log("Услуг в массиве:", developer.services.length); // 4
// 2) Выводим навыки и услуги после подготовки массивов
renderSkills(developer.skills);
renderServices(developer.services);
// 3) Меняем title одной услуги и перерисовываем без дубликатов
developer.services[1].title = "Адаптивный дизайн";
renderServices(developer.services);
console.log("Карточек на странице:", document.querySelector("#services-list").children.length); // 4
console.log("Навыков на странице:", document.querySelector("#skills-list").children.length);    // 5

////////////////////////////////////////////////////////////////////
// ЛАБОРАТОРНАЯ РАБОТА №11. События и интерактивность в JavaScript//
////////////////////////////////////////////////////////////////////

// ЗАДАНИЕ 01. Проверка исходной страницы
console.log("Задание 01: JS подключён, страница загружена");

// ЛР14 Задание 03: сохраняем тему в localStorage
const themeBtn = document.querySelector(".theme-toggle");

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark); // добавить или убрать класс dark
  if (isDark) {
    themeBtn.textContent = "☀";
    themeBtn.setAttribute("aria-label", "Переключить на светлую тему");
  } else {
    themeBtn.textContent = "☾";
    themeBtn.setAttribute("aria-label", "Переключить на тёмную тему");
  }
  themeBtn.setAttribute("aria-pressed", String(isDark));
}

// при загрузке страницы смотрим, что сохранено
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  applyTheme(true);
} else {
  applyTheme(false);
}

themeBtn.addEventListener("click", function () {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  if (isDark) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

// ЗАДАНИЕ 06. Исследуем FAQ: querySelectorAll возвращает NodeList
const faqItems = document.querySelectorAll(".faq-item");
const faqQuestions = document.querySelectorAll(".faq-question");
console.log("Задание 06: вопросов FAQ:", faqQuestions.length); // 3
for (const question of faqQuestions) {
  console.log("  •", question.textContent.trim());
}

// ЗАДАНИЕ 07. Разметка FAQ и доступность
// Здесь проверяем, что кнопка и ответ действительно связаны.
for (const question of faqQuestions) {
  const answerId = question.getAttribute("aria-controls");
  const answer = document.getElementById(answerId);
  console.log("Задание 07:", answerId, answer ? "найден" : "НЕ НАЙДЕН");
}//в консоле faq-answer-3 найден

// ЗАДАНИЕ 10 (вспомогательная функция). Одно место, где меняется
// состояние пункта: класс active + aria-expanded + знак + / −
function setFaqState(item, isOpen) {
  const button = item.querySelector(".faq-question");
  const icon = button.querySelector("span");
  item.classList.toggle("active", isOpen);              // 08: CSS показывает ответ
  button.setAttribute("aria-expanded", String(isOpen)); // 10: для скринридеров
  icon.textContent = isOpen ? "−" : "+";
}

// ЗАДАНИЕ 08–09. Открываем/закрываем ответ, аккордеон (один открытый)
for (const button of faqQuestions) {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");            // 08: родительский блок
    const willOpen = !item.classList.contains("active"); // повторный клик = закрыть

    for (const otherItem of faqItems) {                  // 09: закрываем все
      setFaqState(otherItem, false);
    }
    setFaqState(item, willOpen);                         // и открываем нужный
  });
}

// ЗАДАНИЕ 11. Массив отзывов (учебные, вымышленные)
const reviews = [
  {
    text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
    author: "Алина М.",
    rating: 5
  },
  {
    text: "«Понятная структура и аккуратный код. Видно, что автор разбирается в теме.»",
    author: "Тимур К.",
    rating: 4
  },
  {
    text: "«Тёмная тема и FAQ работают отлично. Хороший проект для начинающего разработчика!»",
    author: "Айгерим С.",
    rating: 5
  }
];
let currentIndex = 0;
console.log("Задание 11:", reviews[currentIndex]); // первый отзыв

// ЗАДАНИЕ 12. renderSlide(): показываем отзыв reviews[currentIndex]
const reviewTextEl = document.querySelector("#review-text");
const reviewAuthorEl = document.querySelector("#review-author");
const reviewStarsEl = document.querySelector("#review-stars");
const reviewCounterEl = document.querySelector("#review-counter");
const reviewAvatarEl = document.querySelector(".review-avatar");

function renderSlide() {
  const review = reviews[currentIndex];

  reviewTextEl.textContent = review.text;
  reviewAuthorEl.textContent = review.author;

  // звёзды: repeat() и textContent, например 4 → ★★★★☆
  reviewStarsEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  reviewStarsEl.setAttribute("aria-label", "Рейтинг: " + review.rating + " из 5");

  // инициалы в круге: «Алина М.» → «АМ»
  reviewAvatarEl.textContent = review.author
    .split(" ")
    .map((word) => word[0])
    .join("");

  // счётчик в формате 01 / 03
  reviewCounterEl.textContent =
    String(currentIndex + 1).padStart(2, "0") + " / " +
    String(reviews.length).padStart(2, "0");
}

// ЗАДАНИЕ 13. nextSlide(): вперёд по кругу 0 → 1 → 2 → 0
function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// ЗАДАНИЕ 14. prevSlide(): назад по кругу 0 → 2 → 1 → 0
function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// ЗАДАНИЕ 15. Подключение и финальное тестирование
const sliderPrevBtn = document.querySelector(".slider-prev");
const sliderNextBtn = document.querySelector(".slider-next");

sliderPrevBtn.addEventListener("click", prevSlide); // передаём функцию, не вызываем её
sliderNextBtn.addEventListener("click", nextSlide);

renderSlide(); // один раз при загрузке — показываем первый отзыв
console.log("Задание 15: тема, FAQ и слайдер подключены");

// ЛР14 Задания 09-10: автослайдер отзывов
const reviewsBox = document.querySelector("#reviews .container");
let intervalId = null;

function startSlider() {
  if (intervalId !== null) {
    return; // таймер уже запущен, второй не нужен
  }
  intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;
}

reviewsBox.addEventListener("mouseenter", stopSlider); // мышь на блоке - пауза
reviewsBox.addEventListener("mouseleave", startSlider); // мышь ушла - продолжаем
startSlider();

////////////////////////////////////////////////////////////////////
// ЛАБОРАТОРНАЯ РАБОТА №12. Методы массивов и динамическое портфолио//
////////////////////////////////////////////////////////////////////

// ЗАДАНИЕ 01. Массив проектов: 12 объектов (4 landing, 4 shop, 4 app)
// React есть только в части магазинов и приложений — у лендингов его нет,
// поэтому «Лендинги + React» даёт 0 и показывает Empty State.
const projects = [
  { id: 1, title: "Coffee House", description: "Лендинг кофейни с меню и формой бронирования.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2025, image: "images/coffee-house.svg" },
  { id: 2, title: "Travel Landing", description: "Лендинг туристического сервиса с галереей туров.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "images/travel-landing.svg" },
  { id: 3, title: "Fitness Club", description: "Промо-страница фитнес-клуба с тарифами.", category: "landing", technologies: ["HTML", "CSS"], rating: 3, year: 2023, image: "images/fitness-club.svg" },
  { id: 4, title: "Growing Landing", description: "Учебное портфолио, которое растёт с каждой лекцией.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2026, image: "images/growing-landing.svg" },
  { id: 5, title: "Smart Shop", description: "Интернет-магазин электроники с корзиной.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/smart-shop.svg" },
  { id: 6, title: "Book Store", description: "Каталог книг с фильтрами по жанрам.", category: "shop", technologies: ["HTML", "CSS"], rating: 3, year: 2024, image: "images/book-store.svg" },
  { id: 7, title: "Flower Shop", description: "Магазин цветов с оформлением доставки.", category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "images/flower-shop.svg" },
  { id: 8, title: "Tech Market", description: "Маркетплейс гаджетов с карточками товаров.", category: "shop", technologies: ["CSS", "JavaScript"], rating: 2, year: 2023, image: "images/tech-market.svg" },
  { id: 9, title: "Task Manager", description: "Приложение для списка задач и дедлайнов.", category: "app", technologies: ["JavaScript", "React"], rating: 5, year: 2025, image: "images/task-manager.svg" },
  { id: 10, title: "Weather App", description: "Прогноз погоды по выбранному городу.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "images/weather-app.svg" },
  { id: 11, title: "Quiz App", description: "Викторина с таймером и подсчётом очков.", category: "app", technologies: ["HTML", "JavaScript"], rating: 3, year: 2026, image: "images/quiz-app.svg" },
  { id: 12, title: "Finance Tracker", description: "Учёт доходов и расходов с графиками.", category: "app", technologies: ["JavaScript", "React"], rating: 4, year: 2025, image: "images/finance-tracker.svg" }
];
console.log("ЛР12 Задание 01: проектов в массиве:", projects.length); // 12

// ЗАДАНИЕ 04. map(): новый массив названий (оригинал не меняется)
const projectTitles = projects.map((project) => project.title);
console.log("ЛР12 Задание 04:", projectTitles);
console.log("Длина совпадает:", projectTitles.length === projects.length); // true

// ЗАДАНИЕ 05. find(): поиск по ID
const foundProject = projects.find((project) => project.id === 7);
console.log("ЛР12 Задание 05 (id 7):", foundProject);

const missingProject = projects.find((project) => project.id === 99);
console.log("ЛР12 Задание 05 (id 99):", missingProject); // undefined
// Сразу писать missingProject.title нельзя: у undefined нет свойств → TypeError.
// Поэтому сначала проверяем результат условием.
if (missingProject) {
  console.log("Название:", missingProject.title);
} else {
  console.log("Проект с id 99 не найден");
}

// ЗАДАНИЕ 06. some() + includes(): есть ли технология хотя бы в одном проекте
const hasReact = projects.some((project) => project.technologies.includes("React"));
const hasVue = projects.some((project) => project.technologies.includes("Vue"));
console.log("ЛР12 Задание 06: React:", hasReact); // true
console.log("ЛР12 Задание 06: Vue:", hasVue);     // false

// Элементы раздела портфолио
const projectsListEl = document.getElementById("projects-list");
const countEl = document.getElementById("count");
const emptyStateEl = document.getElementById("empty-state");
const showMoreBtn = document.getElementById("show-more");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const categoryButtons = document.querySelectorAll(".category");
const searchInput = document.getElementById("project-search");
const searchClearBtn = document.getElementById("search-clear");

// ЗАДАНИЕ 15 (состояние приложения)
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let query = ""; // ЛР13: текст поискового запроса

// ЛР14 Задание 01: массив -> JSON-строка -> массив
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log("ЛР14 Задание 01:", typeof projects, typeof jsonProjects, restoredProjects.length);

// ЛР14 Задание 04: достаём сохранённые фильтры
let savedFilters = {};
try {
  savedFilters = JSON.parse(localStorage.getItem("filters")) || {};
} catch (error) {
  savedFilters = {}; // если в хранилище мусор, берём пустой объект
}
if (savedFilters.category !== undefined) {
  category = savedFilters.category;
}
if (savedFilters.technology !== undefined) {
  technology = savedFilters.technology;
}
if (savedFilters.sortBy !== undefined) {
  sortBy = savedFilters.sortBy;
}

// подсвечиваем нужную кнопку категории
for (let i = 0; i < categoryButtons.length; i++) {
  if (categoryButtons[i].dataset.category === category) {
    categoryButtons[i].classList.add("active");
  } else {
    categoryButtons[i].classList.remove("active");
  }
}
techSelect.value = technology;
sortSelect.value = sortBy;

function saveFilters() {
  const filters = { category: category, technology: technology, sortBy: sortBy };
  localStorage.setItem("filters", JSON.stringify(filters));
}

// ЛР14 Задания 07-08: избранное (хранится только список ID)
let favorites = [];
try {
  favorites = JSON.parse(localStorage.getItem("favorites")) || [];
} catch (error) {
  favorites = [];
}
if (!Array.isArray(favorites)) {
  favorites = [];
}
let onlyFavorites = false;
const favFilterBtn = document.getElementById("fav-filter");
const favCountEl = document.getElementById("fav-count");

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    // убираем из избранного
    favorites = favorites.filter(function (item) {
      return item !== id;
    });
  } else {
    favorites.push(id);
  }
  localStorage.setItem("favorites", JSON.stringify(favorites));
  updateProjects();

  // возвращаем фокус на сердечко после перерисовки
  const heartAfter = document.querySelector('.fav-btn[data-id="' + id + '"]');
  if (heartAfter) {
    heartAfter.focus();
  }
}

function filterFavorites(list) {
  if (onlyFavorites) {
    return list.filter(function (p) {
      return favorites.includes(p.id);
    });
  }
  return list;
}

favFilterBtn.addEventListener("click", function () {
  onlyFavorites = !onlyFavorites;
  favFilterBtn.classList.toggle("active", onlyFavorites);
  favFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
  limit = 4;
  updateProjects();
});

// ЗАДАНИЕ 07. createProjectCard(project): одна функция — одна карточка
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-item");

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.title;
  img.classList.add("project-item__image");

  const body = document.createElement("div");
  body.classList.add("project-item__body");

  const title = document.createElement("h3");
  title.classList.add("project-item__title");
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.classList.add("project-item__desc");
  desc.textContent = project.description;

  // теги технологий берём из массива project.technologies
  const techList = document.createElement("div");
  techList.classList.add("project-item__techs");
  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("tech-tag");
    tag.textContent = tech;
    techList.appendChild(tag);
  });

  const meta = document.createElement("div");
  meta.classList.add("project-item__meta");

  const rating = document.createElement("span");
  rating.classList.add("project-item__rating");
  rating.textContent = "★ " + project.rating;

  const year = document.createElement("span");
  year.classList.add("project-item__year");
  year.textContent = String(project.year);

  meta.appendChild(rating);
  meta.appendChild(year);

  body.appendChild(title);
  body.appendChild(desc);
  body.appendChild(techList);
  body.appendChild(meta);

  card.appendChild(img);
  card.appendChild(body);

  // ЛР14 Задание 07: кнопка-сердечко
  const heart = document.createElement("button");
  heart.type = "button";
  heart.classList.add("fav-btn");
  heart.dataset.id = project.id;
  if (favorites.includes(project.id)) {
    heart.textContent = "♥";
    heart.setAttribute("aria-pressed", "true");
  } else {
    heart.textContent = "♡";
    heart.setAttribute("aria-pressed", "false");
  }
  heart.setAttribute("aria-label", "Избранное: " + project.title);
  heart.addEventListener("click", function () {
    toggleFavorite(project.id);
  });
  card.appendChild(heart);

  return card; // возвращаем готовый DOM-элемент
}

// ЗАДАНИЕ 08. renderProjects(list, limit = 4)
// Параметр назван list, чтобы не перекрывать глобальный массив projects.
function renderProjects(list, limit = 4) {
  projectsListEl.textContent = ""; // очистка: повторный вызов не дублирует карточки
  list.slice(0, limit).forEach((project) => {
    projectsListEl.appendChild(createProjectCard(project));
  });
}

// ЗАДАНИЕ 09. filterProjects(list, category = "all")
function filterProjects(list, category = "all") {
  if (category === "all") return list;
  return list.filter((project) => project.category === category);
}

// ЗАДАНИЕ 10. filterByTechnology(list, technology = "all") — точное совпадение
function filterByTechnology(list, technology = "all") {
  if (technology === "all") return list;
  return list.filter((project) => project.technologies.includes(technology));
}

// ЗАДАНИЕ 11. sortProjects(list, sortBy = "default") — сортируем КОПИЮ
function sortProjects(list, sortBy = "default") {
  const result = [...list]; // Spread: исходный массив не переставляется
  switch (sortBy) {
    case "name-asc":
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "name-desc":
      result.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "rating-desc":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "year-desc":
      result.sort((a, b) => b.year - a.year);
      break;
    default:
      break; // исходный порядок
  }
  return result;
}

// ЛР13 ЗАДАНИЯ 03–04. searchProjects(): поиск по title, description и technologies
function searchProjects(list, query = "") {
  const q = query.trim().toLowerCase(); // " REACT " -> "react"
  if (q === "") return list;            // пустой запрос — все проекты
  // Подсказка: filter() возвращает НОВЫЙ массив, исходный projects не меняется
  return list.filter((project) =>
    project.title.toLowerCase().includes(q) ||
    project.description.toLowerCase().includes(q) ||
    project.technologies.some((tech) => tech.toLowerCase().includes(q))
  );
}

// ЗАДАНИЕ 12. updateCounter(count): найдено из общего и сколько показано
function updateCounter(count) {
  const visible = Math.min(count, limit);
  countEl.textContent =
    "Найдено: " + count + " из " + projects.length + " · Показано: " + visible;
}

// ЗАДАНИЕ 14. updateEmptyState(list)
function updateEmptyState(list) {
  const isEmpty = list.length === 0;
  emptyStateEl.classList.toggle("hidden", !isEmpty);              // сообщение только при 0
  showMoreBtn.classList.toggle("hidden", limit >= list.length);   // кнопка скрыта, если всё показано (и при 0)
}

// ЗАДАНИЕ 15. updateProjects(): единый конвейер
function updateProjects() {
  let result = projects;                              // исходные данные
  result = searchProjects(result, query);             // 0. поиск (ЛР13)
  result = filterProjects(result, category);          // 1. категория
  result = filterByTechnology(result, technology);    // 2. технология
  result = sortProjects(result, sortBy);              // 3. сортировка
  result = filterFavorites(result);                   // ЛР14: избранное
  favCountEl.textContent = String(favorites.length);
  renderProjects(result, limit);                      // 4. карточки
  updateCounter(result.length);                       // 5. счётчик
  updateEmptyState(result);                           // 6. Empty State + кнопка
}

// ЗАДАНИЕ 13. showMore(): лимит +4
function showMore() {
  limit += 4;
  updateProjects();
}

// ЗАДАНИЕ 09. Клик по категории: dataset.category + класс active
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    category = btn.dataset.category;
    saveFilters();
    limit = 4; // при изменении фильтра сбрасываем лимит
    updateProjects();
  });
});

// ЗАДАНИЕ 10. change у #tech
techSelect.addEventListener("change", () => {
  technology = techSelect.value;
  saveFilters();
  limit = 4;
  updateProjects();
});

// ЗАДАНИЕ 11. change у #sort
sortSelect.addEventListener("change", () => {
  sortBy = sortSelect.value;
  saveFilters();
  limit = 4;
  updateProjects();
});

// ЗАДАНИЕ 13. click у #show-more
showMoreBtn.addEventListener("click", showMore);

// ЛР14 Задание 11: Debounce 300 мс
// ...args (Rest) собирает аргументы в массив, fn(...args) (Spread) передаёт их дальше
function debounce(fn, delay = 300) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId); // отменяем прошлый запуск
    timerId = setTimeout(() => fn(...args), delay);
  };
}
const delayedUpdate = debounce(updateProjects, 300);

searchInput.addEventListener("input", function () {
  query = searchInput.value; // запрос запоминаем сразу
  limit = 4;
  if (query === "") {
    updateProjects(); // если поле очистили, обновляем без задержки
  } else {
    delayedUpdate();
  }
});

// Кнопка «Очистить»: после смены value событие input НЕ срабатывает — вызываем вручную
searchClearBtn.addEventListener("click", () => {
  searchInput.value = "";
  query = "";
  limit = 4;
  updateProjects();
  searchInput.focus();
});

// Начальный вызов — после подключения всех событий
updateProjects();
console.log("ЛР12 Задание 15: портфолио подключено. Порядок projects сохранён:",
  projects.map((p) => p.id).join(","));

////////////////////////////////////////////////////////////////////
// ЛАБОРАТОРНАЯ РАБОТА №13. Форма, RegExp, валидация, Git/GitHub  //
////////////////////////////////////////////////////////////////////

// Элементы формы (ЛР13 Задание 06)
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceSelect = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreeInput = document.querySelector("#contact-agree");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreeError = document.querySelector("#agree-error");

const messageCounter = document.querySelector("#message-counter");

// Регулярные выражения из теории
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u; // буквы любых алфавитов (Ө, ү, ң тоже), пробел/дефис между словами
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  // учебный формат, существование адреса не проверяем
const phoneRe = /^\+996\d{9}$/;                // +996 и ровно 9 цифр

// Показывает/убирает ошибку и возвращает true, если ошибки нет
function showResult(input, error, message) {
  error.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");
  input.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

// Сброс подсветки и текста ошибки (после успешной отправки)
function clearResult(input, error) {
  error.textContent = "";
  input.classList.remove("invalid", "valid");
  input.removeAttribute("aria-invalid");
}

// ЗАДАНИЕ 08. Валидация имени: trim → длина 2–50 → RegExp
function validateName() {
  const value = nameInput.value.trim();
  let message = "";
  if (value === "") message = "Введите имя";
  else if (value.length < 2) message = "Имя должно содержать минимум 2 символа";
  else if (value.length > 50) message = "Имя не должно превышать 50 символов";
  else if (!nameRe.test(value)) message = "Только буквы, пробел и дефис между словами";
  return showResult(nameInput, nameError, message);
}

// ЗАДАНИЕ 09. Валидация email
function validateEmail() {
  const value = emailInput.value.trim();
  let message = "";
  if (value === "") message = "Введите email";
  else if (!emailRe.test(value)) message = "Введите корректный email";
  return showResult(emailInput, emailError, message);
}

// ЗАДАНИЕ 10. Валидация телефона: чистим пробелы/скобки/дефисы, затем RegExp
function validatePhone() {
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
  let message = "";
  if (phone === "") message = "Введите номер телефона";
  else if (!phoneRe.test(phone)) message = "Введите номер в формате +996 и 9 цифр";
  return showResult(phoneInput, phoneError, message);
}

// ЗАДАНИЕ 12. Остальные поля: услуга, сообщение, согласие
function validateService() {
  const message = serviceSelect.value === "" ? "Выберите услугу" : "";
  return showResult(serviceSelect, serviceError, message);
}

function validateMessage() {
  const length = messageInput.value.trim().length; // пробелы по краям не считаем
  let message = "";
  if (length < 10) message = "Сообщение должно содержать минимум 10 символов";
  else if (length > 500) message = "Сообщение не должно превышать 500 символов";
  return showResult(messageInput, messageError, message);
}

function validateAgreement() {
  const message = agreeInput.checked ? "" : "Необходимо согласие на обработку данных";
  return showResult(agreeInput, agreeError, message);
}

// ЗАДАНИЕ 12. Счётчик считает фактическую длину (без trim)
function updateMessageCounter() {
  messageCounter.textContent = messageInput.value.length + " / 500";
}
messageInput.addEventListener("input", updateMessageCounter);

// ЛР14 Задание 05: черновик сообщения
const savedDraft = localStorage.getItem("draft");
if (savedDraft !== null) {
  messageInput.value = savedDraft;
}
updateMessageCounter();
messageInput.addEventListener("input", function () {
  localStorage.setItem("draft", messageInput.value);
});

// ЗАДАНИЕ 11. Маска телефона: +996 (700) 123-456
function formatPhone(raw) {
  let digits = raw.replace(/\D/g, "");
  const hasPlus = raw.trim().startsWith("+");

  // Подсказка: код страны убираем, если номер с «+» или цифр больше 9 (вставка полного номера).
  // Так «996…», набранные вручную без «+», не пропадают, а вставка не дублирует код.
  if (digits.startsWith("996") && (hasPlus || digits.length > 9)) {
    digits = digits.slice(3);
  } else if (hasPlus && "996".startsWith(digits)) {
    digits = ""; // стёрли код страны (Backspace на «+996 (») — поле очищается
  }
  if (digits.length === 10 && digits.startsWith("0")) digits = digits.slice(1); // 0700… → 700…
  digits = digits.slice(0, 9); // национальная часть — максимум 9 цифр

  // Собираем строку по мере ввода
  let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
  return result;
}

phoneInput.addEventListener("input", () => {
  phoneInput.value = formatPhone(phoneInput.value);
});

// Повторная проверка «на лету» — только для полей, которые уже проверялись
const liveChecks = [
  [nameInput, validateName, "input"],
  [emailInput, validateEmail, "input"],
  [phoneInput, validatePhone, "input"],
  [serviceSelect, validateService, "change"],
  [messageInput, validateMessage, "input"],
  [agreeInput, validateAgreement, "change"]
];
liveChecks.forEach(([field, validate, eventName]) => {
  field.addEventListener(eventName, () => {
    if (field.classList.contains("invalid") || field.classList.contains("valid")) validate();
  });
});

// ЛР14 Задание 14: состояния формы (загрузка, успех, ошибка)
const statusBox = document.querySelector("#form-status");
const spinner = statusBox.querySelector(".spinner");
const statusText = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

function setState(type, message) {
  statusBox.classList.remove("loading");
  statusBox.classList.remove("success");
  statusBox.classList.remove("error");
  statusBox.classList.add(type);
  statusBox.hidden = false;
  if (type === "loading") {
    spinner.hidden = false;
    sendBtn.disabled = true;
  } else {
    spinner.hidden = true;
    sendBtn.disabled = false;
  }
  statusText.textContent = message;
}

// ЛР14 Задание 12: имитация отправки на сервер через Promise
function sendForm(success = true) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (success) {
        resolve("Заявка принята!");
      } else {
        reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
      }
    }, 2000);
  });
}

// проверяем оба варианта в консоли
sendForm(true)
  .then(function (result) {
    console.log("ЛР14 Задание 12:", result);
  })
  .catch(function (error) {
    console.log("ЛР14 Задание 12:", error.message);
  })
  .finally(function () {
    console.log("ЛР14 Задание 12: завершено");
  });

sendForm(false)
  .then(function (result) {
    console.log("ЛР14 Задание 12:", result);
  })
  .catch(function (error) {
    console.log("ЛР14 Задание 12:", error.message);
  })
  .finally(function () {
    console.log("ЛР14 Задание 12: завершено");
  });

// убираем подсветку ошибок у всех полей
function clearValidation() {
  clearResult(nameInput, nameError);
  clearResult(emailInput, emailError);
  clearResult(phoneInput, phoneError);
  clearResult(serviceSelect, serviceError);
  clearResult(messageInput, messageError);
  clearResult(agreeInput, agreeError);
}

// блокируем или разблокируем все поля формы
function setFieldsDisabled(disabled) {
  for (let i = 0; i < contactForm.elements.length; i++) {
    contactForm.elements[i].disabled = disabled;
  }
}

// ЛР14 Задание 13: отправка формы через async/await
let sending = false;

contactForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  if (sending) {
    return; // защита от двойной отправки
  }

  // проверяем все поля
  const nameOk = validateName();
  const emailOk = validateEmail();
  const phoneOk = validatePhone();
  const serviceOk = validateService();
  const messageOk = validateMessage();
  const agreeOk = validateAgreement();

  if (!(nameOk && emailOk && phoneOk && serviceOk && messageOk && agreeOk)) {
    statusBox.hidden = true;
    contactForm.querySelector(".invalid").focus();
    return;
  }

  // собираем данные до блокировки полей
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);
  console.log("Данные формы:", data);

  sending = true;
  setState("loading", "Отправляем...");
  setFieldsDisabled(true);

  try {
    // Для защиты: вместо Math.random() > 0.3 можно поставить true или false
    const result = await sendForm(Math.random() > 0.3);
    contactForm.reset();
    clearValidation();
    updateMessageCounter();
    localStorage.removeItem("draft"); // черновик больше не нужен
    setState("success", result);
  } catch (error) {
    setState("error", error.message); // данные и черновик остаются
  } finally {
    sending = false;
    setFieldsDisabled(false);
  }
});

// ЛР14 Задание 06: сколько раз страницу загрузили в этой вкладке
const visits = Number(sessionStorage.getItem("visits")) + 1;
sessionStorage.setItem("visits", String(visits));
document.querySelector("#visits").textContent = String(visits);

// ЗАДАНИЕ 14. Связь услуг с формой
document.querySelector("#services-list").addEventListener("click", (event) => {
  const button = event.target.closest(".order-btn");
  if (!button) return;

  serviceSelect.value = button.dataset.service;
  if (serviceError.textContent) validateService();
  contactForm.scrollIntoView({ behavior: "smooth", block: "center" });
  nameInput.focus({ preventScroll: true });
});


