# Content, privacy and ethics

## Status, provenance and publication boundary

Historical Task #02 draft prepared from the student's current request on 3 December 2026. Task #01 has been provisionally accepted by the student; this does not establish teacher approval. Final student review of the drafted wording and translations is pending. The website is now implemented locally; Task #05 updates below supersede historical no-implementation/no-photo notes. Public deployment, teacher checkpoints and external-link availability are not verified.

The student's message is the source of all personal statements below. Education, completion of the listed subjects, skills, sporting participation and the NFC presentation are student-reported facts, not independently verified institutional records. The concise text, translations, categories and course summaries are AI-assisted editorial drafts. They do not add employment, certifications, proficiency levels, awards, official syllabuses or implementation evidence. References to school years identify educational stages, not academic marks.

The existing requirements baseline is unchanged. FR-01 through FR-08 map to the eight sections; FR-09/FR-10 cover navigation/localization; NFR-04 covers privacy. The latest user authorization and current `AGENTS.md` govern Task #02 despite historical Task #01-only statements in unchanged baseline/README documents. Future documentation reconciliation requires separate authorization.

**Release rule:** the public-copy tables are candidate wording only, pending student review. Working notes, review status, missing-data notes and future-project instructions must not become visible website placeholders. Future implementation may publish only reviewed text; omit unconfirmed details and unavailable project cards. Keep all three languages aligned when the student changes a fact.

## Content inventory (kk, ru, en)

### Coverage and content ownership

| Section key / future marker | Parent requirement | Included content | Fact source / rights status | Publication status |
| --- | --- | --- | --- | --- |
| `intro` / `data-section="intro"` | FR-01 | Display name, KBTU, Information Systems, third year | Student message; AI-assisted wording/translation; no third-party asset | Public candidate; final wording review pending |
| `education` / `data-section="education"` | FR-02 | Current education, private school «Немере», certificates with honors after grades 9 and 11 | Student facts; Task #05 permits a closed-certificate graduation crop, with no private interior/grades | Public candidate; final wording review pending |
| `subjects` / `data-section="subjects"` | FR-03 | All 20 supplied subjects, working translated names and brief summaries | Student-supplied identifiers/names; AI-assisted summaries, not official syllabuses | Public candidate; academic/translation review pending |
| `activities` / `data-section="activities"` | FR-04 | Three hobbies, swimming and Muay Thai participation | Student facts; Task #05 confirms combined counts and a medal-collection photograph | Public candidate; sporting wording review pending |
| `projects` / `data-section="projects"` | FR-05 | One NFC presentation; self-reported skills and separate academic foundations | Student message; no implementation artifact or external project asset supplied | Public candidate; no unsupported project/skill evidence claims |
| `plans` / `data-section="plans"` | FR-06 | System administration and computer networking/network engineering goals | Student message; career intentions, not qualifications | Public candidate; final wording review pending |
| `contact` / `data-section="contact"` | FR-07 | Student-provided GitHub and LinkedIn profile links | Student message; URL availability not checked; profile content not collected | Public candidate; destinations preserved exactly |
| `privacy` / `data-section="privacy"` | FR-08 | Limited disclosure and external-profile contact boundary | AI-assisted wording reflecting the student's stated publication choices | Public candidate; review against actual behavior before launch |

### Shared headings and navigation labels

Use the same labels for the corresponding section heading and navigation destination unless a later approved design documents an equivalent accessible label. These text entries are content planning, not HTML implementation.

| Section key | kk | ru | en |
| --- | --- | --- | --- |
| intro | Өзім туралы | Обо мне | About me |
| education | Білім | Образование | Education |
| subjects | Оқылған пәндер | Изученные дисциплины | Completed subjects |
| activities | Қызығушылықтар мен спорт | Интересы и спорт | Interests and sport |
| projects | Жобалар мен дағдылар | Проекты и навыки | Projects and skills |
| plans | Болашақ жоспарлар | Планы на будущее | Future plans |
| contact | Кәсіби байланыс | Профессиональные контакты | Professional contact |
| privacy | Құпиялық | Конфиденциальность | Privacy |

Language-control labels: `kk` = Қазақша; `ru` = Русский; `en` = English. Future controls retain the required `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"` and conditional menu marker. This task supplies text only.

### Display names and page metadata (working copy)

| Content key | kk | ru | en |
| --- | --- | --- | --- |
| display-name | Николай Ишутин | Ишутин Николай | Nikolay Ishutin |
| page-title | Николай Ишутин — студенттік портфолио | Ишутин Николай — студенческое портфолио | Nikolay Ishutin — Student Portfolio |
| page-description | KBTU университетінің «Ақпараттық жүйелер» мамандығының 3-курс студенті Николай Ишутиннің білімі, қызығушылықтары мен болашақ жоспарлары. | Образование, интересы и планы Ишутина Николая, студента третьего курса специальности «Информационные системы» в KBTU. | Education, interests and future plans of Nikolay Ishutin, a third-year Information Systems student at KBTU. |

The English and Kazakh name forms are student-proposed and require final spelling/transliteration confirmation. «Немере» is retained as supplied in every locale; no official Latin spelling or translated school brand is asserted.

### intro — candidate public copy

| Language | Copy |
| --- | --- |
| kk | Мен Николай Ишутинмін. Қазақстан-Британ техникалық университетінде (KBTU) «Ақпараттық жүйелер» мамандығы бойынша 3-курста оқимын. |
| ru | Меня зовут Ишутин Николай. Я студент третьего курса специальности «Информационные системы» Казахстанско-Британского технического университета (KBTU). |
| en | I am Nikolay Ishutin, a third-year Information Systems student at Kazakhstan-British Technical University (KBTU). |

### education — candidate public copy

