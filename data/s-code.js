/* قسم: code */
window.PROMPTS = window.PROMPTS || [];

window.PROMPTS.push(
{
  id: "code-feature-spec",
  section: "code",
  title_ar: "مواصفات ميزة قبل الكود",
  title_en: "Feature spec before code",
  desc_ar: "يحدد السلوك والحالات قبل أول سطر كود.",
  desc_en: "Defines behavior and edge cases before the first line.",
  tags_ar: ["مواصفات", "ميزة", "تخطيط", "منتج"],
  tags_en: ["spec", "feature", "planning", "product"],
  ar: `عايز أبني ميزة [وصف الميزة] في [نوع التطبيق].
اكتب مواصفات مختصرة قبل الكود:
1. المشكلة والمستخدم في 3 أسطر.
2. السلوك المتوقع خطوة بخطوة من وجهة نظر المستخدم.
3. الحالات الحدّية: بيانات ناقصة، بيانات كبيرة، مستخدم مكرر، فشل الشبكة، إلغاء في النص.
4. شكل البيانات: الحقول المطلوبة، وأنواعها، وما هو اختياري.
5. ما هو خارج النطاق في هذه النسخة.
6. ثلاث نقاط ممكن نغلط فيها في التنفيذ.
7. أصغر نسخة قابلة للتجربة (شكل مبسط) قبل النسخة الكاملة.
النهاية: خمسة أسئلة لازم أجاوب عليها قبل ما أبدأ.`,
  en: `I want to build [FEATURE] in a [APP TYPE].
Write a short spec before any code:
1. The problem and the user, in 3 lines.
2. Expected behavior step by step from the user's point of view.
3. Edge cases: missing data, very large data, duplicate user, network failure, cancel mid-flow.
4. Data shape: required fields, types, and what is optional.
5. What is out of scope for this version.
6. Three places the implementation is likely to go wrong.
7. The smallest testable version before the full one.
Finally: five questions I must answer before starting.`
},
{
  id: "code-review",
  section: "code",
  title_ar: "مراجعة كود",
  title_en: "Code review",
  desc_ar: "مراجعة مرتبة بالأثر، بدون ملاحظات على الأسلوب الشخصي.",
  desc_en: "Impact-ordered review without personal style nitpicks.",
  tags_ar: ["مراجعة", "كود", "جودة", "أخطاء"],
  tags_en: ["review", "code", "quality", "bugs"],
  ar: `راجع الكود ده كمهندس أول:
[الصق الكود].
اعطني:
1. أخطاء حقيقية أو سلوك غلط محتمل، مع السطر والسبب.
2. مشاكل في التعامل مع الأخطاء والحالات الحدّية.
3. مخاطر أمنية أو تسريب بيانات.
4. أداء: أي عملية بتتكرر بدون داعي.
5. قابلية القراءة: أسماء ووظائف طويلة، بس في سطر لكل ملاحظة.
6. أهم ثلاث تعديلات لازم تتعمل قبل الدمج، مرتبة.
القواعد: ممنوع اقتراحات أسلوب شخصي (مسافات، ترتيب)، وممنوع "ممكن تحسن" من غير سبب محدد. لو الكود سليم قولها.`,
  en: `Review this code as a senior engineer:
[PASTE CODE].
Give me:
1. Real bugs or likely wrong behavior, with the line and the reason.
2. Error handling and edge case problems.
3. Security risks or data leaks.
4. Performance: any repeated unnecessary work.
5. Readability: long names or functions, one line per note.
6. The three changes that must happen before merging, ranked.
Rules: no personal style suggestions (spacing, ordering), no "could be improved" without a specific reason. If the code is fine, say so.`
},
{
  id: "code-debug-error",
  section: "code",
  title_ar: "تصحيح خطأ من رسالته",
  title_en: "Debug from the error message",
  desc_ar: "يقرأ رسالة الخطأ ويقترح الفحص الصح بالترتيب.",
  desc_en: "Reads the error and orders the checks that matter.",
  tags_ar: ["تصحيح", "خطأ", "ديباج", "برمجة"],
  tags_en: ["debug", "error", "fix", "coding"],
  ar: `الكود ده بيدي الخطأ ده:
الخطأ: [الصق رسالة الخطأ كاملة]
الكود: [الصق الكود]
البيئة: [اللغة، الإصدار، نظام التشغيل، المكتبات].
اعطني:
1. تفسير الخطأ بالعربي في جملة.
2. أكثر 3 أسباب محتملة مرتبة بالاحتمالية، وعلامة مميزة لكل سبب تفرقه عن التاني.
3. خطوة تشخيص واحدة لكل سبب (طباعة، سطر لوج، أو فحص) قبل أي تعديل.
4. التصحيح المقترح بعد ما نعرف السبب، مع الكود.
5. كيف نتأكد إنه اتحل، واختبار يمنع رجوعه.
ممنوع تفترض السبب وتديني حل من غير تشخيص.`,
  en: `This code throws this error:
Error: [PASTE FULL ERROR]
Code: [PASTE CODE]
Environment: [LANGUAGE, VERSION, OS, LIBRARIES].
Give me:
1. What the error means in one sentence.
2. The three most likely causes ranked, each with a distinguishing sign.
3. One diagnostic step per cause (a print, a log line, a check) before any change.
4. The fix once the cause is known, with code.
5. How to confirm it is fixed, and a test that stops it coming back.
Do not assume a cause and hand me a fix without diagnosis.`
},
{
  id: "code-tests",
  section: "code",
  title_ar: "كتابة اختبارات",
  title_en: "Writing tests",
  desc_ar: "اختبارات تغطي الحالات اللي بتتكسر فعلاً.",
  desc_en: "Tests that cover the cases that actually break.",
  tags_ar: ["اختبارات", "جودة", "كود", "تغطية"],
  tags_en: ["tests", "quality", "code", "coverage"],
  ar: `اكتب اختبارات للدالة دي:
[الصق الدالة].
المطلوب:
1. اختبارات للحالة الطبيعية: مدخل صحيح ومخرج متوقع.
2. اختبارات للحالات الحدّية: فاضي، صفر، قيمة سالبة، نص طويل، null، مدخل مكرر.
3. اختبار واحد على الأقل يفشل لو حد غيّر منطق أساسي.
4. لكل اختبار: الاسم بيقول إيه بيتأكد منه، والمدخل، والمخرج المتوقع، وليه الاختبار ده مهم.
5. اقترح أي حالة مستحيل تغطيتها بالاختبارات ولازم تتغطى بمراجعة أو اختبار يدوي.
استخدم إطار الاختبار [الإطار]، والكود يبقى قابل للتشغيل زي ما هو.`,
  en: `Write tests for this function:
[PASTE FUNCTION].
Deliver:
1. Happy path tests: valid input and expected output.
2. Edge cases: empty, zero, negative, long string, null, duplicate input.
3. At least one test that fails if someone changes core logic.
4. For each test: a name stating what it asserts, the input, the expected output, and why it matters.
5. Name any case that cannot be covered by tests and needs review or manual checking.
Use [FRAMEWORK], and make the code runnable as is.`
},
{
  id: "code-refactor",
  section: "code",
  title_ar: "إعادة هيكلة دالة طويلة",
  title_en: "Refactor a long function",
  desc_ar: "تقسيم بخطوات آمنة بدون تغيير السلوك.",
  desc_en: "Split it in safe steps without changing behavior.",
  tags_ar: ["إعادة هيكلة", "تنظيم", "كود", "قراءة"],
  tags_en: ["refactor", "structure", "code", "readability"],
  ar: `الدالة دي طويلة وصعب أعدلها:
[الصق الكود].
اعطني:
1. إيه اللي الدالة بتعمله فعلاً، في 3 أسطر.
2. تقسيم مقترح لدوال أصغر: اسم كل دالة، مسؤوليتها، والمدخلات والمخرجات.
3. ترتيب التنفيذ الآمن: خطوة صغيرة في كل مرة، واختبار بعد كل خطوة.
4. أي جزء متكرر ممكن يتجمع، وأي جزء يستاهل يتشال خالص.
5. الأخطاء اللي ممكن تدخل أثناء التقسيم وإزاي نتجنبها.
القواعد: السلوك الخارجي ما يتغيرش، وممنوع تعيد كتابة الكود كله مرة واحدة. اكتب الكود النهائي بس بعد ما أوافق على التقسيم.`,
  en: `This function is long and hard to change:
[PASTE CODE].
Give me:
1. What the function actually does, in 3 lines.
2. A split into smaller functions: each name, responsibility, inputs and outputs.
3. A safe order of execution: one small step at a time, with a test after each.
4. Any duplicated part that can be combined, and any part worth deleting.
5. The mistakes likely during the split and how to avoid them.
Rules: external behavior must not change, and do not rewrite the whole thing at once. Write the final code only after I approve the split.`
},
{
  id: "code-sql",
  section: "code",
  title_ar: "استعلام SQL من سؤال",
  title_en: "SQL from a plain question",
  desc_ar: "استعلام مع شرح خطوة بخطوة وفحص للأداء.",
  desc_en: "A query with a walkthrough and a performance check.",
  tags_ar: ["SQL", "قواعد بيانات", "استعلام", "تحليل"],
  tags_en: ["sql", "database", "query", "analysis"],
  ar: `عندي الجداول دي: [أسماء الجداول والأعمدة والعلاقات].
عايز أعرف: [السؤال بكلام عادي].
اعطني:
1. الاستعلام كامل ومقروء.
2. شرح خطوة بخطوة: كل جزء بيعمل إيه.
3. الفروض اللي بنيت عليها (مثلاً: صف واحد لكل مستخدم).
4. نسخة بديلة لو الحالة فيها تكرار أو قيم فاضية.
5. الأداء: إيه اللي محتاج فهرس، وأي جزء هيبقى تقيل على بيانات كبيرة.
6. اختبار سريع أتأكد بيه إن الأرقام منطقية.
ممنوع تخترع أعمدة مش موجودة، ولو محتاج عمود قول إنه ناقص.`,
  en: `These are my tables: [TABLE NAMES, COLUMNS, RELATIONSHIPS].
I want to know: [QUESTION IN PLAIN WORDS].
Give me:
1. The full, readable query.
2. A step-by-step explanation of what each part does.
3. The assumptions behind it (for example, one row per user).
4. An alternative if there are duplicates or empty values.
5. Performance: what needs an index, and which part will be slow on large data.
6. A quick sanity check to confirm the numbers make sense.
Do not invent columns; if one is missing, say so.`
},
{
  id: "code-regex",
  section: "code",
  title_ar: "تعبير نمطي (Regex)",
  title_en: "A regular expression",
  desc_ar: "تعبير مع أمثلة نجاح وفشل وتفسير كل جزء.",
  desc_en: "A pattern with passing and failing examples explained.",
  tags_ar: ["regex", "نصوص", "تحقق", "برمجة"],
  tags_en: ["regex", "text", "validation", "coding"],
  ar: `محتاج تعبير نمطي يطابق [الوصف بالظبط].
اعطني:
1. التعبير في نسخة واحدة للغة [اللغة].
2. تفسير كل جزء منه في سطر.
3. 5 أمثلة لازم تنجح، و5 لازم تفشل، مع سبب الفشل.
4. الحالات اللي التعبير ده مش هيقدر يغطيها.
5. نسخة أكثر تسامحاً لو المستخدم بيدخل بيانات حقيقية، وقول إمتى نستخدم كل نسخة.
القواعد: متستخدمش بناءات نادرة مش مدعومة في كل اللغات من غير ما تقول، وحاول تفضل مقروء مش مضغوط.`,
  en: `I need a regex that matches exactly this: [DESCRIPTION].
Give me:
1. The pattern for [LANGUAGE].
2. A line-by-line explanation of each part.
3. 5 examples that must pass and 5 that must fail, with the reason for each failure.
4. The cases this pattern cannot cover.
5. A more forgiving version for real user input, and when to use each.
Rules: avoid exotic constructs not supported everywhere unless you flag them, and keep it readable rather than compressed.`
},
{
  id: "code-explain-legacy",
  section: "code",
  title_ar: "شرح كود قديم",
  title_en: "Explain legacy code",
  desc_ar: "يفك كود قديم ويقول مخاطره قبل التعديل.",
  desc_en: "Unpacks old code and names its risks before you touch it.",
  tags_ar: ["شرح", "كود قديم", "فهم", "صيانة"],
  tags_en: ["explain", "legacy", "understanding", "maintenance"],
  ar: `ده كود قديم مش فاهمه وعايز أعدل فيه:
[الصق الكود].
اشرح:
1. بيعمل إيه من أول سطر لآخره، بالترتيب.
2. المدخلات والمخرجات الفعلية، مش المفروضة.
3. أي آثار جانبية: كتابة ملفات، طلبات شبكة، تعديل متغيرات عامة.
4. الأجزاء اللي لو اتغيرت هتكسر حاجة تانية، وإزاي أعرف.
5. الأكواد الغريبة اللي شكلها مش منطقي، وإيه اللي بيحصل لو اتشالت.
6. أقل تعديل آمن أوصله لهدفي: [الهدف].
ممنوع تفترض إن الكود صح أو غلط من غير دليل. ولو فيه جزء محتاج أشوف ملف تاني، قول إيه الملف اللي محتاجه.`,
  en: `This is legacy code I do not understand and need to change:
[PASTE CODE].
Explain:
1. What it does line by line, in order.
2. The real inputs and outputs, not the intended ones.
3. Side effects: file writes, network calls, global mutation.
4. The parts that would break something else if changed, and how to find out.
5. Odd parts that look pointless, and what happens if removed.
6. The smallest safe change that reaches my goal: [GOAL].
Do not assume the code is right or wrong without evidence. If you need another file, say which one.`
},
{
  id: "code-api-docs",
  section: "code",
  title_ar: "توثيق واجهة برمجية",
  title_en: "API documentation",
  desc_ar: "توثيق يستخدمه مطور تاني من غير ما يسألك.",
  desc_en: "Docs another developer can use without asking you.",
  tags_ar: ["توثيق", "API", "مطورين", "واجهة"],
  tags_en: ["docs", "api", "developers", "reference"],
  ar: `وثّق الـAPI دي: [الصق الكود أو وصف المسارات].
لكل نقطة (endpoint) اكتب:
1. الغرض في سطر.
2. الطلب: المسار، الطريقة، الهيدرز المطلوبة، ومثال جسم الطلب.
3. الاستجابة الناجحة: مثال JSON كامل مع شرح الحقول.
4. الأخطاء المحتملة: الكود، المعنى، وإيه اللي المطور يعمله.
5. ملاحظات: حدود المعدل، الصلاحيات، والتأثيرات الجانبية.
6. مثال استدعاء واحد بلغة [اللغة] جاهز للنسخ.
ممنوع تنسخ أسماء حقول مش موجودة، وممنوع تخترع أكواد أخطاء. ولو معلومة ناقصة سيبه مكانها وأشر عليها.`,
  en: `Document this API: [PASTE CODE OR DESCRIBE THE ROUTES].
For each endpoint write:
1. Its purpose in one line.
2. The request: path, method, required headers, and an example body.
3. Successful response: a full JSON example with field explanations.
4. Possible errors: code, meaning, and what the developer should do.
5. Notes: rate limits, permissions, side effects.
6. One ready-to-copy call example in [LANGUAGE].
Do not use field names that are not there, and do not invent error codes. Leave a marked blank where information is missing.`
},
{
  id: "code-migration",
  section: "code",
  title_ar: "خطة ترحيل أو تحديث",
  title_en: "A migration plan",
  desc_ar: "خطوات ترحيل مع نقاط رجوع واضحة.",
  desc_en: "Migration steps with clear rollback points.",
  tags_ar: ["ترحيل", "تحديث", "مخاطر", "خطة"],
  tags_en: ["migration", "upgrade", "risk", "plan"],
  ar: `محتاج أرقّي [المكتبة أو النظام] من [الإصدار] لـ[الإصدار] في مشروع [حجمه].
اعطني خطة ترحيل:
1. ما الذي يتغير فعلياً في المشروع، وما لا يتأثر.
2. الخطوات بالترتيب، وكل خطوة أصغر تغيير قابل للتجربة لوحده.
3. نقطة رجوع (rollback) لكل خطوة، وإزاي أعرف إني محتاج أرجع.
4. الأماكن اللي هتكسر غالباً في كودي، وإزاي ألاقيها بسرعة.
5. اختبارات لازم تعدي قبل وبعد.
6. تقدير الوقت بواقعية، مع ذكر أكبر مجهول.
ممنوع تفترض إن كل حاجة هتشتغل، واذكر إيه اللي لازم أتأكد منه من التوثيق الرسمي قبل ما أبدأ.`,
  en: `I need to migrate [LIBRARY OR SYSTEM] from [VERSION] to [VERSION] in a project of [SIZE].
Give me a migration plan:
1. What actually changes in the project and what is unaffected.
2. Steps in order, each one the smallest independently testable change.
3. A rollback point for each step, and how I know I need it.
4. The places in my code most likely to break, and how to find them fast.
5. Tests that must pass before and after.
6. A realistic time estimate, naming the biggest unknown.
Do not assume everything will work, and state what must be confirmed in the official docs before starting.`
},
{
  id: "code-web-perf",
  section: "code",
  title_ar: "تحسين سرعة صفحة",
  title_en: "Speed up a page",
  desc_ar: "يشخص البطء بالترتيب بدل قائمة نصائح عامة.",
  desc_en: "Diagnoses slowness in order instead of generic tips.",
  tags_ar: ["أداء", "سرعة", "ويب", "تحسين"],
  tags_en: ["performance", "speed", "web", "optimize"],
  ar: `صفحة [الوصف] بطيئة على الموبايل.
البيانات: [أرقام القياس: وقت التحميل، حجم الصفحة، عدد الطلبات، أو تقرير Lighthouse].
اعطني:
1. تفسير الأرقام: إيه اللي فعلاً بيعطّل الصفحة.
2. أسباب مرتبة بالأثر المتوقع، مع دليل من الأرقام.
3. تعديل واحد لكل سبب، ومقدار التحسن المتوقع (تقديري وصريح إنه تقدير).
4. إيه اللي مش مستاهل وقت دلوقتي.
5. ترتيب التنفيذ بحيث كل خطوة تتحسن لوحدها وتتقاس.
ممنوع نصائح عامة زي "اضغط الصور" من غير ما تقول أي صور وبكام. ولو الأرقام مش كفاية قول إيه اللي محتاج أقيسه.`,
  en: `The [DESCRIBE] page is slow on mobile.
Data: [MEASUREMENTS: load time, page size, request count, or a Lighthouse report].
Give me:
1. What the numbers mean: what is actually blocking the page.
2. Causes ranked by expected impact, each with evidence from the numbers.
3. One change per cause, and the expected improvement (stated clearly as an estimate).
4. What is not worth the time right now.
5. An execution order where each step improves on its own and can be measured.
No generic advice like "compress images" without naming which images and by how much. If the data is insufficient, say what to measure.`
},
{
  id: "code-commit-pr",
  section: "code",
  title_ar: "رسالة كوميت ووصف PR",
  title_en: "Commit message and PR description",
  desc_ar: "وصف يخلي المراجع يفهم التغيير من أول قراءة.",
  desc_en: "A description the reviewer understands on first read.",
  tags_ar: ["git", "كوميت", "PR", "مراجعة"],
  tags_en: ["git", "commit", "pull request", "review"],
  ar: `دي التغييرات اللي عملتها:
[الصق ملخص التغييرات أو git diff].
اعطني:
1. رسالة كوميت واحدة بصيغة [type]: وصف قصير في 50 حرف، وجسم في 3 أسطر يقول ليه التغيير اتعمل.
2. عنوان PR يقول النتيجة، مش العملية.
3. وصف PR بالبنية: المشكلة، الحل، اللي اتغير، إزاي تم الاختبار، وما لم يتم تغطيته، ولقطات لو تغيير بصري.
4. ثلاث نقاط للمراجع يبدأ بيها المراجعة.
5. تحذيرات: أي تغيير قد يكسر سلوكاً موجوداً.
اكتب بصيغة مباشرة، وبلاش "تم تحديث الملفات" وأي وصف عام.`,
  en: `These are my changes:
[PASTE CHANGE SUMMARY OR git diff].
Give me:
1. One commit message as [type]: short description within 50 chars, plus a 3-line body explaining why.
2. A PR title stating the outcome, not the activity.
3. A PR description with: problem, solution, what changed, how it was tested, what is not covered, and screenshots if visual.
4. Three pointers for the reviewer to start with.
5. Warnings: any change that could break existing behavior.
Write directly, and avoid "updated files" or any generic description.`
},
{
  id: "code-security-review",
  section: "code",
  title_ar: "فحص أمان سريع",
  title_en: "A quick security pass",
  desc_ar: "أشهر الثغرات في الكود، بأولوية وطريقة إصلاح.",
  desc_en: "The common holes in your code, prioritized with fixes.",
  tags_ar: ["أمان", "ثغرات", "كود", "بيانات"],
  tags_en: ["security", "vulnerabilities", "code", "data"],
  ar: `راجع الكود ده من ناحية الأمان:
[الصق الكود].
افحص بالتحديد:
1. إدخال المستخدم: هل بيتحقق منه قبل الاستخدام؟
2. الاستعلامات: هل ممكن يتغير معناها بمدخل خارجي؟
3. الصلاحيات: هل كل إجراء بيتأكد إن المستخدم مسموح له؟
4. البيانات الحساسة: هل بتظهر في لوج أو رسالة خطأ؟
5. الأسرار: هل فيه مفاتيح في الكود؟
6. الاعتماد على مكتبات: أي نسخة قديمة معروفة بمشكلة.
لكل مشكلة: الخطورة (عالية، متوسطة، منخفضة)، والسبب، والإصلاح المقترح بكود.
لو مفيش مشكلة في نقطة، قول "سليم" وخلاص. ممنوع تخويف من غير دليل.`,
  en: `Review this code for security:
[PASTE CODE].
Check specifically:
1. User input: is it validated before use?
2. Queries: can an external value change their meaning?
3. Permissions: does every action verify the user is allowed?
4. Sensitive data: does it appear in logs or error messages?
5. Secrets: are there keys in the code?
6. Dependencies: any outdated version with a known issue.
For each issue: severity (high, medium, low), the reason, and a suggested fix in code.
If a category is clean, just say "clean". No scare language without evidence.`
},
{
  id: "code-schema",
  section: "code",
  title_ar: "مخطط قاعدة بيانات",
  title_en: "A database schema",
  desc_ar: "جداول وعلاقات وفهارس مع أسباب كل قرار.",
  desc_en: "Tables, relations, and indexes with the reason for each.",
  tags_ar: ["قاعدة بيانات", "مخطط", "جداول", "تصميم"],
  tags_en: ["database", "schema", "tables", "design"],
  ar: `صمّم مخطط قاعدة بيانات لتطبيق [وصف التطبيق]، والاستخدام المتوقع [عدد المستخدمين والعمليات].
المطلوب:
1. الجداول: الأعمدة، الأنواع، والمفتاح الأساسي.
2. العلاقات: واحد لواحد، واحد لكثير، كثير لكثير، وأين يوضع المفتاح الأجنبي.
3. الفهارس المقترحة، وسبب كل فهرس من الاستعلامات المتوقعة.
4. الحقول اللي تتشال أو تتحط في جدول تاني، وليه.
5. كيف نتعامل مع الحذف: حذف فعلي أو تعطيل.
6. الأخطاء الشائعة في تصميم زي ده وإزاي نتجنبها.
في النهاية: 3 أسئلة عن المتطلبات لازم أجاوب عليها قبل التنفيذ، وأي افتراض بنيت عليه.`,
  en: `Design a database schema for a [APP DESCRIPTION] with expected usage of [USER AND OPERATION COUNT].
Deliver:
1. Tables: columns, types, primary keys.
2. Relations: one-to-one, one-to-many, many-to-many, and where the foreign key lives.
3. Suggested indexes, each justified by an expected query.
4. Fields to drop or move to another table, and why.
5. How deletion works: hard delete or soft delete.
6. Common mistakes in this kind of design and how to avoid them.
Finally: three requirements questions I must answer before building, and every assumption you made.`
},
{
  "id": "code-endpoint",
  "section": "code",
  "title_ar": "بناء endpoint كامل",
  "title_en": "Build a complete endpoint",
  "desc_ar": "مسار واحد من التحقق للتخزين للرد، مع كل حالات الخطأ.",
  "desc_en": "One route from validation to storage to response, with every error case.",
  "tags_ar": [
    "API",
    "endpoint",
    "تحقق",
    "أخطاء"
  ],
  "tags_en": [
    "api",
    "endpoint",
    "validation",
    "errors"
  ],
  "ar": "عايز endpoint جديد في [الإطار واللغة]: [METHOD] [PATH]، ووظيفته [الوظيفة].\n1. المدخلات: كل حقل، نوعه، إلزامي ولا لأ، شروطه، ورسالة الخطأ بتاعته.\n2. الصلاحيات: مين يقدر ينفذ، وإيه اللي يرجع لو مش مسموح (401 ولا 403 ولا 404 — واختار الصح وبرر).\n3. الخطوات: تحقق، ثم تحقق من التكرار (idempotency) لو العملية بتعمل تعديل، ثم تنفيذ، ثم رد.\n4. الحالات: نجاح، مدخلات غلط، مش موجود، تعارض، خطأ من الداتابيز، خطأ غير متوقع — مع status code وbody لكل حالة.\n5. الرد: الشكل الثابت (الحقول، الأنواع، الأخطاء)، وهل فيه pagination أو فلترة.\n6. الأداء: أي استعلام هيشتغل، وإيه اللي محتاج index.\n7. الاختبارات: 5 حالات اختبار لازم تتكتب (اسم، مدخل، متوقع).\nالإخراج: الكود كامل + قائمة الحالات + الاختبارات. لو محتاج قرار في نقطة أمنية أو في شكل البيانات، اسألني قبل ما تكتب.",
  "en": "I need a new endpoint in [FRAMEWORK AND LANGUAGE]: [METHOD] [PATH], doing [FUNCTION].\n1. Inputs: every field, its type, required or not, its rules, and its error message.\n2. Permissions: who can call it, and what to return when they cannot (401, 403, or 404: choose and justify).\n3. Steps: validate, then check idempotency if the operation writes, then execute, then respond.\n4. States: success, invalid input, not found, conflict, database error, unexpected error, each with its status code and body.\n5. Response: the fixed shape (fields, types, errors), and whether it needs pagination or filtering.\n6. Performance: which query runs, and what needs an index.\n7. Tests: five test cases that must exist (name, input, expected).\nOutput: the full code, the state list, and the tests. If a security or data-shape decision comes up, ask me before writing."
},
{
  "id": "code-auth",
  "section": "code",
  "title_ar": "مصادقة وصلاحيات",
  "title_en": "Auth and permissions",
  "desc_ar": "تسجيل ودخول وأدوار، بدون ثغرات الأمان الشائعة.",
  "desc_en": "Signup, login, and roles without the usual security holes.",
  "tags_ar": [
    "مصادقة",
    "صلاحيات",
    "أمان",
    "أدوار"
  ],
  "tags_en": [
    "auth",
    "permissions",
    "security",
    "roles"
  ],
  "ar": "عايز أضيف مصادقة لـ[التطبيق]، والمستخدمين أنواع: [الأدوار].\n1. التدفق: تسجيل، تحقق من الإيميل، دخول، نسيان كلمة السر، تغيير كلمة السر، خروج من كل الأجهزة — اشرح كل خطوة ومدة الصلاحية.\n2. التخزين: كلمات السر بتتخزن إزاي (خوارزمية، تكلفة)، والجلسات أو التوكنز (نوع، مدة، تجديد، إلغاء).\n3. الصلاحيات: جدول (الدور / يقرأ إيه / يكتب إيه / يوصل لإيه)، وكل تحقق بيحصل في السيرفر مش في الواجهة.\n4. الثغرات اللي تتقفل: تخمين كلمة السر (rate limit)، إعادة استخدام التوكن، رفع الصلاحية (privilege escalation)، IDOR (حد يفتح بيانات غيره بتغيير ID)، CSRF لو فيه كوكيز.\n5. الرسائل: أي رسالة خطأ في الدخول، وليه مش تقول «الإيميل مش موجود».\n6. الاختبارات الأمنية: 5 محاولات لازم تتنفذ وتفشل.\nالإخراج: التصميم + الكود الأساسي + جدول الصلاحيات + قائمة الفحوص الأمنية قبل النشر.",
  "en": "I want to add authentication to [APP], with these user types: [ROLES].\n1. Flow: signup, email verification, login, password reset, password change, sign out everywhere, with each step's token lifetime explained.\n2. Storage: how passwords are hashed (algorithm, cost), and sessions or tokens (type, lifetime, refresh, revocation).\n3. Permissions: a table (role / can read / can write / can reach), with every check enforced on the server, not the UI.\n4. Holes to close: password guessing (rate limit), token reuse, privilege escalation, IDOR (reaching someone else's data by changing an ID), and CSRF if cookies are used.\n5. Messages: the login error wording, and why it must not say the email does not exist.\n6. Security tests: five attempts that must fail.\nOutput: the design, the core code, the permission table, and a pre-launch security checklist."
},
{
  "id": "code-error-handling",
  "section": "code",
  "title_ar": "معالجة أخطاء منظمة",
  "title_en": "Structured error handling",
  "desc_ar": "أخطاء بتقول إيه حصل وفين، بدل try/catch بتبلع كل حاجة.",
  "desc_en": "Errors that say what broke and where, instead of a catch-all.",
  "tags_ar": [
    "أخطاء",
    "معالجة",
    "لوج",
    "كود"
  ],
  "tags_en": [
    "errors",
    "handling",
    "logging",
    "code"
  ],
  "ar": "راجع معالجة الأخطاء في الكود ده:\n[الصق الكود].\n1. صنّف الأخطاء: خطأ مستخدم (مدخلات غلط)، خطأ متوقع (شبكة، صلاحية، مش موجود)، وخطأ غير متوقع (bug). كل نوع يتعامل معاه إزاي؟\n2. الحدود: فين بالظبط تحط try/catch — على حدود النظام (API، داتابيز، خدمة خارجية)، مش حوالين كل سطر.\n3. الرسالة: إيه اللي المستخدم يشوفه، وإيه اللي يتسجل في اللوج، وإيه اللي مينفعش يظهر للمستخدم أبداً (stack trace، اسم جدول، مسار ملف).\n4. الاسترجاع: أي عملية تعيد المحاولة (retry) وكم مرة، وأي عملية متعملهاش أبداً (دفع، إرسال رسالة).\n5. الشكل: بنية الخطأ الموحدة في الكود (كود خطأ، رسالة، تفاصيل، request id).\n6. الحالات اللي مش متغطية في الكود الحالي، وقولي أهم 3.\nالإخراج: الكود المعدّل + جدول (الحالة / التصنيف / الرسالة للمستخدم / اللوج) + أي مكان لسه بيلغي الأخطاء بصمت.",
  "en": "Review error handling in this code:\n[PASTE CODE].\n1. Classify errors: user error (bad input), expected error (network, permission, not found), and unexpected error (a bug). How does each get handled?\n2. Boundaries: exactly where try/catch goes, at system edges (API, database, external service), not around every line.\n3. Message: what the user sees, what gets logged, and what must never surface (stack trace, table name, file path).\n4. Recovery: which operations retry and how many times, and which must never retry (payments, sending messages).\n5. Shape: the single error structure in code (error code, message, details, request id).\n6. Cases not covered in the current code, with the three most important.\nOutput: the revised code, a table (case / type / user message / log), and anywhere errors are still being swallowed silently."
},
{
  "id": "code-logging",
  "section": "code",
  "title_ar": "لوج مفيد وقت المشكلة",
  "title_en": "Logging that helps during an incident",
  "desc_ar": "لوجات بتجاوب على «إيه اللي حصل» في دقيقة، بدون بيانات حساسة.",
  "desc_en": "Logs that answer what happened in a minute, without leaking data.",
  "tags_ar": [
    "لوج",
    "تشخيص",
    "إنتاج",
    "أمان"
  ],
  "tags_en": [
    "logging",
    "debugging",
    "production",
    "security"
  ],
  "ar": "عايز أحسّن اللوجات في [المشروع/الخدمة] المكتوبة بـ[اللغة/الإطار].\n1. المستويات: إيه اللي يتسجل في debug وinfo وwarn وerror، ومثال من مشروعي لكل مستوى — بدون أي مستوى زيادة.\n2. السياق: كل سطر لوج لازم فيه request id، المستخدم (أو hash)، العملية، والمدة. وقولي إزاي تمرر الـrequest id عبر الكود.\n3. البيانات الحساسة: قائمة الحاجات اللي مينفعش تتسجل أبداً (كلمة سر، توكن، رقم كارت، بيانات شخصية) وإزاي تحجبها قبل ما توصل للوج.\n4. الأحداث المهمة: 5 أحداث لازم يكون لها لوج ثابت (بداية عملية مهمة، نهايتها، فشل خدمة خارجية، رفض صلاحية، بطء غير طبيعي).\n5. التشخيص: إزاي أطلع كل لوجات طلب واحد، وكل أخطاء ساعة معينة.\n6. الحجم: أي لوج في حلقة تكرار لازم يتحدد بـsampling أو مستوى.\nالإخراج: دالة/إعداد اللوج + قائمة الأحداث + قواعد الحجب + مثال لسطر لوج صح وسطر غلط.",
  "en": "I want to improve logging in [PROJECT / SERVICE] written in [LANGUAGE / FRAMEWORK].\n1. Levels: what goes in debug, info, warn, and error, with an example from my project for each, and no extra levels.\n2. Context: every log line carries a request id, the user (or a hash), the operation, and the duration. Show how the request id propagates.\n3. Sensitive data: the list of things that must never be logged (password, token, card number, personal data) and how to redact before it reaches the log.\n4. Key events: five events with a fixed log line (start of a key operation, end of it, external service failure, permission denial, abnormal slowness).\n5. Diagnosis: how to pull all logs for one request, and all errors in one hour.\n6. Volume: any log inside a loop needs sampling or a level limit.\nOutput: the logger setup, the event list, the redaction rules, and one good log line next to a bad one."
},
{
  "id": "code-cron",
  "section": "code",
  "title_ar": "مهمة مجدولة موثوقة",
  "title_en": "A scheduled job that holds up",
  "desc_ar": "job بيشتغل كل فترة، بيتعامل مع الفشل والتشغيل المكرر.",
  "desc_en": "A recurring job that handles failure and double runs.",
  "tags_ar": [
    "cron",
    "جدولة",
    "خلفية",
    "موثوقية"
  ],
  "tags_en": [
    "cron",
    "scheduling",
    "background",
    "reliability"
  ],
  "ar": "عايز مهمة مجدولة تعمل [الوظيفة] كل [الفترة]، والبيانات في [قاعدة البيانات].\n1. الشكل: إزاي تتشغل (cron / queue / scheduler)، وفين تعيش في الكود، وإزاي تتشغل محلياً للتجربة.\n2. التكرار: إيه اللي يحصل لو المهمة اتشغلت مرتين في نفس الوقت — القفل إزاي (row lock، advisory lock، أو unique constraint)، واسم القفل.\n3. الفشل: لو وقفت في النص، إزاي ترجع تكمل من غير ما تكرر شغل؟ ولو فشلت، كام محاولة وبأي تباعد؟\n4. الحجم: لو البيانات كبيرة، إزاي تعالجها على دفعات، وحجم الدفعة، وإيه اللي يمنع timeout.\n5. المراقبة: إيه اللي يتسجل (بداية، نهاية، عدد المعالَج، الفشل)، وإمتى تعتبر المهمة متأخرة (alert).\n6. الاختبار: إزاي أختبر مهمة مجدولة من غير ما أستنى [الفترة].\nالإخراج: الكود + شرح القفل + إعداد المراقبة + قائمة السيناريوهات اللي لازم تتجرب قبل النشر.",
  "en": "I want a scheduled job doing [FUNCTION] every [INTERVAL], with data in [DATABASE].\n1. Shape: how it runs (cron / queue / scheduler), where it lives in the codebase, and how to run it locally.\n2. Overlap: what happens if it runs twice at once: the lock mechanism (row lock, advisory lock, or unique constraint) and its name.\n3. Failure: if it dies mid-run, how does it resume without duplicating work? If it fails, how many retries and at what spacing?\n4. Volume: if the data is large, how to process in batches, the batch size, and what prevents a timeout.\n5. Monitoring: what gets logged (start, end, processed count, failures), and when the job counts as late enough to alert.\n6. Testing: how to test a scheduled job without waiting [INTERVAL].\nOutput: the code, the locking explained, the monitoring setup, and the scenarios to test before deploying."
},
{
  "id": "code-csv-clean",
  "section": "code",
  "title_ar": "تنضيف ملف بيانات بسكربت",
  "title_en": "Clean a data file with a script",
  "desc_ar": "سكربت ياخد ملف فوضوي ويطلّع بيانات نظيفة بقواعد واضحة.",
  "desc_en": "A script that turns a messy file into clean data on clear rules.",
  "tags_ar": [
    "بيانات",
    "CSV",
    "تنظيف",
    "سكربت"
  ],
  "tags_en": [
    "data",
    "csv",
    "cleaning",
    "script"
  ],
  "ar": "عندي ملف [CSV / Excel] فيه [عدد] صف و[عدد] عمود، وفيه مشاكل: [تكرار، مسافات، تواريخ بصيغ مختلفة، أرقام كنص، خلايا فاضية، أعمدة مدمجة].\nاكتب سكربت [Python] ينضفه:\n1. اقرأ الملف وشخّص المشاكل: قولي عدد كل نوع مشكلة قبل التنضيف.\n2. التنضيف: قواعد واضحة لكل نوع — توحيد صيغة التاريخ، تحويل الأرقام، شيل المسافات، توحيد الأسماء (محمد/محمد)، التعامل مع الفاضي (تحذف الصف ولا تكمّل بقيمة).\n3. متحذفش صفوف بالكامل غير لما أقول: اقترح بس، وعلّم على الصفوف المشكوك فيها في عمود منفصل.\n4. المخرجات: ملف نضيف + تقرير بالتغييرات (كام صف اتأثر، وكام صف محتاج مراجعة بشرية).\n5. التشغيل: السكربت يشتغل على أي ملف بنفس الأعمدة، بدون مسارات ثابتة.\nالإخراج: السكربت + التقرير + 3 أسئلة عن قرارات محتاجة مني (زي الصفوف المكررة اللي مش متطابقة).",
  "en": "I have a [CSV / EXCEL] file with [NUMBER] rows and [NUMBER] columns, with these problems: [DUPLICATES, WHITESPACE, MIXED DATE FORMATS, NUMBERS AS TEXT, EMPTY CELLS, MERGED COLUMNS].\nWrite a [Python] script to clean it:\n1. Read the file and diagnose: report the count of each problem before cleaning.\n2. Cleaning: explicit rules per problem type: normalize dates, convert numbers, strip whitespace, unify names (Mohamed / Mohammed), and decide empty cells (drop the row or fill).\n3. Do not drop rows wholesale unless I say so: suggest only, and flag suspicious rows in a separate column.\n4. Output: a clean file plus a change report (how many rows affected, how many need a human look).\n5. Reuse: the script runs on any file with the same columns, with no hardcoded paths.\nOutput: the script, the report, and three questions about decisions I need to make (like near-duplicate rows that do not match exactly)."
},
{
  "id": "code-cli",
  "section": "code",
  "title_ar": "أداة سطر أوامر صغيرة",
  "title_en": "A small command-line tool",
  "desc_ar": "أداة بتعمل مهمة واحدة، بأوامر ورسائل خطأ واضحة.",
  "desc_en": "A tool that does one job, with clear flags and error output.",
  "tags_ar": [
    "CLI",
    "أدوات",
    "سكربت",
    "طرفية"
  ],
  "tags_en": [
    "cli",
    "tools",
    "script",
    "terminal"
  ],
  "ar": "اكتب أداة سطر أوامر بـ[اللغة] تعمل [الوظيفة].\n1. الاستخدام: الشكل النهائي للأمر، مثال واحد جاهز للنسخ، وقائمة كل الـflags مع الافتراضيات.\n2. المدخلات: من arguments أو stdin أو ملف، والتحقق منها قبل أي شغل.\n3. الخرج: الناتج الأساسي يطلع في stdout عشان يتحوّل لملف أو pipe، والرسائل والتقدم في stderr.\n4. أكواد الخروج: 0 للنجاح، 1 لخطأ عام، 2 لاستخدام غلط — وقولي إمتى ترجع كل واحد.\n5. --help و--version، ومثال في الـhelp يشتغل زي ما هو.\n6. الحالات: ملف مش موجود، صلاحية مرفوضة، مدخل كبير، انقطاع في النص — رسالة واضحة لكل واحدة بدون stack trace.\n7. الأمان: أي مدخل بيتنفذ أو يتحول لمسار لازم يتحقق (path traversal، shell injection).\nالإخراج: الكود كامل + مثال تشغيل + طريقة التوزيع (ملف واحد تنفيذي أو حزمة).",
  "en": "Write a [LANGUAGE] command-line tool that does [FUNCTION].\n1. Usage: the final command shape, one copy-ready example, and every flag with its default.\n2. Input: from arguments, stdin, or a file, validated before any work starts.\n3. Output: the main result to stdout so it can be piped or saved, progress and messages to stderr.\n4. Exit codes: 0 success, 1 general error, 2 bad usage, and when each applies.\n5. --help and --version, with an example in help that works as written.\n6. Cases: missing file, permission denied, huge input, interrupted stream, each with a clear message and no stack trace.\n7. Safety: any input used in an execution or a path must be validated (path traversal, shell injection).\nOutput: the full code, an example run, and how to distribute it (one executable or a package)."
},
{
  "id": "code-docker",
  "section": "code",
  "title_ar": "Dockerfile للإنتاج",
  "title_en": "A production Dockerfile",
  "desc_ar": "صورة صغيرة وآمنة بتبني بسرعة، مش صورة 2 جيجا.",
  "desc_en": "A small, safe image that builds fast, not a 2 GB one.",
  "tags_ar": [
    "Docker",
    "نشر",
    "إنتاج",
    "حجم"
  ],
  "tags_en": [
    "docker",
    "deploy",
    "production",
    "image size"
  ],
  "ar": "عايز Dockerfile وdocker-compose لمشروع [النوع: Node / Python / Go]، والتشغيل في [بيئة: VPS / سحابة / محلي].\n1. الصورة الأساسية: اختار نسخة محددة (tag مش latest)، وقولي إيه اللي يخليها أصغر وأأمن.\n2. الطبقات: رتب الأوامر عشان الكاش يشتغل (نسخ ملفات الاعتماديات الأول، بعدين الكود)، وقولي إيه اللي هيتبني تاني مع كل تغيير.\n3. المستخدم: التشغيل بمستخدم غير root، وإيه اللي لازم يتغير في الملكية.\n4. متعدد المراحل (multi-stage) لو اللغة بتترجم: مرحلة البناء ومرحلة التشغيل، وإيه اللي يتنقل بينهم.\n5. الأسرار: مفيش أي مفتاح في الصورة أو في تاريخها — إزاي تمررها (env، ملف مقروء من الخارج، secret manager).\n6. الصحة: healthcheck، إشارات الإيقاف (SIGTERM)، وكام ثانية قبل القتل.\n7. compose: الخدمات، الشبكة، التخزين الدائم، وإعادة التشغيل.\nالإخراج: الملفات + أوامر البناء والتشغيل + قائمة الحاجات اللي لازم تتأكد منها قبل الإنتاج (الحجم النهائي، scan للثغرات، اللوجز).",
  "en": "I need a Dockerfile and docker-compose for a [NODE / PYTHON / GO] project, running on [VPS / CLOUD / LOCAL].\n1. Base image: pick a pinned tag (not latest), and say what makes it smaller and safer.\n2. Layers: order commands so the cache works (dependency files first, code after), and say what rebuilds on each change.\n3. User: run as non-root, and what ownership has to change.\n4. Multi-stage if the language compiles: a build stage and a runtime stage, and what moves between them.\n5. Secrets: no key in the image or its history; how to pass them instead (env, mounted file, secret manager).\n6. Health: a healthcheck, SIGTERM handling, and the grace period before kill.\n7. Compose: services, network, persistent volumes, and restart policy.\nOutput: the files, the build and run commands, and the pre-production checks (final image size, vulnerability scan, logs)."
},
{
  "id": "code-ci",
  "section": "code",
  "title_ar": "خط CI بيمنع الأخطاء",
  "title_en": "A CI pipeline that catches mistakes",
  "desc_ar": "فحوص سريعة أول، وبطيئة بعدين، ووضوح في سبب الفشل.",
  "desc_en": "Fast checks first, slow ones later, and a clear reason when it fails.",
  "tags_ar": [
    "CI",
    "GitHub Actions",
    "اختبارات",
    "نشر"
  ],
  "tags_en": [
    "ci",
    "github actions",
    "tests",
    "deploy"
  ],
  "ar": "اعمل خط CI لريبو [النوع] على [GitHub Actions]، والفرع الأساسي main، والنشر بيحصل على [الاستضافة].\n1. المراحل بالترتيب: فحص الصيغة (lint) وتنسيق الكود أول، بعدين الاختبارات، بعدين البناء، وبعدين النشر — وكل مرحلة بتوقف اللي بعدها.\n2. السرعة: الفحوص السريعة في أول 2 دقيقة، والاختبارات البطيئة في job منفصل، واستخدام الكاش للاعتماديات.\n3. الشروط: إمتى يشتغل (pull request / push على main / يدوي)، وإيه اللي مينفعش ينشر من فرع مش main.\n4. الأسرار: إزاي تتخزن (secrets)، ومين يقدر يشوفها، وإنها متطبعش في اللوج.\n5. الفشل: رسالة واضحة لكل فشل، وأي خطوة تحفظ المخرجات (تقرير الاختبار، screenshot) عشان أشوفها.\n6. الحماية: تشغيل على PR من fork بدون أسرار، ومنع force push على main.\nالإخراج: ملف الـworkflow كامل + شرح كل خطوة + قائمة الأشياء اللي محتاجة إعداد في الريبو (branch protection، secrets، environments).",
  "en": "Build a CI pipeline for a [TYPE] repo on [GITHUB ACTIONS], default branch main, deploying to [HOST].\n1. Stages in order: lint and format first, then tests, then build, then deploy, with each stage blocking the next.\n2. Speed: fast checks in the first two minutes, slow tests in a separate job, and dependency caching.\n3. Triggers: when it runs (pull request / push to main / manual), and nothing deploys from a branch other than main.\n4. Secrets: how they are stored, who can see them, and that they never print in logs.\n5. Failure: a clear reason per failure, and any step that keeps artifacts (test report, screenshot) so I can look.\n6. Hardening: run on fork PRs without secrets, and block force pushes to main.\nOutput: the full workflow file, each step explained, and the repo settings it needs (branch protection, secrets, environments)."
},
{
  "id": "code-slow-query",
  "section": "code",
  "title_ar": "استعلام بطيء وبطيء ليه",
  "title_en": "Why this query is slow",
  "desc_ar": "يقرأ خطة التنفيذ ويقول السبب والفهرس المطلوب.",
  "desc_en": "Reads the plan, names the cause, and gives the index.",
  "tags_ar": [
    "SQL",
    "أداء",
    "فهرس",
    "استعلام"
  ],
  "tags_en": [
    "sql",
    "performance",
    "index",
    "query"
  ],
  "ar": "الاستعلام ده بياخد [الوقت] وبيرجع [عدد] صف، والجداول: [الأسماء وعدد الصفوف].\nالاستعلام:\n[الصق الاستعلام].\nخطة التنفيذ:\n[الصق EXPLAIN ANALYZE].\n1. اقرأ الخطة: فين الـseq scan، وفين الـsort اللي بياكل الوقت، وفين التقدير غلط عن الواقع (estimated vs actual rows).\n2. السبب الحقيقي: هل المشكلة في غياب فهرس، فهرس مش مناسب، شرط بيمنع استخدام الفهرس (دالة على العمود، LIKE بنسبة كبيرة، نوع بيانات مختلف)، ولا join بدون مفتاح؟\n3. الإصلاح: اقترح التعديلات بالترتيب من الأرخص للأغلى: تعديل الاستعلام، ثم إضافة فهرس (مع تعريفه بالظبط وترتيب الأعمدة)، ثم تغيير الشكل (materialized view، تقسيم، تخزين مسبق).\n4. التكلفة: إيه اللي الفهرس الجديد هيبطّئه (الكتابة، الحجم)، وقولي لو مش مستاهل.\n5. النتيجة المتوقعة: تقدير الوقت بعد الإصلاح، وإزاي نقيسه.\nالإخراج: الشرح + الاستعلام المعدّل + تعريف الفهرس + طريقة القياس قبل وبعد.",
  "en": "This query takes [TIME] and returns [NUMBER] rows. Tables: [NAMES AND ROW COUNTS].\nQuery:\n[PASTE QUERY].\nPlan:\n[PASTE EXPLAIN ANALYZE].\n1. Read the plan: where the seq scan is, where the expensive sort is, and where the estimate is far from reality (estimated versus actual rows).\n2. The real cause: missing index, wrong index, a condition that blocks the index (a function on the column, a leading-wildcard LIKE, a type mismatch), or a join without a key.\n3. Fixes: propose changes from cheapest to most expensive: rewrite the query, add an index (with the exact definition and column order), then reshape (materialized view, partitioning, precomputation).\n4. Cost: what the new index slows down (writes, size), and whether it is worth it.\n5. Expected result: the estimated time after the fix, and how to measure it.\nOutput: the explanation, the rewritten query, the index definition, and the before-and-after measurement method."
},
{
  "id": "code-types",
  "section": "code",
  "title_ar": "أنواع TypeScript من بيانات حقيقية",
  "title_en": "TypeScript types from real data",
  "desc_ar": "أنواع بتطابق اللي بيرجع فعلاً، مش اللي المفروض يرجع.",
  "desc_en": "Types that match what actually comes back, not what should.",
  "tags_ar": [
    "TypeScript",
    "أنواع",
    "API",
    "بيانات"
  ],
  "tags_en": [
    "typescript",
    "types",
    "api",
    "data"
  ],
  "ar": "ده شكل البيانات اللي بترجع من [API / ملف / داتابيز]:\n[الصق JSON أو عينة].\nاكتب أنواع TypeScript ليها:\n1. اشتغل من البيانات الحقيقية: الحقول اللي بتظهر وبس، والحقول اللي ساعات بتغيب تتحول لاختيارية.\n2. الحقول اللي ممكن تكون null أو أنواع مختلفة في نفس الحقل (رقم ولا نص) — علّمها بوضوح وقولي إزاي أتعامل معاها في الكود.\n3. الأنواع المتداخلة: اكتب interface لكل كائن متكرر، واستخدم union للنوع اللي له أشكال مختلفة (زي status).\n4. الحقول النصية المحدودة: استخدم union من القيم المسموحة بدل string لو القيم معروفة.\n5. التحقق وقت التشغيل: اقترح schema (zod مثلاً) تطابق الأنواع دي، وقولي إزاي تتأكد إن الـAPI ما اتغيرش.\n6. أنواع مشتقة: Omit/Pick للـrequests، وأنواع النماذج (forms) من نفس المصدر.\nالإخراج: ملف الأنواع + schema التحقق + 3 تحذيرات عن حقول لازم تراقبها.",
  "en": "Here is the shape of data returned from [API / FILE / DATABASE]:\n[PASTE JSON OR SAMPLE].\nWrite TypeScript types for it:\n1. Work from the real data: only fields that appear, and fields that sometimes vanish become optional.\n2. Fields that can be null, or hold different types in the same key (number or string): mark them clearly and say how to handle them in code.\n3. Nested types: an interface per repeated object, and a union for a field with distinct shapes (like status).\n4. Closed string fields: use a union of allowed values instead of string where the values are known.\n5. Runtime validation: a schema (zod for example) matching these types, and how to detect when the API changes.\n6. Derived types: Omit/Pick for requests, and form types from the same source.\nOutput: the types file, the validation schema, and three warnings about fields to watch."
},
{
  "id": "code-webhook",
  "section": "code",
  "title_ar": "استقبال webhook بأمان",
  "title_en": "Receive a webhook safely",
  "desc_ar": "تحقق من التوقيع، ومنع التكرار، ومعالجة التأخير.",
  "desc_en": "Verify the signature, stop duplicates, survive delays.",
  "tags_ar": [
    "webhook",
    "تكامل",
    "أمان",
    "موثوقية"
  ],
  "tags_en": [
    "webhook",
    "integration",
    "security",
    "reliability"
  ],
  "ar": "عايز أستقبل webhook من [الخدمة: دفع / واتساب / شحن] في [الإطار].\n1. التحقق: التوقيع بيتحقق إزاي بالظبط (header، الخوارزمية، النص اللي بيتحسب عليه، المقارنة الآمنة)، وإيه اللي يرجع لو التوقيع غلط.\n2. السرعة: الرد بـ200 فوراً وبعدين المعالجة في الخلفية — إيه اللي يتخزن قبل الرد، وإيه اللي يحصل لو الخدمة أعادت الإرسال.\n3. التكرار: كل webhook ممكن يوصل أكتر من مرة — المفتاح الفريد إزاي (event id)، ومتى نتجاهل الحدث المكرر.\n4. الترتيب: لو الأحداث وصلت مش بالترتيب، إزاي نتعامل (نسجل وقت الحدث من الخدمة مش وقت الاستقبال، ونرفض القديم).\n5. الفشل: لو المعالجة فشلت، إزاي نعيدها (queue + retry) وكام مرة.\n6. الأمان: قائمة IPs لو متاحة، وحد لحجم الطلب، ومنع إن الـendpoint يبقى عام بدون تحقق.\n7. الاختبار: إزاي أبعت حدث تجريبي بتوقيع صح من غير الإنتاج.\nالإخراج: الكود + قائمة الفحوص + سيناريوهات الاختبار.",
  "en": "I need to receive a webhook from [SERVICE: PAYMENT / WHATSAPP / SHIPPING] in [FRAMEWORK].\n1. Verification: exactly how the signature is checked (header, algorithm, the string it is computed over, constant-time compare), and what to return when it fails.\n2. Speed: return 200 immediately and process in the background; what is stored before responding, and what happens if the service resends.\n3. Duplicates: every webhook can arrive more than once; the unique key (event id), and when to ignore a repeat.\n4. Ordering: if events arrive out of order, how to handle it (store the event's own timestamp, not the arrival time, and reject stale ones).\n5. Failure: if processing fails, how to retry (queue plus retry) and how many times.\n6. Security: an IP allowlist where available, a size limit on the request, and never leaving the endpoint public without verification.\n7. Testing: how to send a signed test event without touching production.\nOutput: the code, the checklist, and the test scenarios."
}
);

