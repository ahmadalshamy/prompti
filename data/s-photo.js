/* قسم: photo */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "photo-product-studio",
  "section": "photo",
  "title_ar": "صورة منتج بجودة استوديو",
  "title_en": "Studio-grade product shot",
  "desc_ar": "برومبت يولّد صورة منتج نظيفة بإضاءة تجارية وخلفية محايدة.",
  "desc_en": "Generates a clean product photo with commercial lighting and a neutral backdrop.",
  "tags_ar": [
    "منتجات",
    "استوديو",
    "إضاءة",
    "متجر"
  ],
  "tags_en": [
    "product",
    "studio",
    "lighting",
    "ecommerce"
  ],
  "ar": "صوّر [المنتج] في استوديو تصوير احترافي بخلفية [رمادي فاتح / أبيض / لون العلامة].\nالإضاءة: مصدر رئيسي ناعم من أعلى اليسار بزاوية 45 درجة، وعاكس من اليمين يفتّح الظلال، وظل قصير ناعم تحت المنتج.\nالكاميرا: عدسة 85mm، فتحة f/8، ارتفاع الكاميرا في مستوى منتصف المنتج، زاوية أمامية بسيطة مع ميل 15 درجة.\nالتفاصيل: حافظ على ألوان المنتج وشكله كما في الصورة المرجعية، بدون أي تعديل في التصميم أو الكتابة الموجودة عليه.\nالإخراج: صورة مربعة 1:1 بدقة عالية، خلفية نظيفة بدون عناصر، ومساحة تنفس حول المنتج بمقدار 10% من العرض.\nتجنّب: انعكاسات قوية، أكثر من ظل واحد، ألوان مشبعة زيادة، خلفيات مزخرفة.",
  "en": "Shoot [PRODUCT] in a professional photo studio on a [light gray / white / brand color] seamless backdrop.\nLighting: one large soft key light from upper left at 45 degrees, a white bounce card on the right to lift the shadows, and a short soft shadow under the product.\nCamera: 85mm lens, f/8, camera height at the middle of the product, slight front angle tilted 15 degrees down.\nDetail: keep the product's true shape and colors as in the reference image, with no changes to its design or printed text.\nOutput: square 1:1, high resolution, clean empty background, with 10% of the frame as breathing room around the product.\nAvoid: harsh reflections, multiple shadows, oversaturated color, patterned backdrops."
},
{
  "id": "photo-retouch",
  "section": "photo",
  "title_ar": "تنقيح صورة موجودة بدون تغيير شكلها",
  "title_en": "Retouch an existing photo without changing it",
  "desc_ar": "تعليمات لتحسين صورة عندك مع الحفاظ على الملامح الحقيقية.",
  "desc_en": "Instructions for improving a real photo while keeping real features intact.",
  "tags_ar": [
    "تنقيح",
    "ريتوش",
    "تعديل",
    "صورة شخصية"
  ],
  "tags_en": [
    "retouch",
    "editing",
    "portrait",
    "photo"
  ],
  "ar": "عدّل الصورة المرفقة كالتالي، وحافظ على ملامح الشخص وملمس البشرة كما هي:\n1. اضبط التعريض والتوازن الأبيض ليكون طبيعياً.\n2. ارفع التفاصيل في المناطق المظلمة بدون تحويل الأسود إلى رمادي.\n3. نظّف الشوائب الصغيرة فقط: غبار، خدوش، عناصر عابرة في الخلفية.\n4. خفّف أي إضاءة صفراء أو خضراء زائدة.\n5. لا تغيّر شكل الوجه، ولا تحذف أو تضيف أشخاصاً، ولا تستخدم فلاتر تجميل.\nالإخراج: نفس مقاس الصورة الأصلية، جودة عالية، مع الحفاظ على الحبيبات الطبيعية.\nبعد كده اعمل نسخة ثانية بمزاج سينمائي هادئ، وقارن بين النسختين في سطرين: أي واحدة أنسب لصورة بروفايل وأي واحدة لمنشور.",
  "en": "Edit the attached photo as follows, keeping the person's features and skin texture unchanged:\n1. Correct exposure and white balance to look natural.\n2. Lift detail in the shadows without turning blacks gray.\n3. Clean only small imperfections: dust, scratches, stray objects in the background.\n4. Reduce any strong yellow or green color cast.\n5. Do not reshape the face, add or remove people, or apply beauty filters.\nOutput: same dimensions as the original, high quality, with natural grain preserved.\nThen produce a second version with a calm cinematic mood, and compare the two in two lines: which one suits a profile photo and which one suits a post."
},
{
  "id": "photo-prompt-builder",
  "section": "photo",
  "title_ar": "مولّد برومبتات صور",
  "title_en": "Image prompt builder",
  "desc_ar": "يحوّل فكرة بجملة واحدة إلى برومبت صورة مفصّل جاهز للنسخ.",
  "desc_en": "Turns a one-line idea into a detailed, copy-ready image prompt.",
  "tags_ar": [
    "برومبت",
    "توليد صور",
    "ميدجورني",
    "وصف"
  ],
  "tags_en": [
    "prompt",
    "image generation",
    "midjourney",
    "description"
  ],
  "ar": "أنت خبير في كتابة برومبتات توليد الصور.\nفكرتي: [اكتب الفكرة في جملة واحدة].\nحوّلها إلى برومبت واحد بالإنجليزية من 60 إلى 100 كلمة، يغطي بالترتيب: الموضوع الأساسي، البيئة والخلفية، الإضاءة واتجاهها، نوع العدسة والزاوية، المزاج واللون، مستوى التفاصيل، ونسبة الأبعاد.\nأضف في النهاية سطراً واحداً يبدأ بـ Negative: فيه 6 أشياء لازم تتجنبها.\nثم اكتب نسخة عربية من سطرين تشرح شكل الصورة النهائية.\nممنوع تستخدم كلمات عامة زي beautiful أو high quality من غير وصف محدد يوضح المقصود.",
  "en": "You are an expert at writing image generation prompts.\nMy idea: [ONE SENTENCE].\nTurn it into a single English prompt of 60 to 100 words covering, in order: main subject, environment and background, lighting and its direction, lens and camera angle, mood and color, level of detail, and aspect ratio.\nEnd with one line starting with \"Negative:\" listing 6 things to avoid.\nThen write a two-line plain description of what the final image will look like.\nDo not use vague words like beautiful or high quality without a specific description of what you mean."
},
{
  "id": "photo-store-batch",
  "section": "photo",
  "title_ar": "تجهيز صور المتجر دفعة واحدة",
  "title_en": "Batch-prep your store photos",
  "desc_ar": "قواعد ثابتة تخلي كل صور منتجاتك بنفس الشكل.",
  "desc_en": "One consistent rule set so every product photo looks like the same store.",
  "tags_ar": [
    "متجر",
    "منتجات",
    "هوية",
    "ألت تكست"
  ],
  "tags_en": [
    "store",
    "product",
    "consistency",
    "alt text"
  ],
  "ar": "عندي صور منتجات لمتجر إلكتروني. اكتب لي دليل تجهيز موحّد أطبّقه على كل صورة، ويشمل:\n- خلفية واحدة ثابتة وقيمتها اللونية.\n- إضاءة واحدة واتجاهها.\n- نسبة الأبعاد المطلوبة لكل مكان: صفحة المنتج، شبكة المتجر، الستوري.\n- الحد الأدنى للهوامش الفارغة حول المنتج.\n- طريقة تسمية الملفات بالعربي والإنجليزي.\n- قائمة تحقق من 6 نقاط أراجعها قبل الرفع.\nبعد كده اكتب لي وصفاً قصيراً و alt text لكل منتج من دول: [أسماء المنتجات].\nخلي الوصف يخدم البحث، وميكونش حشو كلمات مفتاحية.",
  "en": "I have product photos for an online store. Write me one standard prep guide I can apply to every image, covering:\n- a single fixed backdrop and its color value.\n- a single lighting setup and direction.\n- required aspect ratios for each placement: product page, store grid, story.\n- minimum empty margin around the product.\n- file naming convention in Arabic and English.\n- a 6-point checklist to run before upload.\nThen write a short description and alt text for each of these products: [PRODUCT NAMES].\nKeep the description useful for search without keyword stuffing."
}
);