| Language | Current education | Previous education |
| --- | --- | --- |
| kk | Қазақстан-Британ техникалық университеті (KBTU), «Ақпараттық жүйелер» мамандығы, 3-курс. | «Немере» жеке мектебінде оқыдым. 9 және 11-сыныптарды аяқтағаннан кейін үздік аттестаттар алдым. |
| ru | Казахстанско-Британский технический университет (KBTU), специальность «Информационные системы», третий курс. | Ранее учился в частной школе «Немере». Получил аттестаты с отличием после 9-го и 11-го классов. |
| en | Kazakhstan-British Technical University (KBTU), Information Systems, third year. | Previously studied at the private school «Немере». Received school certificates with honors after grades 9 and 11. |

No grades, certificate numbers, scans, attendance dates, school address or private documents are included. The honors statement is student-reported; it is not a claim that documentary verification occurred.

### subjects — candidate public copy

| Language | Section introduction |
| --- | --- |
| kk | Төменде мен оқып аяқтаған пәндер берілген. Қысқаша сипаттамалар пәндердің жалпы тақырыптарын түсіндіреді. |
| ru | Ниже представлены изученные мной дисциплины. Краткие описания поясняют их общую тематику. |
| en | Below are the subjects I have completed. The short descriptions outline their general subject areas. |

#### Academic inventory rules

The following **20 subjects** reproduce the supplied identifiers exactly, including the Cyrillic letters and spacing in `МАТ 1246`, `МАТН1203` and `МАТ1245`. Do not normalize them to similar Latin characters or infer code corrections. English and Kazakh names are working translations/titles requiring student review, not verified official university titles. All descriptions are cautious title-based editorial summaries, not quotations from a syllabus or independently verified accounts of the exact curriculum. No marks, credits, certification, completion dates or proficiency levels are inferred. A1/A2/B1 are part of the supplied language-course names, not independently verified personal qualifications.

The categories below are editorial groupings for readability, not official KBTU departments or curriculum classifications.

#### Programming, software and discrete foundations

Category labels: **kk:** Бағдарламалау, бағдарламалық жасақтама және дискретті құрылымдар; **ru:** Программирование, программное обеспечение и дискретные структуры; **en:** Programming, software and discrete foundations.

| Course identifier | kk — working title and summary | ru — title and summary | en — working title and summary |
| --- | --- | --- | --- |
| `CSCI1102` | **Дискретті құрылымдар.** Есептеу саласында қолданылатын дискретті математикалық нысандар мен пайымдау негіздері. | **Дискретные структуры.** Дискретные математические объекты и рассуждения, применяемые в вычислениях. | **Discrete Structures.** Discrete mathematical objects and reasoning used in computing. |
| `CSCI2105` | **Алгоритмдер және деректер құрылымдары.** Деректерді ұйымдастыру және есептерді шешуге арналған алгоритмдерді сипаттау негіздері. | **Алгоритмы и структуры данных.** Основы организации данных и описания алгоритмов решения задач. | **Algorithms and Data Structures.** Fundamentals of organizing data and describing algorithms for solving problems. |
| `CSCI2106` | **Объектіге бағытталған бағдарламалау және жобалау.** Бағдарламаларды объектілер арқылы ұйымдастыру және бағдарламалық жасақтаманы жобалау негіздері. | **Объектно-ориентированное программирование и дизайн.** Основы организации программ с помощью объектов и проектирования программного обеспечения. | **Object-Oriented Programming and Design.** Fundamentals of organizing programs around objects and designing software. |
| `CSCI1103` | **Бағдарламалау қағидалары I.** Бағдарламалаудың негізгі ұғымдарына кіріспе және қарапайым бағдарламалар құру. | **Принципы программирования 1.** Введение в основные понятия программирования и создание простых программ. | **Programming Principles I.** An introduction to basic programming concepts and writing simple programs. |
| `CSCI1204` | **Бағдарламалау қағидалары II.** Бағдарламалау ұғымдарын және бағдарламалар құру тәсілдерін әрі қарай зерделеу. | **Принципы программирования II.** Дальнейшее изучение понятий программирования и способов построения программ. | **Programming Principles II.** Further study of programming concepts and approaches to constructing programs. |
| `INFT2205` | **Веб-әзірлеу.** Веб-беттерді құру және олардың мазмұны мен құрылымын ұйымдастыру негіздері. | **Веб-разработка.** Основы создания веб-страниц и организации их содержимого и структуры. | **Web Development.** Fundamentals of creating web pages and organizing their content and structure. |

#### Databases

Category labels: **kk:** Дерекқорлар; **ru:** Базы данных; **en:** Databases.

| Course identifier | kk — working title and summary | ru — title and summary | en — working title and summary |
| --- | --- | --- | --- |
| `CSCI2104` | **Дерекқорлар.** Деректерді дерекқорда ұйымдастыру, сақтау және іздеу негіздері. | **Базы данных.** Основы организации, хранения и поиска данных в базах данных. | **Databases.** Fundamentals of organizing, storing and retrieving data in databases. |

#### Computer systems, networks and information protection

Category labels: **kk:** Компьютерлік жүйелер, желілер және ақпаратты қорғау; **ru:** Компьютерные системы, сети и защита информации; **en:** Computer systems, networks and information protection.

