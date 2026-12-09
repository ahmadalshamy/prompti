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
},
{
  "id": "photo-id-photo",
  "section": "photo",
  "title_ar": "صورة هوية مطابقة للمواصفات",
  "title_en": "An ID photo that passes the rules",
  "desc_ar": "تجهيز صورة رسمية للجواز أو التأشيرة بالمقاس والشروط المطلوبة.",
  "desc_en": "Prepares an official passport or visa photo at the right size and rules.",
  "tags_ar": [
    "هوية",
    "جواز",
    "تأشيرة",
    "صورة رسمية"
  ],
  "tags_en": [
    "id photo",
    "passport",
    "visa",
    "official"
  ],
  "ar": "جهّز صورة شخصية رسمية للاستخدام في [جواز سفر / بطاقة رقم قومي / تأشيرة / إقامة] حسب متطلبات [الدولة أو الجهة].\nالخلفية: بيضاء سادة، بدون ظل ولا خطوط ولا أي عنصر.\nالإضاءة: ناعمة ومتساوية على الوجه، بدون ظل تحت العين أو الأنف، وبدون لمعة على الجبهة أو الخدين.\nالوضع: الوجه مقابل الكاميرا مباشرة، تعبير محايد، الفم مقفول، وبدون ابتسامة.\nالكادر: من أعلى الرأس لمنتصف الصدر، والوجه ياخد 70–80% من ارتفاع الصورة.\nالمقاس: [35×45 مم / 2×2 بوصة] بدقة 300 DPI.\nممنوع: فلاتر، تعديل ملامح، خلفية رمادية، ظل قوي على الخلفية.\nفي الآخر: اذكر أي سبب ممكن يخلي الصورة تترفض (لمعة، ميل رأس، خلفية مش سادة، قص غير مضبوط) وإزاي يتصلح قبل الطبع.",
  "en": "Prepare an official ID photo for [passport / national ID / visa / residence permit] following the rules of [COUNTRY OR AUTHORITY].\nBackground: plain white, with no shadow, lines, or objects.\nLighting: soft and even across the face, no shadow under the eyes or nose, no shine on the forehead or cheeks.\nPose: face square to the camera, neutral expression, mouth closed, no smile.\nFraming: from the top of the head to mid-chest, with the face filling 70–80% of the image height.\nSize: [35x45 mm / 2x2 in] at 300 DPI.\nForbidden: filters, reshaping features, gray background, hard shadow on the backdrop.\nFinally: list anything that could get the photo rejected (shine, tilted head, uneven background, bad crop) and how to fix it before printing."
},
{
  "id": "photo-cv-headshot",
  "section": "photo",
  "title_ar": "صورة بروفايل مهنية من صورة عادية",
  "title_en": "A professional headshot from an ordinary photo",
  "desc_ar": "يحوّل صورة من الموبايل لصورة تصلح للسيرة ولينكدإن.",
  "desc_en": "Turns a phone snap into a headshot fit for a CV or LinkedIn.",
  "tags_ar": [
    "بروفايل",
    "سيرة",
    "لينكدإن",
    "بورتريه"
  ],
  "tags_en": [
    "headshot",
    "linkedin",
    "cv",
    "portrait"
  ],
  "ar": "خد الصورة المرفقة واعمل منها صورة بروفايل مهنية، من غير ما تغيّر شكل الشخص.\n1. اقص كادر من أعلى الصدر لفوق، والعينين في الثلث الأعلى من الصورة.\n2. افصل الشخص عن الخلفية واستبدلها بخلفية [رمادي فاتح / أبيض مائل للدفء / لون المكتب]، بدون خطوط أو أثاث.\n3. اضبط الإضاءة على الوجه: مصدر رئيسي من ناحية واحدة وظل ناعم على الناحية التانية، ولو الصورة فيها ظل قوي على نص الوجه خففه.\n4. صحّح لون البشرة والتوازن الأبيض لحد ما يبان طبيعي، ومتشبعش الألوان.\n5. نظّف التجاعيد في الهدوم والشعر المتطاير فقط.\nممنوع: تنعيم البشرة بزيادة، تكبير العينين، تغيير الفك أو الأنف، ابتسامة مصطنعة.\nالإخراج: نسختين، واحدة مربعة 1:1 للينكدإن وواحدة 4:5، بدقة عالية.",
  "en": "Take the attached photo and turn it into a professional headshot without changing how the person looks.\n1. Crop from the upper chest up, with the eyes in the top third of the frame.\n2. Separate the subject from the background and replace it with [light gray / warm white / office tone], with no lines or furniture.\n3. Even out the light on the face: one key light from one side and a soft shadow on the other; soften any hard shadow splitting the face.\n4. Correct skin tone and white balance until it looks natural, and keep colors from going oversaturated.\n5. Clean only wrinkles in clothing and flyaway hair.\nForbidden: heavy skin smoothing, enlarging the eyes, changing the jaw or nose, fake smile.\nOutput: two versions, a 1:1 square for LinkedIn and a 4:5, both high resolution."
},
{
  "id": "photo-document-scan",
  "section": "photo",
  "title_ar": "وثيقة مصوّرة تبان ممسوحة سكانر",
  "title_en": "A photographed document that looks scanned",
  "desc_ar": "تنضيف صورة ورق مصوّرة بالموبايل وتقويمها وإخراجها PDF واضح.",
  "desc_en": "Cleans a phone photo of paper, straightens it, and exports a clear PDF.",
  "tags_ar": [
    "سكانر",
    "وثيقة",
    "PDF",
    "تنضيف"
  ],
  "tags_en": [
    "scan",
    "document",
    "pdf",
    "cleanup"
  ],
  "ar": "خد صورة الورقة المرفقة وطلّع منها نسخة تبان ممسوحة بسكانر.\n1. قوّم الورقة: صلّح الميل والانحناء، وخلي الحدود مستقيمة ومتوازية.\n2. اقص الزيادة بره حدود الورقة بس، من غير ما تقطع أي نص أو ختم.\n3. حوّلها لأبيض وأسود نضيف: خلي الورق أبيض سادة والنص أسود واضح، وشيل ظل الإيد وظلمة الكاميرا.\n4. سيب الختم والتوقيع بلونهم لو موجودين.\n5. خلي النص مقروء بنفس الحجم النسبي، ومتغيرش ترتيب السطور ولا تضيف أي كلام.\nالإخراج: صورة نظيفة + PDF بحجم A4، ولو الورقة أكتر من صفحة رتبهم بنفس الترتيب.\nفي الآخر: قول لو فيه جزء مش مقروء في الأصل ومحتاج يتصور تاني.",
  "en": "Take the attached photo of the paper and produce a version that looks scanner-made.\n1. Straighten it: fix the tilt and the curve so the edges are square and parallel.\n2. Crop only outside the paper edges, without cutting any text or stamp.\n3. Convert to clean black and white: solid white paper, sharp black text, and remove hand shadow and camera falloff.\n4. Keep any stamp or signature in its original color.\n5. Keep the text legible at the same relative size, without changing line order or adding words.\nOutput: the cleaned image plus an A4 PDF; if there are several pages, keep them in order.\nFinally: point out any part that is unreadable in the original and needs a reshoot."
},
{
  "id": "photo-interior-fix",
  "section": "photo",
  "title_ar": "تصليح صورة غرفة للبيع أو الإيجار",
  "title_en": "Fix a room photo for a listing",
  "desc_ar": "يوازن الإضاءة المختلطة ويصلّح الشباك المحروق في صور الشقق.",
  "desc_en": "Balances mixed light and fixes blown-out windows in property photos.",
  "tags_ar": [
    "عقارات",
    "غرفة",
    "إضاءة",
    "إيجار"
  ],
  "tags_en": [
    "real estate",
    "interior",
    "lighting",
    "listing"
  ],
  "ar": "عدّل صورة الغرفة المرفقة عشان تصلح لإعلان [بيع / إيجار]، والهدف إن المشتري يشوف الغرفة زي ما هي.\n1. الشباك: رجّع تفاصيل المنظر اللي بره بدل ما يبقى أبيض محروق، من غير ما تغيّر شكل المباني أو تضيف منظر مش موجود.\n2. الإضاءة المختلطة: وحّد درجة الحرارة اللونية بين إضاءة السقف والضوء الطبيعي، وشيل الاصفرار أو الأخضر الزايد.\n3. الظلال: افتح المناطق الغامقة في الأركان بشكل طبيعي، من غير ما تبان مسطحة أو مصطنعة.\n4. قوّم الخطوط الرأسية: خلي الحوائط والأبواب عمودية فعلاً (تصحيح منظور بسيط بس).\n5. شيل الفوضى الصغيرة: كابلات، أكياس، حاجات شخصية، من غير ما تشيل أثاث.\nممنوع: تغيير مساحة الغرفة، إضافة نوافذ، تغيير لون الحوائط أو الأرضية.\nالإخراج: نسخة أفقية 3:2 ونسخة مربعة، وقولي في سطرين إيه اللي اتغير.",
  "en": "Fix the attached room photo so it works for a [sale / rental] listing, with the buyer seeing the room as it really is.\n1. Windows: recover the detail of the view outside instead of blown-out white, without changing the buildings or inventing a view.\n2. Mixed light: match the color temperature of the ceiling lights to the daylight, and remove yellow or green casts.\n3. Shadows: lift the dark corners naturally, without making the image look flat or fake.\n4. Straighten verticals: make walls and door frames truly vertical with a simple perspective correction only.\n5. Clear small clutter: cables, bags, personal items, without removing furniture.\nForbidden: changing the room's size, adding windows, altering wall or floor color.\nOutput: a 3:2 landscape version and a square version, plus two lines on what changed."
},
{
  "id": "photo-jewelry-macro",
  "section": "photo",
  "title_ar": "ماكرو للمجوهرات والساعات",
  "title_en": "Jewelry and watch macro",
  "desc_ar": "لقطات قريبة تبيّن التفاصيل والمعدن من غير انعكاسات تبوّظ الشكل.",
  "desc_en": "Close shots that show metal and detail without mirror blowouts.",
  "tags_ar": [
    "مجوهرات",
    "ساعات",
    "ماكرو",
    "منتجات"
  ],
  "tags_en": [
    "jewelry",
    "watch",
    "macro",
    "product"
  ],
  "ar": "صوّر [القطعة: خاتم / سلسلة / ساعة / حلق] لقطة ماكرو على خلفية [مخمل أسود / حجر رمادي / سطح زجاج مطفي].\nالإضاءة: مصدر ناعم كبير من فوق بزاوية 30 درجة، وعاكس أبيض من قدام يفتّح النقوش، وظل خفيف تحت القطعة يديها شكل.\nالانعكاسات: متخليش أي مصدر يبان في المعدن؛ استخدم ضوء مبعثر، وأي انعكاس حاد خليه خط رقيق بس.\nالكاميرا: ماكرو 100mm، فتحة f/11 عشان عمق الميدان يجيب كل التفاصيل، وستاك لو محتاج.\nالخلفية: نظيفة تماماً، من غير غبار أو بصمات.\nالإخراج: صورة أساسية مربعة، وزاوية تفصيل قريبة على [الحجر / النقش / الميناء]، وزاوية 45 درجة تبيّن السماكة.\nتجنّب: بريق محروق، ألوان مشبعة كدابة، خلفية بخطوط.",
  "en": "Shoot [ITEM: ring / necklace / watch / earrings] as a macro shot on a [black velvet / gray stone / matte glass] surface.\nLighting: one large soft source from above at 30 degrees, a white bounce card in front to open up the engravings, and a faint shadow under the item to give it form.\nReflections: no light source may appear in the metal; use diffused light, and any hard highlight should be a thin line only.\nCamera: 100mm macro, f/11 so depth of field holds the details, focus-stacked if needed.\nBackground: perfectly clean, no dust or fingerprints.\nOutput: one square hero shot, one tight detail angle on the [stone / engraving / dial], and one 45-degree angle showing thickness.\nAvoid: blown highlights, oversaturated color, lined backgrounds."
},
{
  "id": "photo-clothing-flatlay",
  "section": "photo",
  "title_ar": "صور ملابس من غير موديل",
  "title_en": "Clothing photos without a model",
  "desc_ar": "طريقة الفلات لاي والمانيكان الوهمي لصور الملابس في المتجر.",
  "desc_en": "Flat-lay and ghost-mannequin setups for clothing on a store page.",
  "tags_ar": [
    "ملابس",
    "فلات لاي",
    "متجر",
    "منتجات"
  ],
  "tags_en": [
    "clothing",
    "flat lay",
    "ecommerce",
    "fashion"
  ],
  "ar": "صوّر [القطعة: تيشيرت / قميص / فستان / بنطلون] بطريقة [فلات لاي من فوق / مانيكان وهمي].\nالفلات لاي:\n- افرد القطعة على خلفية [بيضاء / رمادي فاتح / خشب فاتح]، وافرد الكم والأكمام والكمرة بشكل متماثل.\n- املس أي تجاعيد غير طبيعية بس، وخلي تجاعيد القماش الطبيعية بسيطة وطبيعية.\n- الكاميرا فوق القطعة مباشرة، عدسة 50mm، إضاءة ناعمة من الجانبين بدون ظل قوي.\nالمانيكان الوهمي:\n- القطعة تبان ملبوسة من غير جسم ولا رقبة ولا أكمام فاضية، والحواف نضيفة.\n- حافظ على شكل الياقة والكتف زي ما هي في الواقع.\nالإخراج: صورة أساسية مربعة، وصورة تفصيل على [الياقة / الكم / الخياطة]، وصورة للقطعة من ورا لو مهمة.\nممنوع: تغيير لون القماش، إضافة لوجو، تكبير أو تصغير القطعة عن مقاسها.",
  "en": "Shoot [ITEM: t-shirt / shirt / dress / trousers] as [an overhead flat lay / a ghost mannequin].\nFlat lay:\n- Lay the item on [white / light gray / pale wood], with sleeves and hem arranged symmetrically.\n- Smooth only unnatural wrinkles; keep the fabric's natural folds simple and real.\n- Camera directly above the item, 50mm lens, soft light from both sides with no hard shadow.\nGhost mannequin:\n- The item looks worn with no body, neck, or hollow sleeves, and clean edges.\n- Keep the collar and shoulder shape as they really are.\nOutput: one square hero image, one detail shot of the [collar / cuff / stitching], and a back view if it matters.\nForbidden: changing the fabric color, adding a logo, resizing the item away from its true fit."
},
{
  "id": "photo-restore-old",
  "section": "photo",
  "title_ar": "ترميم صورة قديمة",
  "title_en": "Restore an old photo",
  "desc_ar": "إصلاح خدوش وتمزقات وتلاشي في صورة عائلية قديمة بدون تغيير الوجوه.",
  "desc_en": "Repairs scratches, tears, and fading in an old family photo without changing faces.",
  "tags_ar": [
    "ترميم",
    "صور قديمة",
    "عائلة",
    "خدوش"
  ],
  "tags_en": [
    "restore",
    "old photo",
    "family",
    "damage"
  ],
  "ar": "رمّم الصورة القديمة المرفقة، والقاعدة الأساسية: متغيّرش هوية أي شخص فيها.\n1. الخدوش والبقع: شيلها واحدة واحدة، واملأ الفراغات من المناطق المجاورة بنفس الملمس، من غير تنعيم صناعي.\n2. التمزقات والقطع الناقص: لو فيه جزء ضايع من الوش أو الإيد، متخمّنش؛ علّمه وقولي إيه الناقص بالظبط.\n3. التلاشي والاصفرار: رجّع التباين والألوان بشكل معقول، ومتخليش الصورة تبان حديثة جداً.\n4. الحبيبات: حافظ على حبيبات الفيلم الأصلية، ومتمسحهاش بالكامل.\n5. الألوان: لو الصورة أبيض وأسود، سيبها أبيض وأسود؛ ولو عايز نسخة ملونة، اعملها كنسخة تانية منفصلة ووضّح إنها تخمين.\nالإخراج: نسخة مرمّمة بنفس المقاس، وقائمة بأهم 5 حاجات صلّحتها، وأي حاجة محتاجة قرار مني.",
  "en": "Restore the attached old photo. The main rule: do not change anyone's identity.\n1. Scratches and stains: remove them one by one and fill from the surrounding area with matching texture, without plastic smoothing.\n2. Tears and missing pieces: if part of a face or hand is gone, do not guess; mark it and tell me exactly what is missing.\n3. Fading and yellowing: bring back contrast and color sensibly, without making the photo look brand new.\n4. Grain: keep the original film grain, do not wipe it out entirely.\n5. Color: if the photo is black and white, leave it that way; if I want a color version, make it a separate copy and label it as a guess.\nOutput: a restored copy at the original size, the five most important repairs, and anything that needs my decision."
},
{
  "id": "photo-print-ready",
  "section": "photo",
  "title_ar": "تجهيز صورة للطباعة",
  "title_en": "Prep an image for print",
  "desc_ar": "المقاس والهامش والدقة واللون قبل ما تروح للمطبعة.",
  "desc_en": "Size, bleed, resolution, and color before it reaches the printer.",
  "tags_ar": [
    "طباعة",
    "دقة",
    "مطبعة",
    "CMYK"
  ],
  "tags_en": [
    "print",
    "dpi",
    "bleed",
    "cmyk"
  ],
  "ar": "جهّز [الملف / التصميم] للطباعة عند مطبعة، والمقاس النهائي [العرض × الطول] سم.\n1. الدقة: 300 DPI على المقاس الحقيقي، وقولي لو الصورة الأصلية أقل من كده وإيه أقصى مقاس آمن.\n2. الهامش (bleed): زود 3 مم من كل ناحية بلون الخلفية نفسه، وسيب منطقة أمان 5 مم من الحواف للنص المهم.\n3. الألوان: حوّل لـCMYK وقولي أي لون في التصميم هيتغير شكله في الطباعة (الأخضر الفاتح والأزرق الفاتح والبرتقالي الفسفوري).\n4. الأسود: خلي النص الأسود 100K مش أربعة ألوان، عشان ما يطلعش رمادي أو فيه هالة.\n5. الخطوط: حوّل النصوص لمسارات أو سلّم الملف مع الخطوط، وقولي لو فيه نص أقل من 6 نقط.\n6. الإخراج: PDF للطباعة + نسخة JPG للمعاينة، وقائمة تشيك نهائية قبل التسليم.",
  "en": "Prep [FILE OR DESIGN] for printing at a print shop, final size [WIDTH x HEIGHT] cm.\n1. Resolution: 300 DPI at true size, and tell me if the source is lower and what the largest safe print size is.\n2. Bleed: add 3 mm on every side in the background color, and keep a 5 mm safety margin from the edges for important text.\n3. Color: convert to CMYK and tell me which colors will shift in print (light green, light blue, fluorescent orange).\n4. Black: set body text to 100K rather than four-color black, so it does not print gray or with fringing.\n5. Fonts: convert text to outlines or supply the fonts, and flag any text smaller than 6 pt.\n6. Output: a print PDF plus a JPG proof, and a final pre-press checklist."
},
{
  "id": "photo-color-series",
  "section": "photo",
  "title_ar": "توحيد لون سلسلة صور",
  "title_en": "One color look across a photo series",
  "desc_ar": "يخلي 20 صورة من مصادر مختلفة تبان كأنها متصورة في يوم واحد.",
  "desc_en": "Makes 20 photos from different sources look like one shoot.",
  "tags_ar": [
    "تدريج لوني",
    "سلسلة",
    "اتساق",
    "متجر"
  ],
  "tags_en": [
    "color grading",
    "series",
    "consistency",
    "batch"
  ],
  "ar": "عندي مجموعة صور [عدد] لمنتجات/لقطات من مصادر وإضاءات مختلفة، وعايزهم يبانوا كأنهم من نفس الجلسة.\n1. حدد أولاً باسلوب لوني واحد: درجة الحرارة، التشبع، التباين، ولون الظلال، وقولي القيم المقترحة بالأرقام.\n2. اعمل تعديل واحد مرجعي على أول صورة، واعتمده كـlook أساسي.\n3. طبّق نفس الـlook على الباقي، وعدّل كل صورة بالفرق اللي محتاجاه بس عشان توصل لنفس الإحساس (صور دافية محتاجة تبريد، صور غامقة محتاجة رفع ظلال).\n4. حافظ على ألوان المنتج الحقيقية: لو التوحيد هيغيّر لون منتج، خلي المنتج زي ما هو ووحّد الخلفية والإضاءة بس.\n5. متستخدمش فلتر جاهز يوحّد كل حاجة ويضيع التفاصيل.\nالإخراج: جدول صغير بكل صورة والقيمة اللي اتغيرت فيها، والصور النهائية بنفس المقاس.",
  "en": "I have [NUMBER] photos of products or scenes shot under different lighting, and I need them to look like one session.\n1. First define one color look: temperature, saturation, contrast, and shadow tint, with the suggested values as numbers.\n2. Apply a reference grade to the first photo and lock it as the base look.\n3. Apply that look to the rest, adjusting each only by the difference it needs to reach the same feel (warm shots get cooled, dark shots get lifted shadows).\n4. Keep true product colors: if the grade would shift a product's color, leave the product alone and match only the background and light.\n5. Do not use a preset that flattens everything and eats detail.\nOutput: a small table of each photo with the value changed, and the final images at one size."
},
{
  "id": "photo-burst-pick",
  "section": "photo",
  "title_ar": "اختيار أفضل لقطة من مجموعة",
  "title_en": "Pick the best frame from a burst",
  "desc_ar": "يفرز 30 لقطة متشابهة بمعايير واضحة ويقول ليه اختار واحدة.",
  "desc_en": "Sorts 30 near-identical shots with clear criteria and says why.",
  "tags_ar": [
    "اختيار",
    "لقطات",
    "حدث",
    "فرز"
  ],
  "tags_en": [
    "culling",
    "burst",
    "selection",
    "event"
  ],
  "ar": "عندي [عدد] لقطات متقاربة لنفس اللحظة (حدث / عائلة / منتج). راجعهم كلهم واختار الأفضل بترتيب.\nالمعايير بالترتيب:\n1. حدة العين والوش، ولو الموضوع مش شخص يبقى حدة نقطة التركيز.\n2. التعبير: عين مفتوحة، نص ابتسامة طبيعي، مفيش رمشة ولا وش في نص حركة.\n3. الإضاءة: مفيش جزء محروق في الوش، ومفيش ظل بيقطع الملامح.\n4. التكوين: العناصر الأساسية جوه الكادر، ومفيش حاجة مقطوعة من النص.\n5. الخلفية: أقل ازدحام ورا الموضوع.\nالإخراج:\n- أفضل 3 لقطات مع سبب الاختيار في سطر لكل واحدة.\n- أسوأ 3 ولية (عشان أعرف أتجنبها في التصوير الجاي).\n- قولي لو أفضل لقطة محتاجة قص أو تعديل بسيط وإيه هو.",
  "en": "I have [NUMBER] near-identical frames of the same moment (event / family / product). Review them all and rank the best.\nCriteria, in order:\n1. Sharpness on the eyes and face, or on the focal point if there is no person.\n2. Expression: eyes open, natural half-smile, no blink, no mid-motion face.\n3. Lighting: nothing blown out on the face, no shadow cutting across features.\n4. Composition: key elements inside the frame, nothing important cut at the edge.\n5. Background: least clutter behind the subject.\nOutput:\n- The best three with a one-line reason each.\n- The worst three and why, so I avoid them next time.\n- Whether the top pick needs a crop or a light edit, and what."
},
{
  "id": "photo-reverse-prompt",
  "section": "photo",
  "title_ar": "استخراج برومبت من صورة",
  "title_en": "Reverse-engineer an image prompt",
  "desc_ar": "يقرأ صورة مرجعية ويطلع برومبت يعيد نفس الأسلوب على صور تانية.",
  "desc_en": "Reads a reference image and writes a prompt that repeats its style.",
  "tags_ar": [
    "برومبت",
    "مرجع",
    "أسلوب",
    "توليد صور"
  ],
  "tags_en": [
    "prompt",
    "reference",
    "style",
    "image generation"
  ],
  "ar": "حلّل الصورة المرفقة كمرجع، واكتب برومبت يولّد صور بنفس الأسلوب لموضوع تاني.\n1. الوصف البصري: نوع الصورة، الزاوية، العدسة التقريبية، عمق الميدان، مصدر الإضاءة واتجاهها، درجة الحرارة اللونية، التباين، والحبيبات.\n2. التكوين: مكان الموضوع في الكادر، المساحة الفاضية، الخطوط الموجّهة، والخلفية.\n3. المزاج: الكلمة الواحدة اللي توصف الإحساس (هادئ / درامي / وثائقي / تجاري لامع).\n4. اكتب البرومبت النهائي بالإنجليزي في 5–7 سطور: الموضوع [الموضوع الجديد] + الأسلوب المستخرج + الإضاءة + الكاميرا + الخلفية + ما يجب تجنبه.\n5. اكتب نسخة عربية لنفس البرومبت.\nفي الآخر: قول أي عناصر في الصورة مستحيل تتكرر بنفس الشكل (تفاصيل هوية، لوجو، أشخاص حقيقيين) وأحسن بديل ليها.",
  "en": "Analyze the attached image as a reference, then write a prompt that generates images in the same style for a different subject.\n1. Visual read: image type, angle, approximate lens, depth of field, light source and direction, color temperature, contrast, and grain.\n2. Composition: where the subject sits in the frame, negative space, leading lines, and the background.\n3. Mood: the single word that captures the feel (calm / dramatic / documentary / glossy commercial).\n4. Write the final English prompt in 5–7 lines: subject [NEW SUBJECT] + the extracted style + lighting + camera + background + what to avoid.\n5. Write the same prompt in Arabic.\nFinally: name anything in the image that cannot be reproduced exactly (identity details, logos, real people) and a better substitute."
},
{
  "id": "photo-ugc-style",
  "section": "photo",
  "title_ar": "صور منتج بأسلوب محتوى المستخدمين",
  "title_en": "UGC-style product photos",
  "desc_ar": "صور تبان مصوّرة بالموبايل في البيت، وهي اللي بتوقف السكرول في الإعلانات.",
  "desc_en": "Phone-shot-at-home product photos, the kind that stop the scroll in ads.",
  "tags_ar": [
    "UGC",
    "إعلانات",
    "منتجات",
    "سوشيال"
  ],
  "tags_en": [
    "ugc",
    "ads",
    "product",
    "social"
  ],
  "ar": "اعمل [عدد] صور لمنتج [اسم المنتج] بأسلوب محتوى المستخدمين (UGC)، مش أسلوب إعلان مصقول.\nالمشهد: [مطبخ البيت / مكتب / شنطة / حمام] بإضاءة طبيعية من الشباك، وخلفية فيها حاجات حقيقية بسيطة.\nالكاميرا: تليفون، عدسة عريضة، ارتفاع الكاميرا في مستوى العين، ولقطة بإيد ماسكة المنتج.\nالتفاصيل: المنتج واضح ومقروء، والاستخدام حقيقي (مش ممسوك بشكل مثالي)، وفيه أثر استخدام بسيط زي قطرة أو بصمة.\nممنوع: خلفية استوديو، إضاءة فلاش، ظل صناعي، كمال مبالغ فيه.\nالإخراج: 3 زوايا مختلفة + لقطة تفصيل على [النص المطبوع / الملمس]، كلهم بنسبة 4:5 و9:16.\nفي الآخر: اقترح أول 3 كلمات على الشاشة في كل صورة لو استخدمتها كإعلان.",
  "en": "Create [NUMBER] photos of [PRODUCT] in a user-generated style, not a polished ad look.\nScene: [home kitchen / desk / bag / bathroom] with natural window light and a background holding simple real objects.\nCamera: phone, wide lens, camera at eye level, one shot with a hand holding the product.\nDetail: the product is clear and readable, the use looks real rather than perfectly staged, with slight signs of use like a drop or a fingerprint.\nForbidden: studio backdrop, flash, artificial shadow, exaggerated perfection.\nOutput: three angles plus one detail shot of the [label / texture], all at 4:5 and 9:16.\nFinally: suggest the first three on-screen words for each image if used as an ad."
}
);