window.PROMPTS.push(
{
  id: "photo-portrait-character",
  section: "photo",
  title_ar: "بورتريه بشخصية واضحة",
  title_en: "A portrait with character",
  desc_ar: "برومبت بورتريه بإضاءة ومزاج محددين، مش صورة شخصية عادية.",
  desc_en: "A portrait brief with specific light and mood, not a generic headshot.",
  tags_ar: ["بورتريه", "إضاءة", "شخصية", "تصوير"],
  tags_en: ["portrait", "lighting", "character", "photo"],
  ar: `صوّر بورتريه لـ[وصف الشخص: العمر، الملامح، الملابس] في [المكان].
الإضاءة: نافذة جانبية واحدة من جهة واحدة، والجهة الثانية في ظل خفيف، بدون فلاش مباشر.
الكاميرا: عدسة 50mm، فتحة f/2، مسافة قريبة، عين الشخص في الثلث الأعلى من الكادر.
التعبير: [هادئ وواثق / يفكر / يبتسم بخفة]، والنظرة [للكاميرا / خارج الكادر].
التفاصيل: حافظ على شكل الوجه والملامح الحقيقية، جلد طبيعي بدون تنعيم، تفاصيل شعر واضحة.
تجنّب: إضاءة استوديو مسطحة، خلفية مشغولة، ابتسامة مصطنعة، فلاتر تجميل.`,
  en: `Create a portrait of [PERSON: age, features, clothing] in [PLACE].
Lighting: one side window as the only key light, the other side in soft shadow, no direct flash.
Camera: 50mm lens, f/2, close distance, eyes on the upper third line.
Expression: [calm and confident / thoughtful / light smile], gaze [into the lens / off frame].
Detail: keep the real face shape and features, natural skin with no smoothing, clear hair detail.
Avoid: flat studio light, busy background, fake smile, beauty filters.`
},
{
  id: "photo-food",
  section: "photo",
  title_ar: "صورة طعام تفتح النفس",
  title_en: "Food photo people want to eat",
  desc_ar: "لقطات أكل بزوايا وإضاءة تخلي الطبق يبان حقيقي.",
  desc_en: "Food shots with angles and light that make the dish look real.",
  tags_ar: ["طعام", "مطعم", "منيو", "تصوير"],
  tags_en: ["food", "restaurant", "menu", "photo"],
  ar: `صوّر طبق [اسم الطبق] في [مطعم / منزل / استوديو] لصورة تتحط في المنيو.
الزاوية: 45 درجة من أعلى، أو من فوق مباشرة لو الطبق مسطح.
الإضاءة: ضوء طبيعي جانبي من الشمال، مع عاكس أبيض بسيط من الجهة المقابلة.
التفاصيل: بخار خفيف طبيعي، قطرات ماء على الكوب، ملمس الخبز أو الأرز واضح، ألوان الأكل زي الحقيقة بدون تشبيع.
الخلفية: خشب داكن أو قماش كتان، مع عنصر واحد مساعد (شوكة، منديل، توابل) بعيد عن مركز الصورة.
الإخراج: 4:3، ومساحة فارغة في إحدى الزوايا لكتابة اسم الطبق.
تجنّب: أكل لامع زيادة، أطباق فاضية حوالين الطبق، ظلال قوية.`,
  en: `Shoot [DISH] at [RESTAURANT / HOME / STUDIO] for a menu photo.
Angle: 45 degrees from above, or straight down if the dish is flat.
Lighting: natural side light from one side plus a simple white bounce on the opposite side.
Detail: light natural steam, condensation on the glass, visible texture on bread or rice, true food colors with no oversaturation.
Background: dark wood or linen, with one supporting prop (fork, napkin, spice) away from the center.
Output: 4:3, with empty space in one corner for the dish name.
Avoid: greasy shine, clutter around the plate, harsh shadows.`
},
{
  id: "photo-realestate",
  section: "photo",
  title_ar: "صورة مكان للبيع أو الإيجار",
  title_en: "A property photo that sells",
  desc_ar: "لقطة غرفة تبيّن المساحة والضوء بدل ما تضيّقها.",
  desc_en: "A room shot that shows space and light instead of shrinking it.",
  tags_ar: ["عقار", "غرفة", "إيجار", "ديكور"],
  tags_en: ["real estate", "room", "rental", "interior"],
  ar: `صوّر [نوع الغرفة] في شقة [المساحة] متر للعرض على منصة عقارات.
الزاوية: من ارتفاع 150 سم عند باب الغرفة، الكاميرا أفقية تماماً، عدسة واسعة 16mm مع تصحيح تشويه الأطراف.
الإضاءة: كل مصادر الضوء مفتوحة، والستائر مسحوبة، وإضاءة إضافية ناعمة في الزوايا المظلمة.
التفاصيل: السرير مرتب، مفيش فوضى ولا أغراض شخصية، الأرضية ظاهرة، والمساحة الفاضية تبان من غير ما تبدو باردة.
الإخراج: أفقي 3:2 بدقة عالية، ونسخة مربعة لمنشور السوشيال.
تجنّب: تصحيح مبالغ فيه يخلي الغرفة أكبر من الحقيقة، ناس في الصورة، مرايا تعكس المصور.`,
  en: `Shoot [ROOM TYPE] in a [SIZE] sqm apartment for a property listing.
Angle: camera at 150cm height from the doorway, perfectly level, 16mm wide lens with edge distortion corrected.
Lighting: all light sources on, curtains open, plus soft fill light in dark corners.
Detail: made bed, no clutter or personal items, floor visible, empty space that looks warm not sterile.
Output: 3:2 landscape at high resolution, plus a square crop for social.
Avoid: heavy correction that makes the room bigger than it is, people in frame, mirrors showing the photographer.`
},
{
  id: "photo-consistent-avatar",
  section: "photo",
  title_ar: "شخصية متسقة عبر صور كثيرة",
  title_en: "One character across many images",
  desc_ar: "وصف ثابت لشخصية تفضل بنفس الشكل في كل صورة تولّدها.",
  desc_en: "A fixed character sheet so the same face appears in every generation.",
  tags_ar: ["أفاتار", "شخصية", "توليد", "اتساق"],
  tags_en: ["avatar", "character", "generation", "consistency"],
  ar: `اعمل لي "بطاقة شخصية" ثابتة أستخدمها في كل برومبت صور لشخصية [اسم الشخصية].
اكتب البطاقة في 5 أسطر بس، وبصياغة تتنسخ زي ما هي:
1. الوجه: شكل الوجه، لون العين، شكل الأنف، الشعر وطوله ولونه.
2. الجسم: الطول التقريبي، البنية، الوقفة.
3. الملابس: قطعة أساسية، لون، تفصيلة مميزة.
4. الأسلوب البصري: نوع الإضاءة، نوع العدسة، المزاج، الألوان.
5. ما لا يتغير أبداً: علامة مميزة واحدة تفضل موجودة.
وبعدها اكتب مثال برومبت كامل بيستخدم البطاقة دي لمشهد [وصف المشهد]، وأكد فيه إن الوجه والملابس زي البطاقة بالحرف.`,
  en: `Build a fixed "character sheet" I can reuse in every image prompt for [CHARACTER NAME].
Write it in 5 lines only, worded so it can be pasted as is:
1. Face: face shape, eye color, nose shape, hair length and color.
2. Body: approximate height, build, posture.
3. Clothing: one base item, color, one distinctive detail.
4. Visual style: lighting type, lens, mood, color palette.
5. Never changes: one identifying mark that always stays.
Then write one full example prompt using the sheet for the scene [SCENE], and state explicitly that the face and clothing match the sheet exactly.`
},
{
  id: "photo-background-clean",
  section: "photo",
  title_ar: "تنظيف خلفية المنتج وظل طبيعي",
  title_en: "Clean product background, natural shadow",
  desc_ar: "قص نظيف وخلفية بيضاء وظل واقعي بدل الظل المسطح.",
  desc_en: "A clean cutout, white background, and a shadow that looks real.",
  tags_ar: ["خلفية", "قص", "منتج", "متجر"],
  tags_en: ["background", "cutout", "product", "store"],
  ar: `خد الصورة المرفقة واعمل نسخة جاهزة للمتجر:
1. افصل المنتج عن الخلفية بقص نظيف، مع الحفاظ على الحواف الدقيقة: شعر، شبك، أطراف شفافة.
2. حط المنتج على خلفية بيضاء نقية أو رمادي فاتح جداً.
3. أضف ظل أرضي ناعم تحت المنتج باتجاه واحد، كثافته خفيفة، ومسافته مناسبة لارتفاع المنتج.
4. لا تعدّل ألوان المنتج ولا شكله ولا الكتابة الموجودة عليه.
5. اضبط المنتج في وسط الكادر بنسبة 80% من العرض، مع مساحة متساوية حواليه.
وطلع معاها نسخة PNG بخلفية شفافة، وقول لي لو فيه جزء من الحواف محتاج مراجعة يدوية.`,
  en: `Take the attached photo and produce a store-ready version:
1. Cut the product out cleanly, keeping fine edges: hair, mesh, transparent rims.
2. Place it on pure white or a very light gray background.
3. Add a soft ground shadow under the product in one direction, light in density, scaled to the product height.
4. Do not change the product's colors, shape, or printed text.
5. Center the product at 80% of the frame width with even space around it.
Also output a transparent PNG version, and tell me which edge areas may need manual review.`
},
{
  id: "photo-multi-format",
  section: "photo",
  title_ar: "صورة إعلانية بمقاسات جاهزة",
  title_en: "One ad image in every size",
  desc_ar: "نفس الفكرة بخمس مقاسات من غير ما تتقص العناصر المهمة.",
  desc_en: "The same idea in five sizes without cutting off what matters.",
  tags_ar: ["مقاسات", "إعلان", "سوشيال", "تصميم"],
  tags_en: ["sizes", "ads", "social", "design"],
  ar: `صمّم صورة إعلانية لفكرة [الفكرة] بجملة واحدة هي [النص المطلوب].
اعمل خمس نسخ بنفس الهوية وبنفس العنصر البصري:
1. مربع 1:1 لمنشور.
2. طولي 4:5 للفيد.
3. طولي 9:16 للستوري.
4. أفقي 16:9 للغلاف.
5. بانر عريض 3:1 للويب.
القواعد: في كل مقاس احتفظ بالعنصر الأساسي كامل، وحرّك النص حواليه بدل ما تقصه، والنص يفضل مقروء على الموبايل بحجم 5% من العرض على الأقل.
أعطني في النهاية جدول صغير: المقاس، مكان النص، ومكان الشعار في كل نسخة.`,
  en: `Design an ad image for the idea [IDEA] with one headline: [TEXT].
Produce five versions with the same identity and the same visual element:
1. Square 1:1 for feed.
2. Portrait 4:5 for feed.
3. Portrait 9:16 for stories.
4. Landscape 16:9 for a cover.
5. Wide banner 3:1 for web.
Rules: in every size keep the main element complete, move the text around it instead of cropping it, and keep text readable on a phone at no less than 5% of the width.
End with a small table: size, text position, logo position for each version.`
},
{
  id: "photo-alt-text",
  section: "photo",
  title_ar: "وصف صورة لغير المبصرين",
  title_en: "Describe an image for screen readers",
  desc_ar: "alt text مفيد فعلاً بدل «صورة منتج».",
  desc_en: "Alt text that actually helps, not just 'product image'.",
  tags_ar: ["alt text", "وصول", "سيو", "وصف"],
  tags_en: ["alt text", "accessibility", "seo", "description"],
  ar: `اكتب alt text للصور اللي هوصفها، بالعربي والإنجليزي.
القواعد:
- ابدأ بالمهم: لو الصورة فيها منتج أو شخص، قول هو إيه الأول.
- 120 حرف كحد أقصى في العربي، ومن غير "صورة" و"صورة لـ" في البداية.
- وصف اللي الصورة بتقوله فعلاً، مش اللي أنا عايز أقول.
- لو الصورة فيها نص مقروء، اكتب النص زي ما هو بين علامتين تنصيص.
- لو الصورة زخرفية، اكتب "زخرفية" وخلاص.
الصور: [وصف كل صورة أو اسمها].
وفي النهاية اكتب كمان title قصير مناسب للسيو لكل صورة، وبلاش حشو كلمات مفتاحية.`,
  en: `Write alt text for the images I describe, in Arabic and English.
Rules:
- Start with what matters: if there is a product or a person, name that first.
- 120 characters max, and do not start with "image of" or "photo of".
- Describe what the image actually shows, not what I wish it showed.
- If there is readable text in the image, quote it exactly in quotes.
- If the image is decorative, just write "decorative".
Images: [DESCRIBE EACH IMAGE OR GIVE ITS FILE NAME].
Then give a short SEO-friendly title for each image, with no keyword stuffing.`
},
{
  id: "photo-style-transfer",
  section: "photo",
  title_ar: "تحويل صورة لستايل محدد",
  title_en: "Restyle a photo, keep the subject",
  desc_ar: "تعليمات تحويل واضحة تحافظ على الموضوع وتغيّر الجو.",
  desc_en: "Clear restyle instructions that keep the subject and change the mood.",
  tags_ar: ["ستايل", "تحويل", "تعديل", "مزاج"],
  tags_en: ["style", "transfer", "edit", "mood"],
  ar: `حوّل الصورة المرفقة لستايل [اسم الستايل: فيلم قديم / نظيف حديث / رسم يدوي / تصوير ليلي].
الثوابت: نفس الموضوع، نفس التكوين، نفس زوايا الكادر، نفس ملامح أي شخص موجود.
المتغيرات:
1. الألوان: [لوحة محددة أو مزاج].
2. الإضاءة: [طبيعية ناعمة / عالية التباين / ليلية].
3. الملمس: [حبيبات فيلم / ناعم / خشونة خفيفة].
4. التشبع والتباين: قيم تقريبية.
طلع لي نسختين: واحدة قريبة من الأصل، وواحدة جسورة، وقول في سطر إيه الفرق بينهم وإمتى تختار كل واحدة.`,
  en: `Restyle the attached photo into [STYLE: old film / clean modern / hand-drawn / night photography].
Constants: same subject, same composition, same framing, same facial features of anyone in the frame.
Variables:
1. Color: [specific palette or mood].
2. Lighting: [soft natural / high contrast / night].
3. Texture: [film grain / smooth / light roughness].
4. Saturation and contrast: approximate values.
Give me two versions: one close to the original and one bolder, and say in one line what differs and when to pick each.`
}
);