/* دفعة تانية: 8 برومبتات */
window.PROMPTS.push(
{
  "id": "code-api-versioning",
  "section": "code",
  "title_ar": "نسخ الواجهة البرمجية",
  "title_en": "Versioning an API",
  "desc_ar": "برومبت يخطط نسخ الـAPI من غير ما تكسر عملاءك القدام.",
  "desc_en": "Plans API versions without breaking existing clients.",
  "tags_ar": ["API", "نسخ", "توافق", "باك اند"],
  "tags_en": ["api", "versioning", "compatibility", "backend"],
  "ar": `عندي API مستخدمة من [عدد] عميل، ومحتاج أضيف تغييرات كاسرة.
اعملي خطة نسخ:
1. استراتيجية النسخ: في المسار (/v2) ولا في الهيدر، وإيه أنسب لحالتي.
2. إيه اللي يعتبر تغيير كاسر وإيه اللي آمن (إضافة حقل، تغيير نوع، حذف).
3. فترة الانتقال: إزاي النسختين تشتغلوا مع بعض، وقد إيه.
4. إزاي أعرف مين لسه على النسخة القديمة.
5. خطة إبلاغ العملاء: إيميل، توثيق، وجدول زمني.
6. إمتى أقفل النسخة القديمة، وإيه اللي يحصل لو حد لسه بيستخدمها.
ممنوع: نسخ من غير تاريخ إغلاق، أو تغيير في صمت.`,
  "en": `My API is used by [NUMBER] clients and I need to ship breaking changes.
Give me a versioning plan:
1. Versioning strategy: path (/v2) or header, and which fits my case.
2. What counts as a breaking change and what's safe (adding a field, changing a type, removing one).
3. The transition window: how both versions coexist, and for how long.
4. How to know who is still on the old version.
5. A client communication plan: email, docs, and timeline.
6. When to shut the old version down, and what happens if someone still calls it.
Forbidden: a version with no shutdown date, or silent changes.`
},
{
  "id": "code-pagination",
  "section": "code",
  "title_ar": "ترقيم صفحات API",
  "title_en": "API pagination",
  "desc_ar": "برومبت يختار طريقة الترقيم المناسبة ويكتبها صح.",
  "desc_en": "Picks the right pagination approach and implements it correctly.",
  "tags_ar": ["API", "ترقيم", "أداء", "باك اند"],
  "tags_en": ["api", "pagination", "performance", "backend"],
  "ar": `عندي endpoint بيرجع [نوع البيانات] وحجمها [العدد] صف، ومحتاج ترقيم صفحات.
قوللي:
1. الأنسب لحالتي: offset/limit ولا cursor، وليه.
2. شكل الـresponse: البيانات + معلومات الترقيم (next، total، has_more).
3. إزاي تتعامل مع الإضافة والحذف أثناء التصفح.
4. الحد الأقصى المسموح في الصفحة وإزاي تفرضه.
5. الترتيب الافتراضي وأهمية إنه يبقى ثابت.
6. مثال كود كامل للـendpoint + مثال استدعاء.
ممنوع: ترقيم بيرجع بيانات مكررة أو ناقصة، أو استعلام بيرجع كل الصفوف في الأول.`,
  "en": `I have an endpoint returning [DATA TYPE] at about [NUMBER] rows, and I need pagination.
Tell me:
1. The right fit: offset/limit or cursor, and why.
2. The response shape: data plus pagination info (next, total, has_more).
3. How to handle inserts and deletes while someone pages.
4. The maximum page size and how to enforce it.
5. The default sort and why it must be stable.
6. A complete code example for the endpoint plus a sample call.
Forbidden: pagination that returns duplicates or gaps, or a first query that loads every row.`
},
{
  "id": "code-file-upload",
  "section": "code",
  "title_ar": "رفع ملفات بأمان",
  "title_en": "Safe file uploads",
  "desc_ar": "برومبت يجهّز مسار رفع ملفات محمي من الأخطاء والاستغلال.",
  "desc_en": "Sets up an upload path protected from abuse and mistakes.",
  "tags_ar": ["رفع ملفات", "أمان", "تخزين", "باك اند"],
  "tags_en": ["upload", "security", "storage", "backend"],
  "ar": `عايز أضيف رفع ملفات (صور وPDF) في [التطبيق]، والحد الأقصى [الحجم].
اعملي خطة تنفيذ:
1. التحقق من الملف: النوع الحقيقي (مش الامتداد)، الحجم، والأبعاد للصور.
2. إزاي تخزّن: اسم عشوائي، مسار منفصل، وممنوع تنفيذ أي ملف.
3. الأمان: منع الـSVG الخطير، فحص المحتوى، وحدود المعدل.
4. الرفع على أجزاء للملفات الكبيرة (لو محتاج).
5. تنضيف الملفات القديمة واليتيمة.
6. كود مثال للـendpoint + طريقة العرض بعد الرفع.
ممنوع: الاعتماد على امتداد الملف، أو تخزينه باسم المستخدم، أو تقديم الملف من نفس الدومين بدون حماية.`,
  "en": `I want to add file uploads (images and PDFs) to [APP], with a max of [SIZE].
Give me an implementation plan:
1. File validation: the real type (not the extension), size, and image dimensions.
2. Storage: random names, separate path, and never execute uploaded files.
3. Security: block risky SVGs, scan content, rate limits.
4. Chunked upload for large files if needed.
5. Cleaning up old and orphaned files.
6. Example code for the endpoint plus how to serve the file afterwards.
Forbidden: trusting the file extension, storing under the user's name, or serving files from the main domain unprotected.`
},
{
  "id": "code-cache-strategy",
  "section": "code",
  "title_ar": "استراتيجية كاش",
  "title_en": "Caching strategy",
  "desc_ar": "برومبت يحدد إيه اللي يتكاش وقد إيه وإزاي يتحدث.",
  "desc_en": "Decides what to cache, for how long, and how it refreshes.",
  "tags_ar": ["كاش", "أداء", "باك اند", "بنية"],
  "tags_en": ["cache", "performance", "backend", "architecture"],
  "ar": `عندي تطبيق [الوصف] وصفحاته بطيئة، وعايز استراتيجية كاش.
اعملي:
1. إيه اللي يتكاش: صفحات، استعلامات، ملفات، ردود API — وكل واحد قد إيه.
2. مكان الكاش: متصفح، CDN، سيرفر، ولا قاعدة بيانات، وليه.
3. مفاتيح الكاش: إزاي تسميها عشان ما تتداخلش.
4. إبطال الكاش: إمتى يتمسح، وإزاي تعرف إنه قديم.
5. حالات الحافة: مستخدم مسجل دخول، بيانات متغيرة بسرعة، وأخطاء.
6. إزاي تقيس الفرق قبل وبعد.
ممنوع: كاش لبيانات خاصة بدون فصل، أو TTL طويل لبيانات بتتغير كتير.`,
  "en": `My app is [DESCRIPTION] and its pages are slow. I want a caching strategy.
Give me:
1. What to cache: pages, queries, assets, API responses, and for how long each.
2. Where: browser, CDN, server, or database, and why.
3. Cache keys: how to name them so they never collide.
4. Invalidation: when to clear and how to spot stale data.
5. Edge cases: logged-in users, fast-changing data, and errors.
6. How to measure the difference before and after.
Forbidden: caching private data without isolation, or long TTLs on data that changes often.`
},
{
  "id": "code-rate-limit",
  "section": "code",
  "title_ar": "تحديد معدل الطلبات",
  "title_en": "Rate limiting",
  "desc_ar": "برومبت يحدد حدود الطلبات بحيث تحمي الخدمة بدون ما تضايق المستخدمين.",
  "desc_en": "Sets request limits that protect the service without annoying real users.",
  "tags_ar": ["أمان", "API", "حماية", "باك اند"],
  "tags_en": ["security", "api", "protection", "backend"],
  "ar": `عايز أضيف rate limiting على [الخدمة/الـendpoints].
اعملي خطة:
1. الحدود المناسبة لكل نوع: تسجيل دخول، بحث، رفع، API عام.
2. المفتاح: IP ولا مستخدم ولا API key، وإيه مشاكل كل واحد.
3. الخوارزمية: fixed window ولا sliding ولا token bucket، وليه.
4. الرد عند التجاوز: كود الحالة، الهيدرز، ومدة الانتظار.
5. إزاي تتجنب تعطيل مستخدمين حقيقيين ورا نفس الـIP (شركة، موبايل).
6. المراقبة: إزاي أعرف إن الحدود ظالمة أو ضعيفة.
7. كود مثال.
ممنوع: حدود واحدة لكل حاجة، أو منع دائم بدون تنبيه.`,
  "en": `I want to add rate limiting to [SERVICE / ENDPOINTS].
Give me a plan:
1. Limits per type: sign-in, search, upload, public API.
2. The key: IP, user, or API key, and the problem with each.
3. The algorithm: fixed window, sliding window, or token bucket, and why.
4. The response on limit: status code, headers, retry timing.
5. How to avoid blocking real users behind one IP (an office, mobile networks).
6. Monitoring: how to know the limits are too tight or too loose.
7. Example code.
Forbidden: one limit for everything, or permanent bans with no warning.`
},
{
  "id": "code-search-feature",
  "section": "code",
  "title_ar": "بحث داخل التطبيق",
  "title_en": "Search inside the app",
  "desc_ar": "برومبت يبني بحث بيرجّع نتايج مفيدة مش مطابقة حرفية.",
  "desc_en": "Builds search that returns useful results, not just literal matches.",
  "tags_ar": ["بحث", "ميزة", "قاعدة بيانات", "باك اند"],
  "tags_en": ["search", "feature", "database", "backend"],
  "ar": `عايز أضيف بحث في [التطبيق] على [نوع البيانات: منتجات / مقالات / عملاء].
اعملي خطة تنفيذ:
1. الحقول اللي تتفرز وتترتب بأهمية (اسم، وصف، وسوم).
2. التعامل مع الأخطاء الإملائية والكلمات القريبة.
3. الترتيب: إزاي تحسب الأهمية (تطابق الاسم أهم من الوصف).
4. الفلترة والتقسيم لصفحات.
5. الأداء: فهرس مناسب، ومتى تحتاج محرك بحث خارجي.
6. تحسين النتايج الفاضية: اقتراحات بديلة.
7. كود مثال للاستعلام + شكل الـAPI.
ممنوع: بحث بيرجّع كل حاجة لما مفيش تطابق، أو حساسية لحالة الأحرف.`,
  "en": `I want to add search to [APP] over [DATA TYPE: products / articles / customers].
Give me an implementation plan:
1. Fields to search and their weight (name, description, tags).
2. Handling typos and near matches.
3. Ranking: how to score (a name match outranks a description match).
4. Filtering and paging.
5. Performance: the right index, and when you need an external search engine.
6. Improving empty results with alternatives.
7. Example query code plus the API shape.
Forbidden: search that returns everything when nothing matches, or case-sensitive matching.`
},
{
  "id": "code-i18n",
  "section": "code",
  "title_ar": "دعم لغتين واتجاهين",
  "title_en": "Two languages and text directions",
  "desc_ar": "برومبت يجهّز التطبيق لعربي وإنجليزي بدون فوضى في التنسيق.",
  "desc_en": "Prepares an app for Arabic and English without layout chaos.",
  "tags_ar": ["ترجمة", "RTL", "واجهة", "تطبيق"],
  "tags_en": ["i18n", "rtl", "ui", "app"],
  "ar": `عندي تطبيق [الوصف] عربي بس، وعايز أضيف إنجليزي.
اعملي خطة:
1. هيكل الترجمة: ملفات لكل لغة، مفاتيح واضحة، وإزاي تتعامل مع الجمع والتذكير.
2. الاتجاه: إزاي تقلب الواجهة من RTL لـLTR بدون ما تتكسر (خصائص منطقية في CSS).
3. الأرقام والتواريخ والعملات: إزاي تتعرض في كل لغة.
4. النصوص المتغيرة: أسماء، أزرار، رسائل خطأ، ومحتوى المستخدم.
5. الصور والأيقونات اللي فيها اتجاه.
6. إزاي تختبر إن مفيش نص ناقص أو مقطوع.
7. إزاي تضيف لغة تالتة بعد كده من غير شغل كبير.
ممنوع: ترجمة حرفية، أو نص مكتوب في الكود بدل ملف الترجمة.`,
  "en": `My app is [DESCRIPTION] and Arabic-only, and I want to add English.
Give me a plan:
1. Translation structure: one file per language, clear keys, and how to handle plurals and gender.
2. Direction: flipping the UI between RTL and LTR without breakage (logical CSS properties).
3. Numbers, dates and currency: how each displays per language.
4. Dynamic text: names, buttons, error messages, and user content.
5. Directional images and icons.
6. How to test that nothing is missing or clipped.
7. How to add a third language later without heavy work.
Forbidden: literal translation, or strings hardcoded in code instead of the translation file.`
},
{
  "id": "code-feature-flag",
  "section": "code",
  "title_ar": "تشغيل ميزة تدريجيًا",
  "title_en": "Rolling out a feature gradually",
  "desc_ar": "برومبت يخطط إطلاق ميزة على مراحل مع إمكانية رجوع سريع.",
  "desc_en": "Plans a staged feature rollout with a fast way back.",
  "tags_ar": ["إطلاق", "ميزات", "نشر", "هندسة"],
  "tags_en": ["launch", "features", "deploy", "engineering"],
  "ar": `عايز أطلق ميزة [اسم الميزة] في تطبيق [الوصف] بشكل تدريجي.
اعملي خطة:
1. شكل الـfeature flag: مفتاح واحد ولا أكتر، ومين يتحكم فيه.
2. المراحل: داخلي، 5%، 25%، 100% — والمعايير اللي تخليني أعدي كل مرحلة.
3. المقاييس اللي أراقبها أثناء الإطلاق (أخطاء، أداء، سلوك المستخدم).
4. إزاي أعمل rollback في أقل من دقيقة.
5. إزاي أتعامل مع البيانات لو الميزة كتبت حاجات جديدة.
6. إمتى أشيل الـflag من الكود بعد الاستقرار.
7. كود مثال للـflag + خطة المراقبة.
ممنوع: إطلاق لكل المستخدمين مرة واحدة، أو flag بيفضل في الكود سنين.`,
  "en": `I want to launch [FEATURE] in [APP] gradually.
Give me a plan:
1. The feature flag shape: one key or several, and who controls it.
2. Stages: internal, 5%, 25%, 100%, and the criteria to pass each stage.
3. The metrics to watch during rollout (errors, performance, user behavior).
4. How to roll back in under a minute.
5. How to handle data if the feature writes new records.
6. When to remove the flag once it's stable.
7. Example flag code plus the monitoring plan.
Forbidden: launching to everyone at once, or a flag that lives in the code for years.`
}
);

