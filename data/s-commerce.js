/* قسم: commerce */
window.PROMPTS = window.PROMPTS || [];

window.PROMPTS.push(
{
  id: "commerce-product-desc",
  section: "commerce",
  title_ar: "وصف منتج يبيع",
  title_en: "A product description that sells",
  desc_ar: "فايدة قبل مواصفات، وإجابة على اعتراض واحد.",
  desc_en: "Benefit before spec, with one objection answered.",
  tags_ar: ["منتج", "وصف", "متجر", "كوبي"],
  tags_en: ["product", "description", "store", "copy"],
  ar: `اكتب وصف منتج لـ[المنتج].
المعطيات: [المواصفات، الخامة، المقاسات، السعر، لمين].
البنية:
1. سطر أول: الفايدة الأساسية في 10 كلمات، من غير اسم المنتج.
2. فقرة 40 كلمة: المشكلة اللي بيحلها وإزاي.
3. أربع نقاط: فايدة + مواصفة جنبها بين قوسين.
4. اعتراض واحد متوقع وإجابته في سطر.
5. سطر أخير: لمين المنتج ده مش مناسب (بصراحة).
القواعد: ممنوع كلمات زي "فاخر" و"عالي الجودة" من غير دليل ملموس، وممنوع ادعاءات مش في المواصفات.
في النهاية: نسخة مختصرة 30 كلمة للشبكة، وسطر واحد يصلح عنوان.`,
  en: `Write a product description for [PRODUCT].
Inputs: [SPECS, MATERIAL, SIZES, PRICE, WHO IT IS FOR].
Structure:
1. First line: the core benefit in 10 words, without naming the product.
2. A 40-word paragraph: the problem it solves and how.
3. Four bullets: a benefit plus the spec in parentheses.
4. One expected objection and its one-line answer.
5. A closing line: who this product is not for (honestly).
Rules: no words like "luxury" or "high quality" without concrete proof, and no claims beyond the specs.
Finally: a 30-word short version for the grid, and one line usable as a title.`
},
{
  id: "commerce-product-seo",
  section: "commerce",
  title_ar: "وصف منتج للبحث",
  title_en: "A product page that ranks",
  desc_ar: "نص بيخدم البحث من غير ما يبقى حشو كلمات.",
  desc_en: "Copy that serves search without keyword stuffing.",
  tags_ar: ["سيو", "منتج", "متجر", "بحث"],
  tags_en: ["seo", "product", "store", "search"],
  ar: `اكتب صفحة منتج [المنتج] تستهدف بحث [الكلمة المفتاحية] في [البلد].
المطلوب:
1. عنوان الصفحة 60 حرفاً كحد أقصى، فيه الكلمة المفتاحية بشكل طبيعي.
2. وصف ميتا 150 حرفاً، فيه الفايدة مش تكرار العنوان.
3. وصف كامل 250 كلمة، مقسم بعناوين صغيرة (الخامة، الاستخدام، المقاسات، العناية).
4. خمسة أسئلة شائعة، كل سؤال زي ما الناس بتكتبه في البحث.
5. الكلمة المفتاحية مستخدمة في أول 100 كلمة ومرة أو مرتين بعد كده بس.
ممنوع حشو كلمات، وممنوع وصف منسوخ من المصنع. وفي النهاية: قول أي جزء في الصفحة بيفيد التحويل مش البحث بس.`,
  en: `Write a product page for [PRODUCT] targeting the search term [KEYWORD] in [COUNTRY].
Deliver:
1. A page title of 60 characters max, containing the keyword naturally.
2. A 150-character meta description with the benefit, not a copy of the title.
3. A 250-word description split under small headings (material, use, sizes, care).
4. Five FAQs, each phrased the way people actually search.
5. The keyword used in the first 100 words and once or twice after that only.
No keyword stuffing and no copy taken from the manufacturer. Finally: which part of the page serves conversion rather than search.`
},
{
  id: "commerce-price-inquiry",
  section: "commerce",
  title_ar: "رد على استفسار سعر",
  title_en: "Answer a price question",
  desc_ar: "رد يعطي السعر بثقة ويفتح الخطوة اللي بعدها.",
  desc_en: "A reply that states the price confidently and opens the next step.",
  tags_ar: ["سعر", "واتساب", "عميل", "رد"],
  tags_en: ["price", "whatsapp", "customer", "reply"],
  ar: `عميل سأل: "بكام؟" عن [المنتج]، والسعر [السعر]، وفيه [خصم أو عرض أو لا].
اكتب ثلاث نسخ للرد:
1. مباشرة: السعر في أول سطر، ومعلومة واحدة تبرره.
2. مساعدة: السعر مع سؤال يحدد احتياجه (مقاس، كمية، استخدام).
3. عرض: السعر مع عرض محدود بشرط واضح.
القواعد: ممنوع "كلمني خاص" في الرد الأساسي، ممنوع تأخير السعر لفقرتين، وممنوع خصم غير موجود.
كل نسخة 50 كلمة كحد أقصى، وبعدها سطرين: إمتى أستخدم كل نسخة.
وفي النهاية: رد لو العميل قال "غالي".`,
  en: `A customer asked "how much?" about [PRODUCT]. The price is [PRICE] and there is [A DISCOUNT, AN OFFER, OR NOTHING].
Write three reply versions:
1. Direct: price in the first line, with one fact that justifies it.
2. Helpful: price plus a question that clarifies their need (size, quantity, use).
3. Offer: price with a limited offer on a clear condition.
Rules: no "DM me" in the main reply, no burying the price two paragraphs down, and no discount that does not exist.
Each version 50 words max, then two lines on when to use each.
Finally: a reply for when the customer says "too expensive".`
},
{
  id: "commerce-complaint",
  section: "commerce",
  title_ar: "رد على شكوى عميل",
  title_en: "Answer a customer complaint",
  desc_ar: "اعتراف سريع، حل واضح، وبدون تبريرات طويلة.",
  desc_en: "Fast acknowledgment, a clear fix, no long excuses.",
  tags_ar: ["شكوى", "خدمة عملاء", "حل", "تواصل"],
  tags_en: ["complaint", "support", "resolution", "communication"],
  ar: `عميل بيشتكي من [المشكلة]، وطلب [اللي طلبه].
الحقائق: [اللي حصل فعلاً، وإيه اللي نقدر نعمله].
اكتب رد من 5 أسطر:
1. اعتراف بالمشكلة في أول سطر، بدون "نأسف للإزعاج" المعلبة.
2. ما حدث من وجهة نظرنا في سطر، بدون لوم للعميل.
3. الحل المقترح بشكل محدد (استبدال، استرجاع، خصم، إصلاح) ومدة التنفيذ.
4. إجراء وقائي يمنع تكرار المشكلة.
5. سؤال واحد يتأكد إن الحل مقبول.
القواعد: ممنوع وعود مش قادرين ننفذها، وممنوع رد أطول من 100 كلمة.
في النهاية: نسخة أقصر للواتساب، ونسخة لو الحل رفضه العميل.`,
  en: `A customer is complaining about [PROBLEM] and asked for [WHAT THEY WANT].
Facts: [WHAT ACTUALLY HAPPENED, AND WHAT WE CAN DO].
Write a five-line reply:
1. Acknowledge the problem in the first line, without canned "sorry for the inconvenience".
2. What happened from our side in one line, without blaming the customer.
3. The specific fix (replacement, refund, discount, repair) and how long it takes.
4. One preventive step so it does not recur.
5. One question confirming the fix works for them.
Rules: no promises we cannot keep, and no reply longer than 100 words.
Finally: a shorter WhatsApp version, and a version for when they reject the fix.`
},
{
  id: "commerce-returns-policy",
  section: "commerce",
  title_ar: "سياسة إرجاع واستبدال",
  title_en: "A returns and exchange policy",
  desc_ar: "شروط واضحة تحمي المتجر وتفهمها العميل.",
  desc_en: "Clear terms that protect the store and stay readable.",
  tags_ar: ["سياسة", "إرجاع", "استبدال", "متجر"],
  tags_en: ["policy", "returns", "exchange", "store"],
  ar: `اكتب سياسة إرجاع واستبدال لمتجر [نوع المنتجات] بيبيع في [البلد].
المطلوب:
1. المدة المسموحة للإرجاع، ومن إمتى بتبدأ.
2. شروط القبول: حالة المنتج، التغليف، المستندات.
3. الاستثناءات: منتجات مخصصة، منتجات مفتوحة، عروض نهائية.
4. من يتحمل تكلفة الشحن في كل حالة.
5. الخطوات: العميل يعمل إيه بالترتيب، ومدة الرد.
6. مدة الاسترداد وطريقته.
7. نبرة واضحة ومحترمة، بدون تعقيد قانوني.
القواعد: اكتب بلغة يفهمها العميل العادي، وحط كل شرط في سطر، وممنوع بنود مفتوحة زي "للمتجر الحق في الرفض" بدون سبب محدد.
في النهاية: ملخص من 4 أسطر للعميل قبل الشراء.`,
  en: `Write a returns and exchange policy for a [PRODUCT TYPE] store selling in [COUNTRY].
Deliver:
1. The return window and when it starts.
2. Acceptance conditions: product condition, packaging, documents.
3. Exceptions: custom items, opened items, final-sale offers.
4. Who pays shipping in each case.
5. The steps: what the customer does in order, and the response time.
6. Refund timing and method.
7. A clear, respectful tone with no legal maze.
Rules: plain language for an ordinary customer, one condition per line, and no open-ended clauses like "the store may refuse" without a specific reason.
Finally: a four-line summary the customer can read before buying.`
},
{
  id: "commerce-shipping-policy",
  section: "commerce",
  title_ar: "سياسة شحن وتوصيل",
  title_en: "A shipping policy",
  desc_ar: "مواعيد ورسوم ومناطق، بدون وعود تسليم مش مضمونة.",
  desc_en: "Times, fees, and areas without unreliable delivery promises.",
  tags_ar: ["شحن", "توصيل", "سياسة", "متجر"],
  tags_en: ["shipping", "delivery", "policy", "store"],
  ar: `اكتب سياسة شحن لمتجر [نوع المنتجات] في [البلد].
المعطيات: مناطق التوصيل [المناطق]، مدة التجهيز [المدة]، شركة الشحن [الشركة]، رسوم الشحن [الرسوم أو "مجاني فوق مبلغ"].
المطلوب:
1. جدول: المنطقة، مدة التوصيل المتوقعة، الرسوم.
2. متى يتم التجهيز ومتى بيتحسب الطلب من يوم الشحن مش من يوم الطلب.
3. إيه اللي يحصل لو العميل مش موجود، أو العنوان غلط.
4. تتبع الطلب: إزاي العميل يتابع.
5. الحالات الاستثنائية: أعياد، ظروف، مناطق بعيدة.
القواعد: استخدم "متوقع" مش "مضمون" في المواعيد، وممنوع وعود تعويض من غير أساس.
في النهاية: 3 أسئلة شائعة عن الشحن مع إجابات قصيرة.`,
  en: `Write a shipping policy for a [PRODUCT TYPE] store in [COUNTRY].
Inputs: delivery areas [AREAS], handling time [TIME], carrier [CARRIER], shipping fees [FEES OR "free above X"].
Deliver:
1. A table: area, expected delivery time, fees.
2. When handling happens, and that timing counts from dispatch not from order.
3. What happens if the customer is unavailable or the address is wrong.
4. Order tracking: how the customer follows it.
5. Exceptions: holidays, disruptions, remote areas.
Rules: use "expected" rather than "guaranteed" for timings, and make no compensation promises without a basis.
Finally: three shipping FAQs with short answers.`
},
{
  id: "commerce-bad-review",
  section: "commerce",
  title_ar: "رد على تقييم سلبي",
  title_en: "Reply to a negative review",
  desc_ar: "رد عام يطمن الجايين، ويعالج المشكلة فعلاً.",
  desc_en: "A public reply that reassures future buyers and fixes the issue.",
  tags_ar: ["تقييم", "مراجعة", "سمعة", "رد"],
  tags_en: ["review", "reputation", "reply", "feedback"],
  ar: `عندي تقييم سلبي على [المنصة] بيقول:
[الصق التقييم].
الحقائق: [اللي حصل، وهل الشكوى صحيحة].
اكتب رد عام من 60 كلمة:
1. اعتراف محدد باللي حصل، بدون جدال.
2. إجراء تم فعلاً أو هيتعمل، بموعد.
3. دعوة لاستكمال النقاش على قناة خاصة، بدون إفشاء تفاصيل.
4. جملة تطمن القارئ الجديد إن المشكلة دي اتعالجت.
القواعد: ممنوع لوم العميل في العلن، ممنوع ردود متكررة، وممنوع اعتذار عام من غير فعل.
في النهاية: نسخة لو التقييم فيه معلومات غلط، وإزاي أصححها بدون مواجهة.`,
  en: `I have a negative review on [PLATFORM] saying:
[PASTE REVIEW].
Facts: [WHAT HAPPENED, AND WHETHER THE COMPLAINT IS VALID].
Write a 60-word public reply:
1. A specific acknowledgment of what happened, without arguing.
2. An action already taken or to be taken, with a date.
3. An invitation to continue privately, without exposing details.
4. A line that reassures a new reader that this was resolved.
Rules: never blame the customer publicly, no repeated canned replies, and no general apology without an action.
Finally: a version for when the review contains wrong facts, and how to correct them without confrontation.`
},
{
  id: "commerce-discount",
  section: "commerce",
  title_ar: "خصم أو باقة بتحافظ على الربح",
  title_en: "A discount that protects margin",
  desc_ar: "عرض بشرط واضح بدل خصم عشوائي بيأكل الربح.",
  desc_en: "An offer with a clear condition instead of a random cut.",
  tags_ar: ["خصم", "عرض", "ربح", "تسعير"],
  tags_en: ["discount", "offer", "margin", "pricing"],
  ar: `عايز أعمل عرض على [المنتج]، سعره [السعر]، وتكلفته [التكلفة]، والهدف [زيادة الطلبات / تصريف مخزون / جذب عملاء جدد].
اعطني:
1. ثلاث صيغ عرض أفضل من خصم مباشر: باقة، كمية، أو مكافأة.
2. لكل صيغة: الشرط، والسعر النهائي، وهامش الربح بعد العرض، والهدف اللي بيخدمه.
3. أي صيغة خطرها أكبر على الربح، وأي واحدة أبدأ بيها.
4. صياغة العرض للعميل في 30 كلمة.
5. إمتى يوقف العرض، وإزاي أمنع تعوّد العملاء على الخصم.
القواعد: احسب الهامش بالأرقام، ولو عرض معين بيخسر قول كده صريح. ممنوع اقتراح خصم من غير حساب.`,
  en: `I want to run an offer on [PRODUCT] priced at [PRICE] costing [COST], aiming to [MORE ORDERS / CLEAR STOCK / NEW CUSTOMERS].
Give me:
1. Three offer formats better than a flat discount: bundle, quantity, or bonus.
2. For each: the condition, final price, profit margin after the offer, and the goal it serves.
3. Which format is riskiest for margin, and which to start with.
4. Customer-facing wording for the offer in 30 words.
5. When to end the offer, and how to avoid training customers to wait for discounts.
Rules: compute margin in numbers, and say plainly if an offer loses money. Never suggest a discount without the math.`
},
{
  id: "commerce-abandoned-cart",
  section: "commerce",
  title_ar: "رسالة سلة متروكة",
  title_en: "An abandoned cart message",
  desc_ar: "تذكير مفيد بلا إلحاح، وبدون خصم فوري.",
  desc_en: "A useful reminder without pressure or an instant discount.",
  tags_ar: ["سلة", "تذكير", "متجر", "رسالة"],
  tags_en: ["cart", "reminder", "store", "message"],
  ar: `اكتب رسالتين لعميل ساب [المنتج] في السلة، والقناة [واتساب / إيميل].
الرسالة الأولى (بعد ساعة): تذكير محايد، بلا خصم، وبتوضح إن السلة محفوظة، وبتجاوب على سؤال واحد محتمل (الشحن، المقاس، الدفع).
الرسالة الثانية (بعد 24 ساعة): سؤال واحد يساعد، أو معلومة ناقصة، بلا إلحاح. ممنوع خصم في الرسالتين.
القواعد: 45 كلمة كحد أقصى لكل رسالة، بدون "نسيت حاجة؟" المعلبة، وبدون صور كتير.
في النهاية: قول إمتى الخصم يبقى مبرر، وإمتى يبقى تعليم العميل على الانتظار.`,
  en: `Write two messages to a customer who left [PRODUCT] in the cart, on [WHATSAPP / EMAIL].
Message one (after an hour): a neutral reminder with no discount, confirming the cart is saved, and answering one likely question (shipping, size, payment).
Message two (after 24 hours): one helpful question or a missing piece of information, no pressure. No discounts in either.
Rules: 45 words max each, no canned "forgot something?", and no image dump.
Finally: when a discount is justified, and when it just teaches customers to wait.`
},
{
  id: "commerce-new-product",
  section: "commerce",
  title_ar: "إعلان منتج جديد",
  title_en: "Announce a new product",
  desc_ar: "إعلان يقول الفايدة والسعر والخطوة في 3 أسطر.",
  desc_en: "An announcement with benefit, price, and next step in three lines.",
  tags_ar: ["إطلاق", "منتج", "إعلان", "متجر"],
  tags_en: ["launch", "product", "announcement", "store"],
  ar: `اكتب إعلان عن منتج جديد [المنتج] في [المتجر].
المعطيات: الفايدة الأساسية، السعر، العرض الافتتاحي، تاريخ التوفير.
اعطني:
1. رسالة واتساب/إيميل للعملاء الحاليين: 5 أسطر، الفايدة أولاً، والسعر في السطر الثالث.
2. منشور سوشيال: 40 كلمة + سؤال.
3. نص إشعار داخل الموقع (banner): 8 كلمات + زر.
4. عنوان للمنتج في المتجر: 60 حرفاً.
القواعد: ممنوع "أخيراً وصل" و"لا تفوّت الفرصة"، وممنوع مبالغة في الندرة لو المخزون كبير.
في النهاية: سطر واحد يقول الفرق بين المنتج ده والمنتج السابق.`,
  en: `Write an announcement for a new product [PRODUCT] in [STORE].
Inputs: the core benefit, price, launch offer, availability date.
Give me:
1. A WhatsApp/email message to existing customers: five lines, benefit first, price in the third line.
2. A social post: 40 words plus a question.
3. An in-site banner: 8 words plus a button label.
4. A store product title: 60 characters.
Rules: no "finally here" or "don't miss out", and no fake scarcity if stock is large.
Finally: one line on how this differs from the previous product.`
},
{
  id: "commerce-choose-between",
  section: "commerce",
  title_ar: "مساعدة العميل يختار",
  title_en: "Help a customer choose",
  desc_ar: "مقارنة صادقة تنتهي بترشيح واحد.",
  desc_en: "An honest comparison that ends with one recommendation.",
  tags_ar: ["مقارنة", "اختيار", "عميل", "منتجات"],
  tags_en: ["comparison", "choice", "customer", "products"],
  ar: `عميل محتار بين [منتج 1] و[منتج 2]، وبيستخدمه في [الاستخدام]، وميزانيته [الميزانية].
اعطني:
1. جدول مقارنة على 5 معايير تهم الاستخدام ده تحديداً، مش معايير عامة.
2. الفرق اللي هيحسه فعلاً في الاستخدام اليومي، مش الفرق على الورق.
3. لمين كل منتج أنسب، في سطرين.
4. ترشيح واحد صريح مع السبب، وسؤال واحد لو الإجابة تغيّر الترشيح.
5. الخيار الأرخص المعقول لو الميزانية مش كافية.
القواعد: ممنوع ترشيح الاتنين، وممنوع إخفاء عيب معروف في المنتج الموصى به.`,
  en: `A customer is torn between [PRODUCT 1] and [PRODUCT 2], for [USE CASE], with a budget of [BUDGET].
Give me:
1. A comparison table across 5 criteria that matter for this specific use, not generic ones.
2. The difference they will actually feel day to day, not the spec sheet difference.
3. Who each product suits better, in two lines each.
4. One clear recommendation with the reason, plus one question that would change it.
5. A sensible cheaper option if the budget does not stretch.
Rules: do not recommend both, and do not hide a known flaw in the recommended product.`
},
{
  id: "commerce-review-request",
  section: "commerce",
  title_ar: "طلب تقييم بعد الشراء",
  title_en: "Ask for a review after purchase",
  desc_ar: "طلب تقييم بيجيب كلام مفيد مش نجوم بس.",
  desc_en: "A review request that gets useful words, not just stars.",
  tags_ar: ["تقييم", "متابعة", "عميل", "متجر"],
  tags_en: ["review", "follow-up", "customer", "store"],
  ar: `اكتب رسالة طلب تقييم بعد [عدد] أيام من استلام [المنتج].
المطلوب:
1. رسالة من 40 كلمة، بسؤال محدد واحد (مثلاً: إيه أول حاجة لاحظتها؟).
2. سؤالين يساعدوا العميل يكتب تقييم مفيد، بدون إجبار.
3. صياغة لو التقييم كان إيجابي، وصياغة لو كان سلبي.
4. ممنوع تحفيز مالي مقابل التقييم، وممنوع طلب نجوم معينة.
5. إمتى نبعتها (اليوم والساعة) عشان تتحس طبيعية.
في النهاية: نسخة قصيرة جداً للواتساب، وسطر واحد يوضح ليه التقييم المفيد أهم من عدد النجوم.`,
  en: `Write a review request sent [N] days after the customer received [PRODUCT].
Deliver:
1. A 40-word message with one specific question (for example: what did you notice first?).
2. Two questions that help them write a useful review, without pressure.
3. Wording for a positive outcome, and wording for a negative one.
4. No financial incentive for a review, and no asking for a specific star rating.
5. When to send it (day and hour) so it feels natural.
Finally: a very short WhatsApp version, and one line on why a useful review matters more than star count.`
}
);
