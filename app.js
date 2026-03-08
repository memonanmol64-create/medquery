/**
 * MedQuery AI - Main Application Logic
 */

// Mock Database of Medical Topics and BCQs
const mockDatabase = {
    "cardiac cycle": [
        {
            id: 'q1',
            question: "Which phase of the cardiac cycle is characterized by the closure of the AV valves and the opening of the semilunar valves?",
            options: ["Atrial systole", "Isovolumetric contraction", "Ventricular ejection", "Isovolumetric relaxation"],
            answer: 2, // 0-indexed (Ventricular ejection)
            explanation: "Isovolumetric contraction ends and ventricular ejection begins when the pressure in the ventricles exceeds that in the aorta and pulmonary trunk, causing the semilunar valves to open. The AV valves closed previously during isovolumetric contraction.",
            difficulty: "Intermediate",
            diffColor: "text-amber-600 bg-amber-50 border-amber-200"
        },
        {
            id: 'q2',
            question: "The first heart sound (S1) is primarily produced by the closing of which valves?",
            options: ["Aortic and pulmonary", "Mitral and tricuspid", "Mitral and aortic", "Tricuspid and pulmonary"],
            answer: 1,
            explanation: "S1 (the 'lub' sound) is caused by the sudden closure of the atrioventricular (mitral and tricuspid) valves at the beginning of ventricular systole.",
            difficulty: "Basic",
            diffColor: "text-green-600 bg-green-50 border-green-200"
        },
        {
            id: 'q3',
            question: "During which phase of the cardiac cycle is ventricular volume at its highest?",
            options: ["End of isovolumetric contraction", "End of atrial systole", "Peak of ventricular ejection", "End of isovolumetric relaxation"],
            answer: 1,
            explanation: "Ventricular volume is highest at the end of diastole (End-Diastolic Volume, EDV), which occurs immediately after atrial systole and right before isovolumetric contraction begins.",
            difficulty: "Intermediate",
            diffColor: "text-amber-600 bg-amber-50 border-amber-200"
        },
        {
            id: 'q4',
            question: "A rapidly rising left ventricular pressure while left ventricular volume remains constant defines which phase?",
            options: ["Isovolumetric contraction", "Rapid ventricular ejection", "Isovolumetric relaxation", "Rapid ventricular filling"],
            answer: 0,
            explanation: "During isovolumetric contraction, the ventricles contract with all valves closed. Because blood cannot exit or enter, volume remains constant while pressure increases rapidly.",
            difficulty: "Basic",
            diffColor: "text-green-600 bg-green-50 border-green-200"
        },
        {
            id: 'q5',
            question: "The 'v wave' of the jugular venous pulse corresponds to which event in the cardiac cycle?",
            options: ["Atrial contraction", "Bulging of the tricuspid valve into the atrium", "Passive atrial filling against a closed tricuspid valve", "Opening of the tricuspid valve"],
            answer: 2,
            explanation: "The v wave reflects the steady increase in right atrial pressure due to venous return filling the atrium while the tricuspid valve is closed during ventricular systole.",
            difficulty: "Advanced",
            diffColor: "text-rose-600 bg-rose-50 border-rose-200"
        }
    ],
    "renal physiology": [
        {
            id: 'rq1',
            question: "In the nephron, where does the majority of glucose reabsorption occur?",
            options: ["Proximal convoluted tubule (PCT)", "Loop of Henle", "Distal convoluted tubule (DCT)", "Collecting duct"],
            answer: 0,
            explanation: "Under normal physiological conditions, almost 100% of filtered glucose is reabsorbed in the proximal convoluted tubule via SGLT2 and SGLT1 cotransporters.",
            difficulty: "Basic",
            diffColor: "text-green-600 bg-green-50 border-green-200"
        },
        {
            id: 'rq2',
            question: "Which segment of the loop of Henle is impermeable to water but actively reabsorbs NaCl?",
            options: ["Descending thin limb", "Ascending thin limb", "Thick ascending limb (TAL)", "Medullary collecting duct"],
            answer: 2,
            explanation: "The thick ascending limb (TAL) actively reabsorbs Na+, K+, and Cl- via the Na-K-2Cl cotransporter but is impermeable to water. This dilutes the tubular fluid.",
            difficulty: "Intermediate",
            diffColor: "text-amber-600 bg-amber-50 border-amber-200"
        },
        {
            id: 'rq3',
            question: "Aldosterone primarily exerts its effects on which part of the nephron?",
            options: ["Proximal tubule", "Thick ascending limb", "Early distal tubule", "Late distal tubule and collecting duct"],
            answer: 3,
            explanation: "Aldosterone acts on the principal cells of the late distal tubule and collecting duct to increase Na+ reabsorption and K+ secretion via upregulation of ENaC channels.",
            difficulty: "Intermediate",
            diffColor: "text-amber-600 bg-amber-50 border-amber-200"
        },
        {
            id: 'rq4',
            question: "What is the primary stimulus for the secretion of Renin from juxtaglomerular cells?",
            options: ["Increased afferent arteriolar stretch", "Decreased NaCl delivery to the macula densa", "Decreased sympathetic nerve activity", "Hyperkalemia"],
            answer: 1,
            explanation: "Renin secretion is stimulated by decreased perfusion pressure (less stretch), decreased NaCl delivery to the macula densa, and increased sympathetic nervous system activity.",
            difficulty: "Advanced",
            diffColor: "text-rose-600 bg-rose-50 border-rose-200"
        },
        {
            id: 'rq5',
            question: "In calculating renal clearance, if a substance is freely filtered and neither reabsorbed nor secreted, its clearance is equal to:",
            options: ["Renal Plasma Flow (RPF)", "Glomerular Filtration Rate (GFR)", "Renal Blood Flow (RBF)", "Filtration Fraction (FF)"],
            answer: 1,
            explanation: "Inulin is the classic substance that fits this description. Because it is filtered but not modified by the tubules, its clearance rate exactly equals the GFR.",
            difficulty: "Basic",
            diffColor: "text-green-600 bg-green-50 border-green-200"
        }
    ],
    "neuroanatomy": [
        {
            id: 'nq1',
            question: "A lesion in Broca's area (inferior frontal gyrus) typically results in:",
            options: ["Fluent, nonsensical speech", "Non-fluent, effortful speech with intact comprehension", "Inability to repeat spoken words", "Complete blindness"],
            answer: 1,
            explanation: "Broca's aphasia is an expressive aphasia. Patients have severe difficulty producing speech (non-fluent) but generally understand what is said to them.",
            difficulty: "Intermediate",
            diffColor: "text-amber-600 bg-amber-50 border-amber-200"
        },
        {
            id: 'nq2',
            question: "Which cranial nerve provides parasympathetic innervation to the parotid gland?",
            options: ["Facial nerve (CN VII)", "Glossopharyngeal nerve (CN IX)", "Vagus nerve (CN X)", "Trigeminal nerve (CN V)"],
            answer: 1,
            explanation: "The glossopharyngeal nerve (CN IX) provides preganglionic parasympathetic fibers that synapse in the otic ganglion, which then supplies the parotid gland.",
            difficulty: "Advanced",
            diffColor: "text-rose-600 bg-rose-50 border-rose-200"
        },
        {
            id: 'nq3',
            question: "The primary somatosensory cortex is located in the:",
            options: ["Precentral gyrus", "Postcentral gyrus", "Superior temporal gyrus", "Occipital pole"],
            answer: 1,
            explanation: "The postcentral gyrus of the parietal lobe houses the primary somatosensory cortex, responsible for processing touch, pain, and temperature.",
            difficulty: "Basic",
            diffColor: "text-green-600 bg-green-50 border-green-200"
        },
        {
            id: 'nq4',
            question: "Which pathway carries pain and temperature sensation from the body to the brain?",
            options: ["Dorsal column-medial lemniscus", "Corticospinal tract", "Spinothalamic tract", "Spinocerebellar tract"],
            answer: 2,
            explanation: "The anterolateral system, specifically the lateral spinothalamic tract, carries pain and temperature modalities.",
            difficulty: "Intermediate",
            diffColor: "text-amber-600 bg-amber-50 border-amber-200"
        },
        {
            id: 'nq5',
            question: "Cerebrospinal fluid (CSF) flows from the third ventricle to the fourth ventricle via the:",
            options: ["Interventricular foramen (of Monro)", "Cerebral aqueduct (of Sylvius)", "Foramen of Luschka", "Foramen of Magendie"],
            answer: 1,
            explanation: "The cerebral aqueduct connects the third ventricle in the diencephalon to the fourth ventricle located between the brainstem and cerebellum.",
            difficulty: "Basic",
            diffColor: "text-green-600 bg-green-50 border-green-200"
        }
    ]
};