/* دفعة تانية: 8 برومبتات */
window.PROMPTS.push(
{
  "id": "photo-lifestyle-scene",
  "section": "photo",
  "title_ar": "صورة منتج في سياق استخدام حقيقي",
  "title_en": "Product photo in a real-life scene",
  "desc_ar": "برومبت يخلّي المنتج يبان جزء من حياة العميل، مش معلّق في فراغ.",
  "desc_en": "Places the product inside a believable everyday moment instead of a studio void.",
  "tags_ar": ["منتجات", "لايف ستايل", "مشهد", "متجر"],
  "tags_en": ["product", "lifestyle", "scene", "ecommerce"],
  "ar": `صوّر [المنتج] وهو مستخدم في لحظة حقيقية: [فنجان قهوة الصبح على مكتب / شنطة على كرسي المترو / كريم على رخامة الحمام].
المكان: بيت أو مكتب عادي، مش استوديو. حاجات خفيفة في الخلفية (كتاب، كابل شاحن، كوباية) لكن مش مزدحمة.
الإضاءة: ضوء نهار من شباك جانبي، ظل ناعم، وميل دافي خفيف على الحواف.
الكاميرا: ارتفاع العين أو أقل شوية، عدسة 35mm، عمق ميدان ضحل بحيث الخلفية تبان لكن مش واضحة.
التفاصيل: المنتج هو أوضح حاجة في الصورة، والاستخدام يبان طبيعي (إيد ماسكة، فتح جزئي، استعمال حقيقي).
الإخراج: نسبة 4:5 للموبايل + نسخة 16:9 للأفقي.
تجنّب: ترتيب مثالي، خلفية سادة، إضاءة فلاش، أي عنصر بيسرق الانتباه من المنتج.`,
  "en": `Shoot [PRODUCT] in a real moment of use: [morning coffee on a desk / bag on a metro seat / cream on a bathroom counter].
Setting: an ordinary home or office, not a studio. A few light objects in the background (a book, a charging cable, a cup), but not cluttered.
Light: daylight from a side window, soft shadows, a slight warm tint on the edges.
Camera: eye level or slightly lower, 35mm lens, shallow depth of field so the background reads but stays soft.
Detail: the product is the clearest thing in the frame, and the use looks natural (a hand holding it, partly open, actually in use).
Output: 4:5 for mobile plus a 16:9 landscape version.
Avoid: perfect styling, plain backdrop, flash, any object that pulls focus from the product.`
},
{
  "id": "photo-team-headshots",
  "section": "photo",
  "title_ar": "صور فريق بنفس الأسلوب",
  "title_en": "Consistent team headshots",
  "desc_ar": "برومبت يطلّع صور فريق متسقة للاستخدام في الموقع أو لينكدإن.",
  "desc_en": "Gives a team a consistent set of headshots for the site or LinkedIn.",
  "tags_ar": ["بورتريه", "فريق", "شركة", "هوية"],
  "tags_en": ["portrait", "team", "company", "brand"],
  "ar": `اعمل صور بروفايل لـ[عدد] أشخاص من فريق [اسم الشركة] بنفس الأسلوب بالظبط.
الإطار: من الصدر لفوق، الشخص في نص الصورة، مساحة فوق الراس بمقدار 10%.
الخلفية: [لون العلامة] سادة أو حيطة مكتب خفيفة، ونفس الخلفية لكل الأشخاص.
الإضاءة: مصدر ناعم من قدام بزاوية 30 درجة + عاكس، بدون ظلال قوية على الوش.
اللبس: [قميص أبيض / لبس الشركة]، ولو مش متاح حاجة بسيطة بلون محايد.
التعبير: مبتسم بشكل طبيعي، ناظر في الكاميرا، مش متصنّع.
الإخراج: مربع 1:1 + نسخة دائرية مقصوصة صح (الوش في النص)، دقة عالية، ونفس درجة الألوان في كل الصور.
مهم: حافظ على ملامح كل شخص زي ما هي، بدون أي تنعيم أو تغيير في شكل الوش.`,
  "en": `Create profile photos for [NUMBER] people on the [COMPANY] team, all in exactly the same style.
Framing: chest up, subject centered, 10% of headroom above the head.
Background: [brand color] flat or a light office wall, identical for everyone.
Light: soft frontal key at 30 degrees plus a reflector, no hard shadows on the face.
Wardrobe: [white shirt / company uniform], or a simple neutral piece if that isn't available.
Expression: a natural smile, looking at the camera, not staged.
Output: square 1:1 plus a properly cropped circle version (face centered), high resolution, and the same color grade across all photos.
Important: keep each person's actual features, with no smoothing or reshaping of the face.`
},
{
  "id": "photo-lighting-plan",
  "section": "photo",
  "title_ar": "خطة إضاءة لصورة معينة",
  "title_en": "Lighting plan for a specific shot",
  "desc_ar": "برومبت يوصف لك الإضاءة بالأرقام قبل ما تصوّر، بدل التجربة العشوائية.",
  "desc_en": "Describes the lighting setup in numbers before you shoot, instead of guessing.",
  "tags_ar": ["إضاءة", "تصوير", "تخطيط", "استوديو"],
  "tags_en": ["lighting", "photography", "planning", "studio"],
  "ar": `عايز أصوّر [وصف الصورة: منتج معدني لامع / بورتريه راجل بلحية / طبق سلطة] وحابب أعرف الإضاءة قبل ما أبدأ.
اعملي خطة إضاءة عملية فيها:
1. عدد المصادر وأنواعها (سوفت بوكس، براكتيكال، عاكس، فلاج).
2. مكان كل مصدر بالسنتيمتر والزاوية بالدرجات بالنسبة للمنتج/الشخص.
3. القوة النسبية بين المصادر (مثلاً رئيسي 100% ومالئ 30%).
4. لون الإضاءة (كلvin) والفرق بين مصدر دافي وبارد لو موجود.
5. الظل المتوقع فين بالظبط وشكله.
6. 3 مشاكل متوقعة في النوع ده من الصور وحل كل واحدة.
7. إعدادات الكاميرا المقترحة: عدسة، فتحة، سرعة، ISO.
رتبها كخطوات تنفيذ بالترتيب، وقوللي أبدأ بإيه لو عندي مصدر واحد بس.`,
  "en": `I'm shooting [SHOT DESCRIPTION: a glossy metal product / a bearded man's portrait / a salad plate] and want to understand the lighting before I start.
Give me a practical lighting plan with:
1. How many sources and which types (softbox, practical, reflector, flag).
2. Where each source goes, in centimeters and degrees relative to the product or subject.
3. The relative power between sources (for example key at 100% and fill at 30%).
4. The color temperature of each light, and any warm-to-cool contrast.
5. Where the shadow will fall and what shape it will take.
6. Three problems this kind of shot usually runs into, with a fix for each.
7. Suggested camera settings: lens, aperture, shutter, ISO.
Order it as execution steps, and tell me what to do first if I only have one light.`
},
{
  "id": "photo-mockup",
  "section": "photo",
  "title_ar": "موك أب المنتج في اليد أو على سطح",
  "title_en": "Product mockup in hand or on a surface",
  "desc_ar": "برومبت يحط تصميمك على منتج حقيقي بشكل مقنع، بدون برامج تصميم.",
  "desc_en": "Puts your design onto a realistic product without design software.",
  "tags_ar": ["موك أب", "منتجات", "تصميم", "عرض"],
  "tags_en": ["mockup", "product", "design", "presentation"],
  "ar": `حط التصميم المرفق على [تيشيرت / مج / علبة كرتون / شنطة قماش] بشكل موك أب واقعي.
المشهد: [يد بتمسك المنتج / المنتج على ترابيزة خشب / على سرير أبيض مكرمش شوية].
الإضاءة: نهار ناعم من الشمال، ظل خفيف تحت المنتج، ولمعة بسيطة على مكان الانثناءات.
التفاصيل المهمة: التصميم يتبع انحناء القماش أو العلبة، وياخد نفس ظل وإضاءة المكان، ومفيش حدود حادة حواليه.
المقاس: التصميم يبان بحجمه الحقيقي المطبوع، مش مكبّر ولا مصغّر.
الإخراج: صورة مربعة + نسخة طولية 4:5، خلفية بسيطة ما تسرقش النظر.
ممنوع: التصميم طاير فوق المنتج، ألوان فاقعة، حدود بيضا حوالين الشكل.`,
  "en": `Place the attached design on [a t-shirt / a mug / a carton box / a canvas tote] as a realistic mockup.
Scene: [a hand holding the product / the product on a wood table / on a slightly creased white bed].
Light: soft daylight from the left, a light shadow under the product, a subtle sheen where the material folds.
Key detail: the design follows the curve of the fabric or box, picks up the scene's lighting and shadows, and has no hard edges around it.
Scale: the design appears at its true printed size, not blown up or shrunk.
Output: a square image plus a 4:5 vertical, on a simple background that doesn't compete.
Forbidden: the design floating above the product, oversaturated color, white outlines around the artwork.`
},
{
  "id": "photo-text-space",
  "section": "photo",
  "title_ar": "صورة فيها مساحة مخصصة للنص",
  "title_en": "Image with dedicated space for text",
  "desc_ar": "برومبت يطلّع صورة جاهزة لإعلان، فيها مكان فاضي للنص مش فوق التفاصيل.",
  "desc_en": "Produces an ad-ready image with empty space for the headline, not on top of the detail.",
  "tags_ar": ["إعلانات", "تصميم", "نص", "سوشيال"],
  "tags_en": ["ads", "design", "copy", "social"],
  "ar": `اعمل صورة إعلانية عن [الموضوع] مخصصة لحملة [المنصة]، ومحتاج فيها مساحة فاضية للنص.
التكوين: العنصر المهم في [يمين / شمال] الصورة، والمساحة الفاضية في الناحية التانية بنسبة 40% من الإطار.
المساحة الفاضية: لون هادي أو خلفية بسيطة، بدون تفاصيل، بحيث النص الأبيض يبان عليها واضح.
الإضاءة: ناعمة، والتباين بين العنصر والخلفية كافي.
الإخراج: 1080×1350 عمودي + 1080×1080 مربع، والعنصر مش مقصوص في أي نسخة.
ممنوع: نصوص أو لوجوهات داخل الصورة، تدرجات قوية في المساحة الفاضية، عناصر صغيرة في الأطراف.
في الآخر: قوللي فين أحسن مكان للنص (فوق/تحت) وليه.`,
  "en": `Create an ad image about [TOPIC] for a [PLATFORM] campaign, and I need empty space in it for the headline.
Composition: the main subject on the [right / left], with 40% of the frame left empty on the other side.
The empty area: a calm color or simple background, no detail, so white text sits clearly on it.
Light: soft, with enough contrast between subject and background.
Output: 1080x1350 vertical plus 1080x1080 square, with the subject never cropped.
Forbidden: any text or logos inside the image, heavy gradients in the empty area, small objects at the edges.
Finally: tell me where the headline works best (top or bottom) and why.`
},
{
  "id": "photo-before-after",
  "section": "photo",
  "title_ar": "صورة قبل وبعد لخدمة",
  "title_en": "Before-and-after photo for a service",
  "desc_ar": "برومبت يجهّز صورة قبل/بعد مقنعة لخدمة تنظيف أو صيانة أو تجميل.",
  "desc_en": "Builds a believable before/after pair for a cleaning, repair or beauty service.",
  "tags_ar": ["خدمات", "قبل وبعد", "تسويق", "صور"],
  "tags_en": ["services", "before-after", "marketing", "photos"],
  "ar": `اعمل صورتين لنفس المكان/الشخص: واحدة "قبل" وواحدة "بعد" لخدمة [اسم الخدمة].
نفس الزاوية بالظبط، نفس الارتفاع، نفس الإضاءة، نفس المسافة — الفرق الوحيد هو النتيجة.
"قبل": [الوصف: بقع على السجادة / شعر متقصف / حيطة مشققة]، بشكل حقيقي مش مبالغ فيه.
"بعد": نفس المكان بعد الخدمة، نظيف ومرتب، بدون إضافة حاجات جديدة مش موجودة في الأصل.
التفاصيل: حافظ على نفس الأثاث والألوان والظلال، عشان الفرق يبان مصداقية.
الإخراج: صورتين بنفس المقاس جنب بعض، أو صورة واحدة مقسومة نصين بخط فاصل رفيع في النص.
ممنوع: تغيير الديكور، فلتر مختلف في كل صورة، مبالغة تخلّي "البعد" يبان مش واقعي.`,
  "en": `Create two images of the same place or person: a "before" and an "after" for [SERVICE NAME].
Same angle, same height, same light, same distance. The only difference is the result.
Before: [description: stains on the rug / split ends / a cracked wall], realistic and not exaggerated.
After: the same spot once the service is done, clean and tidy, with nothing added that wasn't there originally.
Detail: keep the same furniture, colors and shadows so the difference reads as credible.
Output: the two frames side by side at the same size, or one image split down the middle with a thin divider.
Forbidden: changing the decor, a different filter on each half, exaggeration that makes the "after" look fake.`
},
{
  "id": "photo-critique",
  "section": "photo",
  "title_ar": "نقد صورة وتحسينها",
  "title_en": "Critique a photo and improve it",
  "desc_ar": "برومبت يقيّم صورة عندك ويقولك إيه اللي ناقصها وإزاي تصلحه.",
  "desc_en": "Reviews a photo you have and tells you what's weak and how to fix it.",
  "tags_ar": ["نقد", "تحسين", "تصوير", "مراجعة"],
  "tags_en": ["critique", "improvement", "photography", "review"],
  "ar": `دلوقتي هبعتلك صورة، وعايز منك نقد عملي مش مجاملة.
قيّمها في 5 حاجات، كل واحدة بدرجة من 10 وسبب قصير:
1. التكوين (نقطة التركيز، التوازن، الفراغات).
2. الإضاءة (اتجاهها، نعومتها، وهل بتخدم الموضوع).
3. الألوان (التوازن، التشبع، الاتساق).
4. الحدة والتفاصيل (فين ناقصة وممكن تتحسن).
5. الرسالة (هل الصورة بتقول حاجة واضحة للعميل؟).
بعد التقييم: اكتبلي 3 تعديلات مرتبة بالأهمية، كل واحد بخطوة تنفيذية (قص، تعديل إضاءة، تغيير خلفية).
وقوللي إيه أقوى حاجة في الصورة لازم أحافظ عليها.
مهم: ما تخترعش تفاصيل مش موجودة في الصورة، ولو حاجة مش واضحة قول إنها مش واضحة.`,
  "en": `I'm sending you a photo, and I want a practical critique, not flattery.
Score it on five things, each out of 10 with a one-line reason:
1. Composition (focal point, balance, empty space).
2. Lighting (direction, softness, whether it serves the subject).
3. Color (balance, saturation, consistency).
4. Sharpness and detail (where it's lacking and what could improve).
5. Message (does the image say something clear to a customer?).
Then give me three changes ranked by impact, each with a concrete step (a crop, a lighting fix, a background change).
And tell me the strongest thing in the photo that I must protect.
Important: don't invent details that aren't in the image, and if something is unclear, say it's unclear.`
},
{
  "id": "photo-illustration",
  "section": "photo",
  "title_ar": "تحويل فكرة إلى رسم توضيحي",
  "title_en": "Turn an idea into an illustration",
  "desc_ar": "برومبت يحوّل مفهوم مجرد لرسمة توضيحية تستخدمها في مقال أو عرض.",
  "desc_en": "Turns an abstract concept into an illustration for an article or deck.",
  "tags_ar": ["رسم", "توضيح", "مقالات", "عرض"],
  "tags_en": ["illustration", "explainer", "articles", "deck"],
  "ar": `اعمل رسم توضيحي يشرح فكرة [الفكرة: القرارات الصغيرة بتغيّر النتيجة / الفرق بين البيانات والمعلومة].
الستايل: خطوط نظيفة بسماكة واحدة، ألوان محدودة (3 ألوان: أساسي + محايد + لون تمييز)، وخلفية فاتحة.
المحتوى: عنصرين أو تلاتة بس، كل واحد ليه معنى واضح من غير نص كتير.
التكوين: بسيط، نقطة تركيز واحدة، ومساحة فاضية حواليه.
مقاس: مربع 1:1، وقابل للاستخدام في مقال (عرض 800px) وفي سلايد.
ممنوع: تفاصيل كتير، تدرجات، ظلال واقعية، نص طويل جوه الرسمة (أقصى حد كلمة أو كلمتين).
بعد الرسمة: اشرحلي في سطرين إيه اللي بيوصّله كل عنصر، عشان أتأكد إن الفكرة وصلت.`,
  "en": `Make an illustration that explains [IDEA: small decisions change the outcome / the difference between data and information].
Style: clean single-weight lines, a limited palette of three colors (primary, neutral, one accent), and a light background.
Content: only two or three elements, each with one clear meaning and very little text.
Composition: simple, one focal point, generous empty space around it.
Size: 1:1 square, usable in an article at 800px wide and in a slide.
Forbidden: lots of detail, gradients, realistic shadows, long text inside the image (two words at most).
After the drawing: explain in two lines what each element is saying, so I can check the idea landed.`
}
);

