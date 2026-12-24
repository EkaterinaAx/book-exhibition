

const books = [
  {
    title: "Смерть под куранты",
    author: "Валерий Шарапов",
    genre: "Детектив",
    cover: "book-01.jpg",
    note: "Праздничные дни становятся временем загадок и расследования. Детективная история для тех, кто любит тайны, неожиданные повороты и напряжённую атмосферу."
  },
  {
    title: "И вот настало Рождество",
    author: "Эмма Хэзерингтон",
    genre: "Рождественская история",
    cover: "book-02.jpg",
    note: "История о Рождестве, надежде и человеческих отношениях. Книга приглашает ненадолго остановиться, почувствовать атмосферу праздника и поверить в маленькие чудеса."
  },
  {
    title: "Снежный шар",
    author: "Эми Уилсон",
    genre: "Зимняя история",
    cover: "book-03.jpg",
    note: "Зимняя история с атмосферой снежной сказки. Книга напоминает, что за привычными событиями порой скрываются удивительные открытия."
  },
  {
    title: "Экспресс в Рождество",
    author: "Эльма Троу",
    genre: "Рождественская история",
    cover: "book-04.jpg",
    note: "Путешествие навстречу Рождеству, новым встречам и неожиданным событиям. Уютная история для тех, кто любит праздничное настроение."
  },
  {
    title: "Зима",
    author: "Али Смит",
    genre: "Современная проза",
    cover: "book-05.jpg",
    note: "Роман о семье, памяти, времени и непростых человеческих отношениях. Зима здесь становится не только временем года, но и особым состоянием души."
  },
  {
    title: "Святочные рассказы. XXI век",
    author: "Сборник",
    genre: "Рассказы",
    cover: "book-06.jpg",
    note: "Сборник святочных историй, продолжающих традицию рассказов о чуде, милосердии и надежде. Разные голоса и сюжеты объединены атмосферой зимнего праздника."
  },
  {
    title: "Снегурочка. О мимолётности жизни",
    author: "Александр Островский",
    genre: "Классика",
    cover: "book-07.jpg",
    note: "Знаменитая пьеса Александра Островского о Снегурочке, мире природы, любви и выборе. Поэтичная история о красоте и быстротечности жизни."
  },
  {
    title: "За пять минут до января",
    author: "Алиса Лунина",
    genre: "Новогодняя история",
    cover: "book-08.jpg",
    note: "История на пороге Нового года — времени ожиданий, надежд и неожиданных перемен. Для тех, кто любит верить, что всё самое интересное ещё впереди."
  },
  {
    title: "Самый тёплый Новый год. Русские узоры. Вяжем на спицах ёлочные шары",
    author: "Анастасия Лайт",
    genre: "Рукоделие",
    cover: "book-09.jpg",
    note: "Книга для тех, кто любит создавать праздничное настроение своими руками. Идеи вязания ёлочных шаров с русскими узорами помогут украсить дом и сделать праздник особенным."
  },
  {
    title: "Камин для Снегурочки",
    author: "Дарья Донцова",
    genre: "Детектив",
    cover: "book-10.jpg",
    note: "Ироническая детективная история с фирменным юмором, загадками и неожиданными поворотами. Отличный вариант для лёгкого праздничного чтения."
  },
  {
    title: "Сказка о снежной принцессе",
    author: "Ася Лавринович",
    genre: "Молодёжная проза",
    cover: "book-11.jpg",
    note: "Зимняя история с атмосферой сказки, чувствами и неожиданными поворотами. Книга для тех, кто любит романтику и волшебное настроение."
  },
  {
    title: "Кто не спрятался",
    author: "Яна Вагнер",
    genre: "Детектив",
    cover: "book-12.jpg",
    note: "Напряжённая история о людях, оказавшихся в необычных обстоятельствах. Постепенно наружу выходят тайны, страхи и неожиданные стороны человеческих характеров."
  },
  {
    title: "Белая королева",
    author: "Евгения Сафонова",
    genre: "Зимняя история",
    cover: "book-13.jpg",
    note: "История с холодной, загадочной атмосферой, в которой переплетаются человеческие чувства и тайны. Для любителей необычных сюжетов."
  },
  {
    title: "Зимняя романтика. Книгаадвент о любви",
    author: "Автор не указан",
    genre: "Романтическая история",
    cover: "book-14.jpg",
    note: "Книга-адвент, которая предлагает открывать для себя романтические истории шаг за шагом. Зимнее настроение, ожидание праздника и любовь."
  },
  {
    title: "Семейная история. Зима в Раю",
    author: "Елена Арсеньева",
    genre: "Семейная проза",
    cover: "book-15.jpg",
    note: "Семейная история о близких людях, отношениях и событиях, которые меняют привычный уклад. Зима становится фоном для важных открытий."
  },
  {
    title: "Секрет",
    author: "Юся Новикова",
    genre: "Современная проза",
    cover: "book-16.jpg",
    note: "История, в центре которой — тайна и её влияние на отношения между людьми. Книга для тех, кому нравятся эмоциональные сюжеты и неожиданные открытия."
  },
  {
    title: "Боссов сын, или Я принимаю бой!",
    author: "Оксана Алексеева",
    genre: "Молодёжная проза",
    cover: "book-17.jpg",
    note: "История о характере, смелости и непростых отношениях. Героям предстоит разобраться в себе и научиться принимать вызовы."
  },
  {
    title: "Зима, любовь, экстрим и хаски",
    author: "Женя Онегина",
    genre: "Романтическая история",
    cover: "book-18.jpg",
    note: "Зимняя романтическая история с приключениями, яркими эмоциями и очаровательными хаски. Для тех, кто мечтает о снежных пейзажах и тёплых чувствах."
  },
  {
    title: "По ту сторону льда",
    author: "Александр Ващиков",
    genre: "Зимняя история",
    cover: "book-19.jpg",
    note: "История, в которой лёд становится границей между привычным и неизведанным. Атмосфера зимы и испытаний сопровождает героев на пути к открытиям."
  },
  {
    title: "Вечера на хуторе близ Диканьки",
    author: "Н. В. Гоголь",
    genre: "Классика",
    cover: "book-20.jpg",
    note: "Знаменитый цикл повестей Николая Гоголя, наполненный украинским фольклором, юмором, мистикой и народными обычаями. Особенно уютное чтение в зимние вечера."
  },
  {
    title: "Северный ветер",
    author: "Николай Иванов",
    genre: "Зимняя история",
    cover: "book-21.jpg",
    note: "История с северным характером и атмосферой суровой природы. Книга для тех, кого привлекают холодные пейзажи и сильные человеческие истории."
  },
  {
    title: "Ананасы в шампанском",
    author: "Игорь Северянин",
    genre: "Поэзия",
    cover: "book-22.jpg",
    note: "Знаменитый сборник поэта Серебряного века Игоря Северянина. Его стихи наполнены музыкальностью, необычными образами и ощущением праздника."
  },
  {
    title: "Я спряду тебе счастье",
    author: "Ирина Богданова",
    genre: "Современная проза",
    cover: "book-23.jpg",
    note: "Тёплая история о надежде, душевной близости и поиске счастья. Книга для спокойного чтения и размышлений."
  }
];

