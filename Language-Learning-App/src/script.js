const lessonsData = {
  es: {
    speechCode: "es-ES",
    items: [
      { id: "es-1", category: "vocabulary", target: "Hola", phonetic: "/OH-lah/", translation: "Hello", note: "Common greeting used at any time of day." },
      { id: "es-2", category: "vocabulary", target: "Gracias", phonetic: "/GRAH-syahs/", translation: "Thank you", note: "Used to express gratitude in formal and casual settings." },
      { id: "es-3", category: "vocabulary", target: "Agua", phonetic: "/AH-gwah/", translation: "Water", note: "Feminine noun, though it takes 'el' in singular (el agua)." },
      { id: "es-4", category: "vocabulary", target: "Libro", phonetic: "/LEE-broh/", translation: "Book", note: "Masculine noun ending in -o (el libro)." },
      { id: "es-5", category: "phrases", target: "¿Cómo estás?", phonetic: "/KOH-moh ehs-TAHS/", translation: "How are you?", note: "Informal greeting used with friends or peers." },
      { id: "es-6", category: "phrases", target: "Mucho gusto", phonetic: "/MOO-choh GOOS-toh/", translation: "Nice to meet you", note: "Used when meeting someone for the first time." },
      { id: "es-7", category: "phrases", target: "¿Dónde está la estación?", phonetic: "/DOHN-deh ehs-TAH lah ehs-tah-SYOHN/", translation: "Where is the station?", note: "Useful travel phrase using 'estar' for location." },
      { id: "es-8", category: "phrases", target: "No entiendo", phonetic: "/noh ehn-TYEHN-doh/", translation: "I don't understand", note: "First-person present tense of 'entender'." },
      { id: "es-9", category: "grammar", target: "Yo soy estudiante", phonetic: "/yoh soy ehs-too-DYAHN-teh/", translation: "I am a student", note: "Uses 'ser' (soy) for permanent identity or occupation." },
      { id: "es-10", category: "grammar", target: "Ella está feliz", phonetic: "/EH-yah ehs-TAH feh-LEES/", translation: "She is happy", note: "Uses 'estar' (está) for temporary emotions or states." },
      { id: "es-11", category: "grammar", target: "Los gatos negros", phonetic: "/lohs GAH-tohs NEH-grohs/", translation: "The black cats", note: "Adjectives follow nouns and match gender and plural number." },
      { id: "es-12", category: "grammar", target: "Nosotros hablamos español", phonetic: "/noh-SOH-trohs ah-BLAH-mohs ehs-pah-NYOHL/", translation: "We speak Spanish", note: "Regular -ar verb conjugation for 'nosotros' ends in -amos." }
    ]
  },
  fr: {
    speechCode: "fr-FR",
    items: [
      { id: "fr-1", category: "vocabulary", target: "Bonjour", phonetic: "/bohn-ZHOOR/", translation: "Hello / Good morning", note: "Polite standard greeting used during the daytime." },
      { id: "fr-2", category: "vocabulary", target: "Merci", phonetic: "/mehr-SEE/", translation: "Thank you", note: "Add 'beaucoup' to say 'Thank you very much'." },
      { id: "fr-3", category: "vocabulary", target: "Maison", phonetic: "/meh-ZOHN/", translation: "House", note: "Feminine noun (la maison)." },
      { id: "fr-4", category: "vocabulary", target: "Pomme", phonetic: "/pohm/", translation: "Apple", note: "Feminine noun (une pomme)." },
      { id: "fr-5", category: "phrases", target: "Comment ça va ?", phonetic: "/koh-MAHN sah VAH/", translation: "How is it going?", note: "Casual everyday way to ask how someone is doing." },
      { id: "fr-6", category: "phrases", target: "S'il vous plaît", phonetic: "/seel voo PLEH/", translation: "Please (formal)", note: "Use 's'il te plaît' when speaking with close friends." },
      { id: "fr-7", category: "phrases", target: "Je ne comprends pas", phonetic: "/zhuh nuh kohm-PRAHN pah/", translation: "I do not understand", note: "'Ne ... pas' wraps around the verb to form negation." },
      { id: "fr-8", category: "phrases", target: "Où sont les toilettes ?", phonetic: "/oo sohn lay twah-LET/", translation: "Where is the restroom?", note: "Essential travel question using 'où' (where)." },
      { id: "fr-9", category: "grammar", target: "Je suis étudiant", phonetic: "/zhuh swee ay-too-DYAHN/", translation: "I am a student", note: "Conjugation of 'être' (to be) for 'je' is 'suis'." },
      { id: "fr-10", category: "grammar", target: "J'ai un chien", phonetic: "/zhay uhn shyahn/", translation: "I have a dog", note: "'Je ai' contracts to 'J'ai' before a vowel sound." },
      { id: "fr-11", category: "grammar", target: "La voiture rouge", phonetic: "/lah vwah-TOOR roozh/", translation: "The red car", note: "Most French adjectives are placed after the noun." },
      { id: "fr-12", category: "grammar", target: "Nous parlons français", phonetic: "/noo par-LOHN frahn-SAY/", translation: "We speak French", note: "Regular -er verbs end in -ons for 'nous'." }
    ]
  },
  de: {
    speechCode: "de-DE",
    items: [
      { id: "de-1", category: "vocabulary", target: "Hallo", phonetic: "/HAH-loh/", translation: "Hello", note: "Universal informal greeting in German." },
      { id: "de-2", category: "vocabulary", target: "Danke", phonetic: "/DAHN-kuh/", translation: "Thank you", note: "Say 'Danke schön' for 'Thank you very much'." },
      { id: "de-3", category: "vocabulary", target: "Wasser", phonetic: "/VAH-ser/", translation: "Water", note: "Neuter noun (das Wasser). All German nouns are capitalized." },
      { id: "de-4", category: "vocabulary", target: "Freund", phonetic: "/froynt/", translation: "Friend", note: "Masculine noun (der Freund); feminine is 'die Freundin'." },
      { id: "de-5", category: "phrases", target: "Wie geht es dir?", phonetic: "/vee gayt ehs deer/", translation: "How are you?", note: "Informal phrasing; use 'Ihnen' instead of 'dir' for formal." },
      { id: "de-6", category: "phrases", target: "Entschuldigung", phonetic: "/ent-SHOOL-dee-goong/", translation: "Excuse me / Sorry", note: "Used to get attention politely or apologize." },
      { id: "de-7", category: "phrases", target: "Ich verstehe nicht", phonetic: "/ikh fer-SHTAY-uh nikht/", translation: "I don't understand", note: "'Nicht' comes after the verb to negate the action." },
      { id: "de-8", category: "phrases", target: "Wie viel kostet das?", phonetic: "/vee feel KOS-tet dahs/", translation: "How much does this cost?", note: "Useful shopping phrase." },
      { id: "de-9", category: "grammar", target: "Ich bin Schüler", phonetic: "/ikh bin SHYOO-ler/", translation: "I am a student", note: "First-person conjugation of 'sein' (to be) is 'bin'." },
      { id: "de-10", category: "grammar", target: "Der Hund ist groß", phonetic: "/dare hoont ist grohs/", translation: "The dog is big", note: "'Der' is the masculine nominative definite article." },
      { id: "de-11", category: "grammar", target: "Wir lernen Deutsch", phonetic: "/veer LER-nen doytch/", translation: "We are learning German", note: "In main clauses, the conjugated verb always sits in position 2." },
      { id: "de-12", category: "grammar", target: "Ich habe einen Apfel", phonetic: "/ikh HAH-buh EYE-nen AHP-fel/", translation: "I have an apple", note: "Masculine article changes from 'ein' to 'einen' in accusative case." }
    ]
  }
};