| Course identifier | kk — working title and summary | ru — title and summary | en — working title and summary |
| --- | --- | --- | --- |
| `CSE1204` | **Қолданбалы криптография.** Ақпаратты қорғау үшін криптографиялық тәсілдерді қолданудың жалпы қағидалары. | **Прикладная криптография.** Общие принципы применения криптографических методов для защиты информации. | **Applied Cryptography.** General principles of applying cryptographic methods to protect information. |
| `INFT1101` | **Ақпараттық-коммуникациялық технологиялар.** Ақпараттық-коммуникациялық технологиялар және олардың жалпы қолданылу негіздері. | **Информационно-коммуникационные технологии.** Основы информационно-коммуникационных технологий и их общего применения. | **Information and Communication Technologies.** Fundamentals of information and communication technologies and their general uses. |
| `CSCI3115` | **Компьютерлік жүйелер архитектурасы.** Компьютерлік жүйелердің негізгі құрамдас бөліктері мен олардың өзара әрекеттесу негіздері. | **Архитектура компьютерных систем.** Основные компоненты компьютерных систем и принципы их взаимодействия. | **Computer Systems Architecture.** The main components of computer systems and the principles of their interaction. |
| `INFT2102` | **IT инфрақұрылымы және компьютерлік желілер.** IT инфрақұрылымының құрамдас бөліктері мен компьютерлік желілердің негізгі ұғымдары. | **ИТ инфраструктура и компьютерные сети.** Компоненты ИТ-инфраструктуры и основные понятия компьютерных сетей. | **IT Infrastructure and Computer Networks.** Components of IT infrastructure and the basic concepts of computer networks. |

#### Mathematics and statistics

Category labels: **kk:** Математика және статистика; **ru:** Математика и статистика; **en:** Mathematics and statistics.

| Course identifier | kk — working title and summary | ru — title and summary | en — working title and summary |
| --- | --- | --- | --- |
| `МАТ 1246` | **Математикалық талдау II.** Математикалық талдау I пәніндегі ұғымдарға сүйенетін математикалық талдаудың жалғасы. | **Исчисление 2.** Продолжение математического анализа с опорой на понятия курса «Исчисление 1». | **Calculus II.** Further study of calculus, building on the concepts of Calculus I. |
| `МАТН1203` | **Инженерлерге арналған сызықтық алгебра.** Векторлар, матрицалар және олардың инженерлік есептердегі қолданылу негіздері. | **Линейная алгебра для инженеров.** Основы работы с векторами и матрицами и их применения в инженерных задачах. | **Linear Algebra for Engineers.** Fundamentals of vectors, matrices and their use in engineering problems. |
| `МАТ1245` | **Математикалық талдау I.** Математикалық талдау мен үздіксіз өзгерісті сипаттаудың бастапқы ұғымдары. | **Исчисление 1.** Введение в понятия математического анализа и описание непрерывных изменений. | **Calculus I.** Introductory concepts of calculus and the description of continuous change. |
| `STAT2201` | **Статистика.** Деректерді жинақтап сипаттау және өзгергіштік пен белгісіздікті талдау негіздері. | **Статистика.** Основы обобщения данных и анализа изменчивости и неопределенности. | **Statistics.** Fundamentals of summarizing data and reasoning about variability and uncertainty. |

#### Languages

Category labels: **kk:** Тілдер; **ru:** Языки; **en:** Languages.

| Course identifier | kk — working title and summary | ru — title and summary | en — working title and summary |
| --- | --- | --- | --- |
| `LAN1115` | **Жалпы қазақ тілі II, A2.** A2 деңгейі көрсетілген курс аясында қазақ тілінде қарым-қатынас жасау тәжірибесі. | **Общий курс казахского языка II, A2.** Практика общения на казахском языке в рамках курса с обозначенным уровнем A2. | **General Kazakh Language II, A2.** Practice in Kazakh-language communication within a course labeled A2. |
| `LAN1175` | **Жалпы қазақ тілі I, A1.** A1 деңгейі көрсетілген курс аясында қазақ тіліндегі бастапқы қарым-қатынас тәжірибесі. | **Общий курс казахского языка I, A1.** Начальная практика общения на казахском языке в рамках курса с обозначенным уровнем A1. | **General Kazakh Language I, A1.** Introductory practice in Kazakh-language communication within a course labeled A1. |
| `LAN1197` | **Шет тілі: ағылшын тілі, орта деңгей, B1.** B1 деңгейі көрсетілген орта деңгейлі курс аясында ағылшын тілінде қарым-қатынас жасау тәжірибесі. | **Иностранный язык: английский язык, средний уровень, B1.** Практика общения на английском языке в рамках курса среднего уровня с обозначением B1. | **Foreign Language: Intermediate English, B1.** Practice in English-language communication within an intermediate course labeled B1. |

#### History and social studies

Category labels: **kk:** Тарих және әлеуметтік пәндер; **ru:** История и общественные дисциплины; **en:** History and social studies.

| Course identifier | kk — working title and summary | ru — title and summary | en — working title and summary |
| --- | --- | --- | --- |
| `HUM1101` | **Қазақстан тарихы.** Қазақстан тарихының негізгі тақырыптары мен тарихи оқиғалардың мәнмәтінін қарастыру. | **История Казахстана.** Рассмотрение основных тем истории Казахстана и контекста исторических событий. | **History of Kazakhstan.** An overview of major themes in the history of Kazakhstan and the context of historical events. |
| `HUM1141` | **Әлеуметтік-саяси білім модулі: саясаттану, әлеуметтану, мәдениеттану және психология.** Саясатты, қоғамды, мәдениетті және адам мінез-құлқын зерделеудің негізгі ұғымдары. | **Модуль социально-политических знаний: политология, социология, культурология и психология.** Основные понятия изучения политики, общества, культуры и поведения человека. | **Social and Political Studies Module: Political Science, Sociology, Cultural Studies and Psychology.** Basic concepts for studying politics, society, culture and human behavior. |

### activities — candidate public copy

