// answers-and-assets.js — khusus konten & nama file aset asli di repo KLIKA
// (Logika penyimpanan jawaban & server ada di message.js agar tidak bentrok)
const AUDIO_FILES = {
  bgmCalm: "pianotenang.mp3",
  bgmWilliams: "John Williams - Home Alone - Somewhere In My Memory - Piano by Maximizer_2.mp3",
  voices: {
    opening: "opening.opus",
    ch1_2026: "babak1.opus",
    ch2_whatif: "babak2.opus",
    ch3_piter: "babak3.opus",
    ch4_pause: "babak4.opus",
    ending: "ending.opus"
  }
};

const UI_ASSETS = {
  quizBgNight: "IMG_864dcdf5-aa62-4a64-9095-999ca7af0c78.jpg",
  quizBgDay: "IMG_a79f004b-58af-4f1b-8ace-7bdb6bd74f10.jpg",
  nextBtnIcon: "IMG_ded297b1-917c-4b8b-a923-4053c8e1904a.png",
  letterPaperBg: "IMG_47b06824-eb14-440d-8b93-f6c50f286aa4.jpg"
};

const MEDIA = {
  leningrad_ribbon: "IMG_20261231_010215_201.jpg",
  neva_video: "VID_20261230_163523_691.mp4.mov",
  neva_vid_2: "VID_20261231_022524_491.mp4.mov",
  neva_vid_3: "VID_20261231_022512_522.mp4.mov",
  neva_photo_2: "IMG-20261230-WA0038_2.jpg",
  snow_dog: "IMG_20261230_163335_413.jpg",
  gum_rink: "VID_20261230_163346_031.mp4.mov",
  gum_rink_2: "VID_20261231_022512_522.mp4_2.mov",
  tele_1: "Screenshot_20261230-172054.jpg",
  tele_2: "Screenshot_20261230-172101.jpg",
  aurora_collage: "IMG_20261230_172036_120.jpg",
  mosque_values: "IMG_20261231_010442_324.jpg",
  rocks_strength: "IMG_20261231_010532_243.jpg",
  rocks_dontgiveup: "IMG_20261231_010457_115.jpg",
  travel_1: "Screenshot_20261230-135954.jpg",
  travel_2: "Screenshot_20261230-140105.jpg",
  meme_taxi: "Mommmmmmmmmm , call a taxi 🤣🤣🤣 - Meme GOD (720p, h264).mp4",
  time_pixel: "Screenshot_20261231-101516.jpg",
  room_2010: "IMG-20261230-WA9877.jpg",
  room_2010_alt: "IMG-20261230-WA9508.jpg",
  slide_safe: "Screenshot_20261231-100748.jpg",
  papez_formula: "WA_1798688045131.jpeg", // pastikan file ini ada di repo (atau ganti ke IMG_20261231_103543_776.jpg)
  // papez_formula_2: "IMG_20261231_103543_776.jpg", // cadangan lama (tidak dipakai di kartu 1 foto)
  cracked_ice: "IMG_20261231_022527_933.jpg",
  trip_grid_new: "Screenshot_20261231-104016.jpg",
  mem_first_card: "Screenshot_20261231-103911.jpg",
  whatif_gentle_pace: "Screenshot_20261231-103727.jpg",
  whatif_indonesia: "WA_1798687849061.jpeg",
  whatif_evening: "Screenshot_20261231-102745.jpg",
  whatif_have_great_day: "Screenshot_20261231-030232.jpg",
  uni_vibe: "images (3).jpeg",
  uni_hardest: "IMG_20261231_025906_670.jpg",
  uni_tour: "IMG_20261231_025825_584.jpg",
  uni_advice_1: "IMG-20261231-WA1034.jpg",
  uni_advice_2: "Screenshot_20261231-100948.jpg",
  uni_nerd_talk_1: "IMG-20261231-WA4480.jpg",
  uni_nerd_talk_2: "IMG-20261230-WA0038.jpg",
  uni_nerd_talk_3: "Screenshot_20261231-101516_2.jpg",
  slovar_2026: "014580.jpg"
};

