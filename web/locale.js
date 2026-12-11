const interfaceText = {
  en: {
    skip:'Skip to content', nav:'Project navigation', overview:'Overview', cases:'Cases', demo:'Run a demo', audit:'Code audit', github:'GitHub', menuLanguage:'العربية', languageLabel:'Switch to Arabic', title:'PortNexus — CS 201 Project',
    course:'CS 201 · FALL 2026–2027', hero:'Automated Container Terminal', heroText:'An interactive guide to the assignment. Learn what each task does in the terminal, then run the algorithms on a sample.',
    explore:'Explore the four cases', photo:'Container terminal · aerial view', model:'Interactive shipping container', rotate:'Drag to rotate · arrow keys also work', resetView:'Reset view', replay:'Replay loading', case:'Case', task:'Task', tasks:'tasks', indexTitle:'The four cases', indexText:'Follow the order of the instructor’s assignment. Each task explains the problem, input and output.',
    traceTitle:'A 100-ton vessel', traceText:'Try the instructor’s hand-trace example and compare the mixed greedy plan, the exact solution and the fractional upper bound.', traceLink:'Open the vessel example',
    casePurpose:'What this case does', lesson:'What does this task do?', input:'What you enter', output:'What you get', example:'Example to try', scenario:'Run the example', data:'Input data', run:'Run comparison', reset:'Reset sample', results:'Results', analysis:'Complexity and analysis', noRows:'No rows to display.', caseReport:'Case report on GitHub', team:'Project team',
    invalid:'Enter a valid numeric input in the supported range.', indexNote:'Linear reports the original index. Binary search reports the sorted index.',
    fragments:'Fragments', finding:'Finding', tightBound:'Tight bound', inspect:'Inspect a fragment', original:'Original code', revised:'Corrected code', fragment:'Fragment', before:'Before', after:'After', memory:'Extra space after', oldNew:'Before and after',
    f5Title:'F5 · Constant result', f5Help:'Both recursive calls return zero, so the result can be returned directly.',
    f8Title:'F8 · Iterative Fibonacci', f8Help:'Two accumulators avoid repeated recursion. The checked C++ result supports n ≤ 93.',
    auditTime:'Reference timings in milliseconds (Node.js). The original F5 was stopped after 20 million calls for n=30 and n=40.',
    openAudit:'See the defect report', openCase:'Open case', loadInstructor:'Load the assignment example', defaultExample:'Load the sample', limits:'Use the input format shown below.'
  },
  ar: {
    skip:'انتقل إلى المحتوى', nav:'التنقّل في المشروع', overview:'الرئيسية', cases:'الحالات', demo:'جرّب مثالًا', audit:'تدقيق الكود', github:'GitHub', menuLanguage:'English', languageLabel:'التبديل إلى الإنجليزية', title:'PortNexus — مشروع تصميم الخوارزميات',
    course:'⁦CS 201⁩ · خريف ⁦2026–2027⁩', hero:'محطة الحاويات الآلية', heroText:'دليل تفاعلي للتكليف. افهم دور كل مهمة في الميناء، ثم جرّب الخوارزميات على مثال جاهز.',
    explore:'استكشف الحالات الأربع', photo:'منظر جوي لمحطة حاويات', model:'حاوية شحن تفاعلية', rotate:'اسحب لتدوير الحاوية أو استخدم مفاتيح الأسهم', resetView:'إعادة الزاوية', replay:'أعد حركة التحميل', case:'الحالة', task:'المهمة', tasks:'مهام', indexTitle:'حالات المشروع الأربع', indexText:'بنفس ترتيب ملف التكليف. في كل مهمة شرح للمشكلة والمدخلات والناتج.',
    traceTitle:'تحميل سفينة سعتها 100 طن', traceText:'جرّب مثال التتبّع اليدوي من التكليف وقارن التحميل الجشع والحل الأمثل والحد الأعلى الكسري.', traceLink:'افتح مثال تحميل السفينة',
    casePurpose:'الحالة دي بتعمل إيه؟', lesson:'التاسك ده بيعمل إيه؟', input:'هتدخل إيه؟', output:'هيطلع لك إيه؟', example:'مثال للتجربة', scenario:'شغّل المثال', data:'المدخلات', run:'شغّل المقارنة', reset:'إعادة المثال', results:'النتائج', analysis:'التعقيد والتحليل', noRows:'لا توجد صفوف لعرضها.', caseReport:'تقرير الحالة على GitHub', team:'فريق المشروع',
    invalid:'أدخل قيمة رقمية صالحة ضمن النطاق المسموح.', indexNote:'البحث الخطي يعرض الفهرس في القائمة الأصلية، والبحث الثنائي يعرض الفهرس في القائمة المرتبة.',
    fragments:'مقاطع الكود', finding:'الملاحظة', tightBound:'التعقيد المحكم', inspect:'افحص مقطعًا', original:'الكود الأصلي', revised:'الكود المصحّح', fragment:'المقطع', before:'قبل', after:'بعد', memory:'المساحة الإضافية بعد التحسين', oldNew:'قبل التحسين وبعده',
    f5Title:'F5 · نتيجة ثابتة', f5Help:'الاستدعاءان العوديان يرجعان صفرًا دائمًا، فممكن نرجع الصفر مباشرة.',
    f8Title:'F8 · فيبوناتشي بحلقة', f8Help:'بنحتفظ بآخر نتيجتين بدل تكرار الاستدعاءات. نسخة C++ تدعم n حتى 93 مع فحص النطاق.',
    auditTime:'أزمنة مرجعية بالمللي ثانية باستخدام Node.js. أُوقف F5 الأصلي عند 20 مليون استدعاء للحجمين 30 و40.',
    openAudit:'افتح تقرير العيوب', openCase:'افتح الحالة', loadInstructor:'حمّل مثال التكليف', defaultExample:'حمّل المثال', limits:'استخدم صيغة الإدخال الموضّحة تحت.'
  }
};