// State & LocalStorage
const STORAGE_KEY = "language_learning_progress";
let savedProgress = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
  learnedIds: [],
  bestQuizScore: 0
};

let currentLang = "es";
let currentCategory = "all";
let currentIndex = 0;
let isFlipped = false;

// Quiz State
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

// DOM Elements
const languageSelect = document.getElementById("language-select");
const progressBadge = document.getElementById("progress-badge");
const learnTab = document.getElementById("learn-tab");
const quizTab = document.getElementById("quiz-tab");
const catButtons = document.querySelectorAll(".cat-btn");

const learnSection = document.getElementById("learn-section");
const quizSection = document.getElementById("quiz-section");

const cardCounter = document.getElementById("card-counter");
const flashcard = document.getElementById("flashcard");
const cardCategory = document.getElementById("card-category");
const targetWord = document.getElementById("target-word");
const phoneticText = document.getElementById("phonetic-text");
const translatedWord = document.getElementById("translated-word");
const grammarNote = document.getElementById("grammar-note");

const speakBtn = document.getElementById("speak-btn");
const prevBtn = document.getElementById("prev-btn");
const flipBtn = document.getElementById("flip-btn");
const nextBtn = document.getElementById("next-btn");
const learnedBtn = document.getElementById("learned-btn");
const resetProgressBtn = document.getElementById("reset-progress-btn");