// Subject Data
const subjectData = {
    'anatomy': {
        title: 'Anatomy',
        icon: 'fa-bone',
        iconColor: 'text-medical-teal',
        bgColor: 'bg-medical-teal/10',
        desc: 'Explore skeletal structures, muscular systems, neuroanatomy, and highly detailed regional structures of the human body.',
        topics: ['Neuroanatomy', 'Upper Limb Anatomy', 'Pelvis and Perineum', 'Cranial Nerves']
    },
    'physiology': {
        title: 'Physiology',
        icon: 'fa-heart-pulse',
        iconColor: 'text-blue-500',
        bgColor: 'bg-blue-100',
        desc: 'Understand the standard mechanisms of cardiovascular, renal, respiratory, reproductive, and endocrine systems.',
        topics: ['Cardiac Cycle', 'Renal Physiology', 'Respiratory Mechanics', 'Action Potentials']
    },
    'biochemistry': {
        title: 'Biochemistry',
        icon: 'fa-dna',
        iconColor: 'text-purple-500',
        bgColor: 'bg-purple-100',
        desc: 'Dive into metabolic pathways, molecular biology, genetic diseases, and enzyme kinetics.',
        topics: ['Glycolysis', 'TCA Cycle', 'DNA Replication', 'Lipid Metabolism']
    },
    'clinical': {
        title: 'Clinical Medicine',
        icon: 'fa-stethoscope',
        iconColor: 'text-rose-500',
        bgColor: 'bg-rose-100',
        desc: 'Apply knowledge to pathology, pharmacology, diagnostic testing, and internal medicine cases.',
        topics: ['Heart Failure', 'Diabetes Mellitus', 'Antibiotics Mechanism', 'Acute Kidney Injury']
    }
};

