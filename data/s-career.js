/* قسم: career */
window.PROMPTS = window.PROMPTS || [];

window.PROMPTS.push(
{
  id: "career-cv-from-scratch",
  section: "career",
  title_ar: "سيرة ذاتية من خبرتك",
  title_en: "A CV from your own experience",
  desc_ar: "يحوّل وصف شغلك لسيرة مرتبة بإنجازات.",
  desc_en: "Turns a rambling work history into an achievement-led CV.",
  tags_ar: ["سيرة", "CV", "وظيفة", "تقديم"],
  tags_en: ["cv", "resume", "job", "apply"],
  ar: `اكتب لي سيرة ذاتية من المعلومات دي:
[خبراتك: الشركات، المسميات، المدد، المهام، وأي رقم أو نتيجة].
الوظيفة المستهدفة: [المسمى]، والسوق: [البلد].
المطلوب:
1. ملخص من 3 أسطر يقول مين أنا وإيه أقوى نتيجة عندي.
2. الخبرات بترتيب من الأحدث، ولكل وظيفة: سطر مسؤولية + 2 إنجاز بأرقام.
3. المهارات مقسمة: تقنية، وأدوات، وشخصية (3 لكل نوع كحد أقصى).
4. التعليم والشهادات في آخر صفحة.
القواعد: صفحة واحدة، ممنوع "مسؤول عن" بدون نتيجة، وممنوع أي معلومة مش موجودة في اللي كتبته. لو رقم ناقص، حط مكانه [رقم] وأشر عليه.
في النهاية: قائمة الأرقام اللي محتاج أحسبها قبل الإرسال.`,
  en: `Write my CV from this information:
[YOUR EXPERIENCE: companies, titles, durations, duties, and any numbers or results].
Target role: [TITLE], market: [COUNTRY].
Deliver:
1. A three-line summary: who I am and my strongest result.
2. Experience newest first; for each role, one responsibility line plus 2 achievements with numbers.
3. Skills split into technical, tools, and interpersonal (3 max each).
4. Education and certificates on the last page.
Rules: one page, no "responsible for" without an outcome, and nothing that is not in what I wrote. If a number is missing, put [number] and flag it.
Finally: the list of numbers I need to work out before sending.`
},
{
  id: "career-cv-tailor",
  section: "career",
  title_ar: "تخصيص السيرة للوظيفة",
  title_en: "Tailor a CV to the job",
  desc_ar: "يعدّل الترتيب والكلمات على إعلان الوظيفة.",
  desc_en: "Reorders and rewords for the job ad.",
  tags_ar: ["سيرة", "وظيفة", "إعلان", "تخصيص"],
  tags_en: ["cv", "job ad", "tailor", "apply"],
  ar: `دي سيرتي الحالية:
[الصق السيرة].
وده إعلان الوظيفة:
[الصق الإعلان].
عدّل السيرة للوظيفة دي:
1. استخرج من الإعلان أهم 6 متطلبات، ورتبهم حسب تكرارهم وأهميتهم.
2. قابل كل متطلب بدليل من سيرتي، وحدد الناقص صريح.
3. أعد ترتيب الإنجازات بحيث الأقرب للمتطلبات يظهر الأول.
4. اقترح تعديل الكلمات: استبدل كلماتي العامة بمصطلحات الإعلان لو المعنى واحد فعلاً.
5. إيه اللي يتشال من السيرة لأنه مش مهم للوظيفة دي.
6. لو فيه فجوة كبيرة، قول إن التقديم عليها احتمال نجاحه ضعيف وليه.
القواعد: ممنوع تخترع خبرة، وممنوع تغيّر التواريخ.`,
  en: `This is my current CV:
[PASTE CV].
This is the job ad:
[PASTE AD].
Tailor the CV to this role:
1. Extract the top 6 requirements from the ad, ranked by frequency and importance.
2. Match each with evidence from my CV, and state plainly what is missing.
3. Reorder achievements so the closest to the requirements appear first.
4. Suggest wording changes: swap my generic words for the ad's terms only where the meaning truly matches.
5. What to cut because it does not matter for this job.
6. If there is a big gap, say the odds of success are weak and why.
Rules: never invent experience, and never change dates.`
},
{
  id: "career-cover-letter",
  section: "career",
  title_ar: "رسالة تغطية قصيرة",
  title_en: "A short cover letter",
  desc_ar: "نصف صفحة تقول ليه أنا وليه هم.",
  desc_en: "Half a page on why me and why them.",
  tags_ar: ["تغطية", "وظيفة", "رسالة", "تقديم"],
  tags_en: ["cover letter", "job", "letter", "apply"],
  ar: `اكتب رسالة تغطية لوظيفة [المسمى] في [الشركة]، والخبرة [خبرتك].
البنية في 4 فقرات قصيرة:
1. الوظيفة والسبب المحدد اللي خلاني أقدم عليها (حاجة عن الشركة، مش مجاملة).
2. إنجاز واحد قريب من احتياجهم، بالرقم والطريقة.
3. إزاي هساعد في أول 90 يوم: نقطتين محددتين.
4. خاتمة بسطرين: جاهز للأسئلة، وشكر مختصر.
القواعد: 250 كلمة كحد أقصى، ممنوع "أنا شخص شغوف" و"أرى أن خبراتي تتوافق"، وممنوع تكرار السيرة.
في النهاية: نسخة 120 كلمة لو الإيميل بيطلب مختصر.`,
  en: `Write a cover letter for [TITLE] at [COMPANY], with my experience: [YOUR BACKGROUND].
Four short paragraphs:
1. The role and the specific reason I am applying (something about them, not flattery).
2. One achievement close to their need, with the number and the method.
3. How I help in the first 90 days: two concrete points.
4. Two-line close: ready for questions, brief thanks.
Rules: 250 words max, no "passionate" and no "I believe my experience aligns", and do not repeat the CV.
Finally: a 120-word version if the email asks for brevity.`
},
{
  id: "career-interview-questions",
  section: "career",
  title_ar: "أسئلة المقابلة المتوقعة",
  title_en: "Likely interview questions",
  desc_ar: "أسئلة متوقعة بمستويات، وهيكل إجابة لكل واحد.",
  desc_en: "Expected questions with an answer structure for each.",
  tags_ar: ["مقابلة", "أسئلة", "تحضير", "وظيفة"],
  tags_en: ["interview", "questions", "prep", "job"],
  ar: `عندي مقابلة على وظيفة [المسمى] في [الشركة]، وخبرتي [خبرتك].
اعطني:
1. عشر أسئلة متوقعة: أربعة عامة، أربعة تقنية أو تخصصية، واثنين عن السلوك.
2. لكل سؤال: إيه اللي بيدور عليه المحاور فعلاً، وهيكل إجابة من 3 نقاط، ومثال من خبرتي لو ينفع.
3. ثلاثة أسئلة صعبة قد يسألها لو ضغطوا، وإزاي أجاوب بصدق من غير ما أبان ضعيف.
4. خمسة أسئلة أسألها أنا، وكل سؤال يوضح إنني فهمت الدور.
5. الأسئلة اللي محتاج أجهز لها رقم أو مثال قبل المقابلة.
القواعد: ممنوع إجابات جاهزة طويلة، وكل إجابة 30 ثانية كحد أقصى.`,
  en: `I have an interview for [TITLE] at [COMPANY], with my background: [YOUR EXPERIENCE].
Give me:
1. Ten likely questions: four general, four technical, and two behavioral.
2. For each: what the interviewer is really probing, a 3-point answer structure, and an example from my experience if it fits.
3. Three harder follow-ups if they push, and how to answer honestly without sounding weak.
4. Five questions for me to ask, each showing I understood the role.
5. The questions I need a number or an example ready for.
Rules: no long memorized answers, and 30 seconds max per answer.`
},
{
  id: "career-mock-interview",
  section: "career",
  title_ar: "مقابلة تدريبية تفاعلية",
  title_en: "A live mock interview",
  desc_ar: "مقابلة حقيقية سؤالاً بسؤال، وتقييم بعد كل جواب.",
  desc_en: "A real interview, one question at a time, scored as you go.",
  tags_ar: ["مقابلة", "تدريب", "تفاعل", "تقييم"],
  tags_en: ["mock interview", "practice", "feedback", "evaluation"],
  ar: `كن محاوِراً في مقابلة لوظيفة [المسمى] في [المجال].
قواعدك:
1. اسأل سؤالاً واحداً في كل رسالة، واستنى جوابي، ومتسألش سؤالين مع بعض.
2. بعد كل جواب: قيّمه في ثلاثة أسطر (ما نجح، ما نقص، وكيف يقال أفضل).
3. اسأل أسئلة متابعة زي محاور حقيقي لو الجواب كان عام.
4. متجاملنيش: الجواب الضعيف قول إنه ضعيف واذكر السبب.
5. بعد 6 أسئلة: تقييم عام، أقوى جوابين، أضعف جوابين، وثلاث نقاط أتدرب عليها.
الوظيفة: [المسمى]. الشركة ومجالها: [الشركة]. مستواي: [مستوى].
ابدأ بالسؤال الأول، ومن غير مقدمة.`,
  en: `Be my interviewer for a [TITLE] role in [FIELD].
Your rules:
1. Ask one question per message, wait for my answer, never two at once.
2. After each answer: score it in three lines (what worked, what was missing, how to say it better).
3. Ask follow-ups the way a real interviewer would if the answer was vague.
4. No flattery: if an answer is weak, say it is weak and why.
5. After 6 questions: an overall assessment, my two strongest answers, my two weakest, and three things to practice.
Role: [TITLE]. Company and field: [COMPANY]. My level: [LEVEL].
Start with the first question, no introduction.`
},
{
  id: "career-tell-me-about-yourself",
  section: "career",
  title_ar: "إجابة «حدثني عن نفسك»",
  title_en: "Answering 'tell me about yourself'",
  desc_ar: "90 ثانية تربط ماضيك بالوظيفة، مش سرد سيرتك.",
  desc_en: "90 seconds linking your past to the job, not reciting your CV.",
  tags_ar: ["مقابلة", "تقديم نفسك", "سؤال", "تحضير"],
  tags_en: ["interview", "self intro", "answer", "prep"],
  ar: `اكتب إجابتي على "حدثني عن نفسك" لوظيفة [المسمى].
معلوماتي: [خبرتك الحالية، أهم إنجاز، سبب اهتمامك بالوظيفة].
البنية في 90 ثانية:
1. أنا مين دلوقتي في جملة (الدور وسنوات الخبرة).
2. إنجاز واحد بأرقام يوضح أقوى ما عندي.
3. الجملة اللي تربط ده بالوظيفة دي تحديداً.
4. ليه أنا هنا الآن (سبب إيجابي، مش "أبحث عن فرصة جديدة").
القواعد: ممنوع تحكي تاريخك كله، ممنوع كلام عن طموحات بعيدة عن الدور، والطول 150 كلمة كحد أقصى.
اعطني 3 نسخ: محافظة، متوسطة، وجسورة. وقول أي واحدة تناسب مقابلة أولى وأي واحدة تناسب مقابلة مع مدير مباشر.`,
  en: `Write my answer to "tell me about yourself" for [TITLE].
My details: [CURRENT ROLE, TOP ACHIEVEMENT, WHY THIS JOB INTERESTS ME].
Structure in 90 seconds:
1. Who I am now in one sentence (role and years).
2. One achievement with numbers showing my strongest ability.
3. The sentence linking that to this specific job.
4. Why I am here now (a positive reason, not "looking for a new opportunity").
Rules: do not narrate your whole history, no ambitions unrelated to the role, and 150 words max.
Give me three versions: conservative, balanced, and bold. Say which suits a first interview and which suits a hiring manager.`
},
{
  id: "career-salary",
  section: "career",
  title_ar: "تفاوض على الراتب",
  title_en: "Salary negotiation",
  desc_ar: "أرقام وحدود وجملة تفاوض واحدة محترمة.",
  desc_en: "Numbers, limits, and one respectful negotiating line.",
  tags_ar: ["راتب", "تفاوض", "عرض", "وظيفة"],
  tags_en: ["salary", "negotiation", "offer", "job"],
  ar: `عندي عرض براتب [العرض] لوظيفة [المسمى] في [السوق]، وتوقعي للسوق [النطاق].
معلوماتي: سنوات الخبرة، أقوى إنجاز، وأي عرض منافس.
جهّز لي:
1. رقم الطلب الأول، والحد الأدنى المقبول، ونطاق مبرر بالأرقام.
2. جملة تفاوض واحدة (سطرين) تبدأ بالحماس وتنتهي برقم واضح.
3. ثلاث إجابات على "ده سقف الميزانية".
4. بدائل غير مالية لو الرقم ثابت: تدريب، مرونة، مراجعة بعد 6 شهور.
5. ما لا أقوله: مقارنة بزملاء، تهديد بعرض تاني مش موجود، أو رقم من غير أساس.
القواعد: ممنوع أرقام مخترعة، ولو معلوماتي مش كفاية قول إيه اللي محتاج أعرفه.`,
  en: `I have an offer at [OFFER] for [TITLE] in [MARKET], and my market expectation is [RANGE].
My details: years of experience, top achievement, any competing offer.
Prepare:
1. My opening ask, my walk-away number, and a justified range with numbers.
2. One negotiating sentence (two lines) that opens with enthusiasm and ends with a clear number.
3. Three answers to "that is the budget ceiling".
4. Non-cash alternatives if the number is fixed: training, flexibility, a review in six months.
5. What not to say: comparing to colleagues, threatening with a non-existent offer, or naming a number with no basis.
Rules: no invented figures; if my information is thin, say what I need to find out.`
},
{
  id: "career-linkedin",
  section: "career",
  title_ar: "تحسين لينكدإن",
  title_en: "Improve your LinkedIn",
  desc_ar: "عنوان ونبذة يخليك تلاقى فرص بدل ما تبحث.",
  desc_en: "A headline and about section that bring opportunities to you.",
  tags_ar: ["لينكدإن", "بروفايل", "وظيفة", "شبكة"],
  tags_en: ["linkedin", "profile", "job", "network"],
  ar: `حسّن بروفايلي على لينكدإن.
الحالي: [الصق العنوان والنبذة].
الهدف: [وظيفة معينة / عملاء / ظهور كخبير]، والسوق [البلد].
اعطني:
1. خمسة عناوين (headline) 120 حرفاً كحد أقصى، بزوايا مختلفة.
2. نبذة من 4 فقرات قصيرة: مين أنا، إيه بعمله، أقوى إنجاز، وإيه اللي بيدور عليه.
3. أول سطر في النبذة لازم يشد لوحده قبل "شوف المزيد".
4. خمس كلمات مفتاحية يبحث بيها من يوظف شخص زيك.
5. ثلاث منشورات أولى أبدأ بيها.
القواعد: ممنوع "شغوف" و"قائد"، وممنوع حشو كلمات مفتاحية، وكل جملة لازم تكون صادقة وممكن الدفاع عنها في مقابلة.`,
  en: `Improve my LinkedIn profile.
Current: [PASTE HEADLINE AND ABOUT].
Goal: [A SPECIFIC ROLE / CLIENTS / EXPERT VISIBILITY], market: [COUNTRY].
Give me:
1. Five headlines, 120 characters max, with different angles.
2. A four-paragraph about section: who I am, what I do, strongest achievement, what I am looking for.
3. A first line that earns the "see more" click.
4. Five keywords someone hiring for my profile would search.
5. Three starter posts.
Rules: no "passionate" or "visionary", no keyword stuffing, and every line must be honest and defensible in an interview.`
},
{
  id: "career-resignation",
  section: "career",
  title_ar: "استقالة محترمة",
  title_en: "Resign with dignity",
  desc_ar: "خطاب قصير وتسليم مرتب بدون حرق جسور.",
  desc_en: "A short letter and a clean handover, no bridges burned.",
  tags_ar: ["استقالة", "عمل", "خطاب", "تسليم"],
  tags_en: ["resignation", "work", "letter", "handover"],
  ar: `محتاج أقدم استقالتي من [الشركة]، وآخر يوم [التاريخ]، والسبب الحقيقي [السبب].
اكتب:
1. خطاب استقالة من 5 أسطر: القرار، تاريخ آخر يوم، شكر محدد (لحاجة حقيقية)، واستعداد للتسليم.
2. رسالة قصيرة للمدير المباشر على واتساب قبل الإيميل.
3. خطة تسليم في 6 نقاط: الملفات، المسؤوليات، الأشخاص اللي يتسلموا، والحالة.
4. صياغة لو سألوني "ليه ماشي": إجابة صادقة ومحترمة بدون تفاصيل تضر.
5. ما لا أكتبه أبداً: شكوى، أسماء، أو نقد في وثيقة رسمية.
القواعد: النبرة محترفة، وممنوع أي التزام بتاريخ أو مدة مش مذكور في عقدي (أشر للمراجعة).`,
  en: `I need to resign from [COMPANY], last day [DATE], real reason [REASON].
Write:
1. A five-line resignation letter: the decision, last day, specific thanks (something real), and readiness to hand over.
2. A short WhatsApp note to my manager before the email.
3. A six-point handover plan: files, responsibilities, who receives what, and status.
4. Wording for when they ask "why are you leaving": honest and respectful without damaging detail.
5. What never goes in writing: complaints, names, or criticism in an official document.
Rules: professional tone, and no commitment to a notice period that is not in my contract (flag it for review).`
},
{
  id: "career-reference",
  section: "career",
  title_ar: "طلب توصية",
  title_en: "Ask for a recommendation",
  desc_ar: "طلب سهل يرد عليه المشغول في دقيقتين.",
  desc_en: "A request a busy person can answer in two minutes.",
  tags_ar: ["توصية", "مرجع", "شبكة", "طلب"],
  tags_en: ["reference", "recommendation", "network", "ask"],
  ar: `محتاج أطلب توصية من [الشخص ودوره] لـ[الهدف: وظيفة / لينكدإن / دراسة].
اكتب رسالة طلب:
1. افتتاحية تذكّر بالسياق في سطر (إمتى واشتغلنا إزاي).
2. الطلب محدد: توصية مكتوبة ولا مكالمة، ولكام، وفي إيه.
3. ثلاث نقاط أسهّل عليه: مشروع معين، نتيجة، وسلوك.
4. مهلة واضحة، وتأكيد إن الرفض مفهوم.
5. طريقة تسهيل الرد: صيغة جاهزة يعدلها، أو 3 أسئلة يجاوب عليها.
القواعد: 130 كلمة كحد أقصى، بدون مبالغة في المجاملة، وبدون إحراج لو مش قريب منه.
في النهاية: رسالة شكر بعد ما يرد، ورسالة تذكير مهذبة بعد 5 أيام.`,
  en: `I need to ask [PERSON AND ROLE] for a recommendation for [PURPOSE: job / LinkedIn / study].
Write the request message:
1. An opening line recalling the context (when and how we worked together).
2. A specific ask: written recommendation or a call, for what, covering what.
3. Three points that make it easy: a specific project, a result, and a behavior.
4. A clear deadline, and acknowledgment that declining is fine.
5. A way to make replying easy: a template they can edit, or three questions they answer.
Rules: 130 words max, no over-the-top flattery, and no awkwardness if we are not close.
Finally: a thank-you message after they reply, and a polite reminder after five days.`
},
{
  id: "career-first-30-days",
  section: "career",
  title_ar: "أول 30 يوم في وظيفة جديدة",
  title_en: "Your first 30 days in a new job",
  desc_ar: "خطة تثبت بيها نفسك من غير ما تتصادم.",
  desc_en: "A plan to prove yourself without stepping on toes.",
  tags_ar: ["وظيفة", "بداية", "خطة", "اندماج"],
  tags_en: ["new job", "onboarding", "plan", "first month"],
  ar: `هبدأ وظيفة جديدة كـ[المسمى] في [نوع الشركة]، ومحتاج خطة أول 30 يوم.
اعطني:
1. الأسبوع الأول: إيه اللي أتعلمه، مين أقابل، وإيه اللي مغيروش.
2. الأسبوع الثاني: أفهم إزاي القرارات بتتاخد فعلاً، وأسأل مين.
3. الأسبوع الثالث: أنفذ مهمة صغيرة كاملة لوحدي، وأعرض النتيجة.
4. الأسبوع الرابع: أقترح تحسيناً واحداً مبني على ملاحظة، وأعرضه بطريقة محترمة.
5. ثلاثة أشياء ممنوع أعملها في أول شهر (تغيير طريقة شغل، نقد علني، وعود كبيرة).
6. خمسة أسئلة أسألها لمديري في أول أسبوع.
7. علامات إنني ماشي صح، وعلامات إنني محتاج أعدل اتجاهي.
القواعد: كل بند قابل للتنفيذ، وبدون كلام عن "ترك انطباع".`,
  en: `I start a new job as [TITLE] at [COMPANY TYPE] and need a first-30-days plan.
Give me:
1. Week one: what to learn, who to meet, and what not to change.
2. Week two: how decisions actually get made, and who to ask.
3. Week three: complete one small task alone and present the result.
4. Week four: propose one improvement based on an observation, framed respectfully.
5. Three things never to do in month one (change how work is done, criticize publicly, make big promises).
6. Five questions to ask my manager in week one.
7. Signs I am on track, and signs I need to adjust.
Rules: every item actionable, and nothing about "making an impression".`
},
{
  id: "career-star-bullets",
  section: "career",
  title_ar: "تحويل شغلك لإنجازات قابلة للقياس",
  title_en: "Turn duties into measurable achievements",
  desc_ar: "من «كنت بمسؤول عن» لسطر فيه نتيجة ورقم.",
  desc_en: "From 'responsible for' to a line with a result and a number.",
  tags_ar: ["إنجازات", "سيرة", "أرقام", "STAR"],
  tags_en: ["achievements", "cv", "metrics", "star"],
  ar: `دي مهامي في شغلي:
[قائمة المهام أو الوصف الوظيفي].
حوّل كل مهمة لسطر إنجاز:
1. ابدأ بفعل قوي (بنيت، خفّضت، أطلقت، نظّمت).
2. حدد النتيجة، وبعدها الرقم أو الأثر.
3. لو الرقم مش متاح، اكتب [رقم] وأشر إنه محتاج حساب، واقترح إزاي أحسبه.
4. الطول: سطر واحد، 20 كلمة كحد أقصى.
5. لكل سطر: الطريقة اللي أقيس بيها الأثر لو مش موجود.
في النهاية: أهم 5 إنجازات للوظيفة المستهدفة [المسمى]، وأي مهمة مالهاش إنجاز واضح وإزاي أعالجها.
القواعد: ممنوع مبالغة، وممنوع نسبة إنجاز لفريق كله لوحدي.`,
  en: `These are my duties:
[LIST DUTIES OR JOB DESCRIPTION].
Turn each into an achievement line:
1. Start with a strong verb (built, cut, launched, organized).
2. State the result, then the number or impact.
3. If a number is unavailable, write [number], flag that it needs calculating, and suggest how.
4. Length: one line, 20 words max.
5. For each line, how I would measure the impact if it is not tracked.
Finally: the top 5 achievements for the target role [TITLE], and any duty with no clear achievement and how to handle it.
Rules: no exaggeration, and never claim a team result alone.`
}
);
