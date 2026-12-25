// Исходные переменные разработчика
const studentName = "Умар";
const profession = "Веб-разработчик";
const city = "Бишкек";
const isStudent = true;
let age = 17;               // Возраст пользователя
let projectsCount = 5;      // Количество проектов
let experience = 8;         // Опыт работы в месяцах
let userRole = "student";   // Возможные значения: "student", "teacher", "guest"
let isRegistered = true;    // Статус регистрации

// Заполнение профиля (ЛР6)
document.querySelector("#student-name").textContent = studentName;
document.querySelector("#student-role").textContent = profession;
document.querySelector("#student-city").textContent = city;
document.querySelector("#student-age").textContent = age + " лет";
document.querySelector("#student-status").textContent = isStudent ? "Студент" : "Не студент";
document.querySelector("#student-desc").textContent = "Изучаю веб-разработку, создаю адаптивные интерфейсы.";

// ЛАБОРАТОРНАЯ РАБОТА №7

//  ЗАДАНИЕ 1: Уровень разработчика
let devLevel;
let ageStatus;
let juniorStatus;

if (projectsCount < 0) {
  devLevel = "Ошибка: некорректное количество проектов";
} else if (projectsCount === 0) {
  devLevel = "Нет проектов";
} else if (projectsCount <= 2) {
  devLevel = "Новичок";
} else if (projectsCount <= 5) {
  devLevel = "Начинающий разработчик";
} else if (projectsCount <= 10) {
  devLevel = "Продвинутый разработчик";
} else {
  devLevel = "Опытный разработчик";
}

if (age >= 18) {
  ageStatus = "Совершеннолетний";
} else {
  ageStatus = "Несовершеннолетний";
}

if (age >= 18 && experience >= 6 && projectsCount >= 3) {
  juniorStatus = "Может претендовать на Junior";
} else {
  juniorStatus = "Пока не может претендовать на Junior";
}

document.querySelector("#projectCountText").textContent = String(projectsCount);
document.querySelector("#experienceText").textContent = String(experience);
document.querySelector("#ageText").textContent = String(age);
document.querySelector("#devLevelText").textContent = devLevel;
document.querySelector("#ageStatusText").textContent = ageStatus;
document.querySelector("#juniorStatusText").textContent = juniorStatus;

//ЗАДАНИЕ 3: Категории проектов и базовые цены (switch)
let projectTypeSelect = document.querySelector("#projectType").value;
let categoryName;
let categoryDescription;
let projectExample;
let basePrice;

switch (projectTypeSelect) {
  case "web":
    categoryName = "Веб-сайт";
    categoryDescription = "Создание современных веб-сайтов";
    projectExample = "Интернет-магазин";
    basePrice = 10000;
    break;
  case "mobile":
    categoryName = "Мобильное приложение";
    categoryDescription = "Разработка кроссплатформенных приложений";
    projectExample = "Приложение доставки";
    basePrice = 18000;
    break;
  case "game":
    categoryName = "Игра";
    categoryDescription = "Разработка интерактивных 2D/3D игр";
    projectExample = "2D-платформер";
    basePrice = 25000;
    break;
  case "design":
    categoryName = "UX/UI дизайн";
    categoryDescription = "Проектирование пользовательских интерфейсов";
    projectExample = "Макет в Figma";
    basePrice = 8000;
    break;
  case "other":
    categoryName = "Другое";
    categoryDescription = "Различные цифровые решения";
    projectExample = "Собственный проект";
    basePrice = 12000;
    break;
  default:
    categoryName = "Категория не найдена";
    categoryDescription = "Неизвестный тип";
    projectExample = "—";
    basePrice = 0;
    break;
}

document.querySelector("#categoryNameText").textContent = categoryName;
document.querySelector("#categoryDescText").textContent = categoryDescription;
document.querySelector("#projectExampleText").textContent = projectExample;