| Language | Hobbies and interests | Swimming | Muay Thai |
| --- | --- | --- | --- |
| kk | Компьютерлік ойындарға, гитарада ойнауға және жүзуге қызығамын. | Жүзумен айналыстым, бірнеше жарысқа қатысып, медальдар алдым. | Муай-таймен айналыстым және бірнеше жарысқа, соның ішінде Қазақстандағы бір республикалық деңгейдегі жарысқа қатыстым. |
| ru | Мои увлечения — компьютерные игры, игра на гитаре и плавание. | Занимался плаванием, участвовал в нескольких соревнованиях и получал медали. | Занимался муай-тай и участвовал в нескольких соревнованиях, включая одно соревнование республиканского уровня в Казахстане. |
| en | My interests include computer games, playing guitar and swimming. | I practiced swimming, participated in several competitions and received medals. | I practiced Muay Thai and participated in several competitions, including one national-level competition in Kazakhstan. |

Working note: childhood ages, competition titles, rankings, dates and championship claims remain omitted. On 6 December 2026 the student confirmed 22 combined medals (13 gold, 7 silver, 2 bronze), including two personalized Muay Thai gold medals. Distribution by sport is unknown. National-level participation does not imply a win or title.

### projects — candidate public copy

| Language | Project title | Description |
| --- | --- | --- |
| kk | NFC тегтері және оларды күнделікті өмірде қолдану | 10-сыныпта NFC тегтері бар ғылыми жобаны бетпе-бет таныстыруға және олардың күнделікті өмірдегі практикалық қолданылуын көрсетуге қатыстым. |
| ru | NFC-метки и их повседневное применение | В 10-м классе участвовал в очном представлении научного проекта с NFC-метками и демонстрацией их практического применения в повседневной жизни. |
| en | NFC Tags and Their Everyday Applications | In grade 10, I participated in an in-person scientific project presentation involving NFC tags and a demonstration of their practical everyday applications. |

Working note, not public copy: participation and topic are the only supplied project facts. No source code, demo, technical implementation, hardware, features, product, prize, presentation file or ownership of the whole project has been established. GitHub is a profile/contact link, not verified evidence that this project was implemented. Additional projects may be added only after facts and publication rights are supplied; do not render empty cards, invented projects or visible “coming soon” placeholders.

#### Technical skills: self-reported

Public subsection labels: **kk:** Өзім көрсеткен техникалық дағдылар; **ru:** Технические навыки по моей оценке; **en:** Self-reported technical skills.

These ten entries come directly from the student. They describe reported skills without ratings, percentages, professional experience, certifications or mastery claims. Group labels are translated editorial categories; language/tool names remain unchanged where appropriate.

| Item | Group (kk / ru / en) | kk | ru | en |
| --- | --- | --- | --- | --- |
| SK-01 | Бағдарламалау тілдері / Языки программирования / Programming languages | C++ | C++ | C++ |
| SK-02 | Бағдарламалау тілдері / Языки программирования / Programming languages | Python | Python | Python |
| SK-03 | Бағдарламалау тілдері / Языки программирования / Programming languages | Java | Java | Java |
| SK-04 | Веб-технологиялар / Веб-технологии / Web technologies | HTML | HTML | HTML |
| SK-05 | Веб-технологиялар / Веб-технологии / Web technologies | JavaScript | JavaScript | JavaScript |
| SK-06 | Нұсқаларды басқару құралдары / Инструменты контроля версий / Version control tools | Git | Git | Git |
| SK-07 | Нұсқаларды басқару құралдары / Инструменты контроля версий / Version control tools | GitHub | GitHub | GitHub |
| SK-08 | Негізгі тәсілдер мен ұғымдар / Основные подходы и понятия / Core approaches and concepts | Компьютерлік желілер негіздері | Основы компьютерных сетей | Networking fundamentals |
| SK-09 | Негізгі тәсілдер мен ұғымдар / Основные подходы и понятия / Core approaches and concepts | Объектіге бағытталған бағдарламалау | Объектно-ориентированное программирование | Object-oriented programming |
| SK-10 | Негізгі тәсілдер мен ұғымдар / Основные подходы и понятия / Core approaches and concepts | Бағдарламалық жобаларды әзірлеу | Разработка программных проектов | Software project development |

#### Academic foundations: derived from the supplied completed-subject list

Public subsection labels: **kk:** Академиялық негіздер; **ru:** Академические основы; **en:** Academic foundations.

The following ten knowledge areas are derived from the student's subject list. They are distinct from demonstrated technical proficiency and are not independent evidence of professional competence. The course mappings explain the derivation; no assessed learning outcomes are claimed.

| Item | kk | ru | en | Supplied subject basis |
| --- | --- | --- | --- | --- |
| AK-01 | Дерекқорлар негіздері | Основы баз данных | Database fundamentals | CSCI2104 |
| AK-02 | Алгоритмдер және деректер құрылымдары | Алгоритмы и структуры данных | Algorithms and data structures | CSCI2105 |
| AK-03 | Дискретті құрылымдар | Дискретные структуры | Discrete structures | CSCI1102 |
| AK-04 | IT инфрақұрылымы | ИТ-инфраструктура | IT infrastructure | INFT2102 |
| AK-05 | Компьютер архитектурасы | Архитектура компьютеров | Computer architecture | CSCI3115 |
| AK-06 | Қолданбалы криптография | Прикладная криптография | Applied cryptography | CSE1204 |
| AK-07 | Веб-әзірлеу негіздері | Основы веб-разработки | Web development fundamentals | INFT2205 |
| AK-08 | Сызықтық алгебра | Линейная алгебра | Linear algebra | МАТН1203 |
| AK-09 | Математикалық талдау | Математический анализ | Calculus | МАТ1245; МАТ 1246 |
| AK-10 | Статистика | Статистика | Statistics | STAT2201 |

### plans — candidate public copy

| Language | Copy |
| --- | --- |
| kk | Болашақта жүйелік әкімшілендіру және компьютерлік желілер, соның ішінде желілік инженерия салаларында мансап құруға қызығамын. |
| ru | В будущем хочу развиваться в области системного администрирования и компьютерных сетей, включая сетевую инженерию. |
| en | I am interested in pursuing a future career in system administration and computer networking, including network engineering. |