/* دفعة تالتة: 4 برومبتات */
window.PROMPTS.push(
{
  "id": "code-log-analysis",
  "section": "code",
  "title_ar": "تحليل ملف لوج",
  "title_en": "Analyzing a log file",
  "desc_ar": "برومبت يحوّل آلاف السطور لتقرير أخطاء مرتب بالأهمية.",
  "desc_en": "Turns thousands of lines into an error report ranked by importance.",
  "tags_ar": [
    "لوج",
    "أخطاء",
    "تحليل",
    "تصحيح"
  ],
  "tags_en": [
    "logs",
    "errors",
    "analysis",
    "debugging"
  ],
  "ar": "عندي لوج [عدد] سطر من [النظام].\nحلّله:\n1. أهم 5 أخطاء متكررة بعددها.\n2. تسلسل زمني لأول ظهور لكل خطأ.\n3. الأخطاء اللي بتحصل مع بعض (ارتباط).\n4. إيه اللي يبان عرض (symptom) وإيه اللي يبان سبب.\n5. 3 فرضيات للسبب الجذري مع إزاي أتحقق من كل واحدة.\n6. إيه اللي أدور عليه بعد كده في اللوج.\nممنوع: تخمين سبب بدون دليل من اللوج.\nاللوج: [الصق].",
  "en": "I have a [NUMBER]-line log from [SYSTEM].\nAnalyze it:\n1. The five most frequent errors with counts.\n2. A timeline of first appearance per error.\n3. Errors that occur together (correlation).\n4. Which look like symptoms and which like causes.\n5. Three root-cause hypotheses and how to verify each.\n6. What to search for next in the log.\nForbidden: guessing a cause without evidence in the log.\nLog: [PASTE]."
},
{
  "id": "code-error-format",
  "section": "code",
  "title_ar": "شكل موحد لأخطاء الـAPI",
  "title_en": "A consistent API error format",
  "desc_ar": "شكل واحد للأخطاء يخلي الفرونت يتعامل معاها بسهولة.",
  "desc_en": "One error shape so the frontend handles them predictably.",
  "tags_ar": [
    "API",
    "أخطاء",
    "توثيق",
    "باك إند"
  ],
  "tags_en": [
    "api",
    "errors",
    "docs",
    "backend"
  ],
  "ar": "عايز شكل موحد لأخطاء الـAPI عندي.\nاقترح:\n1. حقول الرد (code، message، field، details، request_id).\n2. أكواد HTTP لكل حالة.\n3. مثال رد لخطأ تحقق، وخطأ صلاحية، وخطأ سيرفر.\n4. رسالة للمستخدم مقابل رسالة للمطوّر.\n5. إزاي تمرر request_id للتتبع.\n6. إيه اللي مايتحطش في رسالة الخطأ (بيانات حساسة).\nممنوع: رسائل عامة زي «حدث خطأ».",
  "en": "I want one error format for my API.\nPropose:\n1. Response fields (code, message, field, details, request_id).\n2. The HTTP code for each case.\n3. Example responses for validation, permission and server errors.\n4. The user-facing message versus the developer message.\n5. How to pass a request_id for tracing.\n6. What must never appear in an error (sensitive data).\nForbidden: generic messages like \"something went wrong\"."
},
{
  "id": "code-db-index",
  "section": "code",
  "title_ar": "فهارس قاعدة البيانات",
  "title_en": "Database indexes",
  "desc_ar": "اختيار الفهارس المناسبة للاستعلامات البطيئة بدون تكرار.",
  "desc_en": "Picks the right indexes for slow queries without duplicating them.",
  "tags_ar": [
    "قواعد بيانات",
    "فهارس",
    "أداء",
    "SQL"
  ],
  "tags_en": [
    "database",
    "indexes",
    "performance",
    "sql"
  ],
  "ar": "عندي استعلامات بطيئة على جدول [الوصف] بحجم [عدد] صف.\nالاستعلامات: [الصق].\nاعملي:\n1. الفهارس المقترحة بالترتيب الصح للأعمدة وسبب الترتيب.\n2. الفهارس المركبة المناسبة.\n3. فهارس مش هتفيد وهتزود تكلفة الكتابة.\n4. إزاي أتحقق من التحسن (خطة التنفيذ، زمن الاستعلام).\n5. تكلفة الفهرسة على الإدخال والتحديث.\n6. متى أفكر في حل تاني غير الفهرس.\nممنوع: اقتراح فهرس لكل عمود.",
  "en": "I have slow queries on a [DESCRIPTION] table with [NUMBER] rows.\nQueries: [PASTE].\nGive me:\n1. Suggested indexes with the correct column order and why.\n2. Which composite indexes fit.\n3. Indexes that won't help and just slow writes.\n4. How to verify the gain (execution plan, query time).\n5. The indexing cost on inserts and updates.\n6. When to look beyond indexing.\nForbidden: indexing every column."
},
{
  "id": "code-env-config",
  "section": "code",
  "title_ar": "إدارة إعدادات البيئة",
  "title_en": "Managing environment config",
  "desc_ar": "تنظيم الإعدادات والأسرار بين البيئات بدون تسريب.",
  "desc_en": "Organizes settings and secrets across environments without leaks.",
  "tags_ar": [
    "إعدادات",
    "أسرار",
    "بيئة",
    "نشر"
  ],
  "tags_en": [
    "config",
    "secrets",
    "environment",
    "deploy"
  ],
  "ar": "عايز أنظم إعدادات المشروع بين بيئات [تطوير/اختبار/إنتاج].\nاعملي:\n1. تصنيف الإعدادات (أسرار، إعدادات سلوك، مفاتيح خارجية).\n2. إيه اللي في ملف .env وإيه اللي في إدارة أسرار.\n3. تسمية المتغيرات.\n4. إزاي أضمن إن الإعداد الناقص يوقف التشغيل بدري.\n5. خطوات منع تسريب الأسرار في الريبو واللوج.\n6. قائمة تحقق قبل النشر.\nممنوع: أي سر داخل الكود أو في الريبو.",
  "en": "I want to organize project config across [DEV / STAGING / PROD].\nGive me:\n1. A classification of settings (secrets, behavior config, third-party keys).\n2. What goes in .env and what goes in a secrets manager.\n3. Variable naming.\n4. How to make a missing setting fail early.\n5. Steps to keep secrets out of the repo and logs.\n6. A pre-deploy checklist.\nForbidden: any secret in code or in the repo."
}
);
