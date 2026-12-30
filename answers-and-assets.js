// Cek ujung ekstensi video & lagu di GitHub lalu sesuaikan kalau berbeda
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

// Tempel nama file persis dari GitHub (huruf besar/kecil & spasi harus sama)
const MEDIA = {
  leningrad_ribbon: "",                     // foto pita 27 Jan
  neva_video: "VID_20261230_163523_691.mp4.mov", // cek: .mp4 atau .mp4.mov
  snow_dog: "",                             // foto anjing di salju
  gum_rink: "VID_20261230_163346_031.mp4.mov",   // cek: .mp4 atau .mp4.mov
  birthday_collage: "",                     // kolase 10 foto ultah
  aurora_collage: "",                       // foto aurora
  mosque_values: "",                        // foto masjid ("Never give up your values")
  rocks_strength: "",                       // foto batu ("Don't give up")
  travel_1: "",                             // kolase perjalanan 1
  travel_2: "",                             // kolase perjalanan 2
  meme_taxi: "",                            // salin nama lengkap "Mommmmmmmmm , call a ta..."
  time_pixel: "",                           // foto 2010 -> 2024 -> 2026
  room_2010: "",                            // foto Dejavu 2010
  slide_safe: ""                            // foto slide "Нас перестанут обижать? — Да!"
};

const WAITING_SCREEN = {
  title: "Привет, Ксюша",
  sub: "Есть пару свободных минут?",
  hint: "Если нет — можно просто понажимать на небо и позапускать салют)",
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
  signature: "— Фаузан"
};

