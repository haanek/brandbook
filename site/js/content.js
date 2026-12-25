// All copy of the brandbook, Persian and English. Edit text here; layout lives in app.js.
// Logo, color, type, pattern and icon rules come from "NIL Visual Guideline 0.1"; brand chapter from "Brand Platform".
window.T = {
ui: {
  contents:{fa:'فهرست',en:'Contents'}, other:{fa:'English',en:'فارسی'}, menu:{fa:'باز کردن منو',en:'Open menu'}, close:{fa:'بستن منو',en:'Close menu'},
  root:{fa:'برندبوک نیل',en:'NIL Brandbook'}, soon:{fa:'به‌زودی',en:'Soon'}, empty:{fa:'محتوای این فصل هنوز اضافه نشده است.',en:'Nothing has been added to this chapter yet.'}, home:{fa:'صفحهٔ اول',en:'Home'},
  src:{fa:'بر پایهٔ گایدلاین بصری نیل، نسخهٔ ۰٫۱ و سند پلتفرم برند',en:'Based on NIL Visual Guideline 0.1 and the Brand Platform'},
  copied:{fa:'کپی شد',en:'Copied'}, white:{fa:'روشن',en:'Light'}, black:{fa:'تیره',en:'Dark'}, colorful:{fa:'زمینهٔ رنگی',en:'Colorful'},
  drag:{fa:'برای دیدن خطوط ساخت بکشید',en:'Drag to see the construction lines'},
  action:{fa:'در عمل',en:'In practice'}, failed:{fa:'ذخیره نشد. دوباره امتحان کنید.',en:'Not saved. Try again.'}
},
home:{ title:{fa:'برندبوک<br>نیل',en:'NIL<br>Brandbook'}, p:{fa:'مرجع هویت نیل: پلتفرم برند، لوگو، رنگ، تایپوگرافی، پترن، پیکتوگرام، عکاسی و اوراق اداری.',en:'The reference for NIL’s identity: brand platform, logo, color, typography, pattern, pictograms, photography and stationery.'} },
// Order here is the order everywhere: menu and contents. soon:1 marks a chapter with no content yet.
chapters: {
  brand:{fa:'پلتفرم برند',en:'Brand platform',d:{fa:'جهان‌بینی، هدف، ارزش‌ها و شخصیت',en:'Worldview, purpose, values, personality'}},
  verbal:{fa:'هویت کلامی',en:'Verbal identity',soon:1,d:{fa:'به‌زودی',en:'Coming soon'}},
  element:{fa:'المان',en:'Element',d:{fa:'از ارزش باهم‌بودن تا آینه',en:'From togetherness to the mirror'}},
  logo:{fa:'لوگو',en:'Logo',d:{fa:'نشان، لوگوتایپ، حریم و کاربرد نادرست',en:'Sign, logotypes, clear space, misuse'}},
  color:{fa:'رنگ',en:'Color',d:{fa:'پالت و نسبت استفاده',en:'Palette and proportion'}},
  typography:{fa:'تایپوگرافی',en:'Typography',d:{fa:'یکان‌بخ، مارک پرو و پیدا',en:'YekanBakh, Mark Pro and Peyda'}},
  pattern:{fa:'پترن',en:'Pattern',d:{fa:'گرادیانی و خطی',en:'Gradient and linear'}},
  icon:{fa:'پیکتوگرام و آیکن',en:'Pictogram & icon',d:{fa:'گرید، عناصر پایه و مجموعه',en:'Grid, base elements, the set'}},
  photography:{fa:'عکاسی',en:'Photography',d:{fa:'سیاه‌وسفید، در حرکت، شاد',en:'Black and white, in motion, happy'}},
  subbrand:{fa:'ساب‌برندها',en:'Sub-brands',d:{fa:'بیزنس و اکسپرینس',en:'Business and Experience'}},
  stationery:{fa:'اوراق اداری',en:'Stationery',d:{fa:'کارت ویزیت، سربرگ و پاکت',en:'Business card, letterhead, envelope'}},
  product:{fa:'محصول',en:'Product',soon:1,d:{fa:'به‌زودی',en:'Coming soon'}},
  skills:{fa:'اسکیل‌ها',en:'Skills',d:{fa:'ChatGPT و Claude',en:'ChatGPT and Claude'}},
  download:{fa:'دانلود',en:'Download',d:{fa:'لوگو، فونت، اوراق اداری، پترن، پیکتوگرام، عکس',en:'Logo, fonts, stationery, patterns, pictograms, photos'}}
},
skills:{
  name:{fa:'نام اسکیل',en:'Skill'},
  description:{fa:'کاربرد',en:'Description'},
  download:{fa:'دانلود',en:'Download'},
  installHint:{fa:'فایل ZIP را از ستون ابزار موردنظرتان دانلود کنید و بدون باز کردن، از مسیر زیر بارگذاری کنید.',en:'Download the ZIP for your tool, then upload it without unzipping it.'},
  guide:{fa:'راهنمای نصب',en:'Installation guide'},
  rows:[{
    name:'NIL Brand Core',
    description:{fa:'متن و پیشنهاد همکاری را بر اساس اصول نیل بنویسید یا طرح‌ها را از نظر هماهنگی با هویت بصری برند بررسی کنید.',en:'Draft copy and partnership proposals in line with NIL’s principles, or check designs against its visual identity.'},
    ChatGPT:'nil-brand-core.zip', Claude:'nil-brand-core-claude.zip'
  },{
    name:'NIL Brand Review',
    description:{fa:'قبل از انتشار، متن، طرح یا ارائه را بررسی کنید. برای هر ایراد، محل، قاعدهٔ مرتبط و راه اصلاح را ببینید.',en:'Check copy, designs or slides before publication. See where each issue occurs, which rule applies and how to fix it.'},
    ChatGPT:'nil-brand-review.zip', Claude:'nil-brand-review-claude.zip'
  }]
},
mirror:{
  move:{fa:'کارت‌ها را از نوار بالایی بگیرید و جابه‌جا کنید.',en:'Drag the top of a card to move it.'},
  reset:{fa:'چیدمان اولیه',en:'Reset layout'},
  surface:{fa:'در آینه',en:'In the mirror'},
  nil:{fa:'در نیل',en:'At NIL'},
  people:{fa:'در آینهٔ نیل، آنچه اهمیت دارد جهان آدم‌ها و نسبتشان با یکدیگر است. زیبایی و تجمل موضوع این انتخاب نیست.',en:'The focus of NIL’s mirror is people and the relationships between them. Its meaning lies beyond beauty and luxury.'},
  parallels:[
    [{"fa": "سرچشمه", "en": "Source"}, {"fa": "آینه نوری از خودش ندارد. نوری را به چشم ما برمی‌گرداند که از جهان روبه‌رویش آمده است.", "en": "A mirror returns light from the world facing it. It produces no light of its own."}, {"fa": "اعتماد را آدم‌ها پیش از نیل میان خودشان ساخته‌اند. نیل کمک می‌کند حاصل همین اعتماد به خودشان برگردد.", "en": "People built trust among themselves before NIL arrived. NIL helps the benefits of that trust return to them."}],
    [{"fa": "حفظ تناسب", "en": "Keeping proportions"}, {"fa": "آینهٔ تخت برای همه یک اندازه و یک شکل در نظر نمی‌گیرد. تصویر هرکس را با اندازه و تناسب‌های خودش بازمی‌تاباند.", "en": "When people stand side by side in front of a plane mirror, each person’s reflection retains their own size and proportions."}, {"fa": "خدمات هر جمع را به اندازه و متناسب با نیاز همان جمع شکل می‌دهیم. قرار نیست همه در یک قالب جا بگیرند.", "en": "We shape each service to fit the needs and scale of its community. Each group can keep its own character."}],
    [{"fa": "زیرساخت بازتاب‌دهنده", "en": "A shared reflective surface"}, {"fa": "سطح آینه برای همه یکی‌ست، اما هرکس از جایی که ایستاده، بخش متفاوتی از جهان روبه‌روی آینه را در آن می‌بیند.", "en": "The same mirror serves everyone, yet each person sees a different part of the world in front of it depending on where they stand."}, {"fa": "زیرساخت نیل یکی است. آنچه به آدم‌ها برمی‌گردد برای یک جمع می‌تواند دسترسی زودتر به یک رویداد باشد و برای جمعی دیگر شرایط بهتر خرید.", "en": "The same NIL infrastructure can give one community early access to an event and another better purchasing terms."}],
    [{"fa": "از «من» تا «ما»", "en": "From “me” to “us”"}, {"fa": "در آینه هم می‌توانیم خودمان را ببینیم و هم جمعی را که کنارشان ایستاده‌ایم.", "en": "In the mirror, we can see both ourselves and the people standing beside us."}, {"fa": "نیل هم همین فرصت را به ما می‌دهد که خودمان را در کنار جمعی ببینیم که به آن تعلق داریم.", "en": "NIL gives us that same opportunity to see ourselves alongside the people we belong with."}]
  ],
  facets:[[{"fa": "معنایی", "en": "Meaning"}, {"fa": "آینه از نقشی می‌آید که نیل در بازگرداندن ارزش جمع به خود آن جمع دارد.", "en": "The mirror carries NIL’s role in returning collective value to its source."}], [{"fa": "بصری", "en": "Visual"}, {"fa": "نور، محیط، حرکت و حضور آدم‌ها از یک سطح واحد، تصویرهای متفاوت می‌سازند.", "en": "Light, surroundings, movement and people give one surface many different images."}], [{"fa": "تجربی", "en": "Experience"}, {"fa": "آدم‌ها با حرکتشان بخشی از اثری می‌شوند که می‌بینند.", "en": "People become part of what they see as they move."}], [{"fa": "ارتباطی", "en": "Connection"}, {"fa": "خانه، فروشگاه و شهر از قبل آینه دارند. می‌توانیم در همین فضاهای آشنا حضور پیدا کنیم.", "en": "Homes, shops and streets already have mirrors. NIL can meet people in these familiar places."}], [{"fa": "توسعه", "en": "Adaptability"}, {"fa": "بازتاب می‌تواند از سطح آینه به متریال، سازه، حرکت و روایت راه پیدا کند.", "en": "Reflection can extend into materials, structures, motion and storytelling."}]],
  uses:[
    [{"fa": "کارت و اشیای روزمره", "en": "Cards and objects"}, {"fa": "برای سطح آینه‌ای کارت، دوام، امکان فنی و ضوابط صادرکننده را بسنجید.", "en": "Check durability, feasibility and issuer requirements for a reflective card."}],
    [{"fa": "مرچنت‌ها", "en": "Merchants"}, {"fa": "روی آینهٔ فروشگاه یا باشگاه، مزیت واقعی اعضا را با لیبل نیل معرفی کنید.", "en": "Use a NIL label on a shop or gym mirror to show a real member benefit."}],
    [{"fa": "رویدادها", "en": "Events"}, {"fa": "حرکت جمع، قاب آینه‌ها را کامل کند. ثبت و اشتراک عکس اختیاری باشد.", "en": "Let people complete the scene as they move. Keep photos and sharing optional."}],
    [{"fa": "عکس و فیلم", "en": "Photography and film"}, {"fa": "در بازتاب ویترین، لحظه‌ای را دنبال کنید که میان آدم‌ها می‌گذرد.", "en": "Follow a shared moment in the reflection of a shop window."}],
    [{"fa": "گرافیک و حرکت", "en": "Graphics and motion"}, {"fa": "با تقارن حروف، تغییر زاویهٔ نور یا فویل آینه‌ای، بازتاب را وارد طرح کنید.", "en": "Explore reflection through symmetrical type, shifting light or mirror foil."}],
    [{"fa": "محصول", "en": "Product"}, {"fa": "نشان دهید عضویت در هر جمع چه برگشت پول یا دسترسی‌هایی برای فرد داشته است.", "en": "Show the cashback or access someone gained through each community."}]
  ],
  rules:[
    [{"fa": "معنا پیش از فرم", "en": "Meaning before form"}, {"fa": "در هر مواجهه با آینه باید بدانیم چرا آن را به کار می‌بریم. ممکن است بخواهیم معنایی از بازتاب را بیان کنیم یا صرفاً پیوند آینه و نیل را در ذهن آدم‌ها تقویت کنیم. جذابیت بصری به‌تنهایی دلیل کافی برای استفاده از آن نیست.", "en": "Know why you are using the mirror in each encounter. You may want to express an aspect of reflection or simply strengthen the association between the mirror and NIL in people’s minds. Visual appeal alone is insufficient."}],
    [{"fa": "جهان آدم‌ها در مرکز تصویر", "en": "People’s worlds at the center"}, {"fa": "در آینه‌ی نیل، بیش از آنکه بخواهیم خود نیل را به نمایش بگذاریم، به دنبال پیش چشم آوردن آدم‌ها، روابط و جهان‌هایشان هستیم.", "en": "In NIL’s mirror, we want people to see themselves, their relationships and their worlds. Showing NIL itself takes second place."}],
    [{"fa": "تأکید بر «ما»، نه صرفاً «من»", "en": "Emphasize “us” as well as “me”"}, {"fa": "آدم‌ها اغلب برای دیدن خودشان به سراغ آینه می‌روند. می‌خواهیم در نیل وجه دیگری از این تجربه را پررنگ کنیم: دیدن خود در کنار دیگران و در نسبت با جهان‌هایی که به آن‌ها تعلق داریم.", "en": "People often look in a mirror to see themselves. At NIL we want to bring out another side of that experience, seeing ourselves alongside others and in relation to the worlds we belong to."}],
    [{"fa": "استمرار بدون یکنواختی", "en": "Consistency without uniformity"}, {"fa": "باید در کاربردهای متفاوت آینه، مختصات مشترکی وجود داشته باشد که آدم‌ها بتوانند آن را به نیل نسبت دهند. در عین حال، این مختصات نباید آن‌قدر محدودکننده باشند که امکان حضور آینه در جهان‌های متفاوت را از ما بگیرند.", "en": "Different uses of the mirror should share enough recognizable features for people to associate them with NIL. Those features should leave room for the mirror to belong in many different worlds."}],
    [{"fa": "اقتدار آرام", "en": "Calm authority"}, {"fa": "در استفاده از آینه باید به شخصیت کیمیاگر خردمند نیل وفادار بمانیم. آنچه به دنبالش هستیم کیفیت و سادگی‌ست، نه زرق‌وبرق یا نمایش تجمل.", "en": "Stay true to NIL’s wise alchemist when using the mirror. Choose quality and simplicity over glitter and displays of luxury."}],
    [{"fa": "اعتماد و کارکرد", "en": "Trust and function"}, {"fa": "در کاربردهای مالی و فیزیکی آینه، خوانایی، امنیت، حریم خصوصی، ایمنی و کارکرد اصلی هر چیز بر کیفیت بصری آن مقدم است.", "en": "In financial and physical applications, legibility, security, privacy, safety and the primary function of each object take precedence over visual appeal."}]
  ],
},
photoRules: [
  [{fa:'سیاه‌وسفید',en:'Black and white'},{fa:'عکس و فیلم همیشه سیاه‌وسفید است. از تصویر رنگی استفاده نکنید.',en:'Photo and film are always black and white. Do not use color images.'}],
  [{fa:'حرکت',en:'Motion'},{fa:'در هر تصویر باید یک عنصر متحرک یا نشانه‌ای از حرکت وجود داشته باشد.',en:'Every image must contain a moving element or a sign of movement.'}],
  [{fa:'شادی',en:'Joy'},{fa:'آدم‌های داخل تصویر باید شاد باشند؛ شاد در حرکت.',en:'The people in the image must be happy; happy in motion.'}],
  [{fa:'تنوع',en:'Variety'},{fa:'کامیونیتی‌های نیل متکثر و متنوع‌اند و تصویرها باید همین را نشان دهند. به یک عکس بسنده نکنید؛ چند عکس از کامیونیتی‌های متفاوت کنار هم بگذارید.',en:'NIL’s communities are many and varied, and the images should show it. Do not rely on a single photo; place several from different communities together.'}],
  [{fa:'پوشش',en:'Head covering'},{fa:'زنان و دختران در تصویر باید حداقل پوشش مورد تأیید قانون کشور را داشته باشند. حجاب کامل لازم نیست، اما سر باید با چیزی مثل شال یا کلاه پوشیده باشد.',en:'Women and girls in the image must have at least the covering accepted under the country’s law. Full hijab is not required, but the head must be covered with something such as a scarf or a hat.'}]
],
sec: {
  // brand
  'brand-essence':{t:{fa:'عصاره',en:'Essence'}},
  'brand-worldview':{t:{fa:'جهان‌بینی',en:'Worldview'},p:{fa:['باهم‌بودن ارزشمند است. آدم‌ها در جهان‌هایی با معانی مشترک کنار هم قرار می‌گیرند و از این باهم‌بودن، قدرتی شکل می‌گیرد که از جمع تک‌تک آن‌ها بیشتر است.'],en:['Being together is valuable. People gather in worlds of shared meaning, and from that togetherness grows a power greater than the sum of them.']}},
  'brand-purpose':{t:{fa:'هدف',en:'Purpose'},p:{fa:['نیل وجود دارد تا آدم‌ها با تجربهٔ ارزش باهم‌بودن، احساس تعلق عمیق‌تری به جهان‌هایشان پیدا کنند.'],en:['NIL exists so that people, by experiencing the value of being together, feel a deeper belonging to their worlds.']}},
  'brand-logic':{t:{fa:'منطق',en:'Logic'}},
  'brand-role':{t:{fa:'نقش و چیستی',en:'Role and nature'}},
  'brand-actors':{t:{fa:'بازیگران',en:'Actors'}},
  'brand-values':{t:{fa:'ارزش‌ها',en:'Values'},p:{fa:['ارزش‌ها برای نیل جایی معنا پیدا می‌کنند که حفظشان هزینه داشته باشد. چهار ارزش، مرز انتخاب‌های نیل را می‌سازند.'],en:['Values mean something to NIL where keeping them has a cost. Four values set the limits of its choices.']}},
  'brand-principles':{t:{fa:'اصول',en:'Principles'}},
  'brand-personality':{t:{fa:'شخصیت',en:'Personality'},p:{fa:['شخصیت نیل «کیمیاگر خردمند» است و ویژگی اصلی آن «اقتدار آرام». کیمیاگر توضیح می‌دهد نیل چگونه امکان می‌بیند و می‌سازد؛ خردمند توضیح می‌دهد چگونه پیش از ساختن، جهان را می‌فهمد.'],en:['NIL’s personality is the Wise Alchemist, and its defining trait is calm authority. The alchemist explains how NIL sees and makes possibility; the sage explains how it understands a world before building.']}},
  'brand-story':{t:{fa:'روایت خالص',en:'The story in short'}},
  // logo
  'logo-sign':{t:{fa:'نشان',en:'Sign'},p:{fa:['نشان نیل در یک دایرهٔ کامل جا می‌گیرد. منحنی میانی از دو دایرهٔ هم‌اندازه و خط مماس میان آن‌ها به دست می‌آید و دو نیمه با گرادیان سبز در جهت مخالف هم محو می‌شوند.'],en:['The sign sits inside one full circle. Its middle curve comes from two equal circles and the tangent between them, and the two halves fade in opposite directions with the green gradient.']}},
  'logo-farsi':{t:{fa:'لوگوتایپ فارسی',en:'Persian logotype'},p:{fa:['ضخامت خط در همهٔ حروف یکسان است. کمان «ل» از دو دایرهٔ هم‌مرکز و منحنی «ن» از دو خط موازی مورب ساخته شده است.'],en:['Every letter keeps one stroke weight. The bowl of lam is built on two concentric circles, the curve of noon on two parallel diagonals.']}},
  'logo-english':{t:{fa:'لوگوتایپ انگلیسی',en:'English logotype'},p:{fa:['لوگوتایپ انگلیسی با همان ضخامت، همان کمان و همان منحنی لوگوتایپ فارسی ساخته شده است.'],en:['The English logotype is built with the same weight, the same bowl and the same curve as the Persian one.']}},
  'logo-lockups':{t:{fa:'ترکیب‌ها',en:'Lock-ups'},p:{fa:['ترکیب‌های لوگو این‌ها هستند: نشان کنار لوگوتایپ فارسی، نشان کنار لوگوتایپ انگلیسی و لوگوتایپ دوزبانه.'],en:['These are the available lock-ups: the sign with the Persian logotype, the sign with the English logotype, and the bilingual logotype.']}},
  'logo-space':{t:{fa:'حریم لوگو',en:'Clear space'},p:{fa:['رعایت حداقل فضای خالی، لوگو را خوانا و واضح نگه می‌دارد. دور لوگو را به اندازهٔ زیر از متن، گرافیک و هر عنصر مزاحم دیگری خالی بگذارید.'],en:['Minimum clear space around the logo ensures visibility and clarity. Surround the logo with the following clear spaces, free of type, graphics and other elements that might cause distraction.']}},
  'logo-partnership':{t:{fa:'همکاری با برندها',en:'Partnership'},p:{fa:['در همکاری‌های مشترک، لوگوها را با یک خط عمودی از هم جدا کنید. فاصلهٔ هر لوگو تا خط به اندازهٔ پهنای «ل» در لوگوتایپ نیل است.'],en:['In cases of co-branding, use a vertical line to separate logos. The distance between each logo and the line equals the width of the lam in the NIL logotype.']}},
  'logo-media':{t:{fa:'آیکن شبکه‌های اجتماعی',en:'Media icon'},p:{fa:['برای آیکن اپلیکیشن و شبکه‌های اجتماعی، نشان را به‌تنهایی در یک قاب بگذارید. جای‌گیری آن به این شکل است.'],en:['For app and social media icons, use the sign independently in a container. The alignments are as follows.']}},
  'logo-favicon':{t:{fa:'فاوآیکن',en:'Favicon'},p:{fa:['برای فاوآیکن و موقعیت‌های مشابهی که لوگو باید در قاب خیلی کوچک دیده شود، از نشان استفاده کنید.'],en:['For favicon and similar situations where the logo should be displayed in a very small box, use the sign.']}},
  'logo-color':{t:{fa:'رنگ لوگو',en:'Logo color'},p:{fa:['روی زمینهٔ روشن از لوگوی سیاه و روی زمینهٔ تیره از لوگوی سفید استفاده کنید. روی زمینهٔ رنگی، لوگوتایپ و نشان هر دو سفیدند.'],en:['Use the black logo on lighter backgrounds and the white logo on darker backgrounds. On colorful backgrounds both the logotype and the sign are white.']}},
  'logo-crimes':{t:{fa:'کاربرد نادرست',en:'Logo crimes'},p:{fa:['برای حفظ یکپارچگی لوگو و برند، از آن نادرست استفاده نکنید. بعضی از کاربردهای نادرست این‌ها هستند.'],en:['To maintain the integrity of the logo and keep the brand consistent, please do not misuse it. Some of the incorrect uses are listed below.']}},
  // color
  'color-palette':{t:{fa:'پالت رنگ',en:'Color palette'},p:{fa:['برای کپی‌کردن کد هر رنگ روی آن بزنید.'],en:['Select a color to copy its code.']}},
  'color-usage':{t:{fa:'نسبت استفاده',en:'Color usage'},p:{fa:['این نسبت را رعایت کنید تا ارتباطات و محصول ساده و خوانا بمانند.'],en:['Follow this proportion in order to maintain communication and product simple and easy to use.']}},
  // type
  'typography-farsi':{t:{fa:'تایپ‌فیس فارسی',en:'Persian typeface'}},
  'typography-english':{t:{fa:'تایپ‌فیس انگلیسی',en:'English typeface'}},
  'typography-peyda':{t:{fa:'تایپ‌فیس کارت ویزیت',en:'Business card typeface'},p:{fa:['پیدا فقط روی کارت ویزیت به کار می‌رود: نام با Extra Bold و سمت با Semi Bold. سربرگ و پاکت با یکان‌بخ هستند.'],en:['Peyda is used only on business cards: Extra Bold for the name, Semi Bold for the job title. Letterheads and envelopes use YekanBakh.']}},
  // pattern
  'pattern-gradient':{t:{fa:'پترن گرادیانی',en:'Gradient pattern'}},
  'pattern-linear':{t:{fa:'پترن خطی',en:'Linear pattern'}},
  // icon
  'element-origin':{"t": {"fa": "باهم‌بودن", "en": "Togetherness"}, "p": {"fa": ["جهان نیل از جهان آدم‌ها آغاز می‌شود. برای شکل‌دادن به یک «ما» کافی‌ست بخشی از جهانمان را با هم شریک باشیم. از این باهم‌بودن قدرتی شکل می‌گیرد که همیشه به چشممان نمی‌آید. در نیل می‌کوشیم حاصل این قدرت، گاهی در شرایط بهتر یک خرید و گاهی در دسترسی به تجربه‌ای تازه، به خود آدم‌ها برگردد تا تعلقشان به جهان‌هایشان عمیق‌تر شود. نیل ارزش باهم‌بودن را به خود آدم‌ها بازتاب می‌دهد."], "en": ["NIL begins with the worlds people inhabit. Sharing part of our world is enough to form an “us”. Together we gain a strength we may never notice. NIL helps that strength return to people through better terms on a purchase or access to a new experience, deepening their sense of belonging. NIL reflects the value of being together back to the people who create it."]}},
  'element-light':{"t": {"fa": "بازتاب", "en": "Reflection"}, "p": {"fa": ["بازتاب چه شکل دیدنی و ملموسی می‌تواند داشته باشد؟ به آینه و اتفاقی که در برخورد نور با آن می‌افتد نگاه کنیم. این شباهت‌ها استعاره‌هایی برای فهم نقش نیل‌اند."], "en": ["What shape could reflection take in the tangible world? Consider a mirror and what happens when light meets it. These parallels offer a metaphor for NIL’s role."]}},
  'element-mirror':{"t": {"fa": "آینه", "en": "Mirror"}, "p": {"fa": ["آینه را به‌عنوان المان اصلی نیل انتخاب کرده‌ایم. آینه صورت مادی بازتاب است. بخشی از جهان آدم‌ها را پیش چشم خودشان می‌آورد و با حضور هر آدم، تصویر تازه‌ای می‌سازد."], "en": ["We chose the mirror as NIL’s primary brand element. It gives reflection a physical form, showing people part of their own world and changing with each person who steps into view."]}},
  'element-uses':{"t": {"fa": "کاربردها", "en": "Applications"}, "p": {"fa": ["می‌خواهیم آدم‌ها با دیدن آینه به یاد نیل بیفتند. ابتدا آینه را کنار نام و نشان نیل می‌آوریم. پیش از استفادهٔ مستقل از آن، می‌سنجیم چند نفر این پیوند را می‌شناسند و چقدر آن را مختص نیل می‌دانند."], "en": ["We want the mirror to bring NIL to mind. Start by pairing it with the NIL name and sign. Before using it alone, measure how many people recognize the connection and how uniquely they associate it with NIL."]}},
  'element-rules':{"t": {"fa": "اصول", "en": "Principles"}},
  'icon-base':{t:{fa:'گرید و عناصر پایه',en:'Grid and base elements'},p:{fa:['پیکتوگرام‌ها روی گرید ۲۴ پیکسلی طراحی می‌شوند و عناصرشان از برش‌های لوگوتایپ گرفته شده است.'],en:['Pictograms are drawn on a 24px grid, and their elements are cut from the logotype.']}},
  'icon-pictograms':{t:{fa:'پیکتوگرام‌ها',en:'Pictograms'},p:{fa:['پیکتوگرام‌ها عنصر خط منحنی لوگوی برند را در خود دارند.'],en:['The pictograms incorporate the curved line element derived from the brand logo.']}},
  'icon-icons':{t:{fa:'آیکن‌ها',en:'Icons'},p:{fa:['آیکن‌ها همان سبک و زبان بصری را دنبال می‌کنند، اما بدون خط منحنی.'],en:['The icons follow the same visual style and design language, but are presented without the curved line element.']}},
  // sub
  'photography-rules':{t:{fa:'قواعد',en:'Rules'},p:{fa:['از عکس و فیلم برای نشان‌دادن فضاها و کامیونیتی‌های مختلف استفاده کنید. قواعد این فصل هم برای عکس و فیلم واقعی است و هم برای آنچه با هوش مصنوعی ساخته می‌شود.'],en:['Use photo and film to show different spaces and communities. The rules in this chapter apply both to real footage and to images made with AI.']}},
  'photography-samples':{t:{fa:'نمونه‌ها',en:'Samples'}},
  'subbrand-business':{t:{fa:'بیزنس',en:'Business'}},
  'subbrand-experience':{t:{fa:'اکسپرینس',en:'Experience'}},
  // stationery
  'stationery-card':{t:{fa:'کارت ویزیت',en:'Business card'},p:{fa:['چهار هویت نیل یک ساختار مشترک دارند: روی کارت سیاه با لوگوی سفید، پشت کارت سفید. گروه نیل سیاه‌وسفید است و روی پشت کارتش لوگوتایپ می‌آید؛ نیل کارت سبز، نیل اکسپرینس سرخ و نیل بیزنس آبی است و پشت کارت هر کدام نشان هم‌رنگ خودش می‌آید.'],en:['NIL’s four identities share one structure: a black front with a white logo and a white back. NIL Group is black and white and carries the logotype on the back. NIL Card is green, NIL Experience red and NIL Business blue, and each carries the sign in its own color.']}},
  'stationery-letterhead':{t:{fa:'سربرگ',en:'Letterhead'}},
  'stationery-envelope':{t:{fa:'پاکت',en:'Envelope'}},
// download
  'download-logo':{t:{fa:'لوگو',en:'Logo'}},
  'download-font':{t:{fa:'فونت',en:'Fonts'},p:{fa:['این فونت‌ها برای نیل خریداری شده‌اند. فقط برای کارهای نیل از آن‌ها استفاده کنید.'],en:['These fonts are licensed to NIL. Use them for NIL’s work only.']}},
  'download-stationery':{t:{fa:'اوراق اداری',en:'Stationery'},p:{fa:['فایل کارت ویزیت بدون مشخصات افراد است؛ نام و شماره را پیش از چاپ اضافه کنید.'],en:['Business card files come without personal details; add the name and number before printing.']}},
  'download-pattern':{t:{fa:'پترن',en:'Pattern'}},
  'download-pictogram':{t:{fa:'پیکتوگرام',en:'Pictogram'}},
  'download-photo':{t:{fa:'عکس',en:'Photos'}}
},
brand: {
  essence:{fa:'نیل قدرت نهفته در باهم‌بودن را به امکان‌هایی قابل‌تجربه در زندگی تبدیل می‌کند.',en:'NIL turns the power hidden in being together into possibilities you can experience in life.'},
  logic:[{fa:'باهم‌بودن',en:'Being together'},{fa:'قدرت جمعی',en:'Collective power'},{fa:'امکان و منفعت قابل‌تجربه',en:'Possibility and benefit you can experience'},{fa:'دیده‌شدن ارزش باهم‌بودن',en:'The value of togetherness is seen'},{fa:'تعلق عمیق‌تر',en:'Deeper belonging'}],
  role:[
    [{fa:'نقش نیل',en:'NIL’s role'},{fa:'نیل جهان‌ها را نمی‌سازد؛ وارد جهان‌هایی می‌شود که از قبل وجود دارند و بستری می‌سازد تا قدرت آن‌ها به خودشان برگردد. نیل باید قدرت جهان‌ها را بیشتر کند، نه قدرت خودش بر جهان‌ها را.',en:'NIL does not create worlds. It enters worlds that already exist and builds a ground on which their power returns to them. NIL should increase the power of the worlds, not its own power over them.'}],
    [{fa:'چیستی',en:'What it is'},{fa:'یک بستر خدمات مالی و رفاهی، نئوبانک کامیونیتی‌بیسد با زیرساخت مالی مشترک و لایه‌ای از خدمات، مزایا و تجربه‌های اختصاصی برای هر کامیونیتی؛ یک Community OS.',en:'A platform of financial and welfare services: a community-based neobank with a shared financial infrastructure and a layer of services, benefits and experiences specific to each community. A Community OS.'}]],
  actors:[
    [{fa:'راه‌بر',en:'Rahbar'},{fa:'فراخوانندهٔ یک جهان.',en:'The one who calls a world together.'}],
    [{fa:'هم‌راه',en:'Hamrah'},{fa:'کسی که از مسیر تعلقش به یک جهان با نیل نسبت پیدا می‌کند.',en:'Someone who relates to NIL through belonging to a world.'}],
    [{fa:'مرچنت',en:'Merchant'},{fa:'برندی که در صورت تناسب واقعی، می‌تواند بخشی از ارزش آن جهان را ممکن کند.',en:'A brand that, where there is a real fit, can make part of that world’s value possible.'}]],
  values:[
    {t:{fa:'اصالت',en:'Authenticity'},s:{fa:'داستان را قربانی رشد نمی‌کنیم.',en:'We do not sacrifice the story for growth.'},l:[
      {fa:'مفهوم کامیونیتی را به کانال توزیع، دیتابیس مشتری یا ابزار جذب کاربر تقلیل ندهیم.',en:'Do not reduce community to a distribution channel, a customer database or an acquisition tool.'},
      {fa:'چیزی را فقط به‌خاطر درآمد یا رشد وارد نیل نکنیم، اگر نسبتی با داستانمان ندارد.',en:'Do not bring something into NIL only for revenue or growth if it has no relation to our story.'},
      {fa:'ارزشی که آدم‌ها از کامیونیتی می‌توانند داشته باشند را به آدم‌های بدون کامیونیتی تسری ندهیم.',en:'Do not extend the value people can have from a community to people without one.'}]},
    {t:{fa:'فراگزینی',en:'Choosing beyond'},s:{fa:'وقتی بیشتر واقعاً ممکن است، به کمتر رضایت نمی‌دهیم.',en:'When more is truly possible, we do not settle for less.'},l:[
      {fa:'اگر می‌توانیم مسئله‌ای را در مقیاس بزرگ‌تری حل کنیم، به راه‌حل کوچک‌تر بسنده نکنیم.',en:'If we can solve a problem at a larger scale, do not stop at the smaller solution.'},
      {fa:'اگر می‌توانیم امکان بیشتری برای یک جهان بسازیم، صرفاً به آنچه برای شروع کافی است قانع نشویم.',en:'If we can build more possibility for a world, do not be content with just enough to start.'},
      {fa:'در انتخاب آدم‌ها، ایده‌ها، همکاری‌ها و تجربه‌هایی که می‌سازیم، کیفیت و ظرفیت بالاتر را ترجیح بدهیم.',en:'In people, ideas, partnerships and the experiences we make, prefer higher quality and capacity.'},
      {fa:'میان «نمی‌شود» و «هنوز راهش را پیدا نکرده‌ایم» فرق بگذاریم.',en:'Tell “it can’t be done” apart from “we haven’t found the way yet”.'}]},
    {t:{fa:'گشودگی',en:'Openness'},s:{fa:'هر جهان را در مختصات خودش می‌فهمیم.',en:'We understand each world in its own coordinates.'},l:[
      {fa:'انتظار نداشته باشیم همهٔ کامیونیتی‌ها شبیه هم رفتار کنند یا چیزهای یکسانی بخواهند.',en:'Do not expect all communities to behave alike or want the same things.'},
      {fa:'پیش از ساختن برای یک جهان، زبان، مناسبات و خواسته‌های خودش را بفهمیم.',en:'Before building for a world, understand its own language, relations and wishes.'},
      {fa:'تفاوت را تا جایی بپذیریم که به تجاوز از حق دیگری تبدیل نشود.',en:'Accept difference up to the point where it violates someone else’s right.'}]},
    {t:{fa:'صلح‌طلبی',en:'Peace-seeking'},s:{fa:'در تفاوت، تا جای ممکن راه مفاهمه و همزیستی را باز نگه می‌داریم.',en:'In difference, we keep the way to understanding and coexistence open as far as possible.'},l:[
      {fa:'در تعارض میان بازیگران نیل، از قدرت یا جایگاه خود برای تحمیل یک‌طرفهٔ راه‌حل استفاده نکنیم و تا جای ممکن به‌دنبال راهی باشیم که امکان ادامهٔ رابطه را حفظ کند.',en:'In conflicts between NIL’s actors, do not use our power to impose a one-sided solution; look for a way that lets the relationship continue.'},
      {fa:'رقابت را به دشمنی تبدیل نکنیم؛ برای قوی‌ترشدن نیل، لازم نیست دیگری ضعیف‌تر یا حذف شود.',en:'Do not turn competition into hostility; NIL can grow stronger without others growing weaker.'},
      {fa:'در طراحی مدل‌های کسب‌وکار، همکاری‌ها و منافع، تا جای ممکن موقعیت‌هایی نسازیم که منفعت یک طرف وابسته به زیان طرف دیگر باشد.',en:'In business models and partnerships, avoid situations where one side’s gain depends on the other’s loss.'},
      {fa:'در مواجهه با تنش، اولین واکنشمان قطع رابطه، حذف یا مقابله نباشد.',en:'When facing tension, do not let cutting off, excluding or confronting be our first reaction.'}]}],
  principles:[
    [{fa:'کامیونیتی مسئلهٔ اصلی است',en:'Community is the main issue'},{fa:'هر تصمیم مهم باید بتواند جواب بدهد چه چیزی به خود کامیونیتی اضافه می‌کند.',en:'Every important decision must be able to say what it adds to the community itself.'}],
    [{fa:'هر جهان باید ارزش خودش را داشته باشد',en:'Each world must have its own value'},{fa:'هر جهان باید بتواند متناسب با مختصات خودش صورت متفاوتی از ارزش را تجربه کند.',en:'Each world should be able to experience a different form of value, in line with its own coordinates.'}],
    [{fa:'قدرت جهان باید به خود جهان برگردد',en:'A world’s power must return to it'},{fa:'اعتماد، توجه، اعتبار و رابطه‌ای که در یک جهان شکل گرفته متعلق به نیل نیست؛ نیل فقط بستر بروز و ظهور آن است.',en:'The trust, attention, credit and relationships formed in a world do not belong to NIL; NIL is only the ground where they appear.'}],
    [{fa:'نیل تمامیت‌خواه نیست',en:'NIL is not all-encompassing'},{fa:'نیل قرار نیست همه‌چیز را خودش بسازد یا تمام زندگی یک جهان را به درون خودش بکشد.',en:'NIL is not meant to build everything itself or to pull the whole life of a world inside it.'}]],
  arch:[
    [{fa:'کیمیاگر',en:'Alchemist'},{fa:'نیل وضعیت موجود را تنها وضعیت ممکن نمی‌بیند. از کنار هم گذاشتن چیزهایی که از قبل وجود دارند، امکان تازه پیدا می‌کند.',en:'NIL does not see the present state as the only possible one. By putting together things that already exist, it finds new possibility.'}],
    [{fa:'خردمند',en:'Sage'},{fa:'نیل پیش از دخالت، می‌فهمد. ساده، شفاف اما پررنگ و مطمئن به مسیر خود حرف می‌زند.',en:'NIL understands before it intervenes. It speaks simply and clearly, yet boldly and sure of its path.'}]],
  why:[
    ['Why',{fa:'چون بخش مهمی از ارزش زندگی آدم‌ها از باهم‌بودن شکل می‌گیرد، نیل وجود دارد تا آدم‌ها با تجربهٔ ارزش باهم‌بودن، احساس تعلق عمیق‌تری به جهان‌هایشان پیدا کنند.',en:'Because much of the value of people’s lives comes from being together, NIL exists so that people, by experiencing that value, feel a deeper belonging to their worlds.'}],
    ['How',{fa:'این کار را با تبدیل قدرت جمعی هر جهان به ارزش‌ها و امکان‌هایی که برای آدم‌های همان جهان معنادار و قابل‌تجربه‌اند انجام می‌دهیم.',en:'We do this by turning each world’s collective power into values and possibilities that its own people find meaningful and can experience.'}],
    ['What',{fa:'برای این کار، یک بستر خدمات مالی، نئوبانک بر پایهٔ کامیونیتی داریم که زیرساخت مالی مشترکی را با خدمات، دسترسی‌ها و تجربه‌های اختصاصی و متناسب با هر کامیونیتی ترکیب می‌کند.',en:'For this we have a financial services platform, a community-based neobank that combines a shared financial infrastructure with services, access and experiences specific to each community.'}]]
},
crimes:[
  {fa:'لوگوتایپ را خطی نکنید.',en:'Do not outline the logotype.'},{fa:'ترکیب تازه نسازید.',en:'Do not create a new lock-up.'},{fa:'لوگوتایپ را داخل کادر نگذارید.',en:'Do not put the logotype in a box.'},
  {fa:'رنگ لوگوتایپ را عوض نکنید.',en:'Do not recolor the logotype.'},{fa:'نسبت اندازهٔ نشان و لوگوتایپ را تغییر ندهید.',en:'Do not change the size ratio of sign and logotype.'},{fa:'نشان را کنار لوگوتایپ دوزبانه نگذارید.',en:'Do not place the sign beside the bilingual logotype.'},
  {fa:'به لوگو سایه یا افکت ندهید.',en:'Do not add shadows or effects.'},{fa:'لوگو را نامتناسب تغییر اندازه ندهید.',en:'Do not scale the logo disproportionately.'},{fa:'نشان را خطی یا جابه‌جا نکنید.',en:'Do not outline or move the sign.'}],
colors:[
  {k:'s1',n:{fa:'رنگ برند',en:'Brand color'},h:'#95C83D',r:'149 200 61',c:'47 0 99 0'},
  {k:'s2',n:{fa:'جنگل',en:'Forest'},h:'#203318',r:'32 51 24',c:'37 0 53 80',w:1},
  {k:'s3',n:{fa:'روشن',en:'Light'},h:'#F5F9EB',r:'245 249 235',c:'2 0 6 2'},
  {k:'s4',n:{fa:'سیاه',en:'Black'},h:'#000000',r:'0 0 0',c:'70 35 40 100',w:1},
  {k:'s5',n:{fa:'سفید',en:'White'},h:'#FFFFFF',r:'255 255 255',c:'0 0 0 0',b:1},
  {n:{fa:'خاکستری ۶۰٪',en:'Gray 60%'},h:'#666666',r:'102 102 102',w:1},{n:{fa:'خاکستری ۳۰٪',en:'Gray 30%'},h:'#B3B3B3',r:'179 179 179'},{n:{fa:'خاکستری ۱۵٪',en:'Gray 15%'},h:'#D9D9D9',r:'217 217 217'},{n:{fa:'خاکستری ۵٪',en:'Gray 5%'},h:'#F2F2F2',r:'242 242 242'}],
cap:{
  zipPh:{fa:'دانلود همهٔ عکس‌ها (ZIP)',en:'Download all photos (ZIP)'},
  ph:{market:{fa:'بازار',en:'Market'},travel:{fa:'سفر',en:'Travel'},cafe:{fa:'کافه',en:'Café'},sport:{fa:'ورزش',en:'Sport'}},
  space1:{fa:'نشان و لوگوتایپ: حریم از هر طرف به اندازهٔ پهنای «ل».',en:'Sign and logotype: the width of the lam on every side.'},space2:{fa:'لوگوتایپ: حریم از هر طرف به اندازهٔ پهنای «ل».',en:'Logotype: the width of the lam on every side.'},space3:{fa:'نشان: حریم از هر طرف به اندازهٔ نصف نشان.',en:'Sign: half of the sign on every side.'},
  yekan:{fa:['یکان‌بخ',' تایپ‌فیس فارسی نیل'],en:['YekanBakh',' NIL’s Persian typeface']},
  ids:{group:{fa:'گروه نیل',en:'NIL Group'},card:{fa:'نیل کارت',en:'NIL Card'},exp:{fa:'نیل اکسپرینس',en:'NIL Experience'},biz:{fa:'نیل بیزنس',en:'NIL Business'}},
  a4:{fa:'پاکت A4',en:'A4 envelope'},mal:{fa:'پاکت ملخی',en:'Long envelope (malakhi)'},flat:{fa:'گسترده‌ها با خط قالب',en:'Flat layouts with die line'},out:{fa:'رو',en:'front'},back:{fa:'پشت',en:'back'},ins:{fa:'داخل',en:'inside'},
  noLh:{fa:'سربرگ گروه نیل و نیل اکسپرینس هنوز آماده نیست.',en:'The NIL Group and NIL Experience letterheads are not ready yet.'},noEnv:{fa:'پاکت گروه نیل و نیل اکسپرینس هنوز آماده نیست.',en:'The NIL Group and NIL Experience envelopes are not ready yet.'},
  cardF:{fa:'روی کارت',en:'Front'},cardB:{fa:'پشت کارت با متن راهنما',en:'Back, with guide text'},
  cardT:['نام و نام خانوادگی','سمت','ایمیل','شمارهٔ تماس'],
  zip:{fa:'دانلود همهٔ فایل‌ها (ZIP)',en:'Download all files (ZIP)'},copy:{fa:'کپی SVG',en:'Copy SVG'},fam:{fa:'دانلود خانوادهٔ کامل (ZIP)',en:'Download the family (ZIP)'},bc:{fa:'کارت ویزیت',en:'Business card'},lh:{fa:'سربرگ',en:'Letterhead'}
}
};