const KSENIA_MESSAGES = [
  { id: "values", source: "Фото с мечетью", text: "Never give up your values", showInWall: true },
  { id: "rock_solid", source: "Коллаж со скалами", text: "Your character is rock solid", showInWall: true },
  { id: "aurora", source: "Коллаж с сиянием", text: "You are as bright and amazing as the aurora", showInWall: true },
  { id: "dont_give_up", source: "Фото с камнями", text: "Don't give up even if the world falling apart", showInWall: true },
  { id: "enjoy_daily", source: "Telegram 2026", text: "Enjoy daily life", showInWall: true },
  { id: "christmas_photo", source: "Открытка из Telegram", text: "С Рождеством Христовым!", showInWall: false },
  { id: "feeds_typo", source: "27 января", text: "«feeds» (ленточка)", showInWall: false },
  { id: "not_expert", source: "Про каток", text: "«я не эксперт :(»", showInWall: false },
  { id: "emojis_2025", source: "Первая открытка", text: "«Меня чуть инфаркт не хватил с твоими смайликами, Фаузан)»", showInWall: false }
];

const WAITING_SCREEN = {
  title: "Привет, Ксюша!",
  sub: "Есть пару свободных минут?",
  hint: "Можно нажимать на небо, чтобы запускать салют)",
  acceptBtn: "Да, я готова →",
  playBtn: "Позапускать салют",
  reopenBtn: "Открыть открытку →"
};

const LETTER_DATA = {
  title: "Привет, Ксюша!",
  subtitle: "С наступающим Новым 2027 годом!",
  paragraphs: [
    "В этом году у нас обоих был завал — да и связь с VPN мешали общаться так часто, как раньше. Надеюсь, с телефоном и старым аккаунтом у тебя всё уже наладилось)",
    "Про твоё видео с мамой я помню. Без спешки — пусть у вас всё получится.",
    "Я часто думаю про наше «Have a great day». Со стороны оно кажется однообразным, просто одна и та же фраза. Но для меня в ней правда много смысла: это тихое «я помню о тебе, береги себя», даже через тысячи километров.",
    "Готова в 2027-м снова вернуть эту нашу традицию? Без давления — хоть парой слов или стикером. Спасибо, что ты есть. Пусть новый год будет для тебя тёплым и спокойным."
  ],
  wallHeading: "Твои слова из 2026-го, которые я сохранил",
  signature: "— Фаузан"
};