// Application State
let currentQuestions = [];
let totalGenerated = 0;
let correctAnswers = 0;
let totalAttempted = 0;
let currentSearchTopic = '';

// DOM Elements - Home & Navigation
const heroSection = document.querySelector('section:nth-of-type(1)'); // Hero
const subjectsSection = document.getElementById('subjects');
const searchForm = document.getElementById('search-form');
const topicInput = document.getElementById('topic-input');
const suggestionBtns = document.querySelectorAll('.suggestion-btn');
const subjectCards = document.querySelectorAll('.subject-card');

// DOM Elements - Subject Dashboard
const subjectDashboard = document.getElementById('subject-dashboard');
const backToHomeBtn = document.getElementById('back-to-home-btn');
const dTitle = document.getElementById('dashboard-subject-title');
const dDesc = document.getElementById('dashboard-subject-desc');
const dIcon = document.getElementById('subject-icon');
const dIconContainer = document.getElementById('subject-icon-container');
const dSearchForm = document.getElementById('dashboard-search-form');
const dTopicInput = document.getElementById('dashboard-topic-input');
const dSuggestedTopicsContainer = document.getElementById('suggested-topics-container');
const dSuggestedTopicsList = document.getElementById('suggested-topics-list');
const dSuggestedTopicSubject = document.getElementById('suggested-topic-subject');

// DOM Elements - Quiz Board
const quizSection = document.getElementById('quiz-board');
const quizTopicTitle = document.getElementById('quiz-topic-title');
const quizContainer = document.getElementById('quiz-container');
const loadingState = document.getElementById('loading-state');
const scoreCounter = document.getElementById('score-counter');
const attemptCounter = document.getElementById('total-attempted');
const generatedCounter = document.getElementById('total-generated');
const generateMoreBtnContainer = document.getElementById('generate-more-container');
const generateMoreBtn = document.getElementById('generate-more-btn');
const generateMoreText = document.getElementById('generate-more-text');