These are intentions, not current job titles, qualifications, employment or certifications.

### contact — candidate public copy

| Language | Copy |
| --- | --- |
| kk | Кәсіби байланыс үшін GitHub немесе LinkedIn профильдерімді пайдаланыңыз. |
| ru | Для профессионального общения используйте мои профили GitHub или LinkedIn. |
| en | For professional contact, use my GitHub or LinkedIn profiles. |

| Destination key | kk link label | ru link label | en link label | Exact student-provided destination |
| --- | --- | --- | --- | --- |
| github | GitHub профилім | Мой профиль GitHub | My GitHub profile | https://github.com/Thecool01 |
| linkedin | LinkedIn профилім | Мой профиль LinkedIn | My LinkedIn profile | https://www.linkedin.com/in/nikolay-ishutin-0b9185296/ |

### privacy — candidate public copy

| Language | Copy |
| --- | --- |
| kk | Бұл портфолиода өзім туралы жалпыға жариялауға арналған таңдаулы ақпаратпен ғана бөлісемін. Кәсіби байланыс үшін GitHub және LinkedIn сілтемелерін пайдаланыңыз. Бұл сыртқы платформалардың өз құпиялық ережелері бар. Сайттың авторлық коды аналитиканы, бақылауды, дерек жинау нысандарын, өз cookie файлдарын немесе браузерде дерек сақтауды қолданбайды. InfinityFree қауіпсіздікті қамтамасыз ету және автоматтандырылған трафиктен қорғау үшін техникалық cookie файлдарын қолдануы мүмкін. |
| ru | В этом портфолио я делюсь только выбранной информацией о себе, предназначенной для открытой публикации. Для профессионального общения используйте ссылки на GitHub и LinkedIn. На этих внешних платформах действуют собственные правила конфиденциальности. Авторский код сайта не использует аналитику, отслеживание, формы сбора данных, собственные файлы cookie или хранилища браузера. InfinityFree может использовать технические файлы cookie для обеспечения безопасности и защиты от автоматизированного трафика. |
| en | In this portfolio, I share only selected information about myself intended for public viewing. For professional contact, use the GitHub and LinkedIn links. These external platforms apply their own privacy policies. The authored website does not implement analytics, tracking, data collection forms, its own cookies or browser storage. InfinityFree may use technical cookies for security and automated traffic protection. |

