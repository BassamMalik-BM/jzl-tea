// All site copy lives here, so the client's text can be edited in one place.

export type Lang = 'en' | 'ar'
export type L = { en: string; ar: string }

export const BUSINESS = {
  phoneDisplay: '054 969 6964',
  phoneIntl: '+966549696964',
  whatsapp: 'https://wa.me/966549696964',
  maps: 'https://www.google.com/maps/search/?api=1&query=Jzl+tea+Al+Masani+St+Al+Hamra+Riyadh',
  mapsEmbed:
    'https://www.google.com/maps?q=Jzl%20tea%20Al%20Masani%20St%20Al%20Hamra%20Riyadh%2013217&output=embed',
  address: {
    en: 'Al Masani St, Al Hamra, Riyadh 13217',
    ar: 'شارع المصانع، حي الحمراء، الرياض 13217',
  } as L,
  building: {
    en: 'Inside Al Akrameen International Group building',
    ar: 'في مبنى مجموعة الأكرمين العالمية',
  } as L,
}

// Day index follows JS: 0 = Sunday … 6 = Saturday. Times are 24h, Riyadh time.
// Every day closes at 03:30 the following morning.
export const HOURS: { day: number; open: string; close: string }[] = [
  { day: 6, open: '09:00', close: '03:30' },
  { day: 0, open: '10:00', close: '03:30' },
  { day: 1, open: '10:00', close: '03:30' },
  { day: 2, open: '10:00', close: '03:30' },
  { day: 3, open: '10:00', close: '03:30' },
  { day: 4, open: '10:00', close: '03:30' },
  { day: 5, open: '13:00', close: '03:30' },
]

export const DAY_NAMES: Record<Lang, string[]> = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
}

export const NAV: { to: string; label: L }[] = [
  { to: '/', label: { en: 'Home', ar: 'الرئيسية' } },
  { to: '/menu', label: { en: 'Menu', ar: 'القائمة' } },
  { to: '/space', label: { en: 'Our Space', ar: 'المكان' } },
  { to: '/visit', label: { en: 'Visit', ar: 'زورونا' } },
]

// The four lines written on the café's arch wall. Translations are our own.
export const VERSES: { ar: string; en: string }[] = [
  { ar: 'لم يدرِ ما لذةُ الدنيا وبهجتُها', en: 'He has never known the sweetness of this world, nor its delight,' },
  { ar: 'من لم يكن من كؤوس الشاي قد شربا', en: 'who has never once drunk from a glass of tea.' },
  { ar: 'فهي المريحةُ للأحزانِ قاطبةً', en: 'For tea is the rest that settles every sorrow,' },
  { ar: 'ناهيكَ إذ لونُها قد شاكلَ الذهبا', en: 'and that is before you notice its colour, the colour of gold.' },
]

export type Drink = {
  id: string
  name: L
  note: L
  liquid: string // colour used by the teapot illustration
  img: string
  tags?: L[]
}

export type Category = { id: string; title: L; blurb: L; drinks: Drink[] }