const arabicCases = [
  ['الجمارك وتتبع السفن','بيانات الجمارك وتتبع السفن','ترتيب أولوية دخول السفن، كشف السجلات المكررة، البحث في قائمة الشحنات الخطرة، ودمج تسجيلات البوابة.'],
  ['تحميل السفن','ترتيب حمولة السفن وتوزيع البضائع السائبة','اختيار البضائع الأعلى قيمة في حدود السعة، سواء كانت قابلة للتقسيم أو حاويات كاملة، وتوزيعها على بارجتين.'],
  ['الرافعات والساحة','الرافعات ومسائل ساحة الحاويات','حساب حركات الرافعة وتكلفة التآكل، وعدّ مسارات المركبات، وإيجاد أقل وأكبر قراءة للحساسات.'],
  ['تدقيق نظام المحطة','تدقيق كود نظام تشغيل المحطة','تحليل تسعة مقاطع، وكشف الحلقات والاستدعاءات التي لا تتوقف، ومقارنة طرق التحسين.']
];

const caseGuides = {
  en:[
    'Follow a shipment from ship arrival to the yard gate. The four tasks compare sorting, duplicate detection, lookup, and merging on port records.',
    'Choose cargo that earns the most value without exceeding capacity. Start with divisible lots, then try mixed cargo, whole containers, and two separate barges.',
    'Turn crane and yard operations into countable problems. The tasks measure moves, wear, route counts, and comparisons between sensor readings.',
    'Treat the nine supplied fragments as a code audit. First derive their cost, then find inputs that break them, and finally compare optimized implementations.'
  ],
  ar:[
    'تابع بيانات الشحن من وصول السفينة لحد تسجيلها عند البوابة. هنقارن طرق الفرز وكشف التكرار والبحث والدمج على سجلات الميناء.',
    'اختار الشحنات اللي تحقق أكبر قيمة جوّه السعة. هنبدأ ببضائع ينفع ناخد جزء منها، وبعدها ندخل الحاويات الكاملة ونجرّب التوزيع على بارجتين.',
    'حوّل عمليات الساحة لأرقام نقدر نحسبها. هنقيس عدد حركات الرافعة والتآكل وعدد مسارات المركبة والمقارنات بين قراءات الحساسات.',
    'افحص المقاطع التسعة الواردة في التكليف. حدّد تعقيدها، وشوف المدخلات اللي بتوقفها عن العمل، وبعدها قارن النسخ المحسّنة.'
  ]
};

