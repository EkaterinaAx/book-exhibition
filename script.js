

const books = [
  {title:"Смерть на каникулах",author:"Валерий Шарапов",genre:"Детектив",note:"Для любителей загадок и расследований."},
  {title:"И вот настало Рождество",author:"Эмма Хезерингтон",genre:"Рождественская история",note:"Для уютного зимнего вечера."},
  {title:"Снежный шар",author:"Эми Уилсон",genre:"Зимняя история",note:"История с атмосферой зимней сказки."},
  {title:"Почта желаний",author:"Эльма Троу",genre:"Романтическая история",note:"Праздничные огни и добрые истории."},
  {title:"Зима",author:"Али Смит",genre:"Современная проза",note:"Для неспешного зимнего чтения."},
  {title:"Святочные рассказы. XXI век",author:"Сборник",genre:"Рассказы",note:"Короткие истории для святочного чтения."},
  {title:"Снегурочка",author:"Александр Островский",genre:"Пьеса",note:"Классика русской литературы."},
  {title:"За пять минут до января",author:"Алиса Лунина",genre:"Новогодняя история",note:"Для праздничного настроения."},
  {title:"Самый тёплый Новый год",author:"Анастасия Лайт",genre:"Новогодняя история",note:"Уютное чтение для зимнего вечера."},
  {title:"Хамелеон для Снегурочки",author:"Дарья Донцова",genre:"Иронический детектив",note:"Ироничное расследование с юмором."}
];

const grid = document.querySelector("#book-grid");
const dialog = document.querySelector("#book-dialog");

function render(filter = "Все") {
  grid.innerHTML = "";

  books.forEach((book, index) => {
    if (filter !== "Все" &&
        book.genre !== filter &&
        !(filter === "Детектив" &&
          book.genre.includes("детектив"))) return;

    const card = document.createElement("article");
    card.className = "book-card";

    const img = document.createElement("img");
    img.src = `book-${String(index + 1).padStart(2, "0")}.jpg`;
    img.alt = `Обложка ${book.title}`;

    const cover = document.createElement("div");
    cover.className = "cover-wrap";
    cover.appendChild(img);

    const heading = document.createElement("h3");
    heading.textContent = book.title;

    const author = document.createElement("p");
    author.className = "author";
    author.textContent = book.author;

    const genre = document.createElement("span");
    genre.className = "genre";
    genre.textContent = book.genre;

    const hint = document.createElement("div");
    hint.className = "open-hint";
    hint.textContent = "Подробнее о книге ↗";

    card.append(cover, heading, author, genre, hint);
    card.addEventListener("click", () => showBook(book, index));

    grid.appendChild(card);
  });
}

function showBook(book, index) {
  document.querySelector("#dialog-cover").src =
    `book-${String(index + 1).padStart(2, "0")}.jpg`;

  document.querySelector("#dialog-title").textContent = book.title;
  document.querySelector("#dialog-author").textContent = book.author;
  document.querySelector("#dialog-genre").textContent = book.genre;
  document.querySelector("#dialog-note").textContent = book.note;

  dialog.showModal();
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    render(button.dataset.filter);
  });
});

document.querySelector(".close").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

render();