// Built from the client's photos. Prices are not shown on purpose (confirm with client).
export const MENU: Category[] = [
  {
    id: 'red',
    title: { en: 'Red Tea', ar: 'الشاي الأحمر' },
    blurb: {
      en: 'Our house pour. Strong, clear and the colour of the glass in our logo.',
      ar: 'شاي البيت. ثقيل، صافٍ، وبلون الكأس في شعارنا.',
    },
    drinks: [
      {
        id: 'red-glass',
        name: { en: 'Red Tea, by the Glass', ar: 'كأس شاي أحمر' },
        note: { en: 'Served in our sleeved glass, the way the regulars take it.', ar: 'يقدّم في كأسنا المغلّف، كما يحبه روّادنا.' },
        liquid: '#7A1A12',
        img: '/images/red-glass-flowers.webp',
        tags: [{ en: 'House favourite', ar: 'المفضّل' }],
      },
      {
        id: 'red-pot',
        name: { en: 'Red Tea Pot with Fresh Mint', ar: 'براد شاي أحمر مع نعناع' },
        note: { en: 'A glass pot over a candle warmer, with a side of mint leaves.', ar: 'براد زجاجي على شمعة دافئة، مع نعناع طازج جانبًا.' },
        liquid: '#6B1410',
        img: '/images/red-teapot.webp',
        tags: [{ en: 'To share', ar: 'للمشاركة' }],
      },
      {
        id: 'mint-togo',
        name: { en: 'Mint Tea To Go', ar: 'شاي بالنعناع سفري' },
        note: { en: 'Red tea steeped with whole mint sprigs, in our large to-go cup.', ar: 'شاي أحمر منقوع بأعواد النعناع، في كوبنا السفري الكبير.' },
        liquid: '#5A1A0C',
        img: '/images/mint-togo.webp',
      },
    ],
  },
  {
    id: 'green',
    title: { en: 'Green Tea', ar: 'الشاي الأخضر' },
    blurb: {
      en: 'Lighter, grassy and gently sweet. Hot in a pot or poured over ice.',
      ar: 'أخف، عشبي وحلو بلطف. حار في البراد أو على الثلج.',
    },
    drinks: [
      {
        id: 'green-pot',
        name: { en: 'Green Tea Pot', ar: 'براد شاي أخضر' },
        note: { en: 'Bright golden-green, kept warm at your table.', ar: 'أخضر ذهبي لامع، يبقى دافئًا على طاولتك.' },
        liquid: '#B9B21E',
        img: '/images/green-teapot.webp',
      },
      {
        id: 'green-hot',
        name: { en: 'Hot Green Tea To Go', ar: 'شاي أخضر حار سفري' },
        note: { en: 'For the drive home. The heart on the lid is part of the order.', ar: 'لطريق العودة. والقلب على الغطاء جزء من الطلب.' },
        liquid: '#9C9A2C',
        img: '/images/cup-hot-green.webp',
      },
      {
        id: 'green-iced',
        name: { en: 'Iced Green Tea', ar: 'شاي أخضر مثلّج' },
        note: { en: 'Cold, lightly sparkling and very easy to finish.', ar: 'بارد، منعش، ويُشرب بسرعة.' },
        liquid: '#A7A93A',
        img: '/images/iced-green.webp',
        tags: [{ en: 'Cold', ar: 'بارد' }],
      },
    ],
  },
  {
    id: 'qahwa',
    title: { en: 'Saudi Coffee', ar: 'القهوة السعودية' },
    blurb: {
      en: 'For the table that is staying a while. A full dallah, small cups, sticky dates.',
      ar: 'للجلسة الطويلة. دلّة كاملة، فناجين صغيرة، وتمر.',
    },
    drinks: [
      {
        id: 'dallah',
        name: { en: 'Dallah of Saudi Coffee with Dates', ar: 'دلّة قهوة سعودية مع تمر' },
        note: { en: 'Golden qahwa with cardamom, served with a plate of dates.', ar: 'قهوة ذهبية بالهيل، تقدّم مع صحن تمر.' },
        liquid: '#D39A2E',
        img: '/images/dallah-dates.webp',
        tags: [{ en: 'For groups', ar: 'للمجموعات' }],
      },
    ],
  },
]