// Quiz DOM
const quizBox = document.getElementById("quiz-box");
const quizResult = document.getElementById("quiz-result");
const quizProgress = document.getElementById("quiz-progress");
const quizScoreEl = document.getElementById("quiz-score");
const quizWord = document.getElementById("quiz-word");
const quizSpeakBtn = document.getElementById("quiz-speak-btn");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const nextQuestionBtn = document.getElementById("next-question-btn");
const finalScoreText = document.getElementById("final-score-text");
const bestScoreText = document.getElementById("best-score-text");
const restartQuizBtn = document.getElementById("restart-quiz-btn");

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProgress));
}

function getFilteredItems() {
  const allItems = lessonsData[currentLang].items;
  if (currentCategory === "all") return allItems;
  return allItems.filter((item) => item.category === currentCategory);
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    alert("Audio pronunciation is not supported in this browser.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lessonsData[currentLang].speechCode;
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}

function updateProgressBadge() {
  const langItems = lessonsData[currentLang].items;
  const learnedCount = langItems.filter((item) =>
    savedProgress.learnedIds.includes(item.id)
  ).length;
  progressBadge.textContent = `Learned: ${learnedCount} / ${langItems.length}`;
}

function renderCard() {
  const items = getFilteredItems();
  if (currentIndex >= items.length) currentIndex = 0;

  const item = items[currentIndex];
  cardCounter.textContent = `Lesson ${currentIndex + 1} of ${items.length}`;
  cardCategory.textContent = item.category;
  targetWord.textContent = item.target;
  phoneticText.textContent = item.phonetic;
  translatedWord.textContent = item.translation;
  grammarNote.textContent = item.note;

  flashcard.classList.toggle("flipped", isFlipped);
  flipBtn.textContent = isFlipped ? "Show Original" : "Show Translation";

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === items.length - 1;

  const isLearned = savedProgress.learnedIds.includes(item.id);
  learnedBtn.textContent = isLearned ? "✓ Learned" : "✓ Mark as Learned";
  learnedBtn.classList.toggle("learned", isLearned);

  updateProgressBadge();
}

// Lesson Controls
flashcard.addEventListener("click", (e) => {
  if (e.target.closest("#speak-btn")) return;
  isFlipped = !isFlipped;
  renderCard();
});

flipBtn.addEventListener("click", () => {
  isFlipped = !isFlipped;
  renderCard();
});

speakBtn.addEventListener("click", () => {
  const item = getFilteredItems()[currentIndex];
  speakText(item.target);
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    isFlipped = false;
    renderCard();
  }
});

nextBtn.addEventListener("click", () => {
  const items = getFilteredItems();
  if (currentIndex < items.length - 1) {
    currentIndex++;
    isFlipped = false;
    renderCard();
  }
});

learnedBtn.addEventListener("click", () => {
  const item = getFilteredItems()[currentIndex];
  const idx = savedProgress.learnedIds.indexOf(item.id);

  if (idx === -1) {
    savedProgress.learnedIds.push(item.id);
  } else {
    savedProgress.learnedIds.splice(idx, 1);
  }

  saveProgress();
  renderCard();
});

resetProgressBtn.addEventListener("click", () => {
  savedProgress = { learnedIds: [], bestQuizScore: 0 };
  saveProgress();
  renderCard();
});