//ЗАДАНИЕ 2: Проверка доступа и расчет скидки
let accessMessage;
let discountPercent;
let discountAmount = 0;
let finalPrice = 0;
let discountPercentText;
let discountAmountText;
let finalPriceText;
let basePriceText;

if (!isRegistered) {
  accessMessage = "Сначала зарегистрируйтесь";
} else if (age < 18) {
  accessMessage = "Доступ запрещён: только с 18 лет";
} else if (userRole === "student" || userRole === "teacher") {
  accessMessage = "Доступ разрешён";
} else {
  accessMessage = "Доступ запрещён: недостаточно прав";
}

if (userRole === "student") {
  discountPercent = 30;
} else if (userRole === "teacher") {
  discountPercent = 20;
} else {
  discountPercent = 0;
}

if (basePrice < 0) {
  accessMessage = "Ошибка: некорректная исходная цена";
  basePriceText = "Ошибка";
  discountPercentText = "—";
  discountAmountText = "—";
  finalPriceText = "—";
} else {
  discountAmount = (basePrice * discountPercent) / 100;
  finalPrice = basePrice - discountAmount;

  basePriceText = basePrice.toLocaleString() + " сом";
  discountPercentText = discountPercent + "%";
  discountAmountText = discountAmount.toLocaleString() + " сом";
  finalPriceText = finalPrice.toLocaleString() + " сом";
}

document.querySelector("#userRoleText").textContent = userRole;
document.querySelector("#isRegisteredText").textContent = isRegistered ? "Да" : "Нет";
document.querySelector("#basePriceText").textContent = basePriceText;
document.querySelector("#accessText").textContent = accessMessage;
document.querySelector("#discountPercentText").textContent = discountPercentText;
document.querySelector("#discountAmountText").textContent = discountAmountText;
document.querySelector("#finalPriceText").textContent = finalPriceText;

//ЗАДАНИЕ 4: Итоговая карточка разработчика
let projectStatus = (projectsCount >= 5 && accessMessage === "Доступ разрешён")
  ? "Завершён"
  : "В разработке";

document.querySelector("#cardName").textContent = studentName;
document.querySelector("#cardAge").textContent = age + " лет";
document.querySelector("#cardAgeStatus").textContent = ageStatus;
document.querySelector("#cardProjects").textContent = String(projectsCount);
document.querySelector("#cardDevLevel").textContent = devLevel;
document.querySelector("#cardExperience").textContent = experience + " мес.";
document.querySelector("#cardJunior").textContent = juniorStatus;
document.querySelector("#cardCategory").textContent = categoryName;
document.querySelector("#cardCategoryDesc").textContent = categoryDescription;
document.querySelector("#cardExample").textContent = projectExample;
document.querySelector("#cardAccess").textContent = accessMessage;
document.querySelector("#cardBasePrice").textContent = basePriceText;
document.querySelector("#cardDiscount").textContent = discountPercentText + " (" + discountAmountText + ")";
document.querySelector("#cardFinalPrice").textContent = finalPriceText;
document.querySelector("#cardProjectStatus").textContent = projectStatus;


// =====================================================================
// ЛАБОРАТОРНАЯ РАБОТА №11. Переключатель темы (задания 01–05)
// FAQ и слайдер отзывов находятся на главной странице (index.html).
// ЛР14: тема общая с главной страницей (LocalStorage)
// Небезопасная вставка HTML не используется: только textContent и classList.
// =====================================================================

// ЗАДАНИЕ 01. Проверка исходной страницы
// Скрипт подключён с defer, поэтому DOM уже готов.
console.log("Задание 01: JS подключён, страница загружена");
// ЛР14 Задание 03: сохраняем тему в localStorage
const themeBtn = document.querySelector(".theme-toggle");

function applyTheme(isDark) {
  if (isDark) {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀";
    themeBtn.setAttribute("aria-label", "Переключить на светлую тему");
  } else {
    document.body.classList.remove("dark");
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