const CHAPTERS = [
  {
    id: "opening",
    navLabel: "Старт",
    badge: "2027",
    accent: "#FFD166",
    bgmMode: "calm",
    skyMode: "sunrise",
    voiceKey: "opening",
    voiceLabel: "Небольшое приветствие",
    introTitle: "С наступающим 2027 годом!",
    introSub: "Маленькая открытка от меня. Можно листать в своём темпе и пропускать любой вопрос.",
    steps: [{ type: "hero" }]
  },
  {
    id: "chapter1",
    navLabel: "2026",
    badge: "2026",
    accent: "#72D6C9",
    bgmMode: "calm",
    skyMode: "twilight",
    voiceKey: "ch1_2026",
    voiceLabel: "Наши моменты 2026",
    steps: [
      {
        type: "card",
        section: "assets",
        id: "leningrad_ribbon",
        mediaType: "image",
        file: MEDIA.leningrad_ribbon,
        fallbackEmoji: "",
        bgmMode: "calm",
        skyMode: "twilight",
        title: "27 января",
        captionRu: "День снятия блокады Ленинграда. Спасибо, что делишься историей Питера — и я до сих пор улыбаюсь с того милого «feeds» вместо «ленточка»)).",
        questionRu: "Ты до сих пор хранишь эту ленточку? И какая дата в России для тебя самая важная?",
        options: [
          { label: "9 мая — День Победы", reply: "Тоже очень уважаю эту дату. Помню, как поздравлял тебя с ней." },
          { label: "27 января — память о блокаде", reply: "История Питера правда сильная. Спасибо, что познакомила меня с ней." },
          { label: "Православные праздники", reply: "Мне всегда интересно узнавать от тебя о них." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "neva_video",
        mediaType: "gallery",
        files: [MEDIA.neva_video, MEDIA.cracked_ice, MEDIA.neva_vid_2, MEDIA.neva_vid_3, MEDIA.neva_photo_2],
        fileLabels: ["Нева", "Лёд", "Нева 2", "Нева 3", "Фото"],
        fallbackEmoji: "",
        mutedDefault: false,
        bgmMode: "calm",
        skyMode: "twilight",
        title: "Замёрзшая Нева",
        captionRu: "Та самая Нева у Эрмитажа и зимний ветер. Я ещё не был в Питере, но с твоими видео как будто уже там побывал.",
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
        file: MEDIA.snow_dog,
        fallbackEmoji: "",
        bgmMode: "calm",
        skyMode: "twilight",
        title: "Маленький свет в снегу",
        captionRu: "Пёсель в снегу со светящимся ошейником. Люблю этот кадр — даже в темноте и холоде есть маленький свет.",
        questionRu: "Как зовут этого героя? И как он вообще переносит зиму?",
        options: [
          { label: "Обожает снег и бегать по сугробам", reply: "Завидую его энергии зимой!)" },
          { label: "Просто милый знакомый пёс", reply: "Всё равно передавай ему привет от меня)" },
          { label: "Расскажу потом в чате", reply: "Буду ждать знакомства :D" }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "gum_rink",
        mediaType: "gallery",
        files: [MEDIA.gum_rink, MEDIA.gum_rink_2],
        fileLabels: ["ГУМ-Каток", "Каток 2"],
        fallbackEmoji: "",
        mutedDefault: true,
        bgmMode: "calm",
        skyMode: "festive",
        title: "ГУМ-Каток",
        captionRu: "План на будущее — поучиться у тебя кататься на коньках. Даже если ты говоришь «я не эксперт :(».",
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
        id: "tele_archive",
        mediaType: "gallery",
        files: [MEDIA.tele_1, MEDIA.tele_2],
        fileLabels: ["Чат 1", "Чат 2"],
        fallbackEmoji: "",
        bgmMode: "calm",
        skyMode: "twilight",
        title: "Наш 2026-й в одном экране",
        kseniaQuote: "Enjoy daily life",
        captionRu: "А тут целый наш 2026-й — от дорог, Кафки и падежей до Невы, катка и поздравления с Рождеством. Я всё сохранил и ничего не забыл.",
        questionRu: "Какой кадр отсюда вызывает самую тёплую улыбку?",
        options: [
          { label: "Северное сияние и Байкал", reply: "Мои любимые кадры из всего года)" },
          { label: "Пёсель и новогодние огни", reply: "Зимний вайб на 10 из 10!" },
          { label: "Кафка, падежи и дороги", reply: "Настоящий набор «nerd and nerdy nerd» :D" },
          { label: "Замёрзшая Нева и каток", reply: "Всё ещё мечтаю увидеть это вживую." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "aurora_collage",
        mediaType: "image",
        file: MEDIA.aurora_collage,
        fallbackEmoji: "",
        bgmMode: "calm",
        skyMode: "twilight",
        title: "Северное сияние",
        kseniaQuote: "You are as bright and amazing as the aurora",
        captionRu: "Коллаж с твоим любимым сиянием. До сих пор удивляюсь, как ярко оно светится на каждом кадре.",
        questionRu: "Ты сама тогда поймала его вживую или ещё мечтаешь увидеть ближе?",
        options: [
          { label: "Да, видела — вживую ещё круче!", reply: "Здорово! Надеюсь, однажды тоже увижу своими глазами)" },
          { label: "Обязательно доедем до Мурманска", reply: "Звучит как отличный план!" },
          { label: "Главное — не замёрзнуть по дороге :)", reply: "Вот это точно правило номер один." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "mosque_values",
        mediaType: "image",
        file: MEDIA.mosque_values,
        fallbackEmoji: "",
        bgmMode: "calm",
        skyMode: "twilight",
        highlightTag: "Моё любимое фото от тебя",
        title: "Never give up your values",
        kseniaQuote: "Never give up your values",
        captionRu: "Спасибо, что всегда уважаешь мои ценности — я правда стараюсь их не терять.",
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
        mediaType: "gallery",
        files: [MEDIA.rocks_strength, MEDIA.rocks_dontgiveup],
        fileLabels: ["Rock solid", "Don't give up"],
        fallbackEmoji: "",
        bgmMode: "calm",
        skyMode: "twilight",
        title: "Rock solid",
        kseniaQuote: "Your character is rock solid",
        captionRu: "Спасибо за эти слова — они правда греют и очень запоминаются.",
        questionRu: "Какую черту в себе ты сама больше всего ценишь?",
        options: [
          { label: "Умение держаться, даже когда тяжело", reply: "И у тебя это правда получается." },
          { label: "Честность и верность принципам", reply: "Очень уважаю это в тебе." },
          { label: "Доброту и чувство юмора", reply: "Лучшее сочетание в мире)" },
          { label: "Пока не задумывалась", reply: "Со стороны это видно очень хорошо, поверь)" }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "ig_travel_grid",
        mediaType: "gallery",
        files: [MEDIA.travel_1, MEDIA.travel_2, MEDIA.trip_grid_new],
        fileLabels: ["Кадры 1", "Кадры 2", "Кадры 3"],
        fallbackEmoji: "",
        bgmMode: "calm",
        skyMode: "sunset",
        title: "Путешествия",
        captionRu: "Я скучаю по этим видам — через твои фото и видео я как будто путешествовал по миру вместе с тобой.",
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
    navLabel: "Что если",
    badge: "Что если",
    accent: "#FF9EAA",
    bgmMode: "williams",
    skyMode: "festive",
    voiceKey: "ch2_whatif",
    voiceLabel: "А что, если...",
    steps: [
      {
        type: "card",
        section: "whatif",
        id: "mem_first_card",
        mediaType: "image",
        file: MEDIA.mem_first_card,
        fallbackEmoji: "",
        bgmMode: "williams",
        skyMode: "festive",
        title: "Первая открытка",
        captionRu: "Вспомнил свою первую открытку для тебя)",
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
        id: "whatif_gentle_pace",
        mediaType: "image",
        file: MEDIA.whatif_gentle_pace,
        fallbackEmoji: "",
        bgmMode: "williams",
        skyMode: "twilight",
        title: "Без спешки и давления",
        captionRu: "Спасибо, что поделилась тем, что было для тебя важным. Ты не обязана всё тянуть в одиночку или соответствовать чьему-то чужому темпу — пусть рядом будет побольше спокойствия и бережного отношения к себе.",
        questionRu: "Что сейчас помогает тебе чувствовать себя чуть спокойнее в обычные дни?",
        options: [
          { label: "Тишина, отдых и свой ритм", reply: "Беречь свой ритм — это очень важно." },
          { label: "Поддержка рядом без лишнего шума", reply: "Всегда рад быть рядом, когда хочется поговорить." },
          { label: "Маленькие радости и любимые дела", reply: "Иногда даже одна небольшая радость согревает." },
          { label: "Пока просто хочется передохнуть", reply: "Тоже отличный вариант — без всякой спешки." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "papez_formula",
        mediaType: "image",
        file: MEDIA.papez_formula,
        fallbackEmoji: "",
        bgmMode: "williams",
        skyMode: "festive",
        title: "У (Padez 2) есть (Padez 1)",
        captionRu: "Та самая шпаргалка по падежам, которая помогала разобраться, у кого что есть и чего нет.",
        questionRu: "Падежи всё ещё держат нас в тонусе? :D",
        options: [
          { label: "Да, без формул никуда!", reply: "Классика — формула спасает в любой непонятной ситуации)" },
          { label: "Уже почти на автомате", reply: "Уважение! Мне до автомата ещё далеко :D" },
          { label: "Главное — смысл понятен", reply: "Согласен, смысл всегда важнее." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "whatif",
        id: "mem_inside_jokes",
        mediaType: "image",
        file: MEDIA.slovar_2026,
        fallbackEmoji: "",
        bgmMode: "williams",
        skyMode: "festive",
        title: "Наш 2026-й",
        captionRu: "За один год у нас накопилось столько своих фраз и историй.",
        questionRu: "Какой момент нашего 2026-го тебе запомнился ярче всего?",
        options: [
          { label: "«Nerd and nerdy nerd» vs «два берега, одна река»", reply: "Лучшее определение нашей дружбы, честно)" },
          { label: "«Битва за такджил» и Прощёное воскресенье", reply: "Две традиции, которые оказались рядом." },
          { label: "«Feeds» вместо ленточки 27 января", reply: "Моё любимое слово года!)" },
          { label: "«ein / einen», «дОма / домА» и падежи", reply: "Падежи мне даже пару раз снились :D" }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "whatif",
        id: "whatif_indonesia",
        mediaType: "image",
        file: MEDIA.whatif_indonesia,
        fallbackEmoji: "",
        bgmMode: "williams",
        skyMode: "festive",
        title: "Индонезия",
        captionRu: "Допустим, ты однажды долетела до Индонезии.",
        questionRu: "Что бы ты попробовала в Индонезии первым делом?",
        options: [
          { label: "Пляж Дрини и горы", reply: "Там правда спокойно и красиво." },
          { label: "Уличную еду и «битву за такджил»", reply: "Готовься к весёлой очереди перед закатом)" },
          { label: "Прокатиться на метро Блок М (без питонов!)", reply: "Обещаю маршрут только по городу :D" },
          { label: "Практиковать gemas, baper и salting", reply: "Только salting в хорошей версии!" }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "whatif",
        id: "whatif_evening",
        mediaType: "image",
        file: MEDIA.whatif_evening,
        fallbackEmoji: "",
        bgmMode: "williams",
        skyMode: "twilight",
        title: "Один спокойный вечер",
        captionRu: "Без планов и дедлайнов.",
        questionRu: "Что выберем, когда у нас обоих наконец не будет завала?",
        options: [
          { label: "Попробую твою игру PELITA", reply: "Скину ссылку ещё раз, как будешь готова!" },
          { label: "Послушаем «Прогулки по воде» и «Апрель»", reply: "Очень тёплый вариант." },
          { label: "Обсудим Кафку и Достоевского", reply: "Наш клуб «nerd and nerdy nerd»)" },
          { label: "Просто пожелаем друг другу «Have a great day»)", reply: "Иногда это лучше всего на свете." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "whatif",
        id: "whatif_have_great_day",
        mediaType: "image",
        file: MEDIA.whatif_have_great_day,
        fallbackEmoji: "",
        bgmMode: "williams",
        skyMode: "sunset",
        highlightTag: "Главный вопрос года",
        title: "«Have a great day»",
        captionRu: "Со стороны звучит однообразно, но именно в этом постоянстве и прячется её смысл.",
        questionRu: "Вернём в 2027-м эту нашу «однообразную», но такую ценную традицию?",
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
    navLabel: "Питер",
    badge: "Питер",
    accent: "#A8D8FF",
    bgmMode: "williams",
    skyMode: "twilight",
    voiceKey: "ch3_piter",
    voiceLabel: "Питер и учёба",
    steps: [
      {
        type: "card",
        section: "university",
        id: "uni_vibe",
        mediaType: "image",
        file: MEDIA.uni_vibe,
        fallbackEmoji: "",
        bgmMode: "williams",
        skyMode: "twilight",
        title: "Учёба в Питере",
        captionRu: "Небольшое интервью с моей главной студенткой из Питера.",
        questionRu: "Как вообще учёба? Честно — выживание или кайф?",
        options: [
          { label: "Кайф, но не высыпаюсь", reply: "Официальный девиз всех студентов)" },
          { label: "Спасают дебаты и интересные пары", reply: "Круто, когда есть то, что реально цепляет." },
          { label: "Держусь на чае и вере в чудо", reply: "Легендарная связка!" },
          { label: "Расскажу потом :)", reply: "Без проблем, когда будет время." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "university",
        id: "uni_hardest",
        mediaType: "image",
        file: MEDIA.uni_hardest,
        fallbackEmoji: "",
        bgmMode: "williams",
        skyMode: "twilight",
        title: "Что сложнее?",
        captionRu: "Чтобы я заранее знал, к чему готовиться.",
        questionRu: "Что сложнее пережить студенту из Индонезии — ветер с Невы или экзамены на русском?",
        options: [
          { label: "Ветер с Невы (это база)", reply: "Окей, значит тёплая куртка — номер один." },
          { label: "Экзамены (особенно падежи!)", reply: "Я так и знал, что падежи меня найдут :D" },
          { label: "И то и другое — удачи, Фаузан :D", reply: "Спасибо за честность, готовлюсь морально)" },
          { label: "Главное — тёплая куртка", reply: "Записал в список!" }
        ],
        allowCustomText: false
      },
      {
        type: "card",
        section: "university",
        id: "uni_tour",
        mediaType: "image",
        file: MEDIA.uni_tour,
        fallbackEmoji: "",
        bgmMode: "williams",
        skyMode: "twilight",
        title: "Первый маршрут",
        captionRu: "Если у нас будет один свободный день в Питере.",
        questionRu: "Какое место ты бы показала мне в первую очередь?",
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
        mediaType: "gallery",
        files: [MEDIA.uni_advice_1, MEDIA.uni_advice_2],
        fileLabels: ["Кадр 1", "Кадр 2"],
        fallbackEmoji: "",
        bgmMode: "williams",
        skyMode: "twilight",
        title: "Совет на будущее",
        captionRu: "Помню наш разговор про СПбГУ.",
        questionRu: "Какой один совет дашь мне на будущее?",
        options: [
          { label: "Выспись перед парами", reply: "Мне, как человеку, который ложится в 2 ночи, это особенно нужно)" },
          { label: "Учи падежи, хоть чуть-чуть", reply: "Обещаю стараться (без обещаний насчёт родительного))" },
          { label: "Бери термос и хороший шарф", reply: "Уже добавил в список." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "university",
        id: "uni_nerd_talk",
        mediaType: "gallery",
        files: [MEDIA.uni_nerd_talk_1, MEDIA.uni_nerd_talk_2, MEDIA.uni_nerd_talk_3],
        fileLabels: ["Кадр 1", "Кадр 2", "Кадр 3"],
        fallbackEmoji: "",
        bgmMode: "williams",
        skyMode: "twilight",
        title: "Что тебя цепляет?",
        captionRu: "Если нет сил писать — спокойно нажми «Пропустить».",
        questionRu: "Какая тема в учёбе или международных отношениях сейчас тебя правда цепляет?",
        options: [
          { label: "Пока перерыв, расскажу позже :)", reply: "Правильно, на каникулах надо отдыхать." }
        ],
        allowCustomText: true
      }
    ]
  },
  {
    id: "chapter4",
    navLabel: "Пауза",
    badge: "Пауза",
    accent: "#FF8A5B",
    bgmMode: "williams",
    skyMode: "festive",
    voiceKey: "ch4_pause",
    voiceLabel: "Маленькая пауза",
    steps: [
      {
        type: "card",
        section: "assets",
        id: "meme_taxi",
        mediaType: "video",
        file: MEDIA.meme_taxi,
        fallbackEmoji: "",
        startAtSeconds: 6.5,
        mutedDefault: true,
        bgmMode: "williams",
        skyMode: "festive",
        title: "«Мам, вызывай такси!»",
        captionRu: "На случай, если 2026-й решит уехать без нас))",
        questionRu: "Зашёл мем или мимо? :D",
        options: [
          { label: "Жиза! Посмеялась", reply: "Ура, миссия выполнена!" },
          { label: "Классика, знаю его", reply: "Вот я и говорю — проверенный вариант)" },
          { label: "У меня есть мемы и получше!", reply: "Скидывай потом в чат, заценю!)" }
        ],
        allowCustomText: false
      }
    ]
  },
  {
    id: "ending",
    navLabel: "Письмо",
    badge: "Финал",
    accent: "#FFD166",
    bgmMode: "calm",
    skyMode: "twilight",
    voiceKey: "ending",
    voiceLabel: "Береги себя в 2027-м",
    steps: [
      {
        type: "card",
        section: "assets",
        id: "time_pixel",
        mediaType: "image",
        file: MEDIA.time_pixel,
        fallbackEmoji: "",
        bgmMode: "calm",
        skyMode: "sunset",
        title: "2010 → 2024 → 2026",
        captionRu: "Какой путь ты прошла. Не знаю, было ли легко, но ты справилась — и я рад, что часть этого пути мы прошли как друзья.",
        questionRu: "Каким настроением опишешь свой 2026-й?",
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
        mediaType: "gallery",
        files: [MEDIA.room_2010, MEDIA.room_2010_alt],
        fileLabels: ["Комната", "Обои"],
        fallbackEmoji: "",
        bgmMode: "calm",
        skyMode: "twilight",
        title: "Dejavu 2010",
        captionRu: "Маленькая Ксюша из 2010-го точно бы улыбнулась. Ты выросла сильной и не потеряла доброту.",
        questionRu: "Что бы ты коротко сказала себе из 2010 года?",
        options: [
          { label: "«Не бойся, ты справишься»", reply: "Очень тёплые слова. Ты и правда справляешься." },
          { label: "«Ты будешь много путешествовать!»", reply: "Спойлер, которому она бы точно обрадовалась)" },
          { label: "«Береги себя и не спеши взрослеть»", reply: "Согласен. И в 2027-м тоже береги себя." }
        ],
        allowCustomText: true
      },
      {
        type: "card",
        section: "assets",
        id: "slide_safe",
        mediaType: "image",
        file: MEDIA.slide_safe,
        fallbackEmoji: "",
        bgmMode: "calm",
        skyMode: "twilight",
        title: "Нас перестанут обижать? — Да!",
        captionRu: "Хочу, чтобы в 2027-м рядом с тобой было больше тех, с кем тепло и спокойно.",
        questionRu: "Что принесло бы тебе больше спокойствия в 2027 году?",
        options: [
          { label: "Хороший сон (прощай, бессонница!)", reply: "От души желаю тебе нормального сна!" },
          { label: "Меньше учёбы и стресса", reply: "Пусть завалов станет хотя бы чуть меньше." },
          { label: "Больше поездок и прогулок", reply: "Буду ждать новые фото и истории)" },
          { label: "Просто тёплые люди рядом", reply: "Ты правда это заслуживаешь." }
        ],
        allowCustomText: true
      },
      { type: "letter" },
      { type: "summary" }
    ]
  }
];
