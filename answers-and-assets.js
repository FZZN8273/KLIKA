// Semua path memakai nama file asli kamu (1 folder dengan index.html)
const AUDIO_FILES = {
  bgmCalm: "pianotenang.mp3",
  bgmParty: "7-Дискотека Авария - Новогодняя.mp3",
  voices: {
    opening: "opening.opus",
    ch1_2026: "babak1.opus",
    ch2_whatif: "babak2.opus",
    ch3_piter: "babak3.opus",
    ch4_pause: "babak4.opus",
    ending: "ending.opus"
  }
};

// Surat Tahun Baru 2027 (tanpa bahasan asrama/dokumen; fokus kesibukan 2026 & makna "Have a great day")
// Catatan: kalau dikirim sudah masuk 1 Jan 2027, ganti baris pertama jadi "С Новым 2027 годом!"
const LETTER_DATA = {
  badge: "ПИСЬМО // 2027",
  title: "Привет, Ксюша!",
  subtitle: "С наступающим Новым 2027 годом!",
  paragraphs: [
    "Знаю, в этом году у нас обоих был настоящий завал — да ещё и связь, VPN и история со сломанным телефоном мешали общаться так часто, как раньше. Кстати, надеюсь, с телефоном и доступом к старому аккаунту всё уже наладилось)",
    "И насчёт твоего видео с мамой — я помню о нём. Без спешки, просто желаю, чтобы у вас всё получилось.",
    "Я тут подумал про наше «Have a great day». Со стороны это может казаться однообразным — вроде просто одна и та же фраза изо дня в день. Но для нашей дружбы в ней правда глубокий смысл: это маленькое «я рядом, ты важна, я о тебе помню», даже когда между нами тысячи километров.",
    "Так что ты готова в 2027-м снова вернуть эту нашу «однообразную», но такую ценную традицию?)) Без давления, конечно — даже если в завале успеем только пару слов или стикер.",
    "Спасибо, что ты есть. Ты моя первая подруга из России, и именно благодаря тебе я ещё сильнее полюбил Россию, её язык и культуру.",
    "Береги себя в новом году. Пусть 2027-й будет для тебя тёплым, спокойным и полным маленьких радостей."
  ],
  signature: "— Фаузан 🇮🇩🤝🇷🇺"
};

