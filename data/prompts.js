/* ============================================================
   بيانات المكتبة: الأقسام + البرومبتات
   كل برومبت: عنوان، وصف سطر، نص عربي، نص إنجليزي، تاجز للبحث
   ============================================================ */

window.SECTIONS = [
  { id: "photo",   ar: "تصوير وصور",    en: "Photography", color: "#F5B54B" },
  { id: "video",   ar: "فيديو",         en: "Video",       color: "#F98A8A" },
  { id: "writing", ar: "كتابة ومحتوى",  en: "Writing",     color: "#7CC4F5" },
  { id: "design",  ar: "تصميم",         en: "Design",      color: "#B79CF7" },
  { id: "marketing", ar: "تسويق وإعلانات", en: "Marketing", color: "#FF9E7A" },
  { id: "work",    ar: "شغل وإنتاجية",  en: "Work",        color: "#6FE3B5" }
];

window.PROMPTS = [

/* ======================= تصوير وصور ======================= */
{
  id: "photo-product-studio",
  section: "photo",
  title_ar: "صورة منتج بجودة استوديو",
  title_en: "Studio-grade product shot",
  desc_ar: "برومبت يولّد صورة منتج نظيفة بإضاءة تجارية وخلفية محايدة.",
  desc_en: "Generates a clean product photo with commercial lighting and a neutral backdrop.",
  tags_ar: ["منتجات", "استوديو", "إضاءة", "متجر"],
  tags_en: ["product", "studio", "lighting", "ecommerce"],
  ar: `صوّر [المنتج] في استوديو تصوير احترافي بخلفية [رمادي فاتح / أبيض / لون العلامة].
الإضاءة: مصدر رئيسي ناعم من أعلى اليسار بزاوية 45 درجة، وعاكس من اليمين يفتّح الظلال، وظل قصير ناعم تحت المنتج.
الكاميرا: عدسة 85mm، فتحة f/8، ارتفاع الكاميرا في مستوى منتصف المنتج، زاوية أمامية بسيطة مع ميل 15 درجة.
التفاصيل: حافظ على ألوان المنتج وشكله كما في الصورة المرجعية، بدون أي تعديل في التصميم أو الكتابة الموجودة عليه.
الإخراج: صورة مربعة 1:1 بدقة عالية، خلفية نظيفة بدون عناصر، ومساحة تنفس حول المنتج بمقدار 10% من العرض.
تجنّب: انعكاسات قوية، أكثر من ظل واحد، ألوان مشبعة زيادة، خلفيات مزخرفة.`,
  en: `Shoot [PRODUCT] in a professional photo studio on a [light gray / white / brand color] seamless backdrop.
Lighting: one large soft key light from upper left at 45 degrees, a white bounce card on the right to lift the shadows, and a short soft shadow under the product.
Camera: 85mm lens, f/8, camera height at the middle of the product, slight front angle tilted 15 degrees down.
Detail: keep the product's true shape and colors as in the reference image, with no changes to its design or printed text.
Output: square 1:1, high resolution, clean empty background, with 10% of the frame as breathing room around the product.
Avoid: harsh reflections, multiple shadows, oversaturated color, patterned backdrops.`
},

{
  id: "photo-retouch",
  section: "photo",
  title_ar: "تنقيح صورة موجودة بدون تغيير شكلها",
  title_en: "Retouch an existing photo without changing it",
  desc_ar: "تعليمات لتحسين صورة عندك مع الحفاظ على الملامح الحقيقية.",
  desc_en: "Instructions for improving a real photo while keeping real features intact.",
  tags_ar: ["تنقيح", "ريتوش", "تعديل", "صورة شخصية"],
  tags_en: ["retouch", "editing", "portrait", "photo"],
  ar: `عدّل الصورة المرفقة كالتالي، وحافظ على ملامح الشخص وملمس البشرة كما هي:
1. اضبط التعريض والتوازن الأبيض ليكون طبيعياً.
2. ارفع التفاصيل في المناطق المظلمة بدون تحويل الأسود إلى رمادي.
3. نظّف الشوائب الصغيرة فقط: غبار، خدوش، عناصر عابرة في الخلفية.
4. خفّف أي إضاءة صفراء أو خضراء زائدة.
5. لا تغيّر شكل الوجه، ولا تحذف أو تضيف أشخاصاً، ولا تستخدم فلاتر تجميل.
الإخراج: نفس مقاس الصورة الأصلية، جودة عالية، مع الحفاظ على الحبيبات الطبيعية.
بعد كده اعمل نسخة ثانية بمزاج سينمائي هادئ، وقارن بين النسختين في سطرين: أي واحدة أنسب لصورة بروفايل وأي واحدة لمنشور.`,
  en: `Edit the attached photo as follows, keeping the person's features and skin texture unchanged:
1. Correct exposure and white balance to look natural.
2. Lift detail in the shadows without turning blacks gray.
3. Clean only small imperfections: dust, scratches, stray objects in the background.
4. Reduce any strong yellow or green color cast.
5. Do not reshape the face, add or remove people, or apply beauty filters.
Output: same dimensions as the original, high quality, with natural grain preserved.
Then produce a second version with a calm cinematic mood, and compare the two in two lines: which one suits a profile photo and which one suits a post.`
},

{
  id: "photo-prompt-builder",
  section: "photo",
  title_ar: "مولّد برومبتات صور",
  title_en: "Image prompt builder",
  desc_ar: "يحوّل فكرة بجملة واحدة إلى برومبت صورة مفصّل جاهز للنسخ.",
  desc_en: "Turns a one-line idea into a detailed, copy-ready image prompt.",
  tags_ar: ["برومبت", "توليد صور", "ميدجورني", "وصف"],
  tags_en: ["prompt", "image generation", "midjourney", "description"],
  ar: `أنت خبير في كتابة برومبتات توليد الصور.
فكرتي: [اكتب الفكرة في جملة واحدة].
حوّلها إلى برومبت واحد بالإنجليزية من 60 إلى 100 كلمة، يغطي بالترتيب: الموضوع الأساسي، البيئة والخلفية، الإضاءة واتجاهها، نوع العدسة والزاوية، المزاج واللون، مستوى التفاصيل، ونسبة الأبعاد.
أضف في النهاية سطراً واحداً يبدأ بـ Negative: فيه 6 أشياء لازم تتجنبها.
ثم اكتب نسخة عربية من سطرين تشرح شكل الصورة النهائية.
ممنوع تستخدم كلمات عامة زي beautiful أو high quality من غير وصف محدد يوضح المقصود.`,
  en: `You are an expert at writing image generation prompts.
My idea: [ONE SENTENCE].
Turn it into a single English prompt of 60 to 100 words covering, in order: main subject, environment and background, lighting and its direction, lens and camera angle, mood and color, level of detail, and aspect ratio.
End with one line starting with "Negative:" listing 6 things to avoid.
Then write a two-line plain description of what the final image will look like.
Do not use vague words like beautiful or high quality without a specific description of what you mean.`
},

{
  id: "photo-store-batch",
  section: "photo",
  title_ar: "تجهيز صور المتجر دفعة واحدة",
  title_en: "Batch-prep your store photos",
  desc_ar: "قواعد ثابتة تخلي كل صور منتجاتك بنفس الشكل.",
  desc_en: "One consistent rule set so every product photo looks like the same store.",
  tags_ar: ["متجر", "منتجات", "هوية", "ألت تكست"],
  tags_en: ["store", "product", "consistency", "alt text"],
  ar: `عندي صور منتجات لمتجر إلكتروني. اكتب لي دليل تجهيز موحّد أطبّقه على كل صورة، ويشمل:
- خلفية واحدة ثابتة وقيمتها اللونية.
- إضاءة واحدة واتجاهها.
- نسبة الأبعاد المطلوبة لكل مكان: صفحة المنتج، شبكة المتجر، الستوري.
- الحد الأدنى للهوامش الفارغة حول المنتج.
- طريقة تسمية الملفات بالعربي والإنجليزي.
- قائمة تحقق من 6 نقاط أراجعها قبل الرفع.
بعد كده اكتب لي وصفاً قصيراً و alt text لكل منتج من دول: [أسماء المنتجات].
خلي الوصف يخدم البحث، وميكونش حشو كلمات مفتاحية.`,
  en: `I have product photos for an online store. Write me one standard prep guide I can apply to every image, covering:
- a single fixed backdrop and its color value.
- a single lighting setup and direction.
- required aspect ratios for each placement: product page, store grid, story.
- minimum empty margin around the product.
- file naming convention in Arabic and English.
- a 6-point checklist to run before upload.
Then write a short description and alt text for each of these products: [PRODUCT NAMES].
Keep the description useful for search without keyword stuffing.`
},

/* ======================= فيديو ======================= */
{
  id: "video-reel-script",
  section: "video",
  title_ar: "سكربت ريل 30 ثانية",
  title_en: "30-second reel script",
  desc_ar: "هوك في أول 3 ثواني، ثلاث نقاط عملية، ونهاية تدعو للتفاعل.",
  desc_en: "A hook in the first 3 seconds, three practical points, and a clear closing ask.",
  tags_ar: ["ريل", "تيك توك", "سكربت", "سوشيال"],
  tags_en: ["reel", "tiktok", "script", "social"],
  ar: `اكتب سكربت ريل مدته 30 ثانية عن [الموضوع]، والجمهور [من].
التزم بالتقسيم ده بالحرف:
- من 0 لـ 3 ثواني: جملة توقف التمرير، بدون ترحيب ولا مقدمة.
- من 3 لـ 8: المشكلة بصيغة المشاهد حاسس بيها.
- من 8 لـ 22: ثلاث نقاط عملية، كل نقطة جملة واحدة.
- من 22 لـ 27: مثال سريع أو رقم.
- من 27 لـ 30: دعوة واحدة واضحة للتفاعل.
واطلع مع السكربت: نص الشاشة لكل لقطة (5 كلمات كحد أقصى)، وفكرة بصرية للقطة الأولى، وثلاثة عناوين بديلة.
الأسلوب: عامية مصرية بسيطة، جمل قصيرة، بدون مبالغة أو وعود كبيرة.`,
  en: `Write a 30-second reel script about [TOPIC] for [AUDIENCE].
Follow this structure exactly:
- 0 to 3s: a scroll-stopping line, no greeting, no intro.
- 3 to 8s: the problem, phrased the way the viewer feels it.
- 8 to 22s: three practical points, one sentence each.
- 22 to 27s: a quick example or a number.
- 27 to 30s: one clear call to action.
Also give: on-screen text per shot (5 words max), a visual idea for the first shot, and three alternative titles.
Style: simple Egyptian Arabic, short sentences, no hype or big promises.`
},

{
  id: "video-ai-shotlist",
  section: "video",
  title_ar: "قائمة لقطات لفيديو بالذكاء الاصطناعي",
  title_en: "AI video shot list",
  desc_ar: "يقسّم الفكرة لخمس لقطات متصلة، كل واحدة ببرومبت لوحدها.",
  desc_en: "Splits an idea into five connected shots, each with its own prompt.",
  tags_ar: ["فيديو", "ذكاء اصطناعي", "لقطات", "برومبت"],
  tags_en: ["video", "ai", "shots", "prompt"],
  ar: `حوّل فكرة [الموضوع] إلى 5 لقطات فيديو بالذكاء الاصطناعي، مدة كل لقطة 5 ثواني، ومتصلة ببعضها كقصة واحدة.
لكل لقطة اكتب:
1. وصف المشهد بالعربي في سطرين.
2. برومبت إنجليزي جاهز فيه: الموضوع، الحركة داخل الكادر، حركة الكاميرا (ثابتة أو بان أو دوللي)، الإضاءة، المزاج.
3. التعليق الصوتي إن وجد.
4. أهم عنصر لازم يظهر في آخر إطار عشان يتصل باللقطة اللي بعدها.
حافظ على نفس الألوان والملابس والأجواء في كل اللقطات، واذكر ده صريح في كل برومبت عشان الموديل ميبوظش الاتساق.`,
  en: `Turn the idea [TOPIC] into 5 AI video shots, 5 seconds each, connected as one story.
For each shot write:
1. A two-line scene description.
2. A ready English prompt with: subject, motion inside the frame, camera movement (static, pan, or dolly), lighting, mood.
3. Voiceover line if any.
4. The key element that must appear in the last frame so it connects to the next shot.
Keep the same colors, wardrobe, and atmosphere across all shots, and state that explicitly in every prompt so the model keeps continuity.`
},

{
  id: "video-cut-long",
  section: "video",
  title_ar: "اختيار مقاطع قصيرة من فيديو طويل",
  title_en: "Pull short clips from a long video",
  desc_ar: "يحدد أقوى اللحظات ويطلع منها مقاطع جاهزة للنشر.",
  desc_en: "Finds the strongest moments and turns them into publish-ready clips.",
  tags_ar: ["مونتاج", "مقاطع", "ريلز", "يوتيوب"],
  tags_en: ["editing", "clips", "reels", "youtube"],
  ar: `هعميك نص فيديو طويل مدته [المدة] عن [الموضوع].
اختار 5 لحظات تصلح كل واحدة لمقطع قصير مستقل، ومعيار الاختيار: فكرة مكتملة، بداية مشوقة، ووعد واضح للمشاهد.
لكل مقطع اكتب:
- أول جملة في المقطع.
- الوقت التقريبي في الفيديو الأصلي.
- عنوان قصير.
- سبب الاختيار في سطر.
- كابشن مع 3 هاشتاجات.
رتّب المقاطع من الأقوى للأضعف، واذكر أي لحظة محتاجة إعادة تصوير أو صوت أوضح.
النص: [الصق النص]`,
  en: `Here is the transcript of a long video, [DURATION] about [TOPIC].
Pick 5 moments that each work as a standalone short clip. Criteria: a complete idea, a strong opening line, and a clear promise to the viewer.
For each clip write:
- the opening sentence of the clip.
- approximate timestamp in the original video.
- a short title.
- one line on why it was chosen.
- a caption with 3 hashtags.
Rank the clips strongest first, and flag any moment that needs a reshoot or cleaner audio.
Transcript: [PASTE]`
},

{
  id: "video-youtube-outline",
  section: "video",
  title_ar: "هيكل فيديو يوتيوب تعليمي",
  title_en: "Educational YouTube outline",
  desc_ar: "مخطط 8 دقايق فيه نقطة إعادة جذب في النص وخاتمة نظيفة.",
  desc_en: "An 8-minute outline with a mid-video re-hook and a clean close.",
  tags_ar: ["يوتيوب", "سكربت", "تعليمي", "محتوى"],
  tags_en: ["youtube", "script", "tutorial", "content"],
  ar: `اكتب مخطط فيديو يوتيوب مدته 8 دقايق يشرح [الموضوع] لـ[الجمهور].
المطلوب:
- عنوان رئيسي وثلاثة بدائل.
- أول 20 ثانية: وعد الفيديو وسبب إن المشاهد يكمل للنهاية.
- ستة أقسام، لكل قسم: عنوان، أهم نقطتين، مثال أو رقم، ومدة تقريبية بالدقايق.
- نقطة إعادة جذب في منتصف الفيديو.
- خاتمة 20 ثانية: ملخص بثلاث جمل ودعوة للاشتراك بدون إلحاح.
- وصف الفيديو مع طوابع زمنية و5 كلمات مفتاحية.
اكتب العناوين بصيغة النتيجة اللي هيوصلها المشاهد، مش بصيغة الموضوع.`,
  en: `Write an 8-minute YouTube outline explaining [TOPIC] to [AUDIENCE].
Include:
- one main title and three alternatives.
- first 20 seconds: the promise of the video and why the viewer should stay to the end.
- six sections, each with a title, the two key points, one example or number, and an estimated duration in minutes.
- a re-hook at the midpoint.
- a 20-second close: three-sentence summary and a subscribe ask without pressure.
- a video description with timestamps and 5 keywords.
Write titles as the result the viewer gets, not as the topic.`
},

/* ======================= كتابة ومحتوى ======================= */
{
  id: "writing-seo-article",
  section: "writing",
  title_ar: "مقال يظهر في نتائج البحث",
  title_en: "Article that ranks",
  desc_ar: "مقال عربي منظم بكلمة مفتاحية وأسئلة الناس بيدوروا عليها.",
  desc_en: "A structured article built around one keyword and the questions people search.",
  tags_ar: ["سيو", "مقال", "بحث", "محتوى"],
  tags_en: ["seo", "article", "search", "content"],
  ar: `اكتب مقالاً عربياً عن [الموضوع] يستهدف البحث عن: [الكلمة المفتاحية].
قبل المقال اعرض:
- نية الباحث في جملة واحدة.
- هيكل من H2 و H3 يغطي الموضوع بدون تكرار.
- خمسة أسئلة الناس بتدور عليها فعلاً، تصلح لقسم أسئلة شائعة.
وبعدين اكتب المقال: من 900 لـ 1200 كلمة، فقرات قصيرة، أمثلة ملموسة، وبدون مقدمة عامة أو حشو.
استخدم الكلمة المفتاحية في العنوان وأول 100 كلمة ومرة أو مرتين بعد كده بس.
في النهاية اكتب: عنوان SEO لا يزيد عن 60 حرفاً، ووصف ميتا في 150 حرفاً.
ممنوع تخترع أرقام أو مصادر. لو محتاج رقم قول مكانه وسبه فاضي.`,
  en: `Write an article about [TOPIC] targeting the search query: [KEYWORD].
Before the article, give:
- search intent in one sentence.
- an H2/H3 outline that covers the topic without repetition.
- five questions people actually search, suitable for an FAQ section.
Then write the article: 900 to 1200 words, short paragraphs, concrete examples, no generic intro, no filler.
Use the keyword in the title, in the first 100 words, and once or twice more only.
End with: an SEO title under 60 characters and a meta description of 150 characters.
Do not invent numbers or sources. If a figure is needed, mark the slot and leave it empty.`
},

{
  id: "writing-rewrite",
  section: "writing",
  title_ar: "إعادة كتابة نص بشكل أفضل",
  title_en: "Rewrite text properly",
  desc_ar: "يحسّن نصك ويقول لك بالظبط إيه اللي اتغير وليه.",
  desc_en: "Improves your text and names exactly what changed and why.",
  tags_ar: ["تحرير", "إعادة صياغة", "أسلوب", "نص"],
  tags_en: ["editing", "rewrite", "tone", "copy"],
  ar: `أعد كتابة النص التالي بنفس المعنى وبأسلوب [واضح ومباشر / رسمي / ودود / تسويقي هادي].
القواعد:
- احتفظ بكل الأرقام والأسماء والحقائق زي ما هي.
- قصّر الجمل، واحذف الحشو والتكرار.
- استبدل الكلمات العامة بكلمات محددة.
- متضفش أي معلومة جديدة.
بعد النص الجديد اكتب قائمة بأربع تغييرات مهمة، مع سبب كل تغيير في سطر.
النص: [الصق النص هنا]`,
  en: `Rewrite the text below with the same meaning in a [clear and direct / formal / friendly / calm marketing] style.
Rules:
- keep every number, name, and fact exactly as it is.
- shorten sentences, remove filler and repetition.
- replace vague words with specific ones.
- add no new information.
After the new text, list four important changes with the reason for each in one line.
Text: [PASTE]`
},

{
  id: "writing-social-week",
  section: "writing",
  title_ar: "أسبوع محتوى من فكرة واحدة",
  title_en: "A week of content from one idea",
  desc_ar: "سبع منشورات مترابطة، كل واحد يقف لوحده بدون تكرار.",
  desc_en: "Seven connected posts, each standing alone without repeating.",
  tags_ar: ["سوشيال", "خطة محتوى", "منشورات", "ستوري"],
  tags_en: ["social", "content plan", "posts", "stories"],
  ar: `حوّل فكرة [الفكرة] إلى خطة محتوى لسبعة أيام على [المنصة].
لكل يوم اكتب: نوع المنشور (نصي، صورة، فيديو قصير، قائمة، سؤال، قصة، إعادة نشر)، فكرة المنشور في سطر، وأول سطر من النص زي ما هيظهر للمتابع.
كل منشور لازم يقف لوحده ويتفهم من غير سياق، وممنوع تكرر نفس الفكرة بصياغة مختلفة.
في النهاية اقترح ثلاث أفكار ستوري مرتبطة بنفس الفكرة.
الأسلوب: [عامية مصرية / عربية فصحى مبسطة]، بدون مبالغة ولا وعود كبيرة.`,
  en: `Turn the idea [IDEA] into a 7-day content plan for [PLATFORM].
For each day write: the post type (text, image, short video, list, question, story, repost), the post idea in one line, and the first line of copy as the follower will see it.
Every post must stand alone and make sense without context. Do not repeat the same idea in different wording.
Then suggest three story ideas tied to the same theme.
Style: [Egyptian Arabic / simple modern standard Arabic], no hype, no big promises.`
},

{
  id: "writing-email",
  section: "writing",
  title_ar: "إيميل شغل مكتوب صح",
  title_en: "A work email that lands",
  desc_ar: "مسودة قصيرة بنبرة مناسبة، ونسختين تختار منهم.",
  desc_en: "A short draft in the right tone, with two versions to pick from.",
  tags_ar: ["إيميل", "تواصل", "عمل", "عميل"],
  tags_en: ["email", "communication", "work", "client"],
  ar: `اكتب إيميل شغل قصير.
الموقف: [رد على عميل / متابعة بعد اجتماع / اعتذار عن تأخير / طلب موافقة].
المرسل: [دورك]. المستلم: [دوره وعلاقتك بيه].
المطلوب من المستلم: [الإجراء والموعد].
القواعد: الموضوع 7 كلمات كحد أقصى، الفقرة الأولى تحدد السبب، الثانية التفاصيل، الأخيرة بالإجراء والموعد.
الطول: 120 كلمة كحد أقصى. النبرة: [رسمي / ودود / حازم بدون حدة].
اعطني نسختين: واحدة قصيرة جداً (5 أسطر) وواحدة كاملة، وقولي أي واحدة أنصح بيها وليه في سطر.`,
  en: `Write a short work email.
Situation: [reply to a client / follow-up after a meeting / apology for a delay / approval request].
From: [YOUR ROLE]. To: [THEIR ROLE AND RELATIONSHIP].
What the recipient must do: [ACTION AND DEADLINE].
Rules: subject line of 7 words max; first paragraph states the reason; second gives details; last states the action and deadline.
Length: 120 words max. Tone: [formal / friendly / firm without edge].
Give me two versions: one very short (5 lines) and one complete, and tell me in one line which you recommend and why.`
},

/* ======================= تسويق وإعلانات ======================= */
{
  id: "mkt-campaign-plan",
  section: "marketing",
  title_ar: "خطة حملة إعلانية كاملة",
  title_en: "A full campaign plan",
  desc_ar: "من الجمهور والرسالة للتوزيع والميزانية والمؤشرات في صفحة واحدة.",
  desc_en: "Audience, message, channel split, budget and KPIs on one page.",
  tags_ar: ["حملة", "إعلانات", "ميزانية", "تسويق"],
  tags_en: ["campaign", "ads", "budget", "marketing"],
  ar: `اعمل خطة حملة إعلانية لـ[المنتج أو الخدمة] في [السوق]، وميزانيتها [المبلغ] ومدة الحملة [المدة].
اعطني:
1. الجمهور في جملتين: مين هو، وإيه أكبر وجع عنده دلوقتي.
2. الرسالة الأساسية في سطر واحد، وثلاث نسخ أقصر منها.
3. تقسيم القنوات مع نسبة الميزانية لكل قناة وسبب الاختيار.
4. تقويم أسبوعي: إيه اللي ينشر وإمتى.
5. ثلاث مؤشرات بس أقيسها، والرقم اللي يعتبر نجاح.
6. أهم ثلاث افتراضات لازم أتأكد منها قبل ما أصرف، وأرخص طريقة أتأكد بيها.
ممنوع افتراض أرقام أداء جاهزة. لو محتاج رقم قول إنه تقدير واشرح أساسه.`,
  en: `Build an ad campaign plan for [PRODUCT OR SERVICE] in [MARKET], budget [AMOUNT], running for [DURATION].
Give me:
1. The audience in two sentences: who they are and the pain they feel right now.
2. One core message, plus three shorter versions of it.
3. Channel split with the share of budget for each and why.
4. A weekly calendar: what publishes and when.
5. Only three metrics to track, and the number that counts as success.
6. The three assumptions to validate before spending, and the cheapest way to validate each.
Do not invent performance numbers. If a number is needed, label it an estimate and explain the basis.`
},

{
  id: "mkt-ad-copy",
  section: "marketing",
  title_ar: "ثلاث نسخ إعلانية بزوايا مختلفة",
  title_en: "Three ad variants, three angles",
  desc_ar: "نفس العرض بثلاث زوايا: الوجع، الدليل، والعرض.",
  desc_en: "The same offer from three angles: pain, proof, and the offer.",
  tags_ar: ["إعلان", "كوبي", "نسخ", "فيسبوك"],
  tags_en: ["ad copy", "variants", "copywriting", "facebook"],
  ar: `اكتب ثلاث نسخ إعلانية لـ[المنتج] تستهدف [الجمهور]، وكل نسخة بزاوية مختلفة:
- زاوية الوجع: ابدأ بالحاجة اللي بتوجع دلوقتي.
- زاوية الدليل: ابدأ بنتيجة أو رقم أو تجربة عميل.
- زاوية العرض: ابدأ بالسعر أو العرض أو الضمان.
لكل نسخة: سطر أول (الهوك)، نص أساسي من 40 لـ 60 كلمة، عنوان قصير، وزر.
القواعد: جمل قصيرة، كلام زي ما الناس بتتكلم، ممنوع "الأفضل" و"الرائد" و"الأول" من غير دليل، وممنوع أي وعد مش موجود في وصف المنتج.
في النهاية: قول أي نسخة تناسب الجمهور ده أكتر وليه في سطرين، وأي كلمة لازم تتغير لو الجمهور اتغير.`,
  en: `Write three ad variants for [PRODUCT] targeting [AUDIENCE], each from a different angle:
- Pain angle: open with the problem they feel right now.
- Proof angle: open with a result, a number, or a customer story.
- Offer angle: open with the price, the deal, or the guarantee.
For each: a hook line, 40 to 60 words of primary text, a short headline, and a button label.
Rules: short sentences, plain spoken language, no "best", "leading", or "number one" without evidence, and no promise that is not in the product description.
Finally: say which variant fits this audience best and why in two lines, and which word changes if the audience changes.`
},

{
  id: "mkt-landing-page",
  section: "marketing",
  title_ar: "صفحة هبوط تبيع",
  title_en: "A landing page that converts",
  desc_ar: "ترتيب الأقسام والكلام اللي يجاوب الاعتراضات قبل الزرار.",
  desc_en: "Section order and copy that answers objections before the button.",
  tags_ar: ["صفحة هبوط", "تحويل", "كوبي", "موقع"],
  tags_en: ["landing page", "conversion", "copy", "website"],
  ar: `اكتب محتوى صفحة هبوط لـ[المنتج]، الجمهور [الجمهور]، والهدف [تسجيل / شراء / حجز مكالمة].
اعطني الأقسام بالترتيب، ولكل قسم النص الفعلي الجاهز:
1. أول شاشة: عنوان رئيسي، عنوان فرعي، وزر. (العنوان يقول النتيجة مش اسم المنتج)
2. ثلاث فوائد، كل واحدة في سطر، مبنية على حاجة في المنتج.
3. إزاي بيشتغل في ثلاث خطوات.
4. قسم الاعتراضات: خمس اعتراضات حقيقية وإجابة قصيرة لكل واحد.
5. الدليل: نوع الدليل المطلوب، ومكانه.
6. الخاتمة: إعادة العرض والزر.
الطول: كل قسم قصير ومقروء على الموبايل. ممنوع كلام تسويقي فاضي.`,
  en: `Write landing page copy for [PRODUCT], audience [AUDIENCE], goal [signup / purchase / book a call].
Give the sections in order, with the actual ready-to-use copy for each:
1. Above the fold: headline, subheadline, button. (The headline states the outcome, not the product name.)
2. Three benefits, one line each, each tied to something real in the product.
3. How it works in three steps.
4. Objections: five real objections with a short answer to each.
5. Proof: the kind of proof needed and where it goes.
6. Close: restate the offer and the button.
Length: every section short and readable on a phone. No empty marketing language.`
},

{
  id: "mkt-launch-sequence",
  section: "marketing",
  title_ar: "تسلسل إطلاق من ثلاث رسائل",
  title_en: "A three-message launch sequence",
  desc_ar: "قبل الإطلاق، يوم الإطلاق، وبعده. رسائل قصيرة بلا إلحاح.",
  desc_en: "Before launch, launch day, and after. Short messages, no pressure.",
  tags_ar: ["إطلاق", "إيميل", "واتساب", "تسلسل"],
  tags_en: ["launch", "email", "whatsapp", "sequence"],
  ar: `اكتب تسلسل من ثلاث رسائل لإطلاق [المنتج] على [إيميل / واتساب] للجمهور [الجمهور].
الرسالة الأولى (قبل الإطلاق بيومين): المشكلة والسبب إن المنتج اتعمل، ووعد بموعد.
الرسالة الثانية (يوم الإطلاق): العرض، السعر، ومدة العرض، وزر واحد.
الرسالة الثالثة (بعد يومين): إجابة أشهر اعتراض، وآخر موعد، بدون تخويف.
القواعد: كل رسالة 90 كلمة كحد أقصى، موضوع واضح، جملة أولى تتفهم لوحدها، وممنوع أكتر من زر واحد.
أضف لكل رسالة: متى تتبعت بالظبط، ومين يستثنى من الاستقبال.
في النهاية قول: إيه أكبر خطر إن الرسائل دي تزعج الناس، وإزاي نقلله.`,
  en: `Write a three-message launch sequence for [PRODUCT] over [email / WhatsApp] to [AUDIENCE].
Message 1 (two days before): the problem, why the product exists, and the date.
Message 2 (launch day): the offer, price, how long it lasts, and one button.
Message 3 (two days after): the most common objection answered, and the last date, with no scare tactics.
Rules: 90 words max per message, a clear subject, a first line that works on its own, and never more than one button.
For each message add: the exact send time, and who should be excluded.
Finally: name the biggest risk that these messages annoy people, and how to reduce it.`
},

/* ======================= تصميم ======================= */
{
  id: "design-brand-direction",
  section: "design",
  title_ar: "هوية بصرية مبسطة",
  title_en: "A compact brand direction",
  desc_ar: "اتجاه بصري كامل: ألوان، خطوط، قواعد استخدام، ومثال تطبيقي.",
  desc_en: "A full visual direction: colors, type, usage rules, and one applied example.",
  tags_ar: ["هوية", "براند", "ألوان", "خطوط"],
  tags_en: ["brand", "identity", "colors", "typography"],
  ar: `اقترح اتجاهاً بصرياً لعلامة اسمها [الاسم] شغالة في [المجال]، جمهورها [الجمهور]، والمزاج المطلوب [هادي / جسور / فاخر / ودود].
اعطني:
1. وصف الاتجاه في ثلاث جمل.
2. لوحة ألوان: خمسة ألوان بأكواد HEX ودور كل لون.
3. خط عربي وخط لاتيني، مع الأوزان المستخدمة للعناوين والنصوص والأرقام.
4. شكل العناصر: الحواف، الظلال، المسافات، أسلوب الصور.
5. ثلاثة أشياء نعملها دائماً وثلاثة نتجنبها.
6. مثال تطبيقي: شكل كارت تعريفي ومنشور إنستجرام بنفس الاتجاه.
خلي الاختيارات مبررة في سطر لكل بند، وممنوع اقتراح خطوط مش متاحة مجاناً.`,
  en: `Propose a visual direction for a brand called [NAME] in [FIELD], audience [AUDIENCE], mood [calm / bold / premium / friendly].
Give me:
1. The direction in three sentences.
2. A color palette: five colors with HEX codes and the role of each.
3. One Arabic typeface and one Latin typeface, with the weights used for headings, body, and numbers.
4. Element style: corner radius, shadows, spacing, photo treatment.
5. Three things we always do and three we never do.
6. One applied example: a business card and an Instagram post in that direction.
Justify each choice in one line, and do not suggest fonts that are not free to use.`
},

{
  id: "design-logo",
  section: "design",
  title_ar: "برومبت تصميم لوجو",
  title_en: "Logo design prompt",
  desc_ar: "وصف دقيق يطلع لوجو بسيط يقرأ على أي مقاس.",
  desc_en: "A tight brief for a simple logo that reads at any size.",
  tags_ar: ["لوجو", "شعار", "رمز", "براند"],
  tags_en: ["logo", "mark", "symbol", "brand"],
  ar: `صمّم لوجو لـ[اسم العلامة] في مجال [المجال].
المواصفات: رمز بسيط يتقري بوضوح عند 24 بكسل، بدون تدرجات، بدون ظلال، وبدون تفاصيل دقيقة.
الأسلوب: [هندسي / خطي / مبني على أول حرف].
الألوان: لون أساسي واحد مع نسخة أحادية بالأسود.
الإخراج: على خلفية بيضاء نظيفة، في المنتصف، مع مساحة فاضية حول الشعار، ونسبة 1:1.
اعطني أربعة اتجاهات مختلفة، كل اتجاه في صورة منفصلة، واشرح في سطر واحد إيه اللي يميز كل اتجاه.
تجنّب: شبكات معقدة، حروف مشوهة، تأثير زجاجي، عناصر ثلاثية الأبعاد.`,
  en: `Design a logo for [BRAND NAME] in [FIELD].
Specs: a simple mark that stays legible at 24px, no gradients, no shadows, no fine detail.
Style: [geometric / linear / based on the first letter].
Color: one primary color plus a solid black version.
Output: on a clean white background, centered, with clear space around the mark, 1:1 ratio.
Give me four different directions, each in its own image, and explain in one line what makes each one distinct.
Avoid: complex grids, distorted letters, glass effects, 3D elements.`
},

{
  id: "design-social-post",
  section: "design",
  title_ar: "تصميم بوست سوشيال واضح",
  title_en: "A clean social post design",
  desc_ar: "رسالة واحدة، هرم واضح، ونسختين تختار منهم.",
  desc_en: "One message, a clear hierarchy, and two versions to choose from.",
  tags_ar: ["سوشيال", "بوست", "تخطيط", "إنستجرام"],
  tags_en: ["social", "post", "layout", "instagram"],
  ar: `صمّم بوست سوشيال مربع 1080×1080 لـ[العلامة] عن [الرسالة الأساسية].
المطلوب: رسالة واحدة بس في التصميم.
- العنوان [العنوان] بخط عريض، وحجمه ما يزيدش عن ثلث المساحة.
- النص المساند: سطر واحد فقط.
- العنصر البصري: [صورة / شكل هندسي] في النصف السفلي.
- الشعار صغير في زاوية واحدة، بدون إطار.
- تباين عالي، وهوامش 80 بكسل من كل جانب.
الألوان من هوية العلامة: [الأكواد].
اعطني نسختين: واحدة للنشر العام، وواحدة أقرب للبساطة الشديدة، وقولي أي واحدة أقوى وليه في سطرين.`,
  en: `Design a 1080x1080 social post for [BRAND] about [CORE MESSAGE].
Requirement: one message only.
- Headline [HEADLINE] in a bold weight, no larger than a third of the canvas.
- Supporting line: one line only.
- Visual element: [photo / geometric shape] in the lower half.
- Logo small in one corner, no frame around it.
- High contrast, 80px margins on every side.
Brand colors: [HEX CODES].
Give me two versions: one for general publishing, one pared back to extreme simplicity, and say in two lines which is stronger and why.`
},

{
  id: "design-critique",
  section: "design",
  title_ar: "مراجعة تصميم بعين ناقدة",
  title_en: "Critique a design with a rubric",
  desc_ar: "نقد منظم بدرجات وأسباب، وأهم ثلاث تعديلات بالأثر.",
  desc_en: "A scored critique with reasons and the three highest-impact fixes.",
  tags_ar: ["نقد", "مراجعة", "تقييم", "تحسين"],
  tags_en: ["critique", "review", "feedback", "improve"],
  ar: `راجع التصميم المرفق كمصمم أول، وقيّمه من 1 لـ 5 في كل نقطة مع سبب قصير للدرجة:
1. الوضوح: هل الرسالة تتفهم في ثلاث ثواني؟
2. الهرم البصري: هل ترتيب العناصر يخدم الرسالة؟
3. التباين وقابلية القراءة، خصوصاً للنص العربي.
4. المسافات والاصطفاف.
5. الاتساق مع باقي المواد.
6. الأصالة: هل يشبه قوالب جاهزة؟
وبعدين اعطني أهم ثلاث تعديلات مرتبة بالأثر، كل تعديل في جملة قابلة للتنفيذ، واذكر إيه اللي مينفعش يتغير.
ممنوع مجاملة: لو حاجة ضعيفة قولها مباشرة.`,
  en: `Review the attached design as a senior designer and score each item 1 to 5 with a one-line reason:
1. Clarity: is the message understood in three seconds?
2. Visual hierarchy: does the order of elements serve the message?
3. Contrast and legibility, especially for Arabic text.
4. Spacing and alignment.
5. Consistency with the rest of the material.
6. Originality: does it look like a template?
Then give the three highest-impact changes, each as one actionable sentence, and name what should not be changed.
No flattery: if something is weak, say so plainly.`
},

/* ======================= شغل وإنتاجية ======================= */
{
  id: "work-meeting-plan",
  section: "work",
  title_ar: "اجتماع يتحول لخطة تنفيذ",
  title_en: "Turn a meeting into a plan",
  desc_ar: "قرارات ومهام ومسؤولين ومواعيد، ورسالة متابعة جاهزة.",
  desc_en: "Decisions, tasks, owners, dates, and a ready follow-up message.",
  tags_ar: ["اجتماع", "مهام", "متابعة", "قرارات"],
  tags_en: ["meeting", "tasks", "follow-up", "decisions"],
  ar: `هسلّقلك ملاحظات اجتماع. حوّلها لـ:
1. القرارات المتخذة، كل قرار في سطر.
2. المهام: المهمة، المسؤول، الموعد، والمهمة اللي بتعتمد عليها.
3. النقاط المفتوحة اللي محتاجة قرار من [صاحب القرار].
4. المخاطر أو الافتراضات اللي اتبنى عليها النقاش.
5. رسالة متابعة قصيرة (5 أسطر) تتبعت للمشاركين.
القواعد: ممنوع تخترع مسؤول أو موعد مش موجود في الملاحظات. لو ناقص اكتب "غير محدد" واقترح مين نسأله.
الملاحظات: [الصق الملاحظات]`,
  en: `I will paste meeting notes. Turn them into:
1. Decisions made, one per line.
2. Tasks: task, owner, due date, and what each depends on.
3. Open points that need a decision from [DECISION MAKER].
4. Risks or assumptions the discussion rested on.
5. A short follow-up message (5 lines) to send to attendees.
Rules: never invent an owner or a date that is not in the notes. If missing, write "not set" and suggest who to ask.
Notes: [PASTE]`
},

{
  id: "work-week-plan",
  section: "work",
  title_ar: "خطة أسبوع واقعية",
  title_en: "A week that actually fits",
  desc_ar: "ترتيب المهام على وقت متاح حقيقي، مع قول صريح لمش هيتعمل.",
  desc_en: "Tasks mapped to real available hours, with a straight answer on what won't fit.",
  tags_ar: ["تخطيط", "أسبوع", "أولويات", "وقت"],
  tags_en: ["planning", "week", "priorities", "time"],
  ar: `دي مهامي الأسبوع ده: [قائمة المهام].
وقتي المتاح: [عدد الساعات] موزعة على [أيام العمل]، وعندي [ارتباطات ثابتة].
رتّب الأسبوع بحيث:
- كل يوم فيه 3 مهام كبرى كحد أقصى.
- الأهم أولاً، والمهام السريعة مجمعة في نافذة واحدة.
- وقت احتياطي 15% للحاجات الطارئة.
- مهمة واحدة على الأقل تخدم هدف بعيد المدى.
قولي بصراحة إيه اللي مش هينفع يتعمل الأسبوع ده وإيه اللي أقترح تأجيله، وبعدها اكتب جدول بسيط: اليوم، المهام، الوقت التقديري.
لو الوقت المتاح مش كافي، قولي كده من الأول قبل الجدول.`,
  en: `These are my tasks this week: [TASK LIST].
Available time: [HOURS] across [WORKING DAYS], with these fixed commitments: [COMMITMENTS].
Plan the week so that:
- each day has at most 3 major tasks.
- the most important come first, and quick tasks are batched into one window.
- 15% is held back as buffer for the unexpected.
- at least one task serves a long-term goal.
Tell me plainly what will not fit this week and what I should postpone, then give a simple table: day, tasks, estimated time.
If the available time is not enough, say so before the table.`
},

{
  id: "work-decision-memo",
  section: "work",
  title_ar: "قرار بمقايضات واضحة",
  title_en: "A decision with the tradeoffs shown",
  desc_ar: "مذكرة قرار تقارن الخيارات، تقول أسوأ نتيجة، وتوصي بواحد.",
  desc_en: "A decision memo that compares options, names the downside, and recommends one.",
  tags_ar: ["قرار", "مقارنة", "توصية", "مخاطر"],
  tags_en: ["decision", "comparison", "recommendation", "risk"],
  ar: `محتاج قرار في: [وصف القرار].
الخيارات المطروحة: [الخيارات].
القيود: [ميزانية، وقت، أشخاص، التزامات].
اكتب مذكرة قرار قصيرة فيها:
- المشكلة في ثلاث جمل.
- جدول مقارنة للخيارات على 4 معايير تختارها أنت وتشرح ليه اخترتها.
- أسوأ نتيجة لكل خيار، وهل هي مقبولة.
- توصية واحدة مع سببها في ثلاث جمل.
- أرخص اختبار سريع نعمله قبل الالتزام الكامل.
ممنوع المجاملة: لو خيار ضعيف بوضوح قول ده مباشرة.`,
  en: `I need a decision on: [DECISION].
Options on the table: [OPTIONS].
Constraints: [BUDGET, TIME, PEOPLE, COMMITMENTS].
Write a short decision memo with:
- the problem in three sentences.
- a comparison table across 4 criteria you choose and explain why.
- the worst outcome for each option and whether it is acceptable.
- one recommendation with its reasoning in three sentences.
- the cheapest quick test we can run before committing fully.
No flattery: if an option is clearly weak, say it plainly.`
},

{
  id: "work-proposal-review",
  section: "work",
  title_ar: "مراجعة عرض قبل الإرسال",
  title_en: "Review a proposal before sending",
  desc_ar: "قايمة فحص تكشف الثغرات اللي تخلي العميل يتأخر في الرد.",
  desc_en: "A checklist that catches what makes a client stall or push back.",
  tags_ar: ["عرض", "بروبوزال", "عميل", "مراجعة"],
  tags_en: ["proposal", "pitch", "client", "review"],
  ar: `هبعت عرض لعميل. راجعه زي ما العميل هيعمله قبل ما يوافق.
قولي إيه اللي ممكن يخليه يرفض أو يتأخر في الرد، وإيه الغامض في النطاق أو السعر أو المواعيد.
وبعدها اعطني:
1. خمسة أسئلة هيسألها العميل، مع إجابة قصيرة لكل سؤال.
2. الثغرات في النطاق أو الاستثناءات اللي لازم تتكتب صريح.
3. ثلاثة تعديلات تخلي العرض أوضح وأسهل في الموافقة.
4. جملة افتتاحية أقوى للعرض.
النص: [الصق العرض]`,
  en: `I am sending a proposal to a client. Review it the way the client will before approving.
Tell me what could make them decline or go quiet, and what is vague about scope, price, or timeline.
Then give me:
1. Five questions the client will ask, with a short answer to each.
2. Gaps in scope or exclusions that must be stated explicitly.
3. Three edits that make the proposal clearer and easier to approve.
4. A stronger opening line.
Text: [PASTE]`
}

];