// Each lesson explains the terminal problem, the input, the output, and how to read one example.
const lessons = {
  '1.1': [
    ['The terminal needs to decide which vessels should get a berth first. A higher penalty per ton means a higher priority.', 'One penalty-to-tonnage ratio per vessel, separated by commas.', 'Each sorting method produces the same highest-to-lowest order. The comparison counts show how much work each method did.', 'Try 3, 1, 4, 2. The order should become 4, 3, 2, 1. Compare the counts with an already ordered list.'],
    ['الميناء محتاج يحدد أنهي سفينة تدخل الرصيف الأول. السفينة اللي غرامة تأخيرها لكل طن أعلى تاخد أولوية أعلى.', 'نسبة الغرامة للحمولة لكل سفينة، وبين كل نسبة والتانية فاصلة.', 'ترتيب السفن من أعلى نسبة لأقل نسبة، وعدد المقارنات اللي عملتها كل طريقة فرز.', 'جرّب 3, 1, 4, 2. الترتيب النهائي يبقى 4, 3, 2, 1. قارن عدد المقارنات بقائمة مرتبة من البداية.']
  ],
  '1.2': [
    ['Customs wants to flag two manifest entries that refer to the same container. An exact repeated Container_BIC_Code is a duplicate.', 'Container codes separated by commas. Keep the spelling and letter case as recorded.', 'Whether a duplicate exists, and how many comparisons the pairwise and sort-then-scan methods made.', 'Enter MSCU1000000, MSCU1000001, MSCU1000000. Both methods should flag a duplicate.'],
    ['الجمارك عايزة تعرف لو نفس الحاوية اتسجلت مرتين. لو كود Container_BIC_Code متطابق تمامًا في سجلّين، ده تكرار.', 'أكواد الحاويات بفواصل. حالة الحروف وطريقة الكتابة لازم تفضل زي السجل.', 'هل فيه تكرار، وعدد المقارنات في فحص الأزواج وطريقة الفرز ثم الفحص.', 'جرّب MSCU1000000, MSCU1000001, MSCU1000000. الطريقتين هتكتشفوا التكرار.']
  ],
  '1.3': [
    ['An inspector wants to know whether a container ID appears in the flagged hazardous-cargo registry.', 'A comma-separated list of registry IDs and the ID to look for.', 'The matching index or −1 if absent, key comparisons, and recursive call count for recursive binary search.', 'Search for 85 in the sample list ending at 80. The result is −1. The recursive count includes the empty-range call. The assignment also analyzes the break-even at one million IDs.'],
    ['المفتش عايز يعرف لو رقم حاوية معيّن موجود في سجل الحاويات المعلَّم عليها كشحنات خطرة.', 'قائمة أرقام الحاويات بفواصل، والرقم المطلوب البحث عنه.', 'مكان الرقم أو ‎−1 لو مش موجود، وعدد المقارنات واستدعاءات البحث الثنائي العودي.', 'ابحث عن 85 في القائمة اللي آخرها 80. الناتج ‎−1، والاستدعاء اللي وصل لنطاق فاضي محسوب. التكليف بيطلب كمان تحليل نقطة التعادل عند مليون رقم.']
  ],
  '1.4': [
    ['The gate sends a new sorted batch. The yard needs one updated sorted ledger containing both lists.', 'Current ledger on the first line and the incoming batch on the second. Both must be ascending.', 'The same merged ledger from all three methods, plus comparison counts and shifts for binary insertion.', 'Merge 2, 4, 8, 10 with 1, 3, 9. The new ledger is 1, 2, 3, 4, 8, 9, 10.'],
    ['البوابة بعتت دفعة مرتبة جديدة، والساحة محتاجة تضيفها للسجل القديم وتطلع سجل واحد مرتب.', 'السجل الحالي في سطر والدفعة الجديدة في سطر تاني، والاتنين بترتيب تصاعدي.', 'السجل المدموج من الطرق التلاتة، وعدد المقارنات والإزاحات في الإدراج الثنائي.', 'ادمج 2, 4, 8, 10 مع 1, 3, 9. الناتج 1, 2, 3, 4, 8, 9, 10.']
  ],
  '2.1': [
    ['A ship can take only part of a bulk lot. The goal is the highest total cargo value within its weight capacity.', 'A capacity in tons. For each lot, enter its name, full weight and total value.', 'How much of each lot was loaded and the total earned value for all three greedy rules.', 'In the 100-ton hand trace, treat every item as divisible to get 292. With only copper and timber, both lots fit and earn 100.'],
    ['السفينة ينفع تاخد جزء من شحنة سائبة. المطلوب تختار الكميات اللي تحقق أعلى قيمة من غير ما تتخطى سعة العنبر.', 'سعة السفينة بالطن، ولكل شحنة اسمها ووزنها الكامل وقيمتها الإجمالية.', 'الكمية المحمّلة من كل شحنة والقيمة الكلية لكل قاعدة من قواعد الاختيار الثلاث.', 'في مثال الـ100 طن، لو كل البضائع قابلة للتقسيم القيمة المثلى 292. ولو جرّبت النحاس والخشب فقط، الشحنتين يدخلوا بالكامل بقيمة 100.']
  ],
  '2.2': [
    ['Containers have to stay whole, but bulk lots can be split. Try every feasible container combination and use the remaining capacity for bulk.', 'A capacity and a line per item: name, weight, value, and type (whole or bulk).', 'A mixed greedy load, the exact optimum from both hybrid methods, and the fractional upper bound.', 'The instructor’s 100-ton hand trace gives 250 for mixed greedy, 280 for the exact hybrid solution, and 292 for the fractional bound.'],
    ['الحاوية لازم تدخل كاملة، لكن البضاعة السائبة ممكن نقسّمها. بنجرّب اختيارات الحاويات الصالحة ونملأ المساحة الباقية بالبضاعة السائبة.', 'سعة السفينة، ولكل بند: الاسم، الوزن، القيمة، والنوع (whole للحاوية الكاملة أو bulk للبضاعة السائبة).', 'قيمة التحميل الجشع، والحل الأمثل بالنسختين، والحد الأعلى لو سمحنا بتقسيم كل شيء.', 'مثال الدكتور بسعة 100 طن يطلع 250 بالتحميل الجشع، و280 بالحل الأمثل، و292 كحد أعلى كسري.']
  ],
  '2.3': [
    ['When containers are indivisible, choosing the highest value per ton first can block a better combination of whole containers.', 'The hold capacity and a line per container with its name, weight and value.', 'The ratio-greedy value, the true 0/1 optimum from exhaustive search, and a fractional comparison.', 'Use the three whole containers in the instructor’s hand trace, with capacity 100. Greedy picks the turbine for 180. The two reefers fit together for 280.'],
    ['لما الحاويات تكون غير قابلة للتقسيم، اختيار أعلى قيمة للطن الأول ممكن يمنع تحميل مجموعة حاويات قيمتها أعلى.', 'سعة العنبر، ولكل حاوية سطر فيه الاسم والوزن والقيمة.', 'قيمة الطريقة الجشعة والحل الأمثل 0/1 بالبحث الشامل، بالإضافة إلى قيمة الحل الكسري للمقارنة.', 'اختَر حاويات مثال الدكتور الثلاث وسعة 100 طن. الجشع يختار التوربين بقيمة 180، والحل الأمثل يختار وحدتَي التبريد معًا بقيمة 280.']
  ],
  '2.4': [
    ['Two barges share a pool of containers. Filling the first barge greedily may waste room the second barge cannot replace.', 'Both barge capacities and a line per whole container with its name, weight and value.', 'The load assigned to each barge, the exact best combined value, and the pooled fractional upper bound.', 'Try barge capacities 6 and 4. For the sample containers, sequential greedy gets 20, but exhaustive assignment gets 27.'],
    ['بارجتين هيحمّلوا من نفس مجموعة الحاويات. تحميل الأولى بالجشع ممكن يضيّع مكان كانت محتاجاه حاوية أكبر.', 'سعة كل بارجة، ولكل حاوية الاسم والوزن والقيمة.', 'الحاويات على كل بارجة، وأفضل قيمة إجمالية بالبحث الشامل، والحد الأعلى الكسري للسعتين معًا.', 'جرّب سعتين 6 و4 مع الحاويات في المثال. الجشع يحقق 20، والبحث الشامل يحقق 27.']
  ],
  '3.1': [
    ['A gantry crane moves a stack using one auxiliary stack. It moves one container at a time and never puts a heavier container above a lighter one.', 'The number of stacked containers.', 'The minimum moves, the transfer time at 45 seconds per move, and a step-by-step trace for short stacks.', 'For the assignment’s 5 containers, expect 31 moves and 1,395 seconds. The required input sizes also include 10 and 20.'],
    ['الرافعة بتنقل رصّة حاويات باستخدام رصّة مساعدة. بتنقل حاوية واحدة في الحركة، وممنوع تحط حاوية أثقل فوق أخف.', 'عدد الحاويات في الرصّة.', 'أقل عدد حركات، والزمن على أساس 45 ثانية للحركة، وخطوات النقل للرصّات الصغيرة.', 'عند 5 حاويات في التكليف، الناتج 31 حركة و1,395 ثانية. جرّب كمان 10 و20.']
  ],
  '3.2': [
    ['The crane does not move all containers the same number of times. Moving container i costs i wear credits per lift.', 'The number of containers, ordered from lightest (1) to heaviest.', 'Movement count and wear per container, total wear cost, and which containers have the highest wear.', 'Try n=5. Total wear is 57 credits; containers 1 and 2 each contribute 16, the highest individual costs.'],
    ['الرافعة مش بتحرّك كل الحاويات نفس عدد المرات. كل حركة للحاوية رقم i بتحسب i اعتمادات تآكل.', 'عدد الحاويات. الترقيم من الأخف (1) لحد الأثقل.', 'عدد الحركات والتآكل لكل حاوية، والتكلفة الكلية والحاويات الأعلى تآكلًا.', 'جرّب n=5. الإجمالي 57، والحاويتان 1 و2 تكلفتهما 16 لكل واحدة، وهي أعلى تكلفة فردية.']
  ],
  '3.3': [
    ['An automated vehicle can advance one or two blocks. Count how many sequences reach the requested checkpoint distance.', 'The number of blocks to traverse.', 'The route count, the number of naive recursive calls, and timings where both methods are practical to run.', 'The assignment’s recursion tree uses n=6: there are 13 routes and 15 function calls.'],
    ['المركبة الآلية تقدر تتقدم بلوك واحد أو بلوكين. المطلوب نعدّ كل تسلسلات الحركات اللي توصلها للمسافة المحددة.', 'عدد البلوكات اللي المركبة هتقطعها.', 'عدد المسارات وعدد استدعاءات الحل العودي، وزمن الحلَّين لو الحجم يسمح بتشغيل الاتنين.', 'شجرة الاستدعاءات في التكليف عند n=6 فيها 13 مسارًا و15 استدعاء للدالة.']
  ],
  '3.4': [
    ['The yard wants the lightest and heaviest axle reading from weighbridge sensors. Compare two scans with a divide-and-conquer search.', 'Numeric readings separated by commas.', 'The smallest and largest readings and the number of weight comparisons for each method.', 'For the 8-reading size in the assignment, two scans use 14 comparisons and divide and conquer uses 10.'],
    ['الساحة محتاجة تعرف أقل وأعلى قراءة لوزن المحاور من حساسات الميزان. بنقارن فحصين متتاليين مع التقسيم والحل.', 'قراءات الحساسات كأرقام مفصولة بفواصل.', 'أقل وأعلى قراءة، وعدد مقارنات الأوزان لكل طريقة.', 'مع حجم 8 قراءات المطلوب في التكليف، الفحص مرتين يعمل 14 مقارنة والتقسيم والحل يعمل 10.']
  ],
  '4.1': [
    ['Read fragments F1–F9 and determine how their workload grows with input size. Check whether the original code stops before assigning a bound.', 'Select a fragment from the nine provided in the assignment.', 'Its tight growth bound, the reasoning or recurrence, and a comparison of original and repaired code.', 'Compare F1 and F2. Both have two loops, but F1 is quadratic and F2 is linear because its inner workload is halved.'],
    ['افحص المقاطع F1–F9 وشوف عدد العمليات بيزيد إزاي مع حجم المدخل. اتأكد إن الكود بيتوقف قبل ما تحدّد تعقيده.', 'اختَر مقطع من التسعة الموجودين في التكليف.', 'التعقيد المحكم وطريقة اشتقاقه أو العلاقة العودية، والكود الأصلي مقابل التصحيح.', 'قارن F1 وF2. الاتنين فيهم حلقتين، لكن الأول تربيعي والتاني خطي لأن شغله الداخلي بيتنصّف.']
  ],
  '4.2': [
    ['Find which inputs make the supplied code loop forever, overflow an integer, or run out of recursive stack.', 'Choose a fragment and inspect its smallest failing input.', 'The defect, corrected C++ fragment and revised running time.', 'Open F7: with n=1, the original inner counter becomes zero and never changes again. The corrected loop stops below one.'],
    ['دوّر على المدخلات اللي بتخلي الكود يلف من غير توقف أو يخرج عن نطاق الأعداد أو يستنفد مساحة الاستدعاءات.', 'اختَر مقطع واقرأ أصغر مدخل يكشف المشكلة.', 'سبب العيب، وكود C++ المصحّح، والتعقيد بعد الإصلاح.', 'افتح F7. عند n=1، العدّاد الداخلي في الكود الأصلي يبقى صفر ويفضل صفر. التصحيح بيقف لما العدّاد يبقى أقل من 1.']
  ],
  '4.3': [
    ['Improve the two slowest fragments after repairing them. Compare their old and new costs without changing their return values.', 'Review the assignment’s benchmark sizes 10, 20, 30 and 40.', 'Optimized F5 and F8, theoretical complexity and measured reference timings.', 'F5 always returns zero, so it can return directly. F8 computes Fibonacci once per index with two variables instead of repeated recursion.'],
    ['حسّن أبطأ مقطعين بعد الإصلاح. المطلوب وقت أقل مع نفس الناتج.', 'راجع أحجام الاختبار المطلوبة: 10 و20 و30 و40.', 'النسختان المحسّنتان من F5 وF8، والتعقيد قبل وبعد، وأزمنة تجارب مرجعية.', 'F5 ناتجه صفر دائمًا، فممكن يرجعه مباشرة. F8 يحسب فيبوناتشي مرة واحدة لكل فهرس باستخدام متغيرين.']
  ]
};