// Alur lengkap visual novel (Opening + Babak 1–4 + Ending)
const CHAPTERS = [
  {
    id: "opening",
    navLabel: "СТАРТ",
    badge: "НАЧАЛО // 2027",
    accent: "#FFD166",
    bgmMode: "calm",
    voiceKey: "opening",
    voiceLabel: "Привет, Ксюша! (голос)",
    introTitle: "С наступающим 2027 годом!",
    introSub: "Маленькая интерактивная открытка от Фаузана. Работает без VPN, можно листать в своём темпе и пропускать любой вопрос :)",
    steps: [{ type: "hero" }]
  },
  {
    id: "chapter1",
    navLabel: "2026",
    badge: "ГЛАВА 01 // 2026",
    accent: "#72D6C9",
    bgmMode: "calm",
    voiceKey: "ch1_2026",
    voiceLabel: "Глава 1: Наши моменты 2026",
    introTitle: "Наши моменты 2026",
    introSub: "Всё, что ты присылала и чем делилась — я всё сохранил.",
    steps: [
      {
        type: "card",
        section: "assets",
        id: "leningrad_ribbon",
        mediaType: "image",
        file: "1003183671.jpg",
        cropMode: "tg-top",
        bgmMode: "calm",
        title: "27 января",
        captionRu: "День снятия блокады Ленинграда. Спасибо, что делишься историей Питера — и да, я до сих пор улыбаюсь с того милого «feeds» вместо «ленточка»)).",
        questionRu: "Какая дата или традиция в России кажется тебе самой важной?",
        options: [
          { label: "9 мая — День Победы", reply: "Тоже очень уважаю эту дату. Помню, как поздравлял тебя с ней." },
          { label: "27 января — память о блокаде", reply: "История Питера правда сильная. Спасибо, что познакомила меня с ней." },
          { label: "Православные праздники", reply: "Да, мне всегда интересно узнавать от тебя о них." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "neva_video",
        mediaType: "video",
        file: "VID_20261230_163523_691.mp4.mov",
        mutedDefault: false,
        bgmMode: "calm",
        title: "Замёрзшая Нева",
        captionRu: "Та самая Нева у Эрмитажа и зимний ветер. Я ещё не был в Питере, но благодаря твоим видео как будто уже побывал там.",
        questionRu: "Если я всё-таки доеду до Питера зимой, куда пойдём первым делом?",
        options: [
          { label: "В Эрмитаж — греться и смотреть искусство", reply: "Отличный план, особенно про «греться» :D" },
          { label: "На набережную Невы (только тепло одеться!)", reply: "Принял, беру самую тёплую куртку и шарф." },
          { label: "В уютную кофейню за горячим чаем", reply: "Идеально после питерского ветра." },
          { label: "Зависит от погоды", reply: "Справедливо, с погодой в Питере не спорят)" }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "snow_dog",
        mediaType: "image",
        file: "1003183658.jpg",
        bgmMode: "calm",
        title: "Маленький свет в снегу",
        captionRu: "Просто пёсель в снегу со светящимся зелёным ошейником. Мой любимый зимний вайб — даже в темноте и холоде есть маленький свет.",
        questionRu: "Как зовут этого героя? И как он вообще переносит зиму?",
        options: [
          { label: "Обожает снег и бегать по сугробам", reply: "Завидую его энергии зимой!)" },
          { label: "Просто милый знакомый пёс", reply: "Всё равно передавай ему привет от меня)" },
          { label: "Расскажу потом в чате", reply: "Буду ждать официального знакомства :D" }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "gum_rink",
        mediaType: "video",
        file: "VID_20261230_163346_031.mp4.mov",
        mutedDefault: true,
        bgmMode: "party",
        title: "ГУМ-Каток",
        captionRu: "Мой план на будущее — поучиться у тебя кататься на коньках. Даже если ты всё ещё говоришь «я не эксперт :(».",
        questionRu: "Как думаешь, сколько раз я упаду в первый день на катке?",
        options: [
          { label: "0 — ты справишься!", reply: "Вот это вера в меня! Постараюсь не подвести)" },
          { label: "3–5 раз (классика)", reply: "Звучит реалистично, главное — аккуратно :D" },
          { label: "После десятого перестанем считать", reply: "Ладно, назовём это частью тренировки." },
          { label: "Зависит от того, как научу :)", reply: "Я знал, что могу положиться на «не эксперта»!)" }
        ],
        allowCustomText: false
      },
      {
        type: "card",
        section: "assets",
        id: "birthday_collage",
        mediaType: "image",
        file: "1003183679.jpg",
        cropMode: "tg-top",
        bgmMode: "calm",
        title: "10 фото на мой день рождения",
        captionRu: "Помню эти 10 фото и твоё «Selamat Ulang Tahun». Я всё сохранил и ничего не забыл. Теперь моя очередь сделать для тебя что-то тёплое.",
        questionRu: "Какой кадр из всех, что ты мне присылала, нравится тебе самой больше всего?",
        options: [
          { label: "Северное сияние (Аврора)", reply: "Мечта! Всё ещё хочу увидеть его вживую." },
          { label: "Байкал и камни", reply: "Фраза «colorful as Baikal» правда запомнилась." },
          { label: "Питер, горы и дорога", reply: "Обожаю твои фото из поездок!" },
          { label: "Все по-своему", reply: "Согласен, каждая картинка с душой." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "aurora_collage",
        mediaType: "image",
        file: "1003183730.jpg",
        bgmMode: "calm",
        title: "Северное сияние",
        captionRu: "Одно из моих любимых фото из твоего коллажа. Ты писала, что я «как аврора», но на самом деле такой же свет есть и в тебе.",
        questionRu: "Как думаешь, когда мы всё-таки увидим северное сияние?",
        options: [
          { label: "Обязательно доедем до Мурманска", reply: "Звучит как отличный план!" },
          { label: "Поймаю его ещё раз и пришлю тебе фото", reply: "Буду ждать новый кадр :)" },
          { label: "Главное — не замёрзнуть по дороге :)", reply: "Вот это точно правило номер один." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "mosque_values",
        mediaType: "image",
        file: "1003183686.jpg",
        cropMode: "side-bars",
        bgmMode: "calm",
        highlightTag: "★ МОЁ ЛЮБИМОЕ ФОТО ОТ ТЕБЯ",
        title: "Never give up your values",
        captionRu: "Самое дорогое фото из того коллажа. Спасибо, что всегда уважаешь мои ценности — и я правда стараюсь их не терять.",
        questionRu: "Какая ценность сейчас самая главная для тебя самой?",
        options: [
          { label: "Оставаться собой", reply: "Самое правильное. Ты правда настоящая." },
          { label: "Честность и искренность", reply: "Поэтому я и ценю нашу дружбу — без фальши." },
          { label: "Вера и внутренний покой", reply: "Очень уважаю это. Пусть внутри всегда будет опора." },
          { label: "Близкие и настоящие друзья", reply: "Тёплый ответ. Я рад быть среди твоих друзей." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "rocks_strength",
        mediaType: "image",
        file: "1003183731.jpg",
        bgmMode: "calm",
        title: "Don't give up",
        captionRu: "«Don't give up even if the world falling apart». В оригинале всё идеально — спасибо за эти слова, они правда помогают держаться.",
        questionRu: "Что помогает тебе самой не сдаваться, когда вокруг всё сыплется?",
        options: [
          { label: "Вера и тишина внутри", reply: "Сильная опора." },
          { label: "Мысль, что всё проходит", reply: "Очень мудро и спокойно." },
          { label: "Близкие и настоящие друзья", reply: "Я всегда рядом на расстоянии сообщения." },
          { label: "Просто выспаться и выпить чаю", reply: "Недооценённая суперсила :D" }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "ig_travel_grid",
        mediaType: "gallery",
        files: ["1003183363.jpg", "1003183365.jpg"],
        fileLabels: ["Поездки 1", "Поездки 2"],
        bgmMode: "calm",
        title: "Путешествия",
        captionRu: "Все твои поездки, горы, мечети, башни и тёплые кадры — через них я как будто тоже немного путешествую. Спасибо, что делишься миром так открыто.",
        questionRu: "Куда больше всего хочешь поехать в 2027 году?",
        options: [
          { label: "Снова в горы и на природу", reply: "Оттуда у тебя всегда невероятные кадры!" },
          { label: "В новый город России", reply: "Жду новый мини-репортаж из поездки :D" },
          { label: "К морю / в тёплые края", reply: "Может, когда-нибудь и до Индонезии долетишь)" },
          { label: "Пока не решила", reply: "Лучшие поездки часто случаются спонтанно." }
        ],
        allowCustomText: true
      }
    ]
  },
  {
    id: "chapter2",
    navLabel: "WHAT IF",
    badge: "ГЛАВА 02 // WHAT IF",
    accent: "#FF9EAA",
    bgmMode: "party",
    voiceKey: "ch2_whatif",
    voiceLabel: "Глава 2: А что, если...",
    introTitle: "А что, если... + помнишь 2026-й?",
    introSub: "Немного добрых воспоминаний из нашей переписки и пара лёгких «а что, если».",
    steps: [
      {
        type: "card",
        section: "whatif",
        id: "mem_first_card",
        mediaType: "sticker",
        sticker: "💌😄",
        stickerSub: "Новогодний привет из 2025-го",
        bgmMode: "party",
        title: "Флешбэк #1",
        captionRu: "Вспомнил свою самую первую HTML-открытку для тебя)",
        questionRu: "Помнишь, что ты написала про ту первую новогоднюю открытку в 2025-м?",
        options: [
          { label: "«Меня чуть инфаркт не хватил с твоими смайликами, Фаузан)»", reply: "Даа! Обещаю, в этот раз смайликов поменьше :D" },
          { label: "«Красивый сайт, но много всего»", reply: "Поэтому сейчас стараюсь делать уютнее и проще)" },
          { label: "Ой, уже не помню, но было мило)", reply: "Ты написала про смайлики — я смеялся весь вечер!" }
        ],
        allowCustomText: false
      },
      {
        type: "card",
        section: "whatif",
        id: "mem_roadtrip_python",
        mediaType: "sticker",
        sticker: "🚗🐍",
        stickerSub: "Джакарта → Джокьякарта (602 км)",
        bgmMode: "party",
        title: "Флешбэк #2",
        captionRu: "Та самая дорога на Ид и питон, который спрятался под капотом машины в Семаранге.",
        questionRu: "Если бы ты сидела со мной в машине в той поездке — как бы отреагировала?",
        options: [
          { label: "Выбежала бы быстрее всех :D", reply: "Я бы тоже, если честно, не стал проверять храбрость)" },
          { label: "Сняла бы видео в тг-канал!", reply: "Точно набрало бы просмотров больше всех постов)" },
          { label: "Спокойно смотрела бы в окно (как в дороге с мамой)", reply: "Уважение за стальные нервы!" },
          { label: "Правда забыла про питона — расскажи заново!", reply: "Без проблем, история до сих пор звучит как кино." }
        ],
        allowCustomText: false
      },
      {
        type: "card",
        section: "whatif",
        id: "mem_inside_jokes",
        mediaType: "sticker",
        sticker: "☕📚",
        stickerSub: "Наш личный словарь 2026",
        bgmMode: "party",
        title: "Флешбэк #3",
        captionRu: "За один год у нас накопилось столько своих фраз и историй.",
        questionRu: "Какой момент нашего 2026-го тебе запомнился ярче всего?",
        options: [
          { label: "«Nerd and nerdy nerd» vs «два берега, одна река»", reply: "Лучшее определение нашей дружбы, честно)" },
          { label: "«Битва за такджил» и Прощёное воскресенье", reply: "Две традиции, которые неожиданно оказались рядом." },
          { label: "«Feeds» вместо ленточки 27 января", reply: "Официально моё любимое слово года!)" },
          { label: "«ein / einen», «дОма / домА» и твои падежи", reply: "Падежи до сих пор снились мне пару раз :D" }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "whatif",
        id: "whatif_indonesia",
        mediaType: "sticker",
        sticker: "🇮🇩🌊",
        stickerSub: "А что, если...",
        bgmMode: "party",
        title: "Индонезия",
        captionRu: "Пофантазируем на пару секунд: ты наконец-то долетела до Индонезии.",
        questionRu: "Что бы ты попробовала в Индонезии первым делом?",
        options: [
          { label: "Пляж Дрини и горы", reply: "Отличный выбор — там правда спокойно и красиво." },
          { label: "Уличную еду и «битву за такджил»", reply: "Тогда готовься к очень весёлой очереди перед закатом)" },
          { label: "Прокатиться на метро Блок М (без питонов!)", reply: "Обещаю маршрут только по городу и без сюрпризов :D" },
          { label: "Практиковать gemas, baper и salting", reply: "Только salting в версии happy ending!" }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "whatif",
        id: "whatif_evening",
        mediaType: "sticker",
        sticker: "🎶🕯️",
        stickerSub: "Свободный вечер в 2027",
        bgmMode: "calm",
        title: "Если появится свободный вечер",
        captionRu: "Без планов и дедлайнов — просто один спокойный вечер.",
        questionRu: "Что выберем, когда у нас обоих наконец-то не будет завала?",
        options: [
          { label: "Попробую твою игру PELITA", reply: "Ого, скину ссылку ещё раз, как будешь готова!" },
          { label: "Послушаем «Прогулки по воде» и «Апрель»", reply: "Очень тёплый и душевный вариант." },
          { label: "Обсудим Кафку и Достоевского", reply: "Наш классический клуб «nerd and nerdy nerd»)" },
          { label: "Просто пожелаем друг другу «Have a great day»)", reply: "Иногда это лучше всего на свете." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "whatif",
        id: "whatif_have_great_day",
        mediaType: "sticker",
        sticker: "🌅💛",
        stickerSub: "Маленькая традиция с большим смыслом",
        bgmMode: "calm",
        highlightTag: "★ ГЛАВНЫЙ ВОПРОС ГОДА",
        title: "«Have a great day»",
        captionRu: "Со стороны эта фраза звучит однообразно. Но именно в этом постоянстве для меня и прячется её главный смысл — тепло и память друг о друге.",
        questionRu: "А что, если в 2027-м мы снова вернём эту «однообразную», но такую ценную традицию — даже когда завал и VPN не работает?",
        options: [
          { label: "Да, погнали!", reply: "Договорились! Have a great day, Ксюша))" },
          { label: "Хотя бы пару слов или стикер :)", reply: "Даже один стикер уже многое значит." },
          { label: "Только если ты сам будешь нормально спать!", reply: "Поймала с поличным — постараюсь ложиться раньше :D" }
        ],
        allowCustomText: true
      }
    ]
  },
  {
    id: "chapter3",
    navLabel: "СПбГУ",
    badge: "ГЛАВА 03 // ПИТЕР",
    accent: "#A8D8FF",
    bgmMode: "calm",
    voiceKey: "ch3_piter",
    voiceLabel: "Глава 3: Питер и учёба",
    introTitle: "Питер и учёба",
    introSub: "«Два берега, одна река» — несколько вопросов о городе моей мечты и твоём универе.",
    steps: [
      {
        type: "card",
        section: "university",
        id: "uni_vibe",
        mediaType: "sticker",
        sticker: "🎓☕",
        stickerSub: "Санкт-Петербург",
        bgmMode: "calm",
        title: "Учёба в Питере",
        captionRu: "Небольшое интервью с моей главной студенткой из Питера.",
        questionRu: "Как вообще учёба в Питере? Честно — выживание или кайф?",
        options: [
          { label: "Кайф, но не высыпаюсь", reply: "Похоже, это официальный девиз всех студентов)" },
          { label: "Спасают дебаты и интересные пары", reply: "Круто, когда есть то, что реально цепляет." },
          { label: "Держусь на чае и вере в чудо", reply: "Легендарная связка, беру на заметку!" },
          { label: "Расскажу потом :)", reply: "Без проблем, когда будет время." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "university",
        id: "uni_hardest",
        mediaType: "sticker",
        sticker: "🌬️📖",
        stickerSub: "Тест на выживание",
        bgmMode: "calm",
        title: "Главный босс",
        captionRu: "Надо заранее знать, к чему готовиться морально.",
        questionRu: "Что сложнее пережить студенту из Индонезии — ветер с Невы или экзамены на русском?",
        options: [
          { label: "Ветер с Невы (это база)", reply: "Окей, значит тёплая куртка — приоритет номер один." },
          { label: "Экзамены (особенно падежи!)", reply: "Ну вот, я так и знал, что падежи меня найдут :D" },
          { label: "И то и другое — удачи, Фаузан :D", reply: "Спасибо за честность, морально готовлюсь)" },
          { label: "Главное — тёплая куртка", reply: "Записал в чек-лист!" }
        ],
        allowCustomText: false
      },
      {
        type: "card",
        section: "university",
        id: "uni_tour",
        mediaType: "sticker",
        sticker: "🗺️🏛️",
        stickerSub: "Виртуальный тур",
        bgmMode: "calm",
        title: "Первый маршрут",
        captionRu: "Представим, что у нас есть один свободный день в Питере.",
        questionRu: "Какое место в Питере или рядом с универом ты бы показала мне в первую очередь?",
        options: [
          { label: "Набережная Невы", reply: "Классика — с этого и начнём!" },
          { label: "Любимая кофейня", reply: "Звучит супер уютно." },
          { label: "Самый красивый корпус", reply: "Хочу увидеть его своими глазами!" },
          { label: "Тихий питерский двор", reply: "Люблю такие атмосферные места." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "university",
        id: "uni_advice",
        mediaType: "sticker",
        sticker: "🧭🧣",
        stickerSub: "Совет от старшей подруги",
        bgmMode: "calm",
        title: "Флешбэк про СПбГУ",
        captionRu: "Небольшая отсылка к нашему старому разговору.",
        questionRu: "Помнишь, ты как-то писала: «если будешь учиться в СПбГУ, может увидимся»? Какой один совет дашь мне на будущее?",
        options: [
          { label: "Выспись перед парами", reply: "Мне, как человеку, который ложится в 2 ночи, это особенно нужно)" },
          { label: "Учи падежи, ну хоть чуть-чуть", reply: "Обещаю стараться (без обещаний насчёт родительного))" },
          { label: "Бери термос и хороший шарф", reply: "Уже добавил в мысленный список." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "university",
        id: "uni_nerd_talk",
        mediaType: "sticker",
        sticker: "🌍💡",
        stickerSub: "Nerd talk (по желанию)",
        bgmMode: "calm",
        title: "Что тебя сейчас цепляет?",
        captionRu: "Если нет сил писать — спокойно нажми «Пропустить».",
        questionRu: "Какая тема в учёбе или международных отношениях сейчас тебя правда цепляет?",
        options: [
          { label: "Пока перерыв от учёбы, расскажу позже :)", reply: "Правильно, на каникулах надо отдыхать." }
        ],
        allowCustomText: true
      }
    ]
  },
  {
    id: "chapter4",
    navLabel: "ПАУЗА",
    badge: "ГЛАВА 04 // ПАУЗА!",
    accent: "#FF8A5B",
    bgmMode: "party",
    voiceKey: "ch4_pause",
    voiceLabel: "Глава 4: Маленькая пауза",
    introTitle: "Маленькая пауза",
    introSub: "Выдохни, улыбнись — и на секунду переключимся на мем.",
    steps: [
      {
        type: "card",
        section: "assets",
        id: "meme_taxi",
        mediaType: "video",
        file: "1003183688.mp4",
        startAtSeconds: 6,
        mutedDefault: true,
        videoNote: "Начало с 0:06 · звук выкл. по умолчанию (для тишины и уюта)",
        bgmMode: "party",
        title: "«Мам, вызывай такси!»",
        captionRu: "На случай, если 2026-й решит уехать без нас — просто «Мам, вызывай такси!»))",
        questionRu: "Этот мем вообще зашёл или мимо? :D",
        options: [
          { label: "Жиза! Посмеялась", reply: "Ура, миссия по поднятию настроения выполнена!" },
          { label: "Классика, знаю его", reply: "Вот я и говорю — проверенный вариант)" },
          { label: "У меня есть мемы и получше!", reply: "Скидывай потом в чат, заценю!)" }
        ],
        allowCustomText: false
      }
    ]
  },
  {
    id: "ending",
    navLabel: "ПИСЬМО",
    badge: "ФИНАЛ // 2027",
    accent: "#FFD166",
    bgmMode: "calm",
    voiceKey: "ending",
    voiceLabel: "Финал: Береги себя в 2027-м!",
    introTitle: "Из 2010-го в 2027-й",
    introSub: "Три тёплых кадра перед письмом.",
    steps: [
      {
        type: "card",
        section: "assets",
        id: "time_pixel",
        mediaType: "image",
        file: "1003183428.jpg",
        bgmMode: "calm",
        title: "Со временем (2010 → 2024 → 2026)",
        captionRu: "Посмотри, какой путь ты прошла. Не знаю, было ли взросление лёгким, но ты справилась — и я правда рад, что часть этого пути мы прошли как друзья.",
        questionRu: "Если описать твой 2026-й одним настроением — каким он был?",
        options: [
          { label: "Тяжёлым, но я справилась", reply: "И это уже большая победа. Горжусь тобой." },
          { label: "Разным — и смех, и усталость", reply: "Честно. Жизнь примерно такая и есть." },
          { label: "Полон поездок и открытий", reply: "Рад, что смог увидеть часть из них через твои фото)" },
          { label: "Хорошо, что он заканчивается :D", reply: "Хаха, жиза! Пусть 2027-й будет полегче." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "room_2010",
        mediaType: "image",
        file: "1003183474.jpg",
        bgmMode: "calm",
        title: "Dejavu 2010",
        captionRu: "Если бы та маленькая Ксюша из 2010-го увидела тебя сейчас, она бы точно улыбнулась. Ты выросла сильной и настоящей — и не потеряла доброту.",
        questionRu: "Что бы ты коротко сказала себе из 2010 года?",
        options: [
          { label: "«Не бойся, ты справишься»", reply: "Очень тёплые слова. Ты и правда справляешься." },
          { label: "«Ты будешь много путешествовать!»", reply: "Спойлер, которому маленькая ты точно бы обрадовалась)" },
          { label: "«Береги себя и не спеши взрослеть»", reply: "Согласен. И в 2027-м тоже береги себя." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "slide_safe",
        mediaType: "image",
        file: "1003183368.jpg",
        cropMode: "ig-slide",
        bgmMode: "calm",
        title: "Нас перестанут обижать? — Да!",
        captionRu: "Я правда хочу, чтобы в 2027-м рядом с тобой было больше тех, с кем тепло и спокойно.",
        questionRu: "Что принесло бы тебе больше спокойствия в 2027 году?",
        options: [
          { label: "Хороший сон (прощай, бессонница!)", reply: "От души желаю тебе нормального сна!" },
          { label: "Меньше учёбы и стресса", reply: "Пусть завалов станет хотя бы чуть меньше." },
          { label: "Больше поездок и прогулок", reply: "Буду ждать новые фото и истории из поездок)" },
          { label: "Просто тёплые люди рядом", reply: "Ты правда это заслуживаешь." }
        ],
        allowCustomText: true
      },
      { type: "letter" },
      { type: "summary" }
    ]
  }
];

// ======================================================
// PENYIMPANAN JAWABAN DI JS (memori + localStorage)
// ======================================================
const STORAGE_KEY = "ksenia_ny2027_answers_v1";

function createEmptyState() {
  return {
    updatedAt: null,
    assets: {},
    whatif: {},
    university: {}
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw);
    return {
      updatedAt: parsed.updatedAt || null,
      assets: parsed.assets || {},
      whatif: parsed.whatif || {},
      university: parsed.university || {}
    };
  } catch {
    return createEmptyState();
  }
}

let answersState = loadState();

function persistState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answersState));
  } catch {
    // Tetap jalan di memori walau storage diblokir browser
  }
}

function saveAnswer(section, id, question, choice, customText = "", reply = "") {
  if (!answersState[section]) answersState[section] = {};
  answersState[section][id] = {
    question,
    choice: choice || null,
    customText: (customText || "").trim() || null,
    reply: reply || null,
    answeredAt: new Date().toISOString()
  };
  answersState.updatedAt = new Date().toISOString();
  persistState();
}

function skipAnswer(section, id, question) {
  saveAnswer(section, id, question, "Пропущено (позже)", "", "Без проблем, когда будет время)");
}

function resetAllAnswers() {
  answersState = createEmptyState();
  persistState();
}

function buildSummaryText() {
  const sections = [
    { key: "assets", heading: "📸 По фото и видео 2026:" },
    { key: "whatif", heading: "✨ «А что, если...» и флешбэки:" },
    { key: "university", heading: "🎓 Про Питер и учёбу / СПбГУ:" }
  ];

  const lines = ["Ответы Ксюши — Новый год 2027 🎄✨", ""];
  let total = 0;

  sections.forEach(({ key, heading }) => {
    const entries = Object.values(answersState[key] || {});
    if (!entries.length) return;
    lines.push(heading);
    entries.forEach((item) => {
      total += 1;
      const ans = [item.choice, item.customText].filter(Boolean).join(" — ");
      lines.push(`• ${item.question}`);
      lines.push(`  → ${ans || "—"}`);
    });
    lines.push("");
  });

  if (!total) {
    lines.push("Пока ни одного ответа — можно просто сказать «Have a great day!» :)");
  }
  return lines.join("\n").trim();
}

async function copySummary() {
  const text = buildSummaryText();
  try {
    await navigator.clipboard.writeText(text);
    return { ok: true, text };
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return { ok, text };
  }
}

function downloadAnswersJSON() {
  const blob = new Blob([JSON.stringify(answersState, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ksenia-answers-2027.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
