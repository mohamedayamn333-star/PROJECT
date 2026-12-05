
document.addEventListener("DOMContentLoaded", () => {

  // ==============================
  // 1. ENGLISH TRANSLATIONS
  // ==============================

  const translations = {
    "يتناول هذا البحث واحدًا من أهم المجالات التقنية في العصر الحديث، وهو الذكاء الاصطناعي، مع التركيز على أربعة مفاهيم مترابطة: الذكاء الاصطناعي (AI)، والتعلم الآلي (ML)، والتعلم العميق (DL)، والذكاء الاصطناعي التوليدي (GenAI).":
    "This research explores one of the most important technological fields of the modern era: Artificial Intelligence. It focuses on four related concepts: Artificial Intelligence (AI), Machine Learning (ML), Deep Learning (DL), and Generative AI (GenAI).",

    "يوضح البحث المفاهيم الأساسية لكل مجال، وتطوره التاريخي، وآليات عمله، وأبرز أنواعه وتطبيقاته. كما يشرح العلاقة بين هذه التقنيات، والفروق بينها، ودورها في قطاعات مثل التعليم والطب والصناعة والأعمال والإبداع الرقمي.":
    "The research explains the basic concepts, historical development, working mechanisms, main types, and applications of each field. It also examines the relationships and differences between these technologies and their roles in education, medicine, industry, business, and digital creativity.",

    "ويناقش البحث كذلك التحديات المرتبطة بالخصوصية والتحيز والأمن والموثوقية، وأهمية الاستخدام المسؤول لهذه التقنيات. ويهدف إلى تقديم فهم علمي منظم يساعد القارئ على إدراك كيف تتكامل هذه المجالات في تشكيل مستقبل التكنولوجيا.":
    "The research also discusses challenges related to privacy, bias, security, and reliability, as well as the importance of responsible use. It aims to provide an organized scientific understanding of how these fields work together to shape the future of technology.",

    "شهد العالم خلال العقود الأخيرة تطورًا متسارعًا في علوم الحاسب والاتصالات ومعالجة البيانات. وأصبحت الأنظمة الرقمية قادرة على تنفيذ مهام كانت تتطلب سابقًا قدرًا كبيرًا من التحليل البشري، مثل التعرف على الصور، وفهم اللغة، والتنبؤ بالنتائج، وتقديم التوصيات.":
    "Over recent decades, the world has witnessed rapid progress in computer science, communications, and data processing. Digital systems can now perform tasks that previously required considerable human analysis, such as image recognition, language understanding, prediction, and recommendations.",

    "يمثل الذكاء الاصطناعي الإطار العام الذي يدرس كيفية بناء أنظمة قادرة على أداء مهام تتطلب عادةً ذكاءً بشريًا. ومن داخل هذا المجال تطور التعلم الآلي، الذي يعتمد على البيانات لاكتشاف الأنماط وتحسين الأداء. ثم ظهر التعلم العميق بوصفه مجموعة من أساليب التعلم الآلي القائمة على الشبكات العصبية متعددة الطبقات.":
    "Artificial Intelligence is the broad field concerned with building systems capable of performing tasks that normally require human intelligence. Machine Learning developed within this field and uses data to discover patterns and improve performance. Deep Learning later emerged as a group of Machine Learning methods based on multilayer neural networks.",

    "وفي السنوات الأخيرة انتشرت تطبيقات الذكاء الاصطناعي التوليدي، التي تستطيع إنشاء محتوى جديد مثل النصوص والصور والأصوات والبرمجيات. وقد أدى هذا التطور إلى زيادة أهمية فهم العلاقة بين هذه المجالات، بدلًا من التعامل معها باعتبارها مصطلحات منفصلة.":
    "In recent years, Generative AI applications have become widespread. These systems can create new content such as text, images, audio, and software. This development has made it increasingly important to understand the relationships between these fields rather than treating them as completely separate terms.",

    "مشكلة البحث": "Research Problem",
    "تكمن مشكلة البحث في وجود تداخل بين المصطلحات AI وML وDL وGenAI، مما قد يؤدي إلى الخلط بينها. لذلك يسعى البحث إلى توضيح تعريف كل مجال، وبيان حدوده، وطريقة ارتباطه بالمجالات الأخرى.":
    "The research problem arises from the overlap between the terms AI, ML, DL, and GenAI, which may cause confusion. Therefore, this research aims to clarify each field's definition, scope, and relationship with the other fields.",

    "أسئلة البحث": "Research Questions",
    "ما المقصود بالذكاء الاصطناعي؟": "What is Artificial Intelligence?",
    "كيف يختلف التعلم الآلي عن البرمجة التقليدية؟": "How does Machine Learning differ from traditional programming?",
    "ما الذي يميز التعلم العميق عن أساليب التعلم الآلي الأخرى؟": "What distinguishes Deep Learning from other Machine Learning methods?",
    "كيف يعمل الذكاء الاصطناعي التوليدي؟": "How does Generative AI work?",
    "ما أبرز تطبيقات هذه التقنيات وتحدياتها؟": "What are the main applications and challenges of these technologies?",

    "أولًا: أهداف البحث": "First: Research Objectives",
    "تقديم تعريف علمي واضح للذكاء الاصطناعي ومجالاته الفرعية.": "Provide clear scientific definitions of Artificial Intelligence and its subfields.",
    "شرح كيفية تعلم الأنظمة من البيانات.": "Explain how systems learn from data.",
    "التعرف على بنية الشبكات العصبية والتعلم العميق.": "Understand neural network structures and Deep Learning.",
    "فهم النماذج التوليدية واستخداماتها.": "Understand generative models and their applications.",
    "المقارنة بين التقنيات الأربع من حيث الهدف وطريقة العمل.": "Compare the four technologies in terms of their goals and working methods.",
    "تحليل الفوائد والمخاطر والتحديات الأخلاقية.": "Analyze their benefits, risks, and ethical challenges.",

    "ثانيًا: منهجية البحث": "Second: Research Methodology",
    "يعتمد البحث على المنهج الوصفي التحليلي؛ إذ يعرض المفاهيم العلمية، ثم يحلل أوجه التشابه والاختلاف بينها، ويستعين بأمثلة تطبيقية ومراجع تعليمية وأبحاث علمية منشورة.":
    "This research uses a descriptive and analytical approach. It presents scientific concepts, analyzes their similarities and differences, and uses practical examples, educational references, and published scientific studies.",

    "لا يقدم هذا البحث تجربة مخبرية أصلية أو نتائج تجريبية جديدة، بل يجمع المعرفة المنشورة وينظمها في صورة دراسة تعليمية مقارنة.":
    "This research does not present an original laboratory experiment or new experimental results. Instead, it collects published knowledge and organizes it into an educational comparative study.",

    "1. تعريف الذكاء الاصطناعي": "1. Definition of Artificial Intelligence",
    "الذكاء الاصطناعي هو مجال من علوم الحاسب يهتم بتصميم وتطوير أنظمة تستطيع تنفيذ مهام ترتبط عادةً بقدرات بشرية، مثل الاستدلال والتعلم والتخطيط وفهم اللغة والتعرف على الأنماط واتخاذ القرارات.":
    "Artificial Intelligence is a field of computer science concerned with designing and developing systems that can perform tasks usually associated with human abilities, such as reasoning, learning, planning, language understanding, pattern recognition, and decision-making.",

    "لا يعني ذلك أن كل نظام ذكاء اصطناعي يمتلك وعيًا أو مشاعر أو فهمًا بشريًا. فالكثير من الأنظمة تؤدي مهام محددة باستخدام قواعد أو خوارزميات أو نماذج رياضية مدربة على البيانات.":
    "This does not mean that every AI system has consciousness, emotions, or human understanding. Many systems perform specific tasks using rules, algorithms, or mathematical models trained on data.",

    "2. التطور التاريخي": "2. Historical Development",
    "اختبار تورينج": "The Turing Test",
    "طرح آلان تورينج فكرة اختبار قدرة الآلة على إظهار سلوك حواري يشبه الإنسان.":
    "Alan Turing proposed a test to evaluate whether a machine could demonstrate conversational behavior similar to a human.",

    "بداية المجال رسميًا": "The Official Beginning of the Field",
    "ارتبط مصطلح Artificial Intelligence بمؤتمر دارتموث الذي ساعد في تأسيس المجال البحثي.":
    "The term Artificial Intelligence became associated with the Dartmouth Conference, which helped establish the field as a research discipline.",

    "الأنظمة الخبيرة": "Expert Systems",
    "انتشرت أنظمة تعتمد على قواعد ومعرفة متخصصة لمحاكاة بعض قرارات الخبراء.":
    "Systems based on rules and specialized knowledge became popular for simulating certain expert decisions.",

    "تقدم التعلم العميق": "Deep Learning Progress",
    "حقق التعلم العميق نجاحًا بارزًا في التعرف على الصور ضمن مسابقة ImageNet.":
    "Deep Learning achieved a major breakthrough in image recognition during the ImageNet competition.",

    "بنية Transformer": "Transformer Architecture",
    "نشر بحث Attention Is All You Need، وأصبح أساسًا لكثير من النماذج الحديثة.":
    "The paper Attention Is All You Need was published, introducing an architecture that later became the foundation of many modern models.",

    "انتشار الذكاء التوليدي": "The Rise of Generative AI",
    "انتشرت تطبيقات توليد النصوص والصور والصوت والبرمجيات على نطاق واسع.":
    "Applications capable of generating text, images, audio, and software became widely available.",

    "3. المكونات الأساسية": "3. Core Components",
    "البيانات:": "Data:",
    "المعلومات المستخدمة في تدريب الأنظمة أو تشغيلها.": "Information used to train or operate systems.",
    "الخوارزميات:": "Algorithms:",
    "خطوات رياضية ومنطقية لمعالجة البيانات.": "Mathematical and logical steps used to process data.",
    "النماذج:": "Models:",
    "تمثيلات تتعلم الأنماط أو تنفذ مهام محددة.": "Representations that learn patterns or perform specific tasks.",
    "الحوسبة:": "Computing:",
    "المعالجات والذاكرة والموارد اللازمة للتشغيل.": "Processors, memory, and resources required for operation.",
    "التقييم:": "Evaluation:",
    "قياس الأداء والدقة والموثوقية.": "Measuring performance, accuracy, and reliability.",

    "4. أنواع الذكاء الاصطناعي حسب نطاق القدرة": "4. Types of AI Based on Capability",
    "الذكاء الاصطناعي الضيق": "Narrow Artificial Intelligence",
    "أنظمة مصممة لمهمة أو مجموعة مهام محددة، مثل الترجمة والتعرف على الوجوه وأنظمة التوصية.":
    "Systems designed for one specific task or a limited group of tasks, such as translation, facial recognition, and recommendation systems.",

    "الذكاء الاصطناعي العام": "Artificial General Intelligence",
    "مفهوم افتراضي لنظام يمتلك مرونة معرفية واسعة عبر مجالات متعددة بمستوى يقارب الإنسان. لا يوجد اتفاق علمي على وجود نظام يحقق هذا المفهوم حتى الآن.":
    "A hypothetical concept describing a system with broad cognitive abilities across many fields at a level comparable to humans. There is currently no scientific consensus that such a system exists.",

    "الذكاء الفائق": "Superintelligence",
    "تصور نظري لنظام تتجاوز قدراته المعرفية قدرات الإنسان في معظم المجالات، ويظل موضوعًا للنقاش والدراسة المستقبلية.":
    "A theoretical concept describing a system whose cognitive abilities exceed human abilities in most fields. It remains a subject of discussion and future research.",

    "5. أبرز التطبيقات": "5. Main Applications",
    "المساعدات الرقمية وأنظمة المحادثة.": "Digital assistants and conversational systems.",
    "التعرف على الصور والأصوات.": "Image and speech recognition.",
    "الترجمة الآلية وتحليل النصوص.": "Machine translation and text analysis.",
    "التوصيات في منصات المحتوى والتجارة.": "Recommendations on content and shopping platforms.",
    "مساعدة الأطباء في تحليل بعض البيانات الطبية.": "Assisting doctors in analyzing certain medical data.",
    "الروبوتات والأنظمة ذاتية التحكم.": "Robotics and autonomous systems.",

    "6. الفوائد والقيود": "6. Benefits and Limitations",
    "تشمل الفوائد زيادة الكفاءة، وتسريع تحليل المعلومات، وأتمتة المهام المتكررة، ومساعدة الإنسان على اتخاذ قرارات أكثر استنارة. لكن النتائج تعتمد على جودة البيانات والتصميم والاختبار، وقد تظهر أخطاء أو تحيزات أو مشكلات في الخصوصية.":
    "Benefits include increased efficiency, faster information analysis, automation of repetitive tasks, and support for better-informed human decisions. However, results depend on data quality, system design, and testing. Errors, bias, and privacy problems may still occur.",

    "التعلم الآلي: جعل الأنظمة تتعلم الأنماط من البيانات.": "Machine Learning: Enabling systems to learn patterns from data.",
    "1. تعريف التعلم الآلي": "1. Definition of Machine Learning",
    "التعلم الآلي هو أحد فروع الذكاء الاصطناعي، ويهتم بتطوير خوارزميات تسمح للحاسوب بالتعلم من البيانات وتحسين أدائه في مهمة معينة دون الحاجة إلى كتابة تعليمات منفصلة لكل حالة ممكنة.":
    "Machine Learning is a branch of Artificial Intelligence concerned with developing algorithms that allow computers to learn from data and improve their performance on a task without requiring separate instructions for every possible situation.",

    "يتعلم النموذج العلاقات والأنماط من أمثلة سابقة، ثم يستخدم ما تعلمه لإجراء تنبؤات أو تصنيفات على بيانات جديدة.":
    "A model learns relationships and patterns from previous examples, then uses what it has learned to make predictions or classifications on new data.",

    "2. الفرق عن البرمجة التقليدية": "2. Difference from Traditional Programming",
    "البرمجة التقليدية": "Traditional Programming",
    "بيانات + قواعد يكتبها المبرمج ← نتائج.": "Data + rules written by the programmer → Results.",
    "التعلم الآلي": "Machine Learning",
    "بيانات + أمثلة معروفة ← نموذج يتعلم القواعد والأنماط.": "Data + known examples → A model that learns rules and patterns.",

    "3. مراحل بناء نموذج تعلم آلي": "3. Steps for Building a Machine Learning Model",
    "جمع البيانات:": "Data Collection:",
    "تحديد مصادر مناسبة للمشكلة.": "Identify suitable data sources for the problem.",
    "تنظيف البيانات:": "Data Cleaning:",
    "معالجة القيم المفقودة والتكرار والأخطاء.": "Handle missing values, duplicates, and errors.",
    "اختيار الخصائص:": "Feature Selection:",
    "تحديد المعلومات المفيدة للتعلم.": "Identify the information useful for learning.",
    "تقسيم البيانات:": "Data Splitting:",
    "إعداد مجموعات التدريب والتحقق والاختبار.": "Prepare training, validation, and testing datasets.",
    "اختيار الخوارزمية:": "Algorithm Selection:",
    "اختيار الطريقة المناسبة لطبيعة المهمة.": "Choose a method suitable for the task.",
    "التدريب:": "Training:",
    "ضبط معاملات النموذج باستخدام بيانات التدريب.": "Adjust the model's parameters using training data.",
    "التقييم:": "Evaluation:",
    "قياس الأداء على بيانات لم يرها النموذج أثناء التدريب.": "Measure performance using data the model has not seen during training.",
    "النشر والمتابعة:": "Deployment and Monitoring:",
    "استخدام النموذج ومراقبة أدائه بمرور الوقت.": "Use the model and monitor its performance over time.",

    "4. الأنواع الرئيسية للتعلم الآلي": "4. Main Types of Machine Learning",
    "التعلم الخاضع للإشراف: يتدرب النموذج على بيانات تحتوي على أمثلة وإجابات صحيحة معروفة.":
    "Supervised Learning: The model is trained on data containing examples with known correct answers.",
    "مثال:": "Example:",
    "تصنيف رسائل البريد إلى مزعجة وغير مزعجة.": "Classifying emails as spam or not spam.",

    "التعلم غير الخاضع للإشراف: يبحث النموذج عن مجموعات أو أنماط في بيانات لا تحتوي على إجابات محددة مسبقًا.":
    "Unsupervised Learning: The model searches for groups or patterns in data that does not contain predefined answers.",
    "تقسيم العملاء إلى مجموعات حسب سلوك الشراء.": "Grouping customers according to their purchasing behavior.",

    "التعلم المعزز: يتعلم النظام من التفاعل مع بيئة، ويحصل على مكافآت أو عقوبات وفقًا للنتائج.":
    "Reinforcement Learning: The system learns by interacting with an environment and receives rewards or penalties based on its results.",
    "تدريب وكيل افتراضي على لعبة.": "Training a virtual agent to play a game.",

    "5. خوارزميات مشهورة": "5. Well-Known Algorithms",
    "الانحدار الخطي للتنبؤ بالقيم الرقمية.": "Linear Regression: Predicting numerical values.",
    "أشجار القرار للتصنيف أو التنبؤ.": "Decision Trees: Classification or prediction.",
    "مجموعة من أشجار القرار لتحسين الاستقرار.": "Random Forest: A collection of decision trees that can improve stability.",
    "التصنيف اعتمادًا على أقرب الأمثلة.": "K-Nearest Neighbors: Classification based on the closest examples.",
    "خوارزميات للفصل بين الفئات.": "Support Vector Machines: Algorithms used to separate classes.",
    "تجميع البيانات في مجموعات.": "K-Means: Grouping data into clusters.",

    "6. التحديات": "6. Challenges",
    "قد يعاني النموذج من فرط التخصيص (Overfitting)، أي حفظ تفاصيل بيانات التدريب بدلًا من تعلم أنماط قابلة للتعميم. كما قد يتأثر بجودة البيانات أو اختلال تمثيل الفئات، ولذلك يجب استخدام تقييم مناسب ومراقبة الأداء بعد النشر.":
    "A model may suffer from overfitting, which means memorizing details from training data instead of learning patterns that generalize to new data. Performance may also be affected by data quality or class imbalance. Appropriate evaluation and monitoring after deployment are therefore essential.",

    "التعلم العميق: شبكات عصبية متعددة الطبقات تتعلم تمثيلات معقدة.": "Deep Learning: Multilayer neural networks that learn complex representations.",
    "1. تعريف التعلم العميق": "1. Definition of Deep Learning",
    "التعلم العميق هو فرع من التعلم الآلي يعتمد على الشبكات العصبية الاصطناعية ذات الطبقات المتعددة. تسمح هذه الطبقات للنموذج بتعلم تمثيلات متدرجة للبيانات، بدءًا من الخصائص البسيطة وصولًا إلى الأنماط الأكثر تعقيدًا.":
    "Deep Learning is a branch of Machine Learning based on artificial neural networks with multiple layers. These layers allow a model to learn increasingly complex representations of data, starting with simple features and progressing to more advanced patterns.",

    "2. الشبكات العصبية الاصطناعية": "2. Artificial Neural Networks",
    "تتكون الشبكة العصبية من وحدات حسابية مترابطة تسمى العصبونات الاصطناعية. تستقبل كل وحدة مدخلات، وتطبق عليها أوزانًا ودالة تنشيط، ثم تمرر الناتج إلى الطبقة التالية.":
    "A neural network consists of interconnected computational units called artificial neurons. Each unit receives inputs, applies weights and an activation function, and then passes its output to the next layer.",

    "3. طبقات الشبكة العصبية": "3. Neural Network Layers",
    "طبقة الإدخال:": "Input Layer:",
    "تستقبل البيانات الأولية.": "Receives the initial data.",
    "الطبقات المخفية:": "Hidden Layers:",
    "تعالج المعلومات وتتعلم العلاقات والخصائص.": "Process information and learn relationships and features.",
    "طبقة الإخراج:": "Output Layer:",
    "تنتج التنبؤ أو التصنيف أو المحتوى المطلوب.": "Produces the required prediction, classification, or content.",

    "4. كيف تتعلم الشبكة؟": "4. How Does a Neural Network Learn?",
    "أثناء التدريب تنتج الشبكة مخرجات، ثم تُقارن هذه المخرجات بالقيم المستهدفة باستخدام دالة خسارة (Loss Function). بعد ذلك تُحسب المشتقات باستخدام الانتشار العكسي (Backpropagation)، وتُحدّث الأوزان باستخدام خوارزميات التحسين مثل Gradient Descent.":
    "During training, the network produces outputs that are compared with target values using a loss function. Derivatives are then calculated through backpropagation, and weights are updated using optimization algorithms such as Gradient Descent.",

    "5. أنواع معمارية مشهورة": "5. Popular Architectures",
    "الشبكات الالتفافية، وتستخدم على نطاق واسع في تحليل الصور والبيانات ذات البنية المكانية.":
    "Convolutional Neural Networks are widely used for image analysis and data with spatial structures.",
    "الشبكات المتكررة، صممت لمعالجة التسلسلات والبيانات التي يعتمد فيها العنصر على سياق سابق.":
    "Recurrent Neural Networks were designed to process sequences and data in which each element depends on previous context.",
    "أنواع من الشبكات المتكررة تستخدم آليات بوابات للمساعدة في التعامل مع الاعتماد طويل المدى.":
    "Types of recurrent networks that use gating mechanisms to help manage long-term dependencies.",
    "معمارية تعتمد على آلية الانتباه، وأصبحت أساسية في كثير من نماذج اللغة والأنظمة التوليدية الحديثة.":
    "An architecture based on the attention mechanism that has become fundamental to many modern language models and generative systems.",

    "6. متطلبات التعلم العميق": "6. Deep Learning Requirements",
    "يحتاج تدريب النماذج العميقة غالبًا إلى كميات كبيرة من البيانات والقدرة الحاسوبية والوقت. وتستخدم وحدات معالجة الرسوميات (GPUs) أو مسرعات متخصصة لتسريع العمليات الحسابية.":
    "Training deep models often requires large amounts of data, computing power, and time. Graphics Processing Units (GPUs) and specialized accelerators are used to speed up calculations.",

    "7. التطبيقات": "7. Applications",
    "التعرف على الصور والأشياء.": "Image and object recognition.",
    "تحويل الكلام إلى نص والتعرف على الصوت.": "Speech-to-text conversion and speech recognition.",
    "تحليل الصور الطبية.": "Medical image analysis.",
    "معالجة اللغة الطبيعية.": "Natural Language Processing.",
    "أنظمة الترجمة والتلخيص.": "Translation and summarization systems.",
    "النماذج التوليدية الحديثة.": "Modern generative models.",

    "الذكاء الاصطناعي التوليدي: إنشاء محتوى جديد اعتمادًا على ما تعلمه النموذج.":
    "Generative AI: Creating new content based on what a model has learned.",

    "1. تعريف الذكاء الاصطناعي التوليدي": "1. Definition of Generative AI",
    "الذكاء الاصطناعي التوليدي هو مجموعة من الأساليب والأنظمة التي تنتج محتوى جديدًا يشبه الأنماط الموجودة في بيانات التدريب. ويمكن أن يكون هذا المحتوى نصًا أو صورة أو صوتًا أو فيديو أو شيفرة برمجية.":
    "Generative AI is a group of methods and systems that produce new content resembling patterns found in training data. This content may include text, images, audio, video, or computer code.",

    "لا يعني وصف المحتوى بأنه جديد أنه صحيح بالضرورة أو أنه يعكس فهمًا بشريًا. فالنموذج يولد مخرجات وفق آليات رياضية واحتمالية، وقد ينتج معلومات غير دقيقة.":
    "Describing content as new does not mean it is necessarily correct or that it reflects human understanding. A model generates outputs using mathematical and probabilistic processes and may produce inaccurate information.",

    "2. كيف يعمل؟": "2. How Does It Work?",
    "جمع بيانات مناسبة وتجهيزها وفق متطلبات النموذج.": "Collect suitable data and prepare it according to the model's requirements.",
    "تدريب النموذج على تعلم الأنماط والعلاقات.": "Train the model to learn patterns and relationships.",
    "إجراء ضبط إضافي أو تحسين لسلوك النموذج عند الحاجة.": "Apply additional fine-tuning or behavior optimization when needed.",
    "استقبال طلب المستخدم أو المدخلات.": "Receive the user's prompt or input.",
    "توليد المحتوى بناءً على المدخلات والسياق.": "Generate content based on the input and context.",
    "تقييم المخرجات ومراجعتها قبل الاعتماد عليها.": "Evaluate and review outputs before relying on them.",

    "3. أشكال المحتوى التوليدي": "3. Types of Generated Content",
    "كتابة النصوص والتلخيص والترجمة والإجابة عن الأسئلة.": "Writing, summarization, translation, and answering questions.",
    "إنشاء الصور والتصميمات من أوصاف نصية أو مدخلات بصرية.": "Creating images and designs from text descriptions or visual inputs.",
    "توليد الكلام والأصوات والموسيقى باستخدام نماذج متخصصة.": "Generating speech, sounds, and music using specialized models.",
    "إنشاء مقاطع فيديو أو تحريك مشاهد وفق وصف أو صور مرجعية.": "Creating video clips or animating scenes based on descriptions or reference images.",
    "اقتراح الشيفرات وشرحها والمساعدة في اكتشاف الأخطاء البرمجية.":
    "Suggesting and explaining code and helping identify programming errors.",
    "معالجة أكثر من نوع من البيانات، مثل النص والصورة والصوت معًا.":
    "Processing more than one type of data, such as text, images, and audio together.",

    "4. النماذج اللغوية الكبيرة": "4. Large Language Models",
    "النماذج اللغوية الكبيرة (LLMs) هي نماذج مدربة على كميات ضخمة من النصوص، وتستخدم غالبًا معمارية Transformer. تتعلم هذه النماذج العلاقات بين الكلمات والرموز، ويمكنها أداء مهام مثل التلخيص والترجمة والإجابة عن الأسئلة وتوليد النصوص.":
    "Large Language Models (LLMs) are trained on enormous amounts of text and often use the Transformer architecture. They learn relationships between words and tokens and can perform tasks such as summarization, translation, question answering, and text generation.",

    "5. التنبؤ مقابل التوليد": "5. Prediction vs. Generation",
    "قد يستخدم نموذج تقليدي التنبؤ لتحديد الفئة التي تنتمي إليها صورة أو تقدير قيمة رقمية. أما النموذج التوليدي فيهدف إلى إنشاء عينة جديدة، مثل كتابة فقرة أو توليد صورة. ومع ذلك، يمكن أن يجمع النظام الواحد بين قدرات التنبؤ والتوليد.":
    "A traditional model may make predictions, such as identifying an image category or estimating a numerical value. A generative model aims to create a new sample, such as writing a paragraph or generating an image. However, a single system can combine both prediction and generation capabilities.",

    "6. القيود والمخاطر": "6. Limitations and Risks",
    "إنتاج معلومات غير صحيحة أو مختلقة.": "Producing incorrect or fabricated information.",
    "إعادة إنتاج تحيزات موجودة في بيانات التدريب.": "Reproducing biases present in training data.",
    "احتمال انتهاك الخصوصية أو حقوق الملكية الفكرية.": "Potential violations of privacy or intellectual property rights.",
    "إمكانية استخدام المحتوى في التضليل أو انتحال الهوية.": "The possibility of using generated content for misinformation or impersonation.",
    "الحاجة إلى مراجعة بشرية في الاستخدامات الحساسة.": "The need for human review in sensitive applications.",

    "العلاقة بين AI وML وDL": "The Relationship Between AI, ML, and DL",
    "يمكن توضيح العلاقة الأساسية باعتبار الذكاء الاصطناعي المجال الأوسع، والتعلم الآلي فرعًا منه، والتعلم العميق فرعًا من التعلم الآلي. لكن الذكاء الاصطناعي التوليدي ليس بالضرورة مستوى رابعًا داخل هذا التسلسل؛ بل هو مجال للقدرات والمهام التوليدية، وتعتمد كثير من أنظمته الحديثة على التعلم العميق.":
    "The basic relationship can be described as follows: Artificial Intelligence is the broadest field, Machine Learning is a subfield of AI, and Deep Learning is a subfield of Machine Learning. However, Generative AI is not necessarily a fourth level in this hierarchy. It is a category of generative capabilities and tasks, and many modern systems rely on Deep Learning.",

    "المجال الأوسع": "The Broadest Field",
    "التعلم من البيانات": "Learning from Data",
    "الشبكات العصبية العميقة": "Deep Neural Networks",
    "قدرة أو فئة من المهام يمكن تنفيذها بنماذج تعتمد على DL وغيرها من الأساليب التوليدية.":
    "A capability or category of tasks that can be performed using Deep Learning models and other generative methods.",

    "وجه المقارنة": "Comparison",
    "المفهوم": "Concept",
    "مجال شامل": "A broad field",
    "فرع من AI": "A subfield of AI",
    "فرع من ML": "A subfield of ML",
    "قدرة توليدية": "A generative capability",
    "الهدف": "Goal",
    "تنفيذ مهام ذكية": "Perform intelligent tasks",
    "تعلم الأنماط": "Learn patterns",
    "تعلم تمثيلات عميقة": "Learn deep representations",
    "إنشاء محتوى": "Create content",
    "الأساس": "Foundation",
    "قواعد ونماذج وأساليب متنوعة": "Rules, models, and various methods",
    "خوارزميات وبيانات": "Algorithms and data",
    "شبكات عصبية متعددة الطبقات": "Multilayer neural networks",
    "نماذج توليدية": "Generative models",
    "المخرجات": "Outputs",
    "قرارات أو تنبؤات أو أفعال": "Decisions, predictions, or actions",
    "تصنيف أو تنبؤ": "Classification or prediction",
    "تمثيلات وتنبؤات": "Representations and predictions",
    "نصوص وصور وصوت وغيرها": "Text, images, audio, and more",
    "مثال": "Example",
    "نظام خبير": "Expert system",
    "توقع الأسعار": "Price prediction",
    "التعرف على الصور": "Image recognition",
    "إنشاء صورة من وصف": "Generating an image from a description",

    "تحليل الصور الطبية، ودعم البحث الطبي، والمساعدة في اكتشاف أنماط قد تحتاج إلى مراجعة الطبيب.":
    "Analyzing medical images, supporting medical research, and helping identify patterns that may require a doctor's review.",
    "التعلم الشخصي، وشرح المفاهيم، وتوليد أسئلة تدريبية، ومساعدة المعلمين في إعداد المواد التعليمية.":
    "Personalized learning, explaining concepts, generating practice questions, and helping teachers prepare educational materials.",
    "تحليل حركة المرور، وتحسين المسارات، ودعم أنظمة مساعدة السائق.":
    "Traffic analysis, route optimization, and support for driver-assistance systems.",
    "تحليل سلوك العملاء، والتنبؤ بالطلب، وأتمتة بعض إجراءات خدمة العملاء.":
    "Analyzing customer behavior, predicting demand, and automating certain customer service processes.",
    "تحليل البيانات العلمية، ومساعدة الباحثين على استكشاف العلاقات بين المتغيرات.":
    "Analyzing scientific data and helping researchers explore relationships between variables.",
    "المساعدة في التصميم والكتابة والإنتاج المرئي والسمعي وتطوير الأفكار الإبداعية.":
    "Assisting with design, writing, visual and audio production, and the development of creative ideas.",

    "1. الخصوصية وحماية البيانات": "1. Privacy and Data Protection",
    "تحتاج أنظمة الذكاء الاصطناعي إلى التعامل مع البيانات بطريقة مسؤولة، مع احترام حقوق الأفراد وتطبيق ضوابط مناسبة لجمع المعلومات واستخدامها وتخزينها.":
    "AI systems must handle data responsibly, respect individual rights, and apply appropriate controls when collecting, using, and storing information.",

    "2. التحيز والعدالة": "2. Bias and Fairness",
    "إذا كانت بيانات التدريب غير متوازنة أو تعكس تحيزات اجتماعية، فقد تتعلم النماذج أنماطًا غير عادلة. لذلك ينبغي اختبار الأداء على مجموعات متنوعة ومراجعة النتائج باستمرار.":
    "If training data is unbalanced or reflects social biases, models may learn unfair patterns. Performance should therefore be tested across diverse groups and results should be reviewed regularly.",

    "3. الشفافية وقابلية التفسير": "3. Transparency and Explainability",
    "قد يكون من الصعب تفسير بعض النماذج المعقدة. وتزداد أهمية تقديم معلومات واضحة حول قدرات النظام وحدوده، خاصة في المجالات التي تؤثر على حياة الناس.":
    "Some complex models can be difficult to interpret. Providing clear information about a system's capabilities and limitations is especially important in fields that affect people's lives.",

    "4. الموثوقية والأمان": "4. Reliability and Security",
    "قد تخطئ الأنظمة أو تتعرض لمحاولات تضليل أو مدخلات مصممة للتأثير على نتائجها. ويجب اختبارها وحمايتها قبل استخدامها في تطبيقات مهمة.":
    "Systems may make mistakes or face misleading attempts and inputs designed to influence their results. They must be tested and protected before being used in important applications.",

    "5. الملكية الفكرية": "5. Intellectual Property",
    "يثير استخدام المحتوى في التدريب وتوليد الأعمال الجديدة أسئلة حول حقوق أصحاب الأعمال ومصادر البيانات، ويجب مراعاة القوانين والسياسات المعمول بها.":
    "Using content for training and generating new works raises questions about creators' rights and data sources. Applicable laws and policies must be considered.",

    "6. الاستخدام المسؤول": "6. Responsible Use",
    "يتطلب الاستخدام المسؤول تحديد الغرض من النظام، وتقييم المخاطر، وتوفير رقابة بشرية مناسبة، وإبلاغ المستخدمين بحدود التقنية، وعدم الاعتماد على مخرجاتها دون تحقق عندما تكون النتائج مهمة.":
    "Responsible use requires defining the system's purpose, assessing risks, providing appropriate human oversight, informing users about the technology's limitations, and verifying outputs before relying on them in important situations.",

    "من المتوقع استمرار تطور أنظمة الذكاء الاصطناعي من حيث الكفاءة والقدرة على التعامل مع أنواع متعددة من البيانات. ويشمل ذلك تحسين النماذج متعددة الوسائط، وتطوير أنظمة أكثر تخصصًا، وتقليل تكلفة التدريب والتشغيل.":
    "AI systems are expected to continue improving in efficiency and their ability to handle multiple types of data. This includes better multimodal models, more specialized systems, and lower training and operating costs.",

    "اتجاهات مستقبلية مهمة": "Important Future Trends",
    "أنظمة تجمع بين النص والصورة والصوت والفيديو.": "Systems that combine text, images, audio, and video.",
    "أنظمة تستطيع تنفيذ سلسلة من المهام ضمن حدود وصلاحيات محددة.":
    "Systems capable of performing a sequence of tasks within defined limits and permissions.",
    "تشغيل نماذج الذكاء الاصطناعي على الأجهزة المحلية.": "Running AI models directly on local devices.",
    "تحسين فهم أسباب قرارات النماذج.": "Improving understanding of the reasons behind model decisions.",
    "تعزيز الأمان والعدالة والخصوصية والشفافية.": "Strengthening safety, fairness, privacy, and transparency.",
    "دعم البحث والاكتشاف العلمي في مجالات متعددة.": "Supporting research and scientific discovery across multiple fields.",

    "دور الإنسان": "The Role of Humans",
    "لا يقتصر مستقبل الذكاء الاصطناعي على تطوير النماذج، بل يعتمد أيضًا على قدرة المجتمعات على وضع قواعد مناسبة، وتطوير التعليم والمهارات، وتحقيق التوازن بين الابتكار وحماية الإنسان.":
    "The future of AI is not limited to developing models. It also depends on society's ability to establish appropriate rules, improve education and skills, and balance innovation with human protection.",

    "أوضح البحث أن الذكاء الاصطناعي يمثل مجالًا واسعًا يضم أساليب متعددة لبناء أنظمة قادرة على أداء مهام ذكية. ويعد التعلم الآلي أحد فروعه التي تعتمد على اكتشاف الأنماط من البيانات، بينما يمثل التعلم العميق مجموعة من الأساليب القائمة على الشبكات العصبية متعددة الطبقات.":
    "This research has shown that Artificial Intelligence is a broad field containing various methods for building systems capable of performing intelligent tasks. Machine Learning is one of its subfields and focuses on discovering patterns in data, while Deep Learning consists of methods based on multilayer neural networks.",

    "أما الذكاء الاصطناعي التوليدي فيركز على إنشاء محتوى جديد، ويعتمد كثير من تطبيقاته الحديثة على نماذج التعلم العميق. وبذلك فإن العلاقة بين المجالات ليست مجرد تشابه في الأسماء، بل هي علاقة علمية وتقنية تتضح من أهداف كل مجال وطريقة عمله.":
    "Generative AI focuses on creating new content, and many of its modern applications rely on Deep Learning models. The relationship between these fields is therefore more than a similarity in names; it is a scientific and technical relationship reflected in their goals and working methods.",

    "التوصيات": "Recommendations",
    "تعلم أساسيات البرمجة والرياضيات والإحصاء لفهم الذكاء الاصطناعي.":
    "Learn the fundamentals of programming, mathematics, and statistics to understand AI.",
    "استخدام مصادر علمية موثوقة عند دراسة التقنيات الحديثة.":
    "Use reliable scientific sources when studying modern technologies.",
    "التحقق من المعلومات التي تنتجها النماذج التوليدية.":
    "Verify information produced by generative models.",
    "احترام الخصوصية وحقوق الملكية الفكرية.":
    "Respect privacy and intellectual property rights.",
    "تعزيز الوعي بالمخاطر الأخلاقية والاجتماعية.":
    "Increase awareness of ethical and social risks.",
    "استخدام الذكاء الاصطناعي كأداة مساعدة تدعم التفكير البشري ولا تلغيه.":
    "Use AI as a supporting tool that enhances human thinking rather than replacing it.",

    "مصادر علمية وتعليمية يمكن الرجوع إليها للتحقق والتوسع.":
    "Scientific and educational references for verification and further study.",
    "مبادئ منظمة التعاون الاقتصادي والتنمية المتعلقة بالذكاء الاصطناعي الموثوق والمسؤول.":
    "The OECD principles concerning trustworthy and responsible Artificial Intelligence.",
    "مقدمة تعليمية لمفاهيم التعلم الآلي وتطبيقاته.":
    "An educational introduction to Machine Learning concepts and applications.",
    "كتاب أكاديمي من تأليف Ian Goodfellow وYoshua Bengio وAaron Courville.":
    "An academic textbook written by Ian Goodfellow, Yoshua Bengio, and Aaron Courville.",
    "البحث العلمي الذي قدم معمارية Transformer عام 2017.":
    "The research paper that introduced the Transformer architecture in 2017.",
    "مرجع تقني لمخاطر الذكاء الاصطناعي التوليدي وإدارتها.":
    "A technical reference on Generative AI risks and their management.",
    "مواد تدريبية ومعلومات تعليمية حول الذكاء الاصطناعي والتعلم الآلي.":
    "Training materials and educational information about Artificial Intelligence and Machine Learning.",
    "ملاحظة: تم إعداد هذا البحث لأغراض تعليمية. ينبغي الرجوع إلى النصوص الأصلية للمراجع عند الاقتباس الأكاديمي أو التحقق من التفاصيل.":
    "Note: This research was prepared for educational purposes. The original references should be consulted when making academic citations or verifying details.",

    "خلف كل مشروع ناجح فريق يعمل بهدف واحد.": "Behind every successful project is a team working toward one goal.",
    "Research Leader & Project Coordinator": "Research Leader & Project Coordinator",
    "Research Team": "Research Team"
  };

  // ==============================
  // 2. SAVE ORIGINAL TEXT NODES
  // ==============================

  const originalText = new WeakMap();

  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT
  );

  let textNode;

  while ((textNode = walker.nextNode())) {
    if (textNode.nodeValue.trim()) {
      originalText.set(textNode, textNode.nodeValue);
    }
  }

  // ==============================
  // 3. LANGUAGE SYSTEM
  // ==============================

  const languageBtn = document.getElementById("languageBtn");

  function changeLanguage(language) {
    const isEnglish = language === "en";

    document.documentElement.lang = language;
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";

    // Translate elements with data-ar and data-en
    document.querySelectorAll("[data-ar][data-en]").forEach(element => {
      element.textContent = isEnglish
        ? element.dataset.en
        : element.dataset.ar;
    });

    // Translate all remaining text nodes
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );

    let node;

    while ((node = walker.nextNode())) {
      const original = originalText.get(node);

      if (!original || !original.trim()) continue;

      // Do not overwrite elements already handled by data-ar/data-en
      if (node.parentElement?.closest("[data-ar][data-en]")) continue;

      const cleanText = original.trim();

      if (isEnglish && translations[cleanText]) {
        const leading = original.match(/^\s*/)?.[0] || "";
        const trailing = original.match(/\s*$/)?.[0] || "";

        node.nodeValue = leading + translations[cleanText] + trailing;
      } else {
        node.nodeValue = original;
      }
    }

    if (languageBtn) {
      languageBtn.textContent = isEnglish ? "AR" : "EN";
      languageBtn.title = isEnglish
        ? "Switch to Arabic"
        : "Switch to English";
    }

    localStorage.setItem("siteLanguage", language);
  }

  const savedLanguage = localStorage.getItem("siteLanguage") || "ar";
  changeLanguage(savedLanguage);

  languageBtn?.addEventListener("click", () => {
    const currentLanguage = document.documentElement.lang;
    changeLanguage(currentLanguage === "ar" ? "en" : "ar");
  });

  // ==============================
  // 4. THEME SWITCHER
  // ==============================

  const themeBtn = document.getElementById("themeBtn");

  function applyTheme(theme) {
    document.body.classList.toggle("light-mode", theme === "light");

    if (themeBtn) {
      themeBtn.textContent = theme === "light" ? "☾" : "☀";
    }

    localStorage.setItem("siteTheme", theme);
  }

  applyTheme(localStorage.getItem("siteTheme") || "dark");

  themeBtn?.addEventListener("click", () => {
    const isLight = document.body.classList.contains("light-mode");
    applyTheme(isLight ? "dark" : "light");
  });

  // ==============================
  // 5. WELCOME SCREEN
  // ==============================

  const welcomeScreen = document.getElementById("welcomeScreen");
  const enterBtn = document.getElementById("enterBtn");

  function closeWelcome() {
    if (welcomeScreen) {
      welcomeScreen.classList.add("hide");

      setTimeout(() => {
        welcomeScreen.style.display = "none";
      }, 700);

      sessionStorage.setItem("welcomeSeen", "true");
    }
  }

  if (sessionStorage.getItem("welcomeSeen") === "true") {
    if (welcomeScreen) welcomeScreen.style.display = "none";
  }

  enterBtn?.addEventListener("click", closeWelcome);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeWelcome();
  });

  // ==============================
  // 6. MOBILE NAVIGATION
  // ==============================

  const menuBtn = document.getElementById("menuBtn");
  const navigation = document.getElementById("navigation");

  menuBtn?.addEventListener("click", () => {
    navigation?.classList.toggle("active");
  });

  navigation?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
    });
  });

  document.addEventListener("click", event => {
    if (
      navigation &&
      menuBtn &&
      !navigation.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {
      navigation.classList.remove("active");
    }
  });

  // ==============================
  // 7. SCROLL PROGRESS
  // ==============================

  const progressBar = document.getElementById("scrollProgress");

  function updateProgress() {
    const scrollTop = window.scrollY;
    const documentHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = documentHeight > 0
      ? (scrollTop / documentHeight) * 100
      : 0;

    if (progressBar) {
      progressBar.style.width = progress + "%";
    }
  }

  window.addEventListener("scroll", updateProgress);
  updateProgress();

  // ==============================
  // 8. BACK TO TOP
  // ==============================

  const topBtn = document.getElementById("topBtn");

  window.addEventListener("scroll", () => {
    if (topBtn) {
      topBtn.classList.toggle("show", window.scrollY > 400);
    }
  });

  topBtn?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // ==============================
  // 9. REVEAL ANIMATIONS
  // ==============================

  const revealElements = document.querySelectorAll(
    ".article-section, .contents-card, .application-card, .source-card, .team-card, .info-card"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // ==============================
  // 10. PDF / PRINT
  // ==============================

  const pdfBtn = document.getElementById("pdfBtn");

  pdfBtn?.addEventListener("click", () => {
    window.print();
  });

  // ==============================
  // 11. CONSOLE MESSAGE
  // ==============================

  console.log(
    "%c AI TECHNOLOGY PROJECT ",
    "background:#07131f;color:#00e5ff;font-size:18px;padding:10px;font-weight:bold;"
  );

});