const arabicTasks = {
  '1.1':['أولوية رسوّ السفن','قارن الإدراج والاختيار والدمج والفرز السريع والدمج الطبيعي.','كل رقم يمثل غرامة التأخير لكل طن.','الإدراج O(n + عدد الانقلابات)، والاختيار Θ(n²)، والدمج Θ(n log n). الفرز السريع قد يصل إلى Θ(n²)، والدمج الطبيعي يستفيد من الأجزاء المرتبة.'],
  '1.2':['كشف تكرار سجلات الشحن','قارن فحص كل زوج مع الفرز ثم فحص الجيران.','اكتب الأكواد وبينها فواصل.','فحص الأزواج يعمل حتى n(n−1)/2 مقارنة. الفرز ثم الفحص تكلفته O(n log n).'],
  '1.3':['البحث في سجل الشحنات الخطرة','قارن البحث الخطي والثنائي التكراري والثنائي العودي.','البحث الثنائي يستخدم نسخة مرتبة.','البحث الخطي يصل إلى n مقارنة. البحث الثنائي يصل إلى ⌊log₂ n⌋+1. تقدير نقطة التعادل عند مليون رقم هو 20 استعلامًا في نموذج المقارنات.','الرقم المطلوب'],
  '1.4':['دمج تسجيلات البوابة','قارن الإضافة وإعادة الفرز، والدمج بمؤشرين، والإدراج الثنائي.','اكتب قائمتين تصاعديتين، واحدة في كل سطر.','الدمج بمؤشرين يستغرق Θ(n+m). عدد مقارناته بين min(n,m) وn+m−1 للقوائم غير الفارغة. الإدراج الثنائي قد يحرّك nm عنصرًا.'],
  '2.1':['تحميل الحبوب والسوائل السائبة','قارن قواعد الاختيار الثلاث في مسألة الحقيبة الكسرية.','لكل شحنة سطر: الاسم، الوزن، القيمة.','اختيار أعلى قيمة للطن يحقق أفضل نتيجة. الفرز هو أكبر تكلفة حسابية ويستغرق O(n log n).','السعة بالطن'],
  '2.2':['تحميل الحاويات والبضائع السائبة معًا','قارن التحميل الجشع والبحث الشامل الهجين والحد الأعلى الكسري.','لكل بند سطر: الاسم، الوزن، القيمة، النوع whole أو bulk. الحد الأقصى 16 حاوية كاملة في المتصفح.','نجرب كل مجموعة حاويات ممكنة؛ ثم نحسب الشحنة السائبة المتبقية بالمرور على البنود أو بالبحث الثنائي في الأوزان التراكمية.','السعة بالطن'],
  '2.3':['اختبار الجشع على الحاويات الكاملة','قارن الاختيار حسب النسبة مع البحث الشامل 0/1.','لكل حاوية سطر: الاسم، الوزن، القيمة. الحد الأقصى 16 حاوية.','من 500 حالة تجريبية، حقق الجشع القيمة المثلى في 61.4%، وكان متوسط الفجوة 1.72%. عند أوزان وسعة صحيحة ومحدودة، البرمجة الديناميكية تستغرق O(nW).','السعة بالطن'],
  '2.4':['توزيع الحمولة على بارجتين','قارن التحميل المتتابع بالبحث الشامل والحد الأعلى للسعتين معًا.','لكل حاوية سطر: الاسم، الوزن، القيمة. الحد الأقصى 12 حاوية.','لكل حاوية ثلاث إمكانيات، لذلك البحث الشامل O(3ⁿ). الحل الكسري عند السعة W₁+W₂ حد أعلى.','سعة البارجة الأولى','سعة البارجة الثانية'],
  '3.1':['إعادة ترتيب رصّة الحاويات','اعرض خطوات الرافعة وعدد الحركات والزمن.','يظهر مسار الحركات كاملًا لو العدد 6 أو أقل.','M(n)=2M(n−1)+1، فيكون العدد 2ⁿ−1. العلاقة بتنقص بواحد، لذلك لا ينطبق عليها Master Theorem.','عدد الحاويات'],
  '3.2':['تحليل إجهاد كابل الرافعة','احسب تكلفة التآكل من عدد حركات كل حاوية.','حركة الحاوية i تكلف i اعتمادات.','الحاوية i تتحرك 2ⁿ⁻ⁱ مرة، والإجمالي 2ⁿ⁺¹−n−2. الحاويتان 1 و2 تتعادلان في أعلى تكلفة عندما n≥2.','عدد الحاويات'],
  '3.3':['عدّ مسارات المركبة بين نقاط الساحة','قارن الحل العودي بالبرمجة الديناميكية التكرارية.','فوق 29، يظهر عدد الاستدعاءات النظري بدل تشغيل العودية البطيئة.','الحل العودي أُسّي بسبب إعادة حساب نفس الحالات، بينما البرمجة الديناميكية تحسب كل حالة مرة واحدة في Θ(n).','عدد البلوكات'],
  '3.4':['أقل وأعلى قراءة لوزن المحاور','قارن فحصين مستقلين مع التقسيم والحل.','اكتب القراءات الرقمية وبينها فواصل.','لما n يكون قوة للعدد 2، طريقة التقسيم تخفض عدد المقارنات من 2n−2 إلى 3n/2−2. الطريقتان Θ(n).'],
  '4.1':['تحليل التعقيد والعلاقات العودية','جدول المقاطع التسعة وحدود التعقيد وطرق الاشتقاق.'],
  '4.2':['تدقيق الأخطاء والحلقات اللانهائية','المدخلات التي تسبب الأعطال، والتجاوز العددي، وتصحيح الكود.'],
  '4.3':['تحسين الخوارزميات','كود F5 وF8 قبل التحسين وبعده مع مقارنة الأداء.']
};
const auditArabic = [
 ['∑ᵢ₌₁ⁿ i = n(n+1)/2.','عند INT_MAX، الزيادة الأخيرة للعداد تخرج عن نطاق int.'],
 ['عدد العمليات بين n و2n لأن طول الحلقة الداخلية يتنصّف.','عند INT_MAX قد يخرج عداد الحلقة الداخلية عن نطاق int.'],
 ['الحلقة الخارجية تمر على ⌊log₂ n⌋+1 قوة للعدد 2، وكل دورة داخلية تكلف n.','عند 2³⁰، مضاعفة العداد تتجاوز أكبر int موقّع 32 بت.'],
 ['T(n)=2T(⌊n/2⌋)+Θ(n). في Master Theorem: a=2 وb=2.','عند INT_MAX عداد استدعاءات work يتجاوز النطاق في آخر زيادة.'],
 ['T(0)=1 وT(n)=2T(n−1)+1، وعدد الاستدعاءات 2ⁿ⁺¹−1.','الدالة بتتوقف نظريًا للمدخلات غير السالبة. حجم الاستدعاءات الممكنة فعليًا محدود بمكدّس التنفيذ.'],
 ['T(n)=T(⌊n/3⌋)+Θ(n²). تكلفة المستوى تقل بنسبة 1 إلى 9.','عند 46,341، الضرب n*n يتجاوز نطاق int موقّع 32 بت.'],
 ['بعد التصحيح، العداد يمر على n، ثم ⌊n/2⌋، ويقف بعد 1.','أصغر مدخل موجب n=1: العداد يصبح صفرًا، وشرط التوقف لا يمنع تكرار الصفر.'],
 ['الحل المصحح يحقق T(n)=T(n−1)+T(n−2)+1، ومع حالتي الأساس نحصل على 2Fₙ₊₁−1 استدعاء.','عند n=0 أو بدايةً من n=2 للمدخلات الموجبة لا توجد حالة توقف لـ k(0). بعد إصلاحها، int يتجاوز نطاقه عند F(47).'],
 ['الحلقة الأولى تعمل n مرة، والثانية n² مرة، فالإجمالي n+n².','عند INT_MAX، العدادات الشاملة للحد تتجاوز نطاق int.']
];

