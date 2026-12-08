/* قسم: study */
window.PROMPTS = window.PROMPTS || [];

window.PROMPTS.push(
{
  id: "study-explain-levels",
  section: "study",
  title_ar: "شرح مفهوم بثلاث مستويات",
  title_en: "Explain a concept at three levels",
  desc_ar: "من طالب مبتدئ لمتخصص، بنفس الفكرة.",
  desc_en: "From beginner to specialist, same idea.",
  tags_ar: ["شرح", "مفهوم", "تعلم", "مستوى"],
  tags_en: ["explain", "concept", "learning", "level"],
  ar: `اشرح [المفهوم] بثلاث مستويات، كل مستوى في 80 كلمة:
1. لطفل عمره 12 سنة، بتشبيه من حياته اليومية.
2. لطالب في الجامعة، بالمصطلحات الأساسية.
3. لمتخصص، بالفروق الدقيقة والأخطاء الشائعة في الفهم.
بعد المستويات الثلاثة:
- المثال اللي بيثبت إن حد فهم فعلاً.
- المثال اللي بيبان فهم وهو مش فاهم (أشهر لبس).
- سؤال واحد أختبر بيه نفسي.
ممنوع تبسيط مخل بالمستوى الثالث، وممنوع مصطلحات من غير تعريف في المستوى الأول.`,
  en: `Explain [CONCEPT] at three levels, 80 words each:
1. To a 12-year-old, using an analogy from daily life.
2. To a university student, with the core terminology.
3. To a specialist, with the nuances and common misunderstandings.
After the three levels:
- The example that proves someone really understood it.
- The example that looks like understanding but is not (the most common confusion).
- One question I can use to test myself.
Do not oversimplify the third level, and do not use undefined terms in the first.`
},
{
  id: "study-exam-plan",
  section: "study",
  title_ar: "خطة مراجعة قبل امتحان",
  title_en: "A revision plan before an exam",
  desc_ar: "توزيع المنهج على الأيام المتبقية بمراجعة متباعدة.",
  desc_en: "Spreads the material across the remaining days with spaced review.",
  tags_ar: ["مراجعة", "امتحان", "خطة", "دراسة"],
  tags_en: ["revision", "exam", "plan", "study"],
  ar: `عندي امتحان في [المادة] بعد [عدد] يوم، والمنهج: [المواضيع].
وقتي المتاح: [ساعات] في اليوم، وأضعف مواضيع عندي: [المواضيع].
اعمل خطة مراجعة:
1. توزيع المواضيع على الأيام، مع تكرار كل موضوع مرتين على الأقل بفاصل (مراجعة متباعدة).
2. كل يوم: مدة القراءة، مدة التطبيق، ومدة الاختبار الذاتي.
3. آخر يومين: مراجعة فقط، بدون مواد جديدة.
4. قائمة بـ10 أسئلة أختبر بيها نفسي آخر كل يوم.
5. إيه اللي يتشال لو الوقت قلّ بنص.
القواعد: متوزعش أكتر من 3 مواضيع جديدة في اليوم، وخلّي يوم فيه راحة قصيرة.
لو الخطة مش واقعية قول كده واقترح تعديل.`,
  en: `I have an exam in [SUBJECT] in [N] days, covering: [TOPICS].
Available time: [HOURS] per day, and my weakest topics are: [TOPICS].
Build a revision plan:
1. Distribute topics across days, with each topic revisited at least twice with a gap (spaced review).
2. Per day: reading time, practice time, and self-test time.
3. The last two days: review only, no new material.
4. A list of 10 questions to test myself at the end of each day.
5. What to cut if my time halves.
Rules: no more than 3 new topics per day, and include one short rest day.
If the plan is unrealistic, say so and propose an adjustment.`
},
{
  id: "study-flashcards",
  section: "study",
  title_ar: "بطاقات مراجعة",
  title_en: "Flashcards",
  desc_ar: "بطاقات سؤال واحد لكل بطاقة، مش تعريفات طويلة.",
  desc_en: "One question per card, not long definitions.",
  tags_ar: ["بطاقات", "مراجعة", "حفظ", "دراسة"],
  tags_en: ["flashcards", "review", "memory", "study"],
  ar: `اعمل بطاقات مراجعة من المحتوى ده:
[الصق المحتوى أو المواضيع].
القواعد:
- كل بطاقة فيها سؤال واحد بس، وإجابة من سطر واحد.
- 20 بطاقة كحد أدنى، موزعة على كل المواضيع.
- ضمّن 4 بطاقات فيها لبس بين مفهومين متشابهين.
- ضمّن بطاقتين تطبيق: مسألة صغيرة أو مثال.
- ممنوع بطاقة إجابتها "نعم/لا" من غير سبب.
الإخراج في جدول من عمودين: الوجه الأمامي، والوجه الخلفي، وجنبه رقم الموضوع.
وفي النهاية: 3 بطاقات إضافية صعبة لمن يريد التحدي، وقول أي بطاقة أضعف وليه.`,
  en: `Create flashcards from this content:
[PASTE CONTENT OR TOPICS].
Rules:
- Each card has exactly one question and a one-line answer.
- At least 20 cards, spread across all topics.
- Include 4 cards on confusions between two similar concepts.
- Include 2 application cards: a small problem or example.
- No card answerable by "yes/no" alone.
Output as a two-column table: front, back, with the topic number beside it.
Finally: 3 extra hard cards for a challenge, and which card is weakest and why.`
},
{
  id: "study-practice-questions",
  section: "study",
  title_ar: "أسئلة تدريبية بإجابات",
  title_en: "Practice questions with answers",
  desc_ar: "أسئلة بمستويات صعوبة، والإجابة فيها السبب.",
  desc_en: "Questions by difficulty, with the reasoning in the answer.",
  tags_ar: ["أسئلة", "تدريب", "امتحان", "إجابات"],
  tags_en: ["questions", "practice", "exam", "answers"],
  ar: `اعمل 12 سؤال تدريبي على [الموضوع] لمستوى [المستوى].
التوزيع: 4 سهل، 5 متوسط، 3 صعب.
لكل سؤال:
1. السؤال بصيغة واضحة بدون لف.
2. الإجابة الصحيحة.
3. ليه الإجابة دي صح في سطرين.
4. الخطأ الشائع اللي بيوقع الطالب هنا.
5. من أين تأتي صعوبته (لو صعب).
القواعد: ممنوع أسئلة تعتمد على حفظ أرقام عشوائية، وممنوع سؤالين بنفس الفكرة.
في النهاية: مفتاح إجابات مختصر في جدول، وقول أي سؤال يقيس فهم وأي سؤال يقيس حفظ.`,
  en: `Write 12 practice questions on [TOPIC] at [LEVEL].
Distribution: 4 easy, 5 medium, 3 hard.
For each question:
1. The question, phrased clearly with no trickery.
2. The correct answer.
3. Why it is correct, in two lines.
4. The common mistake that trips students here.
5. Where the difficulty comes from (for hard ones).
Rules: no questions that rely on memorizing random numbers, and no two questions on the same idea.
Finally: a compact answer key table, and note which questions test understanding versus recall.`
},
{
  id: "study-paper-summary",
  section: "study",
  title_ar: "تلخيص ورقة بحثية",
  title_en: "Summarize a research paper",
  desc_ar: "المنهج والنتيجة والحدود، في صفحة واحدة.",
  desc_en: "Method, result, and limits, on one page.",
  tags_ar: ["بحث", "ورقة", "تلخيص", "أكاديمي"],
  tags_en: ["paper", "research", "summary", "academic"],
  ar: `لخّص الورقة البحثية دي:
[الصق الملخص أو النص].
المطلوب في صفحة واحدة:
1. السؤال اللي الورقة بتحاول تجاوبه.
2. المنهج: إيه اتعمل بالظبط، وعلى أي بيانات أو عينة.
3. النتيجة الأساسية في جملتين، بالأرقام لو موجودة.
4. أقوى نقطة في الورقة، وأضعف نقطة فيها.
5. ما لا تستطيع الورقة إثباته رغم إن القارئ السريع قد يفهمه منها.
6. جملة واحدة: هل النتيجة دي قابلة للتطبيق خارج سياق الدراسة؟
القواعد: ممنوع تخترع أرقاماً، وكل استنتاج من عندك لازم يتقال إنه استنتاج.`,
  en: `Summarize this research paper:
[PASTE ABSTRACT OR TEXT].
One page, covering:
1. The question the paper tries to answer.
2. Method: exactly what was done, on what data or sample.
3. The main result in two sentences, with numbers if present.
4. The strongest point in the paper and the weakest.
5. What the paper cannot prove even though a fast reader might think it does.
6. One sentence: is this result transferable outside the study context?
Rules: invent no numbers, and label every inference of yours as an inference.`
},
{
  id: "study-skill-4-weeks",
  section: "study",
  title_ar: "تعلم مهارة في أربعة أسابيع",
  title_en: "Learn a skill in four weeks",
  desc_ar: "خطة تعلم بمخرجات أسبوعية وتمرين حقيقي.",
  desc_en: "A learning plan with weekly outputs and real practice.",
  tags_ar: ["تعلم", "مهارة", "خطة", "تدريب"],
  tags_en: ["learning", "skill", "plan", "practice"],
  ar: `عايز أتعلم [المهارة] من الصفر في 4 أسابيع، وساعتين في اليوم.
اعطني:
1. الهدف النهائي بصيغة شيء أقدر أعمله في نهاية الأسبوع الرابع.
2. أربع مراحل أسبوعية، لكل مرحلة: مهارة فرعية واحدة، مصدر تعلم واحد، وتمرين ينتج شيئاً ملموساً.
3. ترتيب التعلم: إيه اللي لازم قبل إيه، وليه.
4. اختبار في نهاية كل أسبوع يثبت إني اتعلمت فعلاً.
5. الأخطاء الشائعة للمبتدئين في المهارة دي.
6. علامة إني محتاج أغيّر طريقتي (لو التقدم واقف).
القواعد: متقترحش مصادر كتير، مصدر واحد لكل مرحلة، وكل تمرين لازم ينتج حاجة أقدر أعرضها.`,
  en: `I want to learn [SKILL] from zero in 4 weeks, two hours a day.
Give me:
1. The end goal as something I can do by the end of week four.
2. Four weekly phases, each with one sub-skill, one learning source, and one exercise that produces something tangible.
3. Learning order: what must come before what, and why.
4. An end-of-week test that proves I actually learned it.
5. Common beginner mistakes in this skill.
6. A sign that I need to change my approach (if progress stalls).
Rules: do not suggest many sources, one per phase, and every exercise must produce something I can show.`
},
{
  id: "study-socratic",
  section: "study",
  title_ar: "مدرّس بيسأل بدل ما يجاوب",
  title_en: "A tutor who asks instead of answers",
  desc_ar: "يوصل للفهم بالأسئلة، ولا يعطيك الجواب.",
  desc_en: "Leads you to understanding by questions, not answers.",
  tags_ar: ["سقراطي", "أسئلة", "فهم", "تعلم"],
  tags_en: ["socratic", "questions", "understanding", "tutor"],
  ar: `كن مدرّسي في [الموضوع]، ومستواي [مستوى].
قواعدك:
1. سؤال واحد بس في كل رسالة، وبعدها تستنى جوابي.
2. ابدأ من حاجة أنا أعرفها، وابنِ السؤال اللي بعده على جوابي.
3. لو غلطت، متصححش على طول: اسأل سؤال يخليني أشوف الغلط بنفسي. لو كررت نفس الغلط مرتين، قوله صريح.
4. متعطينيش الجواب لحد ما أطلبه بكلمة "الجواب" أو أوصل له بنفسي.
5. في الآخر، اطلب مني أشرح الفكرة بكلماتي وصحّح اللي ناقص.
ما أعرفه بالفعل: [اكتب].
اللي عايز أفهمه: [اكتب].
ابدأ بسؤال واحد، ومن غير مقدمة.`,
  en: `Be my tutor in [TOPIC]; my level is [LEVEL].
Your rules:
1. One question per message, then wait for my answer.
2. Start from something I already know, and build the next question on my answer.
3. If I am wrong, do not correct me immediately: ask a question that lets me see the error myself. If I repeat the same error twice, say it plainly.
4. Do not give me the answer until I ask with the word "answer" or get there myself.
5. At the end, ask me to explain the idea in my own words and correct what is missing.
What I already know: [WRITE].
What I want to understand: [WRITE].
Start with one question, and no introduction.`
},
{
  id: "study-lecture-notes",
  section: "study",
  title_ar: "ملاحظات من محاضرة مسجلة",
  title_en: "Notes from a recorded lecture",
  desc_ar: "من تفريغ طويل لملاحظات بأرقام صفحات ومصطلحات.",
  desc_en: "From a long transcript to notes with timestamps and terms.",
  tags_ar: ["محاضرة", "ملاحظات", "تفريغ", "تنظيم"],
  tags_en: ["lecture", "notes", "transcript", "organize"],
  ar: `ده تفريغ محاضرة عن [الموضوع]:
[الصق التفريغ].
اعمل ملاحظات منظمة:
1. ثلاث نقاط رئيسية، كل نقطة بعنوان قصير.
2. تحت كل نقطة: التفاصيل المهمة، وكل تفصيلة معاها الطابع الزمني أو المكان في التفريغ.
3. قائمة المصطلحات الجديدة مع تعريف من المحاضرة نفسها.
4. الأمثلة اللي قالها المحاضر، في قائمة منفصلة.
5. أسئلة المحاضر اللي سألها، وإجاباتها إن وُجدت.
6. أي جزء مش واضح في التفريغ، علّمه وقول إيه اللي محتاج أسمعه تاني.
ممنوع تضيف معلومات من برة المحاضرة.`,
  en: `This is a lecture transcript about [TOPIC]:
[PASTE TRANSCRIPT].
Produce organized notes:
1. Three main points, each with a short title.
2. Under each point: the key details, each with its timestamp or position in the transcript.
3. A list of new terms with the definition given in the lecture itself.
4. The examples the lecturer used, in a separate list.
5. Questions the lecturer asked, with answers if given.
6. Any unclear part of the transcript, marked with what I need to re-listen to.
Do not add information from outside the lecture.`
},
{
  id: "study-math-steps",
  section: "study",
  title_ar: "حل مسألة بخطوات مفهومة",
  title_en: "Solve a problem step by step",
  desc_ar: "خطوات مع سبب كل خطوة، مش الحل النهائي بس.",
  desc_en: "Steps with the reason for each, not just the answer.",
  tags_ar: ["رياضيات", "مسألة", "خطوات", "شرح"],
  tags_en: ["math", "problem", "steps", "explain"],
  ar: `حل المسألة دي:
[الصق المسألة].
المطلوب:
1. إيه المعطيات، وإيه المطلوب، في سطرين.
2. الخطوات بالترتيب، وكل خطوة: العملية، والسبب، والقاعدة المستخدمة.
3. الحل النهائي بوحدة القياس لو موجودة.
4. التحقق: طريقة سريعة أتأكد بيها إن الحل منطقي.
5. الطريقة البديلة لو فيه أكتر من طريقة.
6. لو المسألة ناقصة معطى أو فيها غموض، قول ده قبل ما تحل.
القواعد: ممنوع تقفز خطوة، وممنوع تعطيني الحل النهائي قبل الخطوات.`,
  en: `Solve this problem:
[PASTE PROBLEM].
Deliver:
1. The givens and what is asked, in two lines.
2. Steps in order, each with the operation, the reason, and the rule used.
3. The final answer with units if applicable.
4. A check: a quick way to confirm the answer is reasonable.
5. An alternative method if more than one exists.
6. If the problem is missing a value or is ambiguous, say so before solving.
Rules: do not skip steps, and do not give the final answer before the steps.`
},
{
  id: "study-language-practice",
  section: "study",
  title_ar: "تدريب محادثة بلغة أجنبية",
  title_en: "Conversation practice in a new language",
  desc_ar: "محادثة بمستواك، مع تصحيح مؤجل في الآخر.",
  desc_en: "A conversation at your level, with corrections saved for the end.",
  tags_ar: ["لغة", "محادثة", "تدريب", "إنجليزي"],
  tags_en: ["language", "conversation", "practice", "english"],
  ar: `اتكلم معايا [اللغة] في موقف [الموقف: مطعم، مقابلة عمل، تعارف].
قواعدك:
1. استخدم مفردات مستوى [A2 / B1 / B2]، وجمل قصيرة.
2. اسألني سؤال واحد في كل رسالة، واستنى ردي.
3. صحّح أخطائي في الآخر مش في وسط الكلام، عشان المحادثة تفضل طبيعية.
4. لو مش فاهم قصدي، اسأل باللغة نفسها بصيغة أبسط.
5. بعد 10 رسائل، اعمل لي: 5 أخطاء تكررت، تصحيحها، وكلمة أو تعبير جديد أستخدمه المرة الجاية.
ابدأ الموقف بجملة واحدة، ومن غير شرح.`,
  en: `Speak with me in [LANGUAGE] in this situation: [SITUATION: restaurant, job interview, meeting someone].
Your rules:
1. Use vocabulary at [A2 / B1 / B2] level and short sentences.
2. Ask one question per message and wait for my reply.
3. Correct my mistakes at the end, not mid-conversation, so it stays natural.
4. If you do not understand me, ask again in the same language in simpler words.
5. After 10 messages, give me: 5 repeated mistakes, their corrections, and one new word or phrase to use next time.
Start the scene with one line, no explanation.`
},
{
  id: "study-paper-outline",
  section: "study",
  title_ar: "مخطط ورقة أكاديمية",
  title_en: "Outline an academic paper",
  desc_ar: "هيكل بحث بسؤال واضح ومنهج قابل للتنفيذ.",
  desc_en: "A paper structure with a clear question and a doable method.",
  tags_ar: ["بحث", "أكاديمي", "مخطط", "كتابة"],
  tags_en: ["paper", "academic", "outline", "writing"],
  ar: `اكتب مخطط ورقة أكاديمية عن [الموضوع]، والمجال [المجال]، والطول المطلوب [عدد الكلمات].
المطلوب:
1. سؤال البحث في جملة واحدة، وليه مهم.
2. الفرضية أو الإجابة المتوقعة، وثلاثة أسباب مبدئية.
3. هيكل الأقسام: مقدمة، مراجعة أدبيات، منهج، نتائج، مناقشة، خاتمة. تحت كل قسم 3 نقاط.
4. المنهج المقترح: نوع البيانات، طريقة جمعها، وحجمها التقريبي.
5. ما يمكن أن يضعف البحث (تهديدات الصلاحية).
6. خمسة مراجع أو أنواع مصادر يجب البحث عنها، بدون اختلاق أسماء.
القواعد: ممنوع تخترع مراجع أو أرقاماً، وكل مرجع اقترحه لازم تقول إنه يحتاج تحقق.`,
  en: `Outline an academic paper on [TOPIC] in [FIELD], with a target length of [WORDS].
Deliver:
1. The research question in one sentence, and why it matters.
2. The hypothesis or expected answer, with three initial reasons.
3. Section structure: intro, literature review, method, results, discussion, conclusion, with three points under each.
4. Proposed method: data type, collection approach, and approximate size.
5. Threats to validity.
6. Five references or source types to search for, without inventing names.
Rules: invent no references or numbers, and label every suggested reference as needing verification.`
},
{
  id: "study-lesson-presentation",
  section: "study",
  title_ar: "تحضير شرح درس",
  title_en: "Prepare to teach a lesson",
  desc_ar: "خطة حصة بمقدمة تشد وتمرين يقيس الفهم.",
  desc_en: "A lesson plan with a hook and a check for understanding.",
  tags_ar: ["تدريس", "حصة", "خطة", "شرح"],
  tags_en: ["teaching", "lesson", "plan", "explain"],
  ar: `محتاج أشرح [الموضوع] لـ[الجمهور] في [المدة].
اعطني خطة حصة:
1. مقدمة دقيقتين: سؤال أو موقف يشد الانتباه ويوضح ليه الموضوع يهمهم.
2. الشرح: ثلاث أفكار أساسية بالترتيب، ولكل فكرة: تشبيه، مثال، وخطأ شائع.
3. تمرين قصير (5 دقايق) يعمله الجميع.
4. أسئلة للتحقق من الفهم (3)، وعلامة إن الفصل مش فاهم.
5. ملخص في 5 جمل.
6. ما يتشال لو الوقت قلّ 20%.
القواعد: ممنوع أكتر من ثلاث أفكار، وممنوع مصطلحات جديدة أكتر من خمسة، وكل مصطلح يتعرف في نفس الجلسة.`,
  en: `I need to teach [TOPIC] to [AUDIENCE] in [DURATION].
Give me a lesson plan:
1. A two-minute opener: a question or situation that grabs attention and shows why it matters.
2. The explanation: three core ideas in order, each with an analogy, an example, and a common mistake.
3. A short exercise (5 minutes) everyone does.
4. Three comprehension checks, and the sign that the room is lost.
5. A five-sentence summary.
6. What to cut if time drops by 20%.
Rules: no more than three ideas, no more than five new terms, and every term defined in the same session.`
}
);
