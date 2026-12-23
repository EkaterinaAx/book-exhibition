

const books = [
  {
    title: "Смерть на каникулах",
    author: "Валерий Шарапов",
    genre: "Детектив",
    note: "Для тех, кто любит загадки, расследования и напряжённую атмосферу."
  },
  {
    title: "И вот настало Рождество",
    author: "Эмма Хезерингтон",
    genre: "Рождественская история",
    note: "Книга для уютного зимнего вечера и праздничного настроения."
  },
  {
    title: "Снежный шар",
    author: "Эми Уилсон",
    genre: "Зимняя история",
    note: "История с атмосферой зимней сказки и ожиданием маленького чуда."
  },
  {
    title: "Почта желаний",
    author: "Эльма Троу",
    genre: "Романтическая история",
    note: "Праздничные огни, письма и настроение, располагающее к доброй истории."
  },
  {
    title: "Зима",
    author: "Али Смит",
    genre: "Современная проза",
    note: "Для неспешного чтения и размышлений в холодное время года."
  },
  {
    title: "Святочные рассказы. XXI век",
    author: "Сборник",
    genre: "Рассказы",
    note: "Короткие истории для тех, кто любит читать понемногу и сохранять традицию святочного чтения."
  },
  {
    title: "Снегурочка",
    author: "Александр Островский",
    genre: "Пьеса",
    note: "Классическое произведение русской литературы, где зима становится частью сказочного мира."
  },
  {
    title: "За пять минут до января",
    author: "Алиса Лунина",
    genre: "Новогодняя история",
    note: "Выбор для тех, кто хочет продлить ощущение ожидания праздника."
  },
  {
    title: "Самый тёплый Новый год",
    author: "Анастасия Лайт",
    genre: "Новогодняя история",
    note: "Уютное чтение для снежного вечера и праздничных каникул."
  },
  {
    title: "Хамелеон для Снегурочки",
    author: "Дарья Донцова",
    genre: "Иронический детектив",
    note: "Для поклонников ироничных расследований, неожиданных поворотов и юмора."
  }
];

const grid = document.querySelector("#book-grid");
const dialog = document.querySelector("#book-dialog");

function render(filter = "Все") {
  grid.innerHTML = "";

  books.forEach((book, index) => {

    const isDetective =
      filter === "Детектив" &&
      book.genre.toLowerCase().includes("детектив");

    if (
      filter !== "Все" &&
      book.genre !== filter &&
      !isDetective
    ) {
      return;
    }

    const card = document.createElement("article");

    card.className = "book-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");

    card.innerHTML = `
      <div class="cover-wrap">
        <img
          src="images/book-${String(index + 1).padStart(2, "0")}.jpg"
          alt="Обложка книги ${book.title}"
          loading="lazy"
        >
      </div>

      <h3>${book.title}</h3>

      <div class="author">${book.author}</div>

      <span class="genre">${book.genre}</span>

      <div class="open-hint">
        Подробнее о книге ↗
      </div>
    `;

    const open = () => showBook(book, index);

    card.addEventListener("click", open);

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });

    grid.appendChild(card);
  });
}

function showBook(book, index) {

  document.querySelector("#dialog-cover").src =
    `images/book-${String(index + 1).padStart(2, "0")}.jpg`;

  document.querySelector("#dialog-cover").alt =
    `Обложка: ${book.title}`;

  document.querySelector("#dialog-genre").textContent =
    book.genre;

  document.querySelector("#dialog-title").textContent =
    book.title;

  document.querySelector("#dialog-author").textContent =
    book.author;

  document.querySelector("#dialog-note").textContent =
    book.note;

  dialog.showModal();
}

// Фильтры книг

document.querySelectorAll(".filter").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelector(".filter.active")
      ?.classList.remove("active");

    button.classList.add("active");

    render(button.dataset.filter);

  });

});

// Закрытие окна книги

document.querySelector(".close").addEventListener(
  "click",
  () => dialog.close()
);

dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    dialog.close();
  }
});

// Показываем все книги при открытии сайта

render();