const arabicResults = Object.fromEntries([
 ['Method','الطريقة'],['Comparisons','المقارنات'],['Descending result','الترتيب التنازلي'],['Insertion','الإدراج'],['Selection','الاختيار'],['Merge','الدمج'],['Median-of-three quicksort','السريع بوسيط ثلاث قيم'],['Natural merge','الدمج الطبيعي'],
 ['Duplicate?','هل يوجد تكرار؟'],['Yes','نعم'],['No','لا'],['Pairwise','فحص الأزواج'],['Sort then scan','الفرز ثم الفحص'],
 ['Recursive calls','الاستدعاءات العودية'],['Index¹','الفهرس¹'],['Linear','الخطي'],['Binary iterative','الثنائي التكراري'],['Binary recursive','الثنائي العودي'],
 ['Shifts','الإزاحات'],['Merged ledger','السجل المدموج'],['Append and sort','إضافة ثم فرز'],['Two-pointer merge','دمج بمؤشرين'],['Binary insertion','إدراج ثنائي'],
 ['Rule','القاعدة'],['Total value','القيمة الإجمالية'],['Loaded items','البضائع المحمّلة'],['Ratio','القيمة لكل طن'],['Highest value','أعلى قيمة إجمالية'],['Lowest weight','أقل وزن'],
 ['Mixed greedy','الجشع المختلط'],['Hybrid optimum','الحل الهجين الأمثل'],['Fractional bound','الحد الأعلى الكسري'],['Value','القيمة'],['Loaded cargo','الحمولة'],['Exact · bulk scan','الحل الأمثل · فحص السائب'],['Exact · prefix search','الحل الأمثل · بحث تراكمي'],['Valid container subsets','مجموعات الحاويات الصالحة'],
 ['0/1 greedy','جشع 0/1'],['0/1 optimum','الحل الأمثل 0/1'],['Selected cargo','البضائع المختارة'],['Greedy','جشع'],['Exhaustive','بحث شامل'],['Fractional','كسري'],
 ['Sequential greedy','الجشع المتتابع'],['Exact optimum','الحل الأمثل'],['Pooled bound','الحد الأعلى المجمّع'],['Plan','الخطة'],['Barge 1','البارجة 1'],['Barge 2','البارجة 2'],['Exact','بحث دقيق'],
 ['Moves','الحركات'],['Seconds at 45 s/move','الثواني (45 ثانية للحركة)'],['Step','الخطوة'],['Container','الحاوية'],['Transfer','النقل'],['Full trace available for n ≤ 6.','يظهر التسلسل الكامل لعدد 6 أو أقل.'],
 ['Total cost','التكلفة الكلية'],['Highest wear','أعلى تآكل'],['Container 1','الحاوية 1'],['Containers 1 & 2','الحاويتان 1 و2'],['Wear credits','وحدات التآكل'],
 ['Routes','المسارات'],['Naive calls','الاستدعاءات العودية'],['Time (µs)','الزمن (µs)'],['Naive','الحل العودي'],['Skipped above n=29','لم يُشغَّل فوق 29'],['Iterative DP','البرمجة الديناميكية التكرارية'],
 ['Minimum','الأقل'],['Maximum','الأكبر'],['Independent scans','الفحص مرتين'],['Divide and conquer','التقسيم والحل'],['Empty','فارغ'],
 ['F5 before','F5 قبل'],['F5 after','F5 بعد'],['F8 before','F8 قبل'],['F8 after','F8 بعد']
]);
const arabicCargo = {'Turbine Crate':'صندوق التوربين','Reefer Unit A':'وحدة التبريد A','Reefer Unit B':'وحدة التبريد B','Bulk Copper':'النحاس السائب','Bulk Timber':'الخشب السائب','Wheat':'قمح','Crude oil':'نفط خام','Fertilizer':'سماد'};
const arabicErrors = {
 'Enter valid numbers.':'أدخل أرقامًا صالحة.',
 'Use at most 200 readings per list.':'الحد الأقصى 200 قراءة لكل قائمة.',
 'Use at most 1024 readings per list.':'الحد الأقصى 1024 قراءة لكل قائمة.',
 'Check each item: use a name, positive weight, nonnegative value, and the requested type.':'راجع كل سطر: الاسم مطلوب، الوزن موجب، القيمة غير سالبة، والنوع صحيح.',
 'Enter 1 to 100 cargo items.':'أدخل من بند واحد إلى 100 بند.',
 'Both lists must be ascending.':'القائمتان لازم يكونوا بترتيب تصاعدي.',
 'Use at most 500 codes.':'الحد الأقصى 500 كود.',
 'Enter two nonempty lines of numbers.':'أدخل سطرين من الأرقام، وكل سطر لازم يحتوي على رقم على الأقل.',
 'The browser limit is 16 whole containers for exhaustive search.':'الحد الأقصى 16 حاوية كاملة للبحث الشامل في المتصفح.',
 'The browser limit is 16 containers for exhaustive search.':'الحد الأقصى 16 حاوية للبحث الشامل في المتصفح.',
 'Enter at most 12 containers.':'أدخل 12 حاوية أو أقل.',
 'Enter an integer from 0 to 50.':'أدخل عددًا صحيحًا من 0 إلى 50.',
 'Enter an integer from 1 to 50.':'أدخل عددًا صحيحًا من 1 إلى 50.',
 'Enter an integer from 1 to 80.':'أدخل عددًا صحيحًا من 1 إلى 80.',
 'Enter at least one sensor weight.':'أدخل قراءة واحدة على الأقل.'
};
if (typeof module !== 'undefined') module.exports = {interfaceText,arabicCases,caseGuides,lessons,arabicTasks,auditArabic,arabicResults};
