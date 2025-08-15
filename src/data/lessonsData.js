// 20 ta mavzu: A1 → A2 → Pre-Intermediate
const LESSONS = [
    {
        id: 1,
        slug: "present-simple",
        titleUz: "Present Simple (Hozirgi oddiy zamon)",
        level: "A1",
        time: "10-15 min",
        article: [
            {
                h: "Overview",
                p: [
                    "Present Simple oddiy odatlar, faktlar va muntazam harakatlar uchun ishlatiladi.",
                    "We use Present Simple for routines and facts. Example: 'I get up at 7.'",
                ],
            },
            {
                h: "Form",
                p: [
                    "I/You/We/They + base verb: I work, they play.",
                    "He/She/It + verb + s/es: She works, it goes.",
                    "Negative: do not / does not + base verb. Question: Do/Does + subject + verb?",
                ],
            },
            {
                h: "Examples",
                p: [
                    "Men har kuni ertalab choy ichaman. → I drink tea every morning.",
                    "U (she) maktabga avtobusda boradi. → She goes to school by bus.",
                ],
            },
            {
                h: "Usage Tips",
                p: [
                    "Signal so‘zlar: always, usually, often, sometimes, never, every day.",
                    "Uzbekcha maslahat: He/She/It uchun -s qo‘shishni unutmang.",
                ],
            },
        ],
        quiz: [
            {
                q: "Choose the correct sentence.",
                options: ["He go to school every day.", "He goes to school every day.", "He going to school every day."],
                answer: 1,
            },
            {
                q: "Choose the correct negative form.",
                options: ["She don't like tea.", "She doesn't like tea.", "She not like tea."],
                answer: 1,
            },
            {
                q: "Pick the correct question.",
                options: ["Do she play tennis?", "Does she play tennis?", "She does play tennis?"],
                answer: 1,
            },
        ],
    },

    {
        id: 2,
        slug: "present-continuous",
        titleUz: "Present Continuous (Hozirgi davomiy)",
        level: "A1",
        time: "10-15 min",
        article: [
            {
                h: "Overview",
                p: [
                    "Hozir ayni paytda bo‘layotgan ish-harakatlar uchun.",
                    "Use 'be + verb-ing' for actions happening now: 'I am reading.'",
                ],
            },
            {
                h: "Form",
                p: [
                    "I am / You are / He-She-It is + V-ing.",
                    "Negative: am not / isn’t / aren’t + V-ing. Question: Am/Is/Are + subject + V-ing?",
                ],
            },
            {
                h: "Examples",
                p: [
                    "Ular hozir TV ko‘ryapti. → They are watching TV now.",
                    "U (he) hozir dars qilayapti. → He is doing homework.",
                ],
            },
            {
                h: "Tips",
                p: [
                    "Signal so‘zlar: now, at the moment, right now, currently.",
                    "Hech qachon Present Continuousni odat uchun ishlatmang — u Present Simple.",
                ],
            },
        ],
        quiz: [
            {
                q: "Choose the correct form:",
                options: ["She is read a book.", "She is reading a book.", "She reading a book."],
                answer: 1,
            },
            {
                q: "Pick the correct negative:",
                options: ["They aren't playing.", "They isn't playing.", "They not playing."],
                answer: 0,
            },
            {
                q: "Choose the correct question:",
                options: ["Are you study now?", "Are you studying now?", "Do you studying now?"],
                answer: 1,
            },
        ],
    },

    {
        id: 3,
        slug: "past-simple",
        titleUz: "Past Simple (O‘tgan oddiy zamon)",
        level: "A1",
        time: "10-15 min",
        article: [
            { h: "Overview", p: ["O‘tgan vaqtda tugallangan ish-harakat.", "Finished actions in the past: 'I visited Samarkand yesterday.'"] },
            { h: "Form", p: ["Regular: verb + ed (play → played). Irregular: go → went.", "Negative: did not + base verb. Question: Did + subject + base verb?"] },
            { h: "Examples", p: ["U (he) kecha futbol o‘ynadi. → He played football yesterday.", "Men Toshkentga bordim. → I went to Tashkent."] },
            { h: "Tips", p: ["Signal: yesterday, last week, in 2019, ago.", "Irregular verbs ro‘yxatini yodlang."] },
        ],
        quiz: [
            { q: "Choose the correct sentence:", options: ["They play football yesterday.", "They played football yesterday.", "They was play football yesterday."], answer: 1 },
            { q: "Pick the correct question:", options: ["Did you went there?", "Did you go there?", "Do you went there?"], answer: 1 },
            { q: "Choose the correct negative:", options: ["I didn't went.", "I didn't go.", "I wasn't go."], answer: 1 },
        ],
    },

    {
        id: 4,
        slug: "past-continuous",
        titleUz: "Past Continuous (O‘tgan davomiy)",
        level: "A2",
        time: "10-15 min",
        article: [
            { h: "Overview", p: ["O‘tgan vaqtda davom etayotgan ish-harakat.", "Action in progress at a past time: 'I was studying at 8 pm.'"] },
            { h: "Form", p: ["was/were + V-ing. Negative: wasn’t/weren’t + V-ing.", "Often used with Past Simple (when… while…)"] },
            { h: "Examples", p: ["U telefon qilganda men ovqatlanyapgan edim. → I was having dinner when he called.", "They were playing while it started to rain."] },
            { h: "Tips", p: ["'When' ko‘pincha Past Simple, 'while' — Past Continuous bilan keladi."] },
        ],
        quiz: [
            { q: "Choose the correct sentence:", options: ["I was study at 9.", "I was studying at 9.", "I studying at 9."], answer: 1 },
            { q: "Pick the correct pair:", options: ["When I was sleeping, he called.", "While I slept, he was calling.", "When I was sleep, he call."], answer: 0 },
            { q: "Choose the correct negative:", options: ["They weren't playing.", "They wasn't playing.", "They not were playing."], answer: 0 },
        ],
    },

    {
        id: 5,
        slug: "present-perfect",
        titleUz: "Present Perfect (Hozirgi hozirgacha zamon)",
        level: "A2",
        time: "12-15 min",
        article: [
            { h: "Overview", p: ["Natijasi hozir bilan bog‘langan o‘tgan ish.", "Have/has + past participle: 'I have finished my homework.'"] },
            { h: "Form", p: ["I/You/We/They have + V3; He/She/It has + V3.", "Negative: haven't / hasn't. Question: Have/Has + subject + V3?"] },
            { h: "Examples", p: ["Men Londonni ko‘rganman. → I have seen London.", "U (she) hali tugatmagan. → She hasn’t finished yet."] },
            { h: "Tips", p: ["Signal: already, just, yet, ever, never, since, for."] },
        ],
        quiz: [
            { q: "Choose the correct sentence:", options: ["I have saw it.", "I have seen it.", "I has seen it."], answer: 1 },
            { q: "Pick the correct with 'yet':", options: ["She hasn't finished yet.", "She didn't finished yet.", "She don't finish yet."], answer: 0 },
            { q: "Choose with 'since/for':", options: ["I have lived here since five years.", "I have lived here for five years.", "I live here since five years."], answer: 1 },
        ],
    },

    {
        id: 6,
        slug: "present-perfect-cont",
        titleUz: "Present Perfect Continuous",
        level: "A2",
        time: "12-15 min",
        article: [
            { h: "Overview", p: ["O‘tgan boshlanib hozirgacha davom etayotgan jarayon.", "Have/has been + V-ing: 'I have been studying for two hours.'"] },
            { h: "Form", p: ["I/You/We/They have been + V-ing; He/She/It has been + V-ing.", "Duration words: for/since."] },
            { h: "Examples", p: ["U 2018-yildan beri ishlayapti. → She has been working since 2018.", "They have been waiting for 30 minutes."] },
            { h: "Tips", p: ["Natijadan ko‘ra jarayon muhim bo‘lsa — Continuous."] },
        ],
        quiz: [
            { q: "Choose the correct sentence:", options: ["He has been work here.", "He has been working here.", "He is been working here."], answer: 1 },
            { q: "Pick 'since/for' usage:", options: ["for 2019", "since two hours", "since 2019"], answer: 2 },
            { q: "Choose the correct negative:", options: ["I haven't been studying.", "I haven't been study.", "I not been studying."], answer: 0 },
        ],
    },

    {
        id: 7,
        slug: "future-will",
        titleUz: "Future (will bilan)",
        level: "A1",
        time: "8-12 min",
        article: [
            { h: "Overview", p: ["Tezkor qaror, taxmin yoki va’da.", "Use 'will' for decisions, promises, predictions."] },
            { h: "Form", p: ["will + base verb. Negative: won't + base verb.", "Question: Will + subject + verb?"] },
            { h: "Examples", p: ["Men yordam beraman. → I will help you.", "Ob-havo issiq bo‘ladi. → It will be hot."] },
            { h: "Tips", p: ["'Be going to' reja/niyat uchun ko‘proq mos."] },
        ],
        quiz: [
            { q: "Choose the correct form:", options: ["I will to go.", "I will go.", "I am will go."], answer: 1 },
            { q: "Pick the negative:", options: ["She won't come.", "She will doesn't come.", "She won't comes."], answer: 0 },
            { q: "Choose the question:", options: ["Will you help me?", "Do you will help me?", "Are you will help me?"], answer: 0 },
        ],
    },

    {
        id: 8,
        slug: "going-to",
        titleUz: "Be going to (reja/niyat)",
        level: "A1",
        time: "8-12 min",
        article: [
            { h: "Overview", p: ["Oldindan reja yoki dalilga asoslangan taxmin.", "Plan/intention: 'I am going to visit my friend.'"] },
            { h: "Form", p: ["am/is/are + going to + base verb.", "Negative: am/is/are not going to…"] },
            { h: "Examples", p: ["U (he) avtomobil sotib olmoqchi. → He is going to buy a car.", "They are going to study tonight."] },
            { h: "Tips", p: ["'Will' — spontan; 'going to' — plan."] },
        ],
        quiz: [
            { q: "Choose the correct sentence:", options: ["She is going to travels.", "She is going to travel.", "She going to travel."], answer: 1 },
            { q: "Pick the negative:", options: ["I not going to go.", "I'm not going to go.", "I don't going to go."], answer: 1 },
            { q: "Choose the question:", options: ["Are you going to study?", "Do you going to study?", "Will you going to study?"], answer: 0 },
        ],
    },

    {
        id: 9,
        slug: "there-is-are",
        titleUz: "There is / There are",
        level: "A1",
        time: "6-10 min",
        article: [
            { h: "Overview", p: ["Narsalarning mavjudligini aytish uchun.", "Singular: There is; Plural: There are."] },
            { h: "Form", p: ["There is + singular, There are + plural.", "Negative: There isn't / There aren't"] },
            { h: "Examples", p: ["Stolda bitta kitob bor. → There is a book on the table.", "Xonada ikki o‘rindiq bor. → There are two chairs in the room."] },
            { h: "Tips", p: ["Countable vs Uncountable farqini biling."] },
        ],
        quiz: [
            { q: "Choose the correct sentence:", options: ["There are a book on the table.", "There is a book on the table.", "There is books on the table."], answer: 1 },
            { q: "Pick the negative:", options: ["There isn't any milk.", "There aren't any milk.", "There not milk."], answer: 0 },
            { q: "Choose plural form:", options: ["There is many people.", "There are many people.", "There are much people."], answer: 1 },
        ],
    },

    {
        id: 10,
        slug: "count-uncount",
        titleUz: "Hisoblanadigan / Hisoblanmaydigan",
        level: "A1",
        time: "8-12 min",
        article: [
            { h: "Overview", p: ["Countable: apple/apples; Uncountable: water, sugar.", "Use 'many/few' with countable, 'much/little' with uncountable."] },
            { h: "Form", p: ["Articles: a/an for singular countable.", "Quantifiers: some/any, a lot of, much/many."] },
            { h: "Examples", p: ["I have a few apples. I have a little sugar.", "Do you have any water?"] },
            { h: "Tips", p: ["Uncountable bilan 'a/an' ishlatilmaydi."] },
        ],
        quiz: [
            { q: "Choose correct:", options: ["I have many sugar.", "I have a little sugar.", "I have a few sugar."], answer: 1 },
            { q: "Pick articles:", options: ["an water", "a sugar", "an apple"], answer: 2 },
            { q: "Choose question:", options: ["How much apples do you have?", "How many apples do you have?", "How much apple do you have?"], answer: 1 },
        ],
    },

    {
        id: 11,
        slug: "articles",
        titleUz: "Articles (a/an/the)",
        level: "A1",
        time: "10-15 min",
        article: [
            { h: "Overview", p: ["A/An — birinchi marta tilga olinayotgan narsa; The — ma’lum narsa.", "An — unli tovushdan oldin (an apple), a — undosh (a car)."] },
            { h: "Form", p: ["The unique things: the sun, the sky.", "No article: plural/general ideas (Children like milk)."] },
            { h: "Examples", p: ["I have a cat. The cat is black.", "She is an engineer. The engineer works at a bank."] },
            { h: "Tips", p: ["A/an faqat countable singular bilan."] },
        ],
        quiz: [
            { q: "Choose correct:", options: ["I saw an dog.", "I saw a dog.", "I saw the dog first time."], answer: 1 },
            { q: "Pick the unique thing:", options: ["a sun", "an sun", "the sun"], answer: 2 },
            { q: "No article:", options: ["I like the milk.", "I like milk.", "I like a milk."], answer: 1 },
        ],
    },

    {
        id: 12,
        slug: "pronouns-possessives",
        titleUz: "Olmoshlar va egalik (my, your, his...)",
        level: "A1",
        time: "8-12 min",
        article: [
            { h: "Overview", p: ["Subject: I, you, he/she/it, we, they.", "Possessive: my, your, his/her/its, our, their."] },
            { h: "Form", p: ["Possessive pronouns: mine, yours, his/hers, ours, theirs.", "Don't say: 'me book' → say 'my book'."] },
            { h: "Examples", p: ["Bu mening kitobim. → This is my book.", "Uning (she) ismi — Anna. → Her name is Anna."] },
            { h: "Tips", p: ["Its (egalik) ≠ It's (it is)."] },
        ],
        quiz: [
            { q: "Choose correct:", options: ["This is me book.", "This is my book.", "This is mine book."], answer: 1 },
            { q: "Pick the right form:", options: ["It's color is red.", "Its color is red.", "Its' color is red."], answer: 1 },
            { q: "Choose possessive pronoun:", options: ["This book is my.", "This book is mine.", "This book is me."], answer: 1 },
        ],
    },

    {
        id: 13,
        slug: "adjectives-adverbs",
        titleUz: "Sifat va ravish (adjectives & adverbs)",
        level: "A2",
        time: "8-12 min",
        article: [
            { h: "Overview", p: ["Adjectives describe nouns: a fast car.", "Adverbs describe verbs/adjectives: run quickly, very fast."] },
            { h: "Form", p: ["Many adverbs: adjective + ly (slow → slowly).", "Irregular: good → well, fast → fast."] },
            { h: "Examples", p: ["U tez yuguradi. → He runs fast.", "She speaks English well."] },
            { h: "Tips", p: ["Never say 'She speaks English good' → 'well'."] },
        ],
        quiz: [
            { q: "Choose correct:", options: ["She speaks English good.", "She speaks English well.", "She well speaks English."], answer: 1 },
            { q: "Pick adverb:", options: ["quick", "quickly", "quicker"], answer: 1 },
            { q: "Choose adjective position:", options: ["A red big car", "A big red car", "A car big red"], answer: 1 },
        ],
    },

    {
        id: 14,
        slug: "comparatives-superlatives",
        titleUz: "Qiyoslov va orttirma daraja",
        level: "A2",
        time: "8-12 min",
        article: [
            { h: "Overview", p: ["Comparative: -er/more; Superlative: -est/most.", "Short adj: tall → taller → the tallest; Long: beautiful → more/most."] },
            { h: "Form", p: ["than bilan taqqoslash: bigger than.", "Superlative oldidan the ishlatiladi: the fastest."] },
            { h: "Examples", p: ["This book is more interesting than that one.", "He is the tallest in the class."] },
            { h: "Tips", p: ["Irregular: good → better → the best; bad → worse → the worst."] },
        ],
        quiz: [
            { q: "Choose correct:", options: ["more tall", "taller", "the more tall"], answer: 1 },
            { q: "Pick superlative:", options: ["the most fast", "the fastest", "fastest than"], answer: 1 },
            { q: "Irregular choice:", options: ["gooder", "more good", "better"], answer: 2 },
        ],
    },

    {
        id: 15,
        slug: "prepositions-time-place",
        titleUz: "Predloglar (vaqt & joy)",
        level: "A1",
        time: "8-12 min",
        article: [
            { h: "Overview", p: ["Time: at (clock), on (days), in (months/years).", "Place: at (point), on (surface), in (inside)."] },
            { h: "Form", p: ["at 7 o'clock, on Monday, in July.", "at the door, on the table, in the box."] },
            { h: "Examples", p: ["We meet at 6.", "The keys are on the desk, not in the drawer."] },
            { h: "Tips", p: ["Eslab qolish uchun mini-jadval tayyorlab yuring."] },
        ],
        quiz: [
            { q: "Choose correct:", options: ["in Monday", "on Monday", "at Monday"], answer: 1 },
            { q: "Pick place prep:", options: ["in the wall", "on the wall", "at the wall"], answer: 1 },
            { q: "Time preposition:", options: ["in 2020", "on 2020", "at 2020"], answer: 0 },
        ],
    },

    {
        id: 16,
        slug: "modal-verbs",
        titleUz: "Modal fe’llar (can, must, should)",
        level: "A1–A2",
        time: "8-12 min",
        article: [
            { h: "Overview", p: ["Can — ability; Must — obligation; Should — advice.", "Modal + base verb (no 'to')."] },
            { h: "Form", p: ["Negative: can't, mustn't, shouldn't.", "Questions: Can you…? Should I…?"] },
            { h: "Examples", p: ["I can swim. You must wear a seatbelt. You should rest."] },
            { h: "Tips", p: ["Mustn't = taqiqlash, 'don't have to' = shart emas."] },
        ],
        quiz: [
            { q: "Choose correct:", options: ["He can to swim.", "He can swim.", "He cans swim."], answer: 1 },
            { q: "Pick prohibition:", options: ["You mustn't smoke here.", "You don't have to smoke here.", "You shouldn't smoke here."], answer: 0 },
            { q: "Advice form:", options: ["You should to eat.", "You should eat.", "You must to eat."], answer: 1 },
        ],
    },

    {
        id: 17,
        slug: "question-forms",
        titleUz: "Savol tuzilmalari (WH-, Yes/No)",
        level: "A1",
        time: "8-12 min",
        article: [
            { h: "Overview", p: ["Yes/No: Do you…? Does he…?", "WH-: What/Where/When/Why/How + aux + subject + verb."] },
            { h: "Form", p: ["Present Simple: Do/Does + base verb.", "Past Simple: Did + base verb."] },
            { h: "Examples", p: ["Where do you live?", "Did you see him yesterday?"] },
            { h: "Tips", p: ["Do/Does/did dan keyin fe’l bazis shaklda keladi."] },
        ],
        quiz: [
            { q: "Choose correct:", options: ["Where you live?", "Where do you live?", "Where are you live?"], answer: 1 },
            { q: "Pick Past question:", options: ["Did you went?", "Did you go?", "Do you went?"], answer: 1 },
            { q: "Yes/No form:", options: ["Does she likes music?", "Does she like music?", "Do she like music?"], answer: 1 },
        ],
    },

    {
        id: 18,
        slug: "imperatives-suggestions",
        titleUz: "Buyruq va taklif (imperatives & suggestions)",
        level: "A1",
        time: "6-10 min",
        article: [
            { h: "Overview", p: ["Imperative: base verb (Sit down.).", "Suggestions: Let's + verb, How about + V-ing."] },
            { h: "Form", p: ["Negative imperative: Don't + verb.", "Polite suggestion: Shall we…?"] },
            { h: "Examples", p: ["Let's go to the park.", "Don't be late!"] },
            { h: "Tips", p: ["Takliflarda do‘stona ohangdan foydalaning."] },
        ],
        quiz: [
            { q: "Choose imperative:", options: ["To sit down!", "Sit down!", "You sit down!"], answer: 1 },
            { q: "Pick suggestion:", options: ["Let's to go home.", "Let's go home.", "We let's go home."], answer: 1 },
            { q: "Negative imperative:", options: ["Don't to touch.", "Do not touching.", "Don't touch."], answer: 2 },
        ],
    },

    {
        id: 19,
        slug: "gerunds-infinitives",
        titleUz: "Gerund va infinitive (kirish)",
        level: "Pre-Intermediate",
        time: "10-15 min",
        article: [
            { h: "Overview", p: ["Gerund: V-ing as noun (I like reading).", "Infinitive: to + verb (I want to read)."] },
            { h: "Form", p: ["Ba’zi fe’llar gerundni, ba’zilari infinitivni talab qiladi: enjoy doing; decide to do.", "Try to do vs Try doing — ma’nolari farqli."] },
            { h: "Examples", p: ["I enjoy listening to music.", "He decided to study abroad."] },
            { h: "Tips", p: ["Fe’llar ro‘yxatini yodlang: like/love/hate + V-ing; want/plan/decide + to V."] },
        ],
        quiz: [
            { q: "Choose correct:", options: ["I enjoy to read.", "I enjoy reading.", "I enjoying read."], answer: 1 },
            { q: "Pick infinitive:", options: ["He decided study.", "He decided to study.", "He decided studying."], answer: 1 },
            { q: "Meaning check:", options: ["Try doing = attempt a method.", "Try doing = always same as 'try to do'.", "Try to doing = correct."], answer: 0 },
        ],
    },

    {
        id: 20,
        slug: "conditionals-0-1",
        titleUz: "Shart mayli: Zero & First Conditional",
        level: "Pre-Intermediate",
        time: "12-18 min",
        article: [
            { h: "Overview", p: ["Zero: facts (If + Present, Present).", "First: real future (If + Present, will + V)."] },
            { h: "Form", p: ["Zero: If water reaches 100°C, it boils.", "First: If it rains, we will stay at home."] },
            { h: "Examples", p: ["Agar quyosh chiqsa, muz eriydi. → If the sun shines, ice melts.", "If I have time, I'll call you."] },
            { h: "Tips", p: ["If-qismida kelajak uchun ham Present ishlatiladi, will emas."] },
        ],
        quiz: [
            { q: "Choose zero conditional:", options: ["If you heat ice, it melts.", "If you will heat ice, it will melt.", "If you heated ice, it melts."], answer: 0 },
            { q: "Pick first conditional:", options: ["If it rains, we stay at home.", "If it rains, we will stay at home.", "If it will rain, we stay."], answer: 1 },
            { q: "Form check:", options: ["If + Present, will + V.", "If + Will, Present.", "If + Past, will + V (always)."], answer: 0 },
        ],
    },
];

export default LESSONS;