/* دفعة تالتة: 4 برومبتات */
window.PROMPTS.push(
{
  "id": "photo-event",
  "section": "photo",
  "title_ar": "تغطية فعالية بالصور",
  "title_en": "Event photo coverage",
  "desc_ar": "خطة تصوير فعالية تطلع صور تصلح للنشر مش صور عشوائية.",
  "desc_en": "A shot plan for an event that yields publishable photos, not random snaps.",
  "tags_ar": [
    "فعاليات",
    "تصوير",
    "خطة",
    "سوشيال"
  ],
  "tags_en": [
    "events",
    "photography",
    "plan",
    "social"
  ],
  "ar": "اعمل خطة تغطية صور لفعالية [نوع الفعالية] مدتها [المدة]، والهدف [تسويق / توثيق / سوشيال].\n1. قائمة 12 لقطة أساسية بالترتيب الزمني (وصول، تفاصيل، تفاعل، متحدث، جمهور، ختام).\n2. لكل لقطة: نوعها (قريبة/متوسطة/واسعة)، ومكان التصوير.\n3. الإضاءة المتوقعة وإزاي تتعامل معاها.\n4. 5 لقطات سوشيال عمودية.\n5. إيه اللي تتجنبه في الفعاليات.\nالإخراج: جدول أطبعه وأمشي بيه.",
  "en": "Build a photo coverage plan for a [EVENT TYPE] lasting [LENGTH], for [MARKETING / DOCUMENTATION / SOCIAL].\n1. A list of 12 core shots in chronological order (arrival, details, interaction, speaker, crowd, closing).\n2. For each: shot type (close/medium/wide) and where to stand.\n3. Expected lighting and how to handle it.\n4. Five vertical social shots.\n5. What to avoid at events.\nOutput: a table I can print and follow."
},
{
  "id": "photo-moodboard",
  "section": "photo",
  "title_ar": "مود بورد بصري لمشروع",
  "title_en": "Visual moodboard for a project",
  "desc_ar": "برومبت يبني مود بورد بكلمات واضحة بدل صور عشوائية على بينتريست.",
  "desc_en": "Builds a moodboard in words instead of random Pinterest saves.",
  "tags_ar": [
    "مود بورد",
    "هوية",
    "ألوان",
    "تصميم"
  ],
  "tags_en": [
    "moodboard",
    "identity",
    "color",
    "design"
  ],
  "ar": "عايز مود بورد لمشروع [اسم المشروع] في [المجال].\nاعملي وصف بصري كامل:\n1. 3 كلمات تحدد المزاج.\n2. لوحة ألوان (5 ألوان بأكواد HEX) مع دور كل لون.\n3. نوع الإضاءة والظلال.\n4. نوع الخطوط (2 خطوط بالاسم).\n5. عناصر بصرية تتكرر (أشكال، ملمس، تكوين).\n6. 5 وصف صور مرجعية أدور عليها.\n7. إيه اللي يخرج بره المود ده.\nممنوع: كلام عام زي «عصري وأنيق».",
  "en": "I want a moodboard for [PROJECT] in [FIELD].\nWrite a complete visual description:\n1. Three words that set the mood.\n2. A palette of five colors with HEX codes and each color's role.\n3. The lighting and shadow style.\n4. Typography (two fonts by name).\n5. Repeated visual elements (shapes, texture, composition).\n6. Five reference image descriptions to search for.\n7. What falls outside this mood.\nForbidden: vague words like modern and elegant."
},
{
  "id": "photo-crop-social",
  "section": "photo",
  "title_ar": "قص صورة واحدة لثلاث مقاسات",
  "title_en": "Crop one photo for three formats",
  "desc_ar": "برومبت يقولك إزاي تقص نفس الصورة للمربع والعمودي والأفقي بدون ما تخسر الموضوع.",
  "desc_en": "Tells you how to crop one photo into square, vertical and landscape without losing the subject.",
  "tags_ar": [
    "قص",
    "مقاسات",
    "سوشيال",
    "تصدير"
  ],
  "tags_en": [
    "crop",
    "formats",
    "social",
    "export"
  ],
  "ar": "عندي صورة [وصف الصورة] وعايز منها 3 مقاسات: 1:1 و4:5 و16:9.\nقوللي:\n1. إيه الجزء الأساسي في كل قص، وإيه اللي يتشال.\n2. إزاي تحافظ على الوش/المنتج في النص.\n3. لو القص هيقطع جزء مهم، إيه البديل (تكبير، خلفية ممتدة، بلور).\n4. مكان النص والمساحة الفاضية في كل مقاس.\n5. إعدادات التصدير: الدقة والصيغة.\nالإخراج: تعليمات قص لكل مقاس بالتفصيل.",
  "en": "I have a photo of [DESCRIPTION] and need three formats: 1:1, 4:5 and 16:9.\nTell me:\n1. What the core area is in each crop and what gets removed.\n2. How to keep the face or product centered.\n3. If the crop cuts something important, what to do instead (push in, extend background, blur).\n4. Where the text and empty space go in each format.\n5. Export settings: resolution and format.\nOutput: crop instructions per format."
},
{
  "id": "photo-upscale",
  "section": "photo",
  "title_ar": "تكبير صورة قديمة أو صغيرة",
  "title_en": "Upscaling an old or small photo",
  "desc_ar": "برومبت يرفع جودة صورة قديمة بدون ما يغيّر ملامح الناس.",
  "desc_en": "Improves an old photo's quality without changing people's faces.",
  "tags_ar": [
    "ترميم",
    "تكبير",
    "جودة",
    "صور"
  ],
  "tags_en": [
    "restore",
    "upscale",
    "quality",
    "photos"
  ],
  "ar": "عندي صورة قديمة/صغيرة وعايز أرفع جودتها.\nاعملي خطة معالجة:\n1. إيه اللي ينفع يتحسن (حدة، ضوضاء، إضاءة، ألوان) وإيه اللي مستحيل.\n2. إزاي تتجنب تغيير ملامح الوش أو اختراع تفاصيل مش موجودة.\n3. ترتيب الخطوات الصح (تنضيف ← تصحيح ألوان ← حدة ← تكبير).\n4. إعدادات مقترحة لكل خطوة.\n5. إزاي تقارن قبل/بعد بشكل عادل.\n6. علامات إن الصورة اتعدلت زيادة عن اللزوم.\nممنوع: وعود باسترجاع تفاصيل مش موجودة في الأصل.",
  "en": "I have an old or low-resolution photo and want to improve it.\nGive me a processing plan:\n1. What can be improved (sharpness, noise, light, color) and what can't.\n2. How to avoid changing facial features or inventing detail.\n3. The correct step order (cleanup, color, sharpening, upscale).\n4. Suggested settings per step.\n5. How to compare before and after fairly.\n6. Signs the photo is over-processed.\nForbidden: promising detail that isn't in the original."
}
);