const grid = document.getElementById("book-grid");
const filters = document.querySelectorAll(".filter");
const dialog = document.getElementById("book-dialog");

function renderBooks(filter = "Все") {
  const filteredBooks = filter === "Все"
    ? books
    : books.filter(book => book.genre === filter);

  grid.innerHTML = "";

  filteredBooks.forEach((book, index) => {
    const card = document.createElement("article");
    card.className = "book-card";

    const cover = document.createElement("img");
    cover.className = "book-cover";
    cover.src = book.cover;
    cover.alt = `Обложка книги «${book.title}»`;
    cover.loading = "lazy";
    cover.onerror = () => {
      cover.alt = "Обложка не найдена";
      cover.classList.add("cover-missing");
    };

    const info = document.createElement("div");
    info.className = "book-info";

    const genre = document.createElement("span");
    genre.className = "book-genre";
    genre.textContent = book.genre;

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.className = "book-author";
    author.textContent = book.author;

    const button = document.createElement("button");
    button.className = "more-button";
    button.type = "button";
    button.textContent = "Подробнее";
    button.addEventListener("click", () => openBook(book));

    info.append(genre, title, author, button);
    card.append(cover, info);
    grid.append(card);
  });
}

function openBook(book) {
  document.getElementById("dialog-cover").src = book.cover;
  document.getElementById("dialog-cover").alt = `Обложка книги «${book.title}»`;
  document.getElementById("dialog-genre").textContent = book.genre;
  document.getElementById("dialog-title").textContent = book.title;
  document.getElementById("dialog-author").textContent = book.author;
  document.getElementById("dialog-note").textContent = book.note;
  dialog.showModal();
}

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderBooks(button.dataset.filter);
  });
});

document.querySelector(".close").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    dialog.close();
  }
});

renderBooks();
