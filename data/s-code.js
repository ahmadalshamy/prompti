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
}
);