// State for custom count
let currentRequestedCount = 5;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {

    // Search Form Submit (Home)
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const topic = topicInput.value.trim().toLowerCase();
        const count = parseInt(document.getElementById('bcq-count-input').value) || 5;
        if (topic) {
            startQuizSession(topic, count);
        }
    });

    // Search Form Submit (Dashboard)
    dSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const topic = dTopicInput.value.trim().toLowerCase();
        const count = parseInt(document.getElementById('dashboard-bcq-count-input').value) || 5;
        if (topic) {
            startQuizSession(topic, count);
        }
    });

    // Suggestion Buttons (Home)
    suggestionBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const topic = e.target.textContent.trim().toLowerCase();
            topicInput.value = topic;
            const count = parseInt(document.getElementById('bcq-count-input').value) || 5;
            startQuizSession(topic, count);
        });
    });

    // Subject Card Click Events Navigation
    subjectCards.forEach(card => {
        card.addEventListener('click', () => {
            const subjectId = card.getAttribute('data-subject');
            openSubjectDashboard(subjectId);
        });
    });

    // Back to Home Button
    backToHomeBtn.addEventListener('click', () => {
        closeSubjectDashboard();
    });

    // Generate More Button
    generateMoreBtn.addEventListener('click', () => {
        generateMoreQuestions();
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 20) {
            nav.classList.add('shadow-md');
        } else {
            nav.classList.remove('shadow-md');
        }
    });
});

/**
 * Navigation Logic
 */
function openSubjectDashboard(subjectId) {
    const data = subjectData[subjectId];

    // Hide Home Elements
    heroSection.classList.add('hidden');
    subjectsSection.classList.add('hidden');
    quizSection.classList.add('hidden');

    // Populate Dashboard Data
    dTitle.textContent = data.title;
    dDesc.textContent = data.desc;
    dIcon.className = `fa-solid ${data.icon} text-4xl`;
    dIconContainer.className = `w-20 h-20 rounded-2xl flex items-center justify-center shadow-inner ${data.bgColor} ${data.iconColor}`;

    // Populate Dashboard Suggestions
    dSuggestedTopicsList.innerHTML = '';
    dSuggestedTopicSubject.textContent = data.title;
    data.topics.forEach(t => {
        const btn = document.createElement('button');
        btn.className = "px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-medical-teal hover:text-medical-blue transition-colors shadow-sm";
        btn.textContent = t;
        btn.addEventListener('click', () => {
            dTopicInput.value = t;
            const count = parseInt(document.getElementById('dashboard-bcq-count-input').value) || 5;
            startQuizSession(t.toLowerCase(), count);
        });
        dSuggestedTopicsList.appendChild(btn);
    });
    dSuggestedTopicsContainer.classList.remove('hidden');

    // Show Dashboard
    subjectDashboard.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'auto' });
}

function closeSubjectDashboard() {
    subjectDashboard.classList.add('hidden');
    quizSection.classList.add('hidden');

    heroSection.classList.remove('hidden');
    subjectsSection.classList.remove('hidden');

    // Reset inputs
    topicInput.value = '';
    dTopicInput.value = '';

    window.scrollTo({ top: 0, behavior: 'auto' });
}

/**
 * Handle Search & Quiz Session Start
 */