const CHAPTERS = [
  {
    id: "opening",
    navLabel: "Старт",
    badge: "2027",
    accent: "#FFD166",
    bgmMode: "calm",
    skyMode: "sunset",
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
        fallbackEmoji: "🎗️",
        cropMode: "tg-top",
        bgmMode: "calm",
        title: "27 января",
        captionRu: "День снятия блокады Ленинграда. Спасибо, что делишься историей Питера — и я до сих пор улыбаюсь с того милого «feeds» вместо «ленточка»)).",
        questionRu: "Какая дата или традиция в России кажется тебе самой важной?",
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
        mediaType: "video",
        file: MEDIA.neva_video,
        fallbackEmoji: "🌉❄️",
        mutedDefault: false,
        bgmMode: "calm",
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
        fallbackEmoji: "🐕💚",
        bgmMode: "calm",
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
        mediaType: "video",
        file: MEDIA.gum_rink,
        fallbackEmoji: "⛸️✨",
        mutedDefault: true,
        bgmMode: "party",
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
        id: "birthday_collage",
        mediaType: "image",
        file: MEDIA.birthday_collage,
        fallbackEmoji: "📸💛",
        cropMode: "tg-top",
        bgmMode: "calm",
        title: "10 фото на мой день рождения",
        captionRu: "Помню эти фото и твоё «Selamat Ulang Tahun». Я всё сохранил. Теперь моя очередь сделать для тебя что-то тёплое.",
        questionRu: "Какой кадр из всех, что ты присылала, нравится тебе самой больше всего?",
        options: [
          { label: "Северное сияние", reply: "Мечта! Всё ещё хочу увидеть его вживую." },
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
        file: MEDIA.aurora_collage,
        fallbackEmoji: "🌌💚",
        bgmMode: "calm",
        title: "Северное сияние",
        captionRu: "Ты писала, что я «как аврора», но на самом деле такой же свет есть и в тебе.",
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
        file: MEDIA.mosque_values,
        fallbackEmoji: "🕌✨",
        cropMode: "side-bars",
        bgmMode: "calm",
        highlightTag: "Моё любимое фото от тебя",
        title: "Never give up your values",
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
        mediaType: "image",
        file: MEDIA.rocks_strength,
        fallbackEmoji: "🪨🌅",
        bgmMode: "calm",
        title: "Don't give up",
        captionRu: "«Don't give up even if the world falling apart» — спасибо за эти слова, они правда помогают держаться.",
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
        files: [MEDIA.travel_1, MEDIA.travel_2],
        fileLabels: ["Кадры 1", "Кадры 2"],
        fallbackEmoji: "🏔️🧭",
        bgmMode: "calm",
        title: "Путешествия",
        captionRu: "Твои поездки, горы и тёплые кадры — через них я как будто тоже немного путешествую.",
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
    bgmMode: "party",
    skyMode: "festive",
    voiceKey: "ch2_whatif",
    voiceLabel: "А что, если...",
    steps: [
      {
        type: "card",
        section: "whatif",
        id: "mem_first_card",
        mediaType: "sticker",
        sticker: "💌😄",
        stickerSub: "Привет из 2025-го",
        bgmMode: "party",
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
        id: "mem_roadtrip_python",
        mediaType: "sticker",
        sticker: "🚗🐍",
        stickerSub: "602 км до Джокьякарты",
        bgmMode: "party",
        title: "Дорога и питон",
        captionRu: "Та самая дорога на Ид и питон под капотом в Семаранге.",
        questionRu: "Если бы ты сидела со мной в машине в той поездке — как бы отреагировала?",
        options: [
          { label: "Выбежала бы быстрее всех :D", reply: "Я бы тоже, если честно)" },
          { label: "Сняла бы видео в тг-канал!", reply: "Точно набрало бы больше всех просмотров)" },
          { label: "Спокойно смотрела бы в окно", reply: "Уважение за стальные нервы!" },
          { label: "Правда забыла про питона — расскажи заново!", reply: "Без проблем, история до сих пор как кино." }
        ],
        allowCustomText: false
      },
      {
        type: "card",
        section: "whatif",
        id: "mem_inside_jokes",
        mediaType: "sticker",
        sticker: "☕📚",
        stickerSub: "Наш словарик 2026",
        bgmMode: "party",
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
        mediaType: "sticker",
        sticker: "🇮🇩🌊",
        stickerSub: "А что, если...",
        bgmMode: "party",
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
        mediaType: "sticker",
        sticker: "🎶🕯️",
        stickerSub: "Свободный вечер",
        bgmMode: "calm",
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
        mediaType: "sticker",
        sticker: "🌅💛",
        stickerSub: "Наша традиция",
        bgmMode: "calm",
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
    bgmMode: "calm",
    skyMode: "twilight",
    voiceKey: "ch3_piter",
    voiceLabel: "Питер и учёба",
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
        mediaType: "sticker",
        sticker: "🌬️📖",
        stickerSub: "Питерский квест",
        bgmMode: "calm",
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
        mediaType: "sticker",
        sticker: "🗺️🏛️",
        stickerSub: "Прогулка",
        bgmMode: "calm",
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
        mediaType: "sticker",
        sticker: "🧭🧣",
        stickerSub: "СПбГУ",
        bgmMode: "calm",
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
        mediaType: "sticker",
        sticker: "🌍💡",
        stickerSub: "По желанию",
        bgmMode: "calm",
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
    bgmMode: "party",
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
        fallbackEmoji: "🚕😄",
        startAtSeconds: 6,
        mutedDefault: true,
        bgmMode: "party",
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
        fallbackEmoji: "🕰️✨",
        bgmMode: "calm",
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
        mediaType: "image",
        file: MEDIA.room_2010,
        fallbackEmoji: "🏠💛",
        bgmMode: "calm",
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
        fallbackEmoji: "🌤️🤍",
        cropMode: "ig-slide",
        bgmMode: "calm",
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

const STORAGE_KEY = "ksenia_ny2027_answers_v2";

function createEmptyState() {
  return { updatedAt: null, assets: {}, whatif: {}, university: {} };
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
  } catch {}
}

function saveAnswer(section, id, question, choice, customText = "", reply = "") {
  if (!answersState[section]) answersState[section] = {};
  const cleanChoice = (choice || "").trim() || null;
  const cleanCustom = (customText || "").trim() || null;
  if (!cleanChoice && !cleanCustom) {
    delete answersState[section][id];
  } else {
    answersState[section][id] = {
      question,
      choice: cleanChoice,
      customText: cleanCustom,
      reply: reply || null,
      answeredAt: new Date().toISOString()
    };
  }
  answersState.updatedAt = new Date().toISOString();
  persistState();
}

function skipAnswer(section, id, question) {
  saveAnswer(section, id, question, "Пропущено", "", "Без проблем, когда будет время)");
}

function resetAllAnswers() {
  answersState = createEmptyState();
  persistState();
}

function buildSummaryText() {
  const sections = [
    { key: "assets", heading: "По фото и видео 2026:" },
    { key: "whatif", heading: "Что если и воспоминания:" },
    { key: "university", heading: "Питер и учёба:" }
  ];

  const lines = ["Ответы Ксюши — 2027", ""];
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
    lines.push("Пока без ответов — просто «Have a great day!»)");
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
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    ta.remove();
    return { ok, text };
  }
}

function downloadAnswersJSON() {
  const blob = new Blob([JSON.stringify(answersState, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ksenia-2027.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