Working note (updated Task #08, 7 December 2026): the no-collection/no-tracking/no-own-cookie/no-storage statement describes authored code. The deployed InfinityFree platform uses a separate browser-security preflight; technical provider cookies are disclosed without claiming empty hosted cookies/storage. Existing source and scoped browser evidence support the author-code boundary, not an exhaustive privacy/security certification. Any authored collection or persistence expansion still requires human scope approval and revised disclosures.

## Public / private / omitted

Classification describes intended disclosure, not proof that data has been published. **Public** means a candidate authorized by the student's request but still awaiting final wording review. **Private** means confidential categories excluded from this public repository/site; no actual values are recorded here. **Omitted** means unnecessary, unsupported or intentionally unused information, even if it might not be inherently sensitive.

| Information category | Classification | Publication decision and reason |
| --- | --- | --- |
| Supplied display names | Public | Use the locale-specific names only after final spelling/transliteration review; no extra identity lookup. |
| KBTU, Information Systems and third year | Public | Student-supplied academic context needed for the portfolio; no student ID, group or attendance history is added. |
| Private school «Немере» | Public | Name supplied for the required previous-education section; no location, contact details or classmates. |
| Certificates with honors after grades 9 and 11 | Public | Publish only the student's short factual statement; no marks, certificate numbers or supporting documents. |
| Twenty subjects and supplied identifiers | Public | Publish the provided selection and cautious translated summaries; no grades, credits, dates or certification inference. |
| Ten reported technical skills | Public | Identify as self-reported; do not attach proficiency ratings or professional qualifications. |
| Ten academic foundations | Public | Clearly distinguish knowledge derived from subjects from demonstrated technical ability. |
| Computer games, guitar and swimming | Public | Student-approved general interests; no accounts, schedules, locations or photographs needed. |
| General swimming and Muay Thai participation, swimming medals, one Kazakhstan national-level Muay Thai event | Public | Limited to supplied facts; student reviews wording; no winner/ranking/title inference. |
| Childhood sporting age ranges | Omitted | Unnecessary biographical detail; general experience is sufficient. |
| 22 total medals: 13 gold, 7 silver, 2 bronze; two personalized Muay Thai gold medals | Public | Student-confirmed Task #05 facts; do not infer distribution by sport. |
| Distribution by sport, competition titles, rankings and dates | Omitted | Not supplied; never invent. |
| Grade-10 NFC presentation topic and participation | Public | Limit to these facts; grade number is educational context, not an academic mark. |
| Additional projects, technical features, prizes and commercial claims | Omitted | Not supplied or evidenced; no public placeholder cards. |
| System administration/network engineering intentions | Public | Future goals only; never present as current employment or certification. |
| Supplied GitHub and LinkedIn profile URLs | Public | Explicitly supplied professional contact routes; do not scrape profiles or import extra information. |
| Instagram | Omitted | Explicitly excluded at this stage; no handle or URL recorded. |
| Personal email, phone number and home address | Private | Not needed for the proposed profile-link contact method; no actual values are collected or reproduced. |
| Private/unnecessary identifiers and academic marks | Private | Exclude student/private ID values, grades and unnecessary identifiers from portfolio documentation/content. Required final submission fields are a separate later task. |
| Private documents, certificate scans and private photographs | Private | Exclude rather than host behind nonexistent authentication; private originals remain local; Task #05 permits only privacy-reviewed optimized public derivatives, never document interiors/grades. |
| Passwords, API keys, tokens, test logins and hosting credentials | Private | Never place in public documentation, source, screenshots or Git history. No values recorded. |
| Information or photographs identifying other people | Omitted | Supplied originals include other people; Task #05 omits group/classroom/ceremony images and removes other identifiable faces from the graduation crop. Other-person permission is unavailable. |
| Original university materials and login-protected files | Private | Local references only; do not publish or commit originals. |
| Contact form, analytics and tracking integrations | Omitted | Outside the approved scope; no personal-data collection feature is designed or implemented here. |

## Permissions

The student explicitly supplied the listed non-sensitive facts and two professional links for this provisional content task. This authorizes preparation of the working draft; final wording and publication remain subject to student review and later implementation/deployment authorization. No teacher approval or third-party permission is implied.

Task #02 selected no external visual assets. Task #05 now includes four student-supplied photo subjects under the explicit ownership/publication-permission confirmation recorded below. Other identifiable people remain omitted; no other-person consent or blanket license is claimed. Institution names and course labels are factual text references, not a license to use institutional logos, syllabuses or documents.

Personal facts are student-supplied. Translations, descriptions and editorial wording were prepared with AI assistance for this assignment. No external copyright owner, release license or unrestricted ownership of AI-assisted wording has been established or invented. `LICENSES.md` records this status and the future asset-admission rules. Do not copy images or profile text from GitHub/LinkedIn merely because the profiles are public.

## Risk assessment: oversharing, copyright, false claims, bias, account security

Qualitative levels describe potential impact and likelihood for the proposed publication before controls are verified: **High** = significant privacy/integrity harm requiring explicit review; **Medium** = plausible content/rights harm requiring review. They are editorial judgments, not measured security scores. The historical risk descriptions remain relevant. Task #05 mitigation/verification updates below describe actual local controls; planned hosting/account/history review remains unverified.

| Risk | Description | Potential impact | Qualitative level | Mitigation and verification status |
| --- | --- | --- | --- | --- |
| Oversharing | Education, school and sporting details could be combined with profile information; photographs, documents, direct contacts and childhood details add unnecessary exposure. | Loss of privacy, unwanted contact or persistent disclosure in Git history. | High | Minimize public facts; omit childhood ages, direct personal contacts and all private material; student reviews the actual content and later staged/history data. Classification drafted; future source/history and deployment review pending. |
| Copyright | Later copying of logos, profile photos, fonts, components, certificate scans or official course text may lack permission. | Infringement, unattributed reuse or academic-integrity problems. | Medium | Task #05 uses four student-supplied photo subjects under student-confirmed ownership or publication permission. Record exact local sources and unknown photographer identity; omit other identifiable people. No general redistribution license is invented. Use original summaries rather than copied syllabuses. |
| False claims | AI text could turn national-level participation into a title, invent medals or NFC features, imply official translations, or overstate course completion/technical proficiency. | Misleading portfolio, reputational damage or grading penalties. | High | Use only student facts; use only confirmed combined medal counts; omit unknown sport distribution, competition titles and unsupported implementation claims; label skills self-reported and academic foundations separately; mark working translations for review. Student content/translation confirmation pending; no independent credential verification performed. |
| Bias in AI-generated text | Translation may distort names or terminology, imply professional seniority, stereotype interests or make one language more flattering than another. | Unequal meaning across languages, misrepresentation or exclusion. | Medium | Keep parallel facts in kk/ru/en; use neutral student-level language; compare names, career intentions and sporting qualifiers; student reviews all three versions. Drafts prepared; fluent-human language review pending. |
| Account security | Credentials or hosting details could leak; links could be mistyped or lead to the wrong profile; future uploads could expose private files. | Account compromise, impersonation or loss of control over source/site. | High | Preserve only the two supplied HTTPS profile links; no credential collection; later verify destinations and account protections privately, inspect staged files/history and restrict hosted files to approved release contents. No account settings, link availability, hosting or deployed controls verified. |

## Contact method

Use plain, clearly labeled links to the exact GitHub and LinkedIn URLs in the contact inventory. They provide professional contact without publishing a personal email, phone number, home address, Instagram account or collection form. Do not embed profile widgets, import profile data or claim either profile is verified.

**Actual availability status:** unverified for both links. No HTTP request, browser visit, login or profile lookup was performed. Local checks confirmed HTTPS URL syntax and exact transcription, but did not establish reachability, ownership or account authenticity. Before publication, the student should check that both links lead to the intended public profiles; verify again during later hosted-site testing.

## Pending information and limitations

- Final approval of all public wording, the English/Kazakh display-name forms and all translations is pending. No teacher review/approval is recorded.
- Course identifiers are preserved as supplied; their mixed Cyrillic/Latin-looking characters and the space in `МАТ 1246` are not independently validated against an official catalog. Do not silently correct them.
- Confirm course-name translations and title-based descriptions. English/Kazakh titles and all summaries are not verified official university wording; A1/A2/B1 do not establish personal proficiency certificates.
- Confirm the short honors statement and sporting wording from personal knowledge. Do not request or publish grades, scans or private educational/sporting records to support this task.
- Combined medal counts were confirmed for Task #05; distribution by sport remains unknown. No competition title, ranking, date or championship claim is authorized.
- The updated NFC entry establishes grade-10 in-person scientific presentation participation and demonstration of practical everyday applications. No artifact, implementation, prize or public evidence link was supplied. Additional projects require new facts and explicit publication choices.
- Technical skills are self-reported with no proficiency ratings. Academic foundations are derived only from the supplied subject list; no independent competence assessment occurred.
- GitHub/LinkedIn availability and destination ownership are unverified. No additional profile information was collected.
- The privacy text must be reconciled with actual hosted behavior before launch; no website/security controls or future assets have been implemented.
- README and the requirements baseline remain the unchanged T1 snapshot by user instruction. Their historical “content not supplied” statements do not erase the current student-provided inventory; reconcile those status statements only under later authorization.

## Actual verification status

Local documentation checks were executed on 3 December 2026 using a temporary Python standard-library validator against the saved repository files, plus Git review and SHA-256 before/after comparisons. No validator, dependency or generated artifact was added to the repository.

| Check actually performed | Result |
| --- | --- |
| Strict UTF-8 decoding, intact text, consistent Markdown table column counts/fences and original template headings | PASS |
| Eight exact section keys with kk/ru/en headings and candidate copy | PASS: 24 section drafts and 24 heading labels |
| Exact identifiers compared with the 20 entries parsed from the student's request, including Cyrillic characters and spacing | PASS: 20 distinct exact matches |
| Three title/description pairs per course | PASS: 60 working titles and 60 short summaries; official wording is not verified |
| Separate translated skill inventories | PASS: ten self-reported skills and ten academic foundations |
| Exact contact destinations, HTTPS syntax and translated labels | PASS: two supplied URLs and six link labels; availability/ownership not checked |
| Public/Private/Omitted classification and required risk fields | PASS: all three classes and five risks with descriptions, impacts, qualitative levels and mitigations |
| License register and current Task #02 authorization | PASS: no selected external visual assets asserted; original license-table header retained; permanent agent conventions/release rules and browser markers preserved |
| Limited patterns in changed documentation for email addresses and selected credential-like strings; public-copy TODO/review placeholders | PASS: no matches found; this is not a complete security audit |
| `git diff --check`, targeted diff inspection, status and staged-change inspection | PASS: no whitespace errors; exactly three authorized files modified; no staged changes |
| Before/after file set and SHA-256 comparison outside `.git` | PASS: no added/deleted files; other readable files unchanged, including requirements, README, `src/`, AI/evidence/checkpoint sources, submission metadata and university PDFs |

The pre-existing `01_Report.docx` and `03_AI_Evidence.docx` were read-locked. Their size and modification time were unchanged; their byte equality and contents could not be verified. No edits to either file were attempted.

No website tests, profile-availability checks, credential/qualification verification, fluent-human translation approval, asset permission verification, teacher checkpoint or deployment occurred. Planned privacy/security controls are not implemented. Documentation checks do not establish factual credentials, translation approval, link availability or a website/security pass. Revalidate the final saved files and Git scope after any subsequent correction.

## Assignment references

Read-only local sources: `Lesson 14 - Software Engineering - TSIS 01.pdf`, pp. 10 and 20-21 (truthful selective disclosure, inventory, permissions, ethics and safe contact), pp. 26-27 and 34-35 (three-language content and required sections); `TSIS #01 Submission Guide.pdf`, pp. 1-3 (working-source paths, UTF-8, licenses, browser section keys and public-data restrictions), p. 4 (real evidence and integrity). Both PDFs remain local and unmodified. They match the files fully reviewed during T1; all page text was re-extracted for this task.

The current student request supplies the personal facts, contact links and three-file authorization. The unchanged `docs/01_requirements.md` and `docs/requirements.csv` supply the established functional/privacy baseline; they are not sources of new personal claims. No external profile, syllabus or asset research was performed.

## Task #05 — authorized content and photo update (6 December 2026)

Student-supplied updates are implemented locally in KK/RU/EN. They are not independently verified credentials or human linguistic approval. No photograph of the actual NFC demonstration exists. `project-nfc.jpg` depicts a classroom certificate scene with other people; it is omitted and does not substantiate a demonstration or award. No university coursework is added as a project. Requirements remain unchanged. Earlier no-photo/no-medal-count notes describe Task #02, superseded only by this authorization.

### Additional multilingual public copy

| Key | kk | ru | en |
| --- | --- | --- | --- |
| achievements.medalsTitle | Спорттық жетістіктер | Спортивные достижения | Sporting achievements |
| achievements.total | Барлық медаль | Всего медалей | Total medals |
| achievements.gold | Алтын | Золото | Gold |
| achievements.silver | Күміс | Серебро | Silver |
| achievements.bronze | Қола | Бронза | Bronze |
| achievements.medalsNote | Жүзу мен муай-тайдан барлығы 22 медаль, оның ішінде муай-тайдан екі атаулы алтын медаль бар. Екі спорт түрі бойынша медальдардың нақты бөлінісі белгісіз. | 22 медали по плаванию и муай-тай, включая две именные золотые медали по муай-тай. Распределение медалей между двумя видами спорта не установлено. | 22 medals across swimming and Muay Thai, including two personalized Muay Thai gold medals. The distribution between the two sports is not recorded. |
| media.portraitAlt | Қара костюмдегі Николай Ишутиннің портреті | Портрет Николая Ишутина в тёмном костюме | Portrait of Nikolay Ishutin in a dark suit |
| media.portraitCaption | Николай Ишутин | Николай Ишутин | Nikolay Ishutin |
| media.graduationAlt | 11-сынып бітіру кешінде жабық мектеп аттестатын ұстап тұрған оқушы | Ученик с закрытым школьным аттестатом на выпускном 11-го класса | Student holding a closed school certificate at grade-11 graduation |
| media.graduationCaption | 11-сынып бітіру кеші · мектеп аттестаты | Выпускной 11-го класса · школьный аттестат | Grade-11 graduation · school certificate |
| media.medalsAlt | Кілемге жайылған спорттық медальдар жинағы | Коллекция спортивных медалей, разложенных на ковре | Collection of sporting medals arranged on a carpet |
| media.medalsCaption | Жүзу және муай-тай медальдары | Медали по плаванию и муай-тай | Swimming and Muay Thai medal collection |
| media.guitarAlt | Жұмсақ ойыншықтың жанындағы акустикалық гитара | Акустическая гитара рядом с мягкой игрушкой | Acoustic guitar beside a soft toy |
| media.guitarCaption | Гитарада ойнау · жеке қызығушылық | Игра на гитаре · личное увлечение | Playing guitar · a personal interest |

### Photo publication and privacy decisions

The student explicitly confirmed “I own them or have publication permission” on 6 December 2026. This is the actual permission basis; individual photographer identities and a general redistribution license are not established. It does not establish permission for other depicted people. Sources are private local originals, never profile downloads. Originals stay private and unchanged; only WebP derivatives are public candidates. No certificate interior, grades, identifier or readable private record is published.

| Private original (actual filename) | Classification / public derivative | Decision |
| --- | --- | --- |
| personal-photo.JPG | Public copy: portrait-480/960.webp | Student portrait; resized to 3:4, no other person or document. |
| standing-with-a-certificate..jpg | Public copy: graduation-480/960.webp | Student holding closed grade-11 school certificate; crop excludes other faces. A partial unidentifiable forearm may remain. Graduation, never professional certification/NFC award. |
| 22-medals.jpg | Public copy: medals-480/960.webp | Medal collection; no people or private documents. Counts come from student confirmation, not image counting. |
| gittar.jpg | Public copy: guitar-480/960.webp | Guitar/hobby photograph; no people or documents. |
| 11th‑grade graduation.jpg | Private original; public copy omitted | Group photograph with identifiable others; their permission is unavailable. |
| Swimming-award-ceremony.jpg | Private original; public copy omitted | Other children/people and documents; permission unavailable. No historical ranking inferred. |
| project-nfc.jpg | Private original; public copy omitted | Classroom certificate scene, identifiable others and document; no confirmed NFC demonstration depiction. |

All derivatives are local, stripped of EXIF/XMP/IPTC metadata and served with localized alt/captions, explicit dimensions and responsive source candidates. Below-fold images use native lazy loading. See `docs/evidence/t5/` for actual validation, asset metadata and remaining limits. The five earlier risk categories remain applicable: oversharing is mitigated by face/document omission and metadata removal; copyright by student-confirmed permission with no invented license; false claims by exact supplied totals/NFC scope; bias by parallel factual wording and localized alternatives pending human review; account security by no credentials/collection, private originals kept ignored and only approved profile links. Actual responsive/keyboard checks also address accessibility. Human translation review, other-person consent, independent credential verification and deployed checks remain pending or outside scope.

## Task #06 — synchronized public content (7 December 2026)

The student provisionally accepts the Task #05 layout/content and now explicitly corrects birthplace to **Kaskelen, Kazakhstan**, where he still lives. Age 19 is as supplied, not automatically calculated; no birth date/year or precise address is inferred. All five requested artists are factual music preferences only; no artist assets or endorsement are used. The current runtime and English fallback use the following additional copy. Human linguistic review remains pending.

| Key | kk | ru | en |
| --- | --- | --- | --- |
| sections.intro.profile | Мен 19 жастамын. Қазақстанның Қаскелең қаласында дүниеге келдім және әлі де осында тұрамын. | Мне 19 лет. Я родился в Каскелене, Казахстан, и до сих пор живу здесь. | I am 19, was born in Kaskelen, Kazakhstan, and still live there. |
| sections.activities.music | Музыка — маңызды қызығушылығым; оқу не жұмыс кезінде жиі тыңдаймын. Рок пен хип-хопты, әсіресе ағылшын тіліндегі музыканы ұнатамын: Twenty One Pilots, Linkin Park, Kendrick Lamar, Jay-Z және Travis Scott. | Музыка — важное увлечение, часто сопровождающее мою учёбу или работу. Люблю рок и хип-хоп, особенно англоязычную музыку: Twenty One Pilots, Linkin Park, Kendrick Lamar, Jay-Z и Travis Scott. | Music is an important hobby and often accompanies my study or work. I enjoy rock and hip-hop, especially English-language music: Twenty One Pilots, Linkin Park, Kendrick Lamar, Jay-Z and Travis Scott. |

Public classification: age as supplied, birth country/city, residence city and music preferences are student-authorized public facts. Exact birth date, home address, private contacts, credentials and omitted group photographs remain private/omitted. The existing medal totals, NFC scope, photo rights/crops and all twenty subject records remain unchanged. The privacy paragraph above is synchronized with the actual no-form/no-tracking/no-persistence implementation; hosted behavior still needs verification.

## Task #08 — hosted privacy correction D-01 (7 December 2026)

The student authorizes correction of the hosted blanket no-cookie statement. The three current privacy rows above and English static fallback now explicitly distinguish the authored site (no analytics,tracking,collection forms,own cookies or browser storage) from InfinityFree technical security/automated-traffic cookies. Existing publication boundaries,professional links,personal facts and asset permissions remain unchanged. KK/RU wording remains AI-assisted text for student linguistic review.

Provider basis: [InfinityFree Browser Security System - Features and Limitations](https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353), inspected7December2026. It describes mandatoryJS/cookie verification and __test/?i=1 behavior. Student observed __test on the public host;its value was never collected. The code contains no cookie/storage API usage. Authored content does not control provider cookie flags,retention or preflight;do not disable or bypass it. ProviderJS/cookie requirements can limit first-visit no-JS access even though the static English fallback exists.

Residual privacy assessment:provider cookies are distinct from authored tracking;avoid an absolute no-cookies/no-storage claim about the host. Keep third-party profile privacy policies separate. Preserve source limits,manual-observation provenance and platform attribution. New working copy requires student reupload and hosted verification;the old hosted copy remains a D-01 discrepancy until replaced. This correction adds no collection or persistence and does not certify provider compliance/security. Current evidence and remaining checks are in docs/06_deployment.md and docs/evidence/t8/corrections/;no source deployment is performed by the agent.