function startQuizSession(topic, count) {
    currentSearchTopic = topic;
    currentRequestedCount = count > 50 ? 50 : count; // Cap at 50 max per request to prevent browser hang

    // Update Generate More Text immediately
    generateMoreText.textContent = `Generate ${currentRequestedCount} More Questions`;

    // Reset state variables
    correctAnswers = 0;
    totalAttempted = 0;
    totalGenerated = 0;
    updateScoreBoard();

    // Show quiz section but clear content
    quizSection.classList.remove('hidden');
    quizContainer.innerHTML = '';
    generateMoreBtnContainer.classList.add('hidden');

    // Set title
    quizTopicTitle.textContent = topic.charAt(0).toUpperCase() + topic.slice(1);

    // Scroll to quiz safely
    setTimeout(() => {
        quizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);

    generateQuestionsForTopic(topic);
}

/**
 * The Generation Engine - Infinite questions logically simulated
 */
function generateQuestionsForTopic(topic) {
    loadingState.classList.replace('hidden', 'flex');
    generateMoreBtnContainer.classList.add('hidden');

    setTimeout(() => {
        loadingState.classList.replace('flex', 'hidden');

        // Exact match or partial match in mock hardcoded DB
        const dbKeys = Object.keys(mockDatabase);
        const matchKey = dbKeys.find(k => k === topic || topic.includes(k) || k.includes(topic));

        let newQuestions = [];

        if (matchKey && totalGenerated === 0) {
            // First batch from hardcoded mock DB if available
            // If user asked for > length of static DB, we supply static + dynamically generate the rest
            const staticQs = mockDatabase[matchKey];
            if (currentRequestedCount <= staticQs.length) {
                newQuestions = staticQs.slice(0, currentRequestedCount);
            } else {
                newQuestions = staticQs;
                let remaining = currentRequestedCount - staticQs.length;
                newQuestions = newQuestions.concat(createGenericDynamicQuestions(topic, totalGenerated + staticQs.length, remaining));
            }
        } else {
            // "Dynamically Generate" specific number of questions requested
            newQuestions = createGenericDynamicQuestions(topic, totalGenerated, currentRequestedCount);
        }

        totalGenerated += newQuestions.length;
        generatedCounter.textContent = totalGenerated;

        appendQuestionsToDOM(newQuestions);
        generateMoreBtnContainer.classList.remove('hidden');

    }, 1500); // 1.5s artificial delay for generation effect
}

function generateMoreQuestions() {
    generateQuestionsForTopic(currentSearchTopic);
}

/**
 * Generic Infinite Question Generator
 */
function createGenericDynamicQuestions(topic, offset, count = 5) {
    const questions = [];
    const formattedTopic = topic.charAt(0).toUpperCase() + topic.slice(1);

    const concepts = ['Mechanism', 'Pathology', 'Clinical Feature', 'Treatment', 'Diagnosis'];
    const diffs = [
        { d: 'Basic', c: 'text-green-600 bg-green-50 border-green-200' },
        { d: 'Intermediate', c: 'text-amber-600 bg-amber-50 border-amber-200' },
        { d: 'Advanced', c: 'text-rose-600 bg-rose-50 border-rose-200' }
    ];

    for (let i = 0; i < count; i++) {
        const id = `dq-${offset}-${i}`;
        const concept = concepts[i % concepts.length];
        const diffObj = diffs[Math.floor(Math.random() * diffs.length)];

        questions.push({
            id: id,
            question: `In the context of ${formattedTopic}, which of the following statements specifically describes its primary ${concept.toLowerCase()}?`,
            options: [
                `Incorrect plausible distractor regarding ${formattedTopic}`,
                `The correct fundamental ${concept.toLowerCase()} characteristic associated with ${formattedTopic}`,
                `An outdated medical model explanation related to ${formattedTopic}`,
                `A true statement, but related to a completely different concept`
            ],
            answer: 1, // Hardcoded to 1 for generic generated items
            explanation: `This dynamically generated question tests your understanding of the ${concept} of ${formattedTopic}. The correct answer accurately reflects current medical guidelines and physiological principles. In a full production environment, this is where the LLM provides a detailed step-by-step rationale.`,
            difficulty: diffObj.d,
            diffColor: diffObj.c
        });
    }

    // Randomize option order for generic questions to hide the fact the answer is always index 1
    questions.forEach(q => {
        let correctOpt = q.options[q.answer];
        // simple shuffle array logic
        for (let i = q.options.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [q.options[i], q.options[j]] = [q.options[j], q.options[i]];
        }
        // Update correct answer index to the new position
        q.answer = q.options.indexOf(correctOpt);
    });

    return questions;
}

/**
 * Render Questions into DOM - Incremental Append
 */
function appendQuestionsToDOM(questions) {
    // We don't reset DOM, we append to allow infinite scrolling
    const startIndex = totalGenerated - questions.length;

    questions.forEach((q, loopIndex) => {
        const absoluteIndex = startIndex + loopIndex;

        let optionsHTML = '';
        q.options.forEach((opt, oIndex) => {
            optionsHTML += `
                <button class="option-btn text-left p-4 rounded-xl border border-gray-200 w-full mb-3 bg-white text-gray-700 font-medium hover:shadow-sm flex items-start gap-3 group" 
                        data-qid="${q.id}" data-idx="${oIndex}">
                    <div class="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:border-medical-teal text-sm transition-colors text-transparent">
                        <i class="fa-solid fa-check"></i>
                    </div>
                    <span>${opt}</span>
                </button>
            `;
        });

        const cardHTML = `
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 animate-fade-in-up" id="card-${q.id}">
                <!-- Header -->
                <div class="flex justify-between items-start mb-6">
                    <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${q.diffColor} uppercase tracking-wider">
                        <i class="fa-solid fa-layer-group mr-1.5"></i> ${q.difficulty}
                    </span>
                    <span class="text-gray-400 font-medium text-sm border border-gray-100 rounded-lg px-3 py-1 bg-gray-50 bg-opacity-50 inline-block font-heading">
                        Q.${absoluteIndex + 1}
                    </span>
                </div>
                
                <!-- Question -->
                <h3 class="text-xl md:text-2xl font-semibold text-gray-800 mb-8 leading-snug">${q.question}</h3>
                
                <!-- Options -->
                <div class="options-container flex flex-col mb-2">
                    ${optionsHTML}
                </div>
                
                <!-- Explanation Action -->
                <div class="mt-6 border-t border-gray-100 pt-6 flex justify-between items-center explanation-toggle-container hidden">
                    <button class="text-medical-blue hover:text-medical-dark font-medium flex items-center gap-2 transition-colors toggle-exp-btn" data-qid="${q.id}">
                        <i class="fa-solid fa-lightbulb text-medical-accent"></i> 
                        <span>Show Explanation</span>
                        <i class="fa-solid fa-chevron-down text-xs transition-transform transform"></i>
                    </button>
                </div>
                
                <!-- Explanation Content -->
                <div id="exp-${q.id}" class="explanation-panel bg-medical-light/50 rounded-xl px-6 text-gray-700 border-l-4 border-medical-blue mt-4 text-sm md:text-base leading-relaxed">
                    <div class="font-semibold text-medical-dark mb-1">Detailed Explanation:</div>
                    ${q.explanation}
                </div>
            </div>
        `;

        quizContainer.insertAdjacentHTML('beforeend', cardHTML);
    });

    // Attach Event Listeners to rendered Options
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', handleOptionClick);
    });

    // Attach Event Listeners for Expanation Toggles
    document.querySelectorAll('.toggle-exp-btn').forEach(btn => {
        btn.addEventListener('click', toggleExplanation);
    });
}