// Quiz Logic
function startQuiz() {
  const pool = [...getFilteredItems()];
  // Shuffle pool
  pool.sort(() => Math.random() - 0.5);

  quizQuestions = pool.slice(0, Math.min(5, pool.length));
  quizIndex = 0;
  quizScore = 0;

  quizBox.classList.remove("hidden");
  quizResult.classList.add("hidden");
  renderQuizQuestion();
}

function renderQuizQuestion() {
  quizAnswered = false;
  quizFeedback.textContent = "";
  nextQuestionBtn.classList.add("hidden");

  const currentQ = quizQuestions[quizIndex];
  quizProgress.textContent = `Question ${quizIndex + 1} of ${quizQuestions.length}`;
  quizScoreEl.textContent = `Score: ${quizScore}`;
  quizWord.textContent = currentQ.target;

  // Build 4 options (1 correct + 3 distractors from the same language)
  const allLangItems = lessonsData[currentLang].items;
  const distractors = allLangItems
    .filter((item) => item.id !== currentQ.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  const options = [currentQ, ...distractors].sort(() => Math.random() - 0.5);

  quizOptions.innerHTML = "";
  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt.translation;
    btn.addEventListener("click", () => handleQuizAnswer(btn, opt.id === currentQ.id, currentQ.translation));
    quizOptions.appendChild(btn);
  });
}

function handleQuizAnswer(selectedBtn, isCorrect, correctTranslation) {
  if (quizAnswered) return;
  quizAnswered = true;

  const allButtons = quizOptions.querySelectorAll(".option-btn");
  allButtons.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === correctTranslation) {
      btn.classList.add("correct");
    }
  });

  if (isCorrect) {
    quizScore++;
    quizScoreEl.textContent = `Score: ${quizScore}`;
    quizFeedback.textContent = "Correct!";
    quizFeedback.style.color = "#86efac";
  } else {
    selectedBtn.classList.add("wrong");
    quizFeedback.textContent = `Incorrect. Answer: ${correctTranslation}`;
    quizFeedback.style.color = "#fca5a5";
  }

  nextQuestionBtn.textContent =
    quizIndex === quizQuestions.length - 1 ? "See Results" : "Next Question";
  nextQuestionBtn.classList.remove("hidden");
}

quizSpeakBtn.addEventListener("click", () => {
  if (quizQuestions[quizIndex]) {
    speakText(quizQuestions[quizIndex].target);
  }
});

nextQuestionBtn.addEventListener("click", () => {
  quizIndex++;
  if (quizIndex < quizQuestions.length) {
    renderQuizQuestion();
  } else {
    showQuizResults();
  }
});

function showQuizResults() {
  quizBox.classList.add("hidden");
  quizResult.classList.remove("hidden");

  const percentage = Math.round((quizScore / quizQuestions.length) * 100);
  if (percentage > savedProgress.bestQuizScore) {
    savedProgress.bestQuizScore = percentage;
    saveProgress();
  }

  finalScoreText.textContent = `You scored ${quizScore} out of ${quizQuestions.length} (${percentage}%)`;
  bestScoreText.textContent = `Best Quiz Score: ${savedProgress.bestQuizScore}%`;
}

restartQuizBtn.addEventListener("click", startQuiz);

// Navigation & Filters
languageSelect.addEventListener("change", (e) => {
  currentLang = e.target.value;
  currentIndex = 0;
  isFlipped = false;
  renderCard();
  if (!quizSection.classList.contains("hidden")) {
    startQuiz();
  }
});

catButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    catButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    currentIndex = 0;
    isFlipped = false;
    renderCard();
    if (!quizSection.classList.contains("hidden")) {
      startQuiz();
    }
  });
});

learnTab.addEventListener("click", () => {
  learnTab.classList.add("active");
  quizTab.classList.remove("active");
  learnSection.classList.remove("hidden");
  quizSection.classList.add("hidden");
  renderCard();
});

quizTab.addEventListener("click", () => {
  quizTab.classList.add("active");
  learnTab.classList.remove("active");
  quizSection.classList.remove("hidden");
  learnSection.classList.add("hidden");
  startQuiz();
});

// Initialize
renderCard();