export const T = {
  brandSub: { en: 'Speciality tea · Riyadh', ar: 'شاي مختص · الرياض' },
  heroKicker: { en: 'Speciality tea house · Al Hamra, Riyadh', ar: 'بيت الشاي المختص · حي الحمراء، الرياض' },
  heroTitleA: { en: 'Tea, poured', ar: 'الشاي،' },
  heroTitleB: { en: 'the patient way.', ar: 'على أصوله.' },
  heroBody: {
    en: 'A calm room of glowing arches, rattan light and slow glasses of red tea. Open every day until 3:30 in the morning.',
    ar: 'مجلس هادئ بين أقواس مضيئة وإضاءة الخيزران، وكؤوس شاي أحمر تُشرب على مهل. نستقبلكم يوميًا حتى الثالثة والنصف فجرًا.',
  },
  seeMenu: { en: 'See the menu', ar: 'تصفّح القائمة' },
  directions: { en: 'Get directions', ar: 'الاتجاهات' },
  scroll: { en: 'Scroll', ar: 'مرّر' },
  openNow: { en: 'Open now', ar: 'مفتوح الآن' },
  closedNow: { en: 'Closed now', ar: 'مغلق الآن' },
  until: { en: 'until', ar: 'حتى' },
  opensAt: { en: 'opens at', ar: 'يفتح الساعة' },

  storyKicker: { en: 'The name', ar: 'الاسم' },
  storyTitle: { en: 'Jazl means generous. We took it literally.', ar: 'الجَزْل هو الكريم الوافر، وأخذناها بمعناها.' },
  storyBody1: {
    en: 'In Arabic, jazl describes something full, strong and given without counting. That is how we think a glass of tea should be: steeped properly, poured to the top, and served to someone who has time to drink it.',
    ar: 'الجزل في لغة العرب هو الوافر القوي الذي يُعطى بلا حساب. وهكذا نرى كأس الشاي: منقوعًا كما يجب، ممتلئًا إلى حافته، ومقدّمًا لمن عنده وقت يشربه فيه.',
  },
  storyBody2: {
    en: 'Our logo is the word shai (شاي) drawn as a tea glass. Everything else, from the lit arches to the terrazzo floor, was built around that one glass.',
    ar: 'شعارنا هو كلمة «شاي» مرسومة على هيئة كأس. وكل ما حوله، من الأقواس المضيئة إلى أرضية التيرازو، بُني حول هذا الكأس.',
  },
  stat1: { en: 'Hours open, most days', ar: 'ساعة عمل يوميًا تقريبًا' },
  stat2: { en: 'Kinds of pour: red, green, qahwa', ar: 'أنواع: أحمر، أخضر، قهوة' },
  stat3: { en: 'Lines of poetry on our wall', ar: 'أبيات على جدارنا' },

  signatureKicker: { en: 'Signature pours', ar: 'من مشروباتنا' },
  signatureTitle: { en: 'Three glasses worth the visit.', ar: 'ثلاثة كؤوس تستحق الزيارة.' },
  fullMenu: { en: 'Full menu', ar: 'القائمة كاملة' },

  poetryKicker: { en: 'The wall', ar: 'الجدار' },
  poetryTitle: { en: 'Four lines we painted where everyone could read them.', ar: 'أربعة أشطر كتبناها حيث يقرؤها الجميع.' },
  poetryNote: {
    en: 'An old Arabic verse in praise of tea. The translation is ours.',
    ar: 'أبيات عربية قديمة في مدح الشاي.',
  },

  spaceKicker: { en: 'The room', ar: 'المكان' },
  spaceTitle: { en: 'Arches, rattan and somewhere soft to sit.', ar: 'أقواس، خيزران، ومقعد مريح.' },
  spaceBody: {
    en: 'Five backlit arches line the main hall. Woven pendants hang low, the floor is speckled terrazzo, and the sofas are deep enough for a long evening.',
    ar: 'خمسة أقواس مضيئة تصطف في القاعة الرئيسية، وفوقها ثريات منسوجة، وتحتها أرضية تيرازو منقّطة، وأرائك عميقة تتسع لسهرة طويلة.',
  },
  seeSpace: { en: 'Walk through the space', ar: 'تجوّل في المكان' },

  visitKicker: { en: 'Find us', ar: 'موقعنا' },
  visitTitle: { en: 'Pull up a chair on Al Masani Street.', ar: 'تفضّلوا بالجلوس في شارع المصانع.' },
  call: { en: 'Call', ar: 'اتصال' },
  whatsapp: { en: 'WhatsApp', ar: 'واتساب' },
  hoursTitle: { en: 'Opening hours', ar: 'أوقات العمل' },
  today: { en: 'Today', ar: 'اليوم' },
  terrace: {
    en: 'Indoor lounge and a covered terrace out front with heaters in winter.',
    ar: 'جلسات داخلية وجلسات خارجية أمام المحل، مع دفايات في الشتاء.',
  },

  menuKicker: { en: 'The menu', ar: 'القائمة' },
  menuTitle: { en: 'Choose a glass. Watch the pot fill.', ar: 'اختر كأسك، وشاهد البراد يمتلئ.' },
  menuHint: { en: 'Hover or tap a drink', ar: 'مرّر أو اضغط على مشروب' },
  menuPriceNote: {
    en: 'Prices are at the counter and on our delivery listings.',
    ar: 'الأسعار متوفرة عند الطلب وفي تطبيقات التوصيل.',
  },

  spacePageTitle: { en: 'A room built around one glass of tea.', ar: 'مكان بُني حول كأس شاي واحد.' },
  spacePageBody: {
    en: 'Take a slow walk through JZL. Every photo here is the real room, taken on ordinary nights.',
    ar: 'جولة هادئة في جزل. كل الصور هنا من المكان نفسه، في ليالٍ عادية.',
  },

  footerLine: { en: 'Poured generously in Riyadh.', ar: 'يُسكب بسخاء في الرياض.' },
  rights: { en: 'All rights reserved.', ar: 'جميع الحقوق محفوظة.' },
  backTop: { en: 'Back to top', ar: 'للأعلى' },
  notFound: { en: 'This glass is empty.', ar: 'هذا الكأس فارغ.' },
  goHome: { en: 'Back home', ar: 'العودة للرئيسية' },
}

export const GALLERY: { src: string; caption: L; tall?: boolean; wide?: boolean }[] = [
  { src: '/images/hall-arches.webp', caption: { en: 'The arch wall', ar: 'جدار الأقواس' }, wide: true },
  { src: '/images/arch-mirror.webp', caption: { en: 'The mirrored arch', ar: 'القوس والمرآة' }, tall: true },
  { src: '/images/ceiling-pendants.webp', caption: { en: 'Rattan pendants', ar: 'ثريات الخيزران' }, tall: true },
  { src: '/images/logo-arch.webp', caption: { en: 'Our mark', ar: 'شعارنا' }, tall: true },
  { src: '/images/lounge-wide.webp', caption: { en: 'Evening in the hall', ar: 'مساء في القاعة' }, wide: true },
  { src: '/images/storefront.webp', caption: { en: 'Out front at night', ar: 'الواجهة ليلًا' }, wide: true },
  { src: '/images/terrace-dallah.webp', caption: { en: 'Qahwa on the terrace', ar: 'قهوة في الجلسة الخارجية' } },
  { src: '/images/red-teapot.webp', caption: { en: 'Red tea, mint on the side', ar: 'شاي أحمر ونعناع' } },
  { src: '/images/green-teapot.webp', caption: { en: 'Green tea on the warmer', ar: 'شاي أخضر على الشمعة' } },
]