/**
 * Handle Option Selection
 */
function handleOptionClick(e) {
    const btn = e.currentTarget;
    const qid = btn.getAttribute('data-qid');
    const selectedIdx = parseInt(btn.getAttribute('data-idx'));
    const isCorrect = btn.getAttribute('data-is-correct') === 'true';

    // Get corresponding card container
    const card = document.getElementById(`card-${qid}`);

    // Lock all options in this card
    const allOptions = card.querySelectorAll('.option-btn');
    allOptions.forEach(opt => {
        opt.classList.add('disabled');
        // highlight correct option regardless
        if (opt.getAttribute('data-is-correct') === 'true') {
            opt.classList.add('show-correct');
            opt.querySelector('div').classList.add('bg-green-500', 'border-green-500', 'text-white');
            opt.querySelector('div').classList.remove('text-transparent');
        }
    });

    // Score Tracking Update
    totalAttempted++;

    if (isCorrect) {
        btn.classList.add('selected-correct');
        correctAnswers++;
    } else {
        btn.classList.add('selected-incorrect');
        btn.classList.remove('show-correct');

        // Show X icon
        const iconContainer = btn.querySelector('div');
        iconContainer.classList.add('bg-red-500', 'border-red-500', 'text-white');
        iconContainer.classList.remove('text-transparent');
        iconContainer.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }

    // Show Explanation Toggle
    card.querySelector('.explanation-toggle-container').classList.remove('hidden');

    // Update global score
    updateScoreBoard();
}

/**
 * Toggle Explanation Visibility
 */
function toggleExplanation(e) {
    const btn = e.currentTarget;
    const qid = btn.getAttribute('data-qid');
    const panel = document.getElementById(`exp-${qid}`);

    const icon = btn.querySelector('.fa-chevron-down');
    const text = btn.querySelector('span');

    if (panel.classList.contains('expanded')) {
        panel.classList.remove('expanded');
        icon.style.transform = "rotate(0deg)";
        text.textContent = "Show Explanation";
    } else {
        panel.classList.add('expanded');
        icon.style.transform = "rotate(180deg)";
        text.textContent = "Hide Explanation";
    }
}

/**
 * Update Score Board
 */
function updateScoreBoard() {
    scoreCounter.textContent = correctAnswers;
    attemptCounter.textContent = totalAttempted;

    // Fun visual effect when score increases
    if (correctAnswers > 0) {
        scoreCounter.classList.add('text-green-500', 'scale-110');
        setTimeout(() => {
            scoreCounter.classList.remove('text-green-500', 'scale-110');
        }, 300);
    }
}
