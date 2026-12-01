// ==========================================
// 1. QUIZ DATA (15 Format MCQs + 10 Blanks)
// ==========================================
const QUESTIONS = [
  // --- PART 1: MULTIPLE CHOICE (15 Writing Format Tasks) ---
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Report Format",
    question: "Which header items must appear at the top of a formal Report about school recycling?",
    options: [
      "Dear Sir, Date, and Yours faithfully",
      "To, From, Date, and Title/Subject",
      "Catchy Title and By-line only",
      "Hi everyone, and a rhetorical question"
    ],
    answer: 1,
    explanation: "Formal SPM reports use memo-style headers (To, From, Date, and Title/Subject) so the reader immediately knows who sent it, who it is for, and the topic."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Informal Email",
    question: "You are writing an informal Email to your friend about joining a \"Green Fun Run.\" Which opening is most suitable?",
    options: [
      "The purpose of this report is to inform you about the Green Fun Run.",
      "To whom it may concern, I am writing to invite you to a run.",
      "Hi Aiman, how are you? I hope you are doing well!",
      "Have you ever wondered why running is good for your heart?"
    ],
    answer: 2,
    explanation: "An informal email to a friend should open with a friendly greeting (like 'Hi Aiman') and a warm opening question, not formal report or letter language."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Email Subject Line",
    question: "What is the best Subject line for an email inviting your cousin to a beach clean-up?",
    options: [
      "Hi cousin, do you want to come with me this Saturday to clean the beach?",
      "Invitation to Beach Clean-Up This Saturday",
      "Yours sincerely, Sarah",
      "Environment and Health"
    ],
    answer: 1,
    explanation: "A good email subject line is short, clear, and states the exact purpose of the email—not a full conversational sentence or a sign-off."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Article Title",
    question: "Which of the following is the best Title for a school magazine Article about staying hydrated?",
    options: [
      "Report on Drinking Water",
      "To: The Principal",
      "Drink Up: Why Water is Your Best Friend!",
      "Dear Editor,"
    ],
    answer: 2,
    explanation: "School magazine articles need a catchy, engaging title to grab teenage readers' attention rather than a formal report heading or letter greeting."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Report Organisation",
    question: "In a formal Report on canteen food hygiene, how should you organise the body paragraphs?",
    options: [
      "Write everything in one long paragraph",
      "Use clear subheadings for each main point",
      "Use dialogue and speech marks",
      "Start every paragraph with \"Dear Principal\""
    ],
    answer: 1,
    explanation: "Clear subheadings divide a formal report into tidy sections so the reader can quickly locate each point or finding."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Report Introduction",
    question: "What should be included in the Introduction of a Report about a \"No Plastic Day\" campaign?",
    options: [
      "A funny joke about plastic bags",
      "Your personal rating out of five stars",
      "The main purpose of the report",
      "A list of your friends who attended"
    ],
    answer: 2,
    explanation: "The introduction of a report must clearly state its main purpose (e.g. 'The purpose of this report is to...'). Star ratings belong in reviews, not reports."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Review Ending",
    question: "You are writing a Review of a new fitness app for teenagers. What MUST you include in the final paragraph?",
    options: [
      "A formal \"To:\" and \"From:\" header",
      "A clear recommendation on whether others should use it",
      "The date and time of the school assembly",
      "\"Yours faithfully\" followed by your signature"
    ],
    answer: 1,
    explanation: "Every review should finish with a clear recommendation telling readers whether you advise them to try the app, product, or place."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Email Closing",
    question: "Which closing is most appropriate for an informal Email to a friend about healthy eating tips?",
    options: [
      "Reported by, Amir",
      "Yours faithfully, Amir",
      "Take care and write back soon! Best, Amir",
      "In conclusion, healthy eating is very important."
    ],
    answer: 2,
    explanation: "Informal emails end with a warm sign-off like 'Take care and write back soon!' rather than formal closings like 'Yours faithfully' or 'Reported by'."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Guided Essay Structure",
    question: "In a Guided Essay (Part 2) with three bullet-point prompts about reducing air pollution, what is the best paragraph structure?",
    options: [
      "One paragraph for all three points",
      "Introduction, one body paragraph for each bullet point, and a Conclusion",
      "A Title, a To/From header, and a recommendation",
      "Only three bullet points with no introduction or conclusion"
    ],
    answer: 1,
    explanation: "Giving each bullet-point prompt its own dedicated body paragraph—between an Introduction and a Conclusion—makes your essay well-organised and ensures no point is missed."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Article Hook",
    question: "Which opening sentence best fits an Article for teenagers about getting enough sleep?",
    options: [
      "This report aims to highlight the sleeping habits of Form 5 students.",
      "Hi Farah! Thanks for your email about sleeping early.",
      "Do you often feel like a zombie during your first class in the morning?",
      "I am writing to complain about the noise near my house at night."
    ],
    answer: 2,
    explanation: "Articles for teens work best when they open with a relatable hook or rhetorical question that pulls the reader in immediately."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Report Sign-off",
    question: "Where should the writer's name appear in a standard Report format?",
    options: [
      "At the bottom after \"Reported by,\" or at the top next to \"From:\"",
      "In the middle of the second paragraph",
      "Only inside the introduction",
      "A report should never include the writer's name"
    ],
    answer: 0,
    explanation: "In standard SPM report formatting, the writer is identified either next to 'From:' at the top or at the bottom after 'Reported by,'."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Story Plot",
    question: "In a Story about a student who gets lost in a forest during an eco-camp, what happens during the Climax?",
    options: [
      "The characters and forest setting are introduced",
      "The most exciting or tense turning point takes place",
      "The student safely returns home and learns a lesson",
      "The title of the story is written"
    ],
    answer: 1,
    explanation: "The climax is the peak of tension or the major turning point in a story. Introducing characters is the exposition, and returning safely is the resolution."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Report Conclusion",
    question: "Which sentence is the best way to end a Report on improving the school garden?",
    options: [
      "Anyway, I have to go now. See you at school!",
      "I give this school garden 4 out of 5 stars!",
      "In conclusion, I recommend adding more compost bins and weekly watering schedules.",
      "Suddenly, it started to rain and everyone ran inside."
    ],
    answer: 2,
    explanation: "A formal report ends objectively with practical suggestions or recommendations. Casual chat belongs in emails, and star ratings belong in reviews."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Review vs Report",
    question: "What makes the format of a Review different from a Report?",
    options: [
      "A Review includes personal opinions and a recommendation for the general public",
      "A Review must always start with \"To: The Principal\"",
      "A Review cannot have a title",
      "A Review must be written in bullet points only"
    ],
    answer: 0,
    explanation: "Reviews share personal opinions and recommend something to general readers, while reports are objective and usually addressed to an authority figure."
  },
  {
    type: "mcq",
    part: "Part 1: Writing Formats",
    category: "Essay Conclusion",
    question: "In an Essay about the benefits of cycling, what is the main role of the Conclusion paragraph?",
    options: [
      "To introduce a brand-new point you forgot to mention",
      "To greet the reader and ask how they are",
      "To summarise your main points and leave a final thought",
      "To list the names of bicycle shops"
    ],
    answer: 2,
    explanation: "A strong conclusion summarises the main ideas already discussed and leaves a memorable closing thought—never introduce brand-new arguments here."
  },

  // --- PART 2: FILL IN THE BLANKS (10 Cohesive Devices, Word Changes & Compound Sentences) ---
  {
    type: "blank",
    part: "Part 2: Fill in the Blanks",
    category: "Cohesive Device • Contrast",
    question: "Many students bring reusable bottles to school; ______, some still buy plastic ones every day.",
    hint: "💡 Hint: Contrast linker starting with H",
    answers: ["however"],
    displayAnswer: "however",
    explanation: "'However' is a cohesive device used after a semicolon to show contrast between two opposing ideas."
  },
  {
    type: "blank",
    part: "Part 2: Fill in the Blanks",
    category: "Cohesive Device • Cause & Effect",
    question: "The drains behind the canteen were blocked with rubbish. ______, the area flooded during the heavy rain.",
    hint: "💡 Hint: Cause & effect linker starting with T",
    answers: ["therefore"],
    displayAnswer: "Therefore",
    explanation: "'Therefore' links a cause (blocked drains) to its result (the area flooded)."
  },
  {
    type: "blank",
    part: "Part 2: Fill in the Blanks",
    category: "Cohesive Device • Adding a Point",
    question: "Jogging every morning keeps your heart strong. ______, it helps reduce exam stress.",
    hint: "💡 Hint: Adding-a-point linker starting with B",
    answers: ["besides"],
    displayAnswer: "Besides",
    explanation: "'Besides' adds an extra supporting point on top of the benefit already mentioned."
  },
  {
    type: "blank",
    part: "Part 2: Fill in the Blanks",
    category: "Cohesive Device • Closing Point",
    question: "______, everyone must work together to keep our neighbourhood clean and green.",
    hint: "💡 Hint: Sequencing / closing linker starting with F",
    answers: ["finally"],
    displayAnswer: "Finally",
    explanation: "'Finally' signals the last point or closing idea in a paragraph or essay."
  },
  {
    type: "blank",
    part: "Part 2: Fill in the Blanks",
    category: "Change Word • Formal Upgrade",
    question: "Replace the informal word \"fix\" for a school report:\n\"The local council must ______ the illegal dumping problem immediately.\"",
    hint: "💡 Hint: Formal verb starting with S",
    answers: ["solve"],
    displayAnswer: "solve",
    explanation: "'Solve' is a formal and accurate verb to pair with 'problem' in reports, whereas 'fix' is too casual."
  },
  {
    type: "blank",
    part: "Part 2: Fill in the Blanks",
    category: "Change Word • Stronger Vocabulary",
    question: "Replace the simple word \"bad\" for an essay:\n\"Breathing in thick haze from open burning is very ______ to our lungs.\"",
    hint: "💡 Hint: Stronger adjective starting with H",
    answers: ["harmful"],
    displayAnswer: "harmful",
    explanation: "'Harmful' is a stronger, more precise vocabulary upgrade than 'bad' when describing damage to health."
  },
  {
    type: "blank",
    part: "Part 2: Fill in the Blanks",
    category: "Change Word • Word Form",
    question: "Change the word in brackets to complete the sentence:\n\"Proper waste ______ (manage) helps prevent diseases like dengue.\"",
    hint: "💡 Hint: Change the verb 'manage' into a noun",
    answers: ["management"],
    displayAnswer: "management",
    explanation: "Here we need a noun phrase ('Proper waste management') as the subject of the sentence, so the verb 'manage' becomes 'management'."
  },
  {
    type: "blank",
    part: "Part 2: Fill in the Blanks",
    category: "Compound Sentence • Result",
    question: "Plastic bags take hundreds of years to break down, ______ we should use cloth bags instead.",
    hint: "💡 Hint: 2-letter conjunction showing result",
    answers: ["so"],
    displayAnswer: "so",
    explanation: "'So' is a coordinating conjunction (FANBOYS) that joins two complete sentences to show a result."
  },
  {
    type: "blank",
    part: "Part 2: Fill in the Blanks",
    category: "Compound Sentence • Contrast",
    question: "Exercising every day takes effort, ______ it gives you more energy for school.",
    hint: "💡 Hint: 3-letter conjunction showing contrast",
    answers: ["but"],
    displayAnswer: "but",
    explanation: "'But' joins two contrasting independent clauses in a compound sentence (taking effort vs. gaining energy)."
  },
  {
    type: "blank",
    part: "Part 2: Fill in the Blanks",
    category: "Compound Sentence • Warning",
    question: "We must protect our forests now, ______ many wild animals will lose their habitats.",
    hint: "💡 Hint: 2-letter conjunction showing warning/consequence",
    answers: ["or"],
    displayAnswer: "or",
    explanation: "'Or' links two complete clauses to show a warning or negative consequence if the first action is not done."
  }
];

// ==========================================
// 2. SOUND EFFECTS (Built-in Web Audio API)
// ==========================================
let soundEnabled = true;
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, startTime, duration, type = "sine", volume = 0.14) {
  const ctx = getAudioContext();
  if (!ctx || !soundEnabled) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration);
}

function playClickSound() {
  const ctx = getAudioContext();
  if (!ctx || !soundEnabled) return;
  playTone(520, ctx.currentTime, 0.06, "triangle", 0.09);
}

function playCorrectSound() {
  const ctx = getAudioContext();
  if (!ctx || !soundEnabled) return;
  const now = ctx.currentTime;
  playTone(523.25, now, 0.12, "sine", 0.14);       // C5
  playTone(659.25, now + 0.09, 0.14, "sine", 0.14); // E5
  playTone(783.99, now + 0.18, 0.24, "sine", 0.15); // G5
}

function playWrongSound() {
  const ctx = getAudioContext();
  if (!ctx || !soundEnabled) return;
  const now = ctx.currentTime;
  playTone(330, now, 0.15, "triangle", 0.13);       // E4
  playTone(261.63, now + 0.14, 0.24, "triangle", 0.13); // C4
}

function playFanfareSound() {
  const ctx = getAudioContext();
  if (!ctx || !soundEnabled) return;
  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, now + idx * 0.11, 0.28, "sine", 0.14);
  });
}

// ==========================================
// 3. LEADERBOARD STORAGE (localStorage)
// ==========================================
const STORAGE_KEY = "english_writing_quiz_leaderboard_v1";

const DEFAULT_PLAYERS = [
  { username: "Aisyah_5A", score: 23, total: 25 },
  { username: "DanialEco", score: 21, total: 25 },
  { username: "MeiLing_F5", score: 19, total: 25 },
  { username: "ArjunWrites", score: 17, total: 25 },
  { username: "NadiaGreen", score: 15, total: 25 }
];

function loadLeaderboard() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PLAYERS));
      return [...DEFAULT_PLAYERS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_PLAYERS];
  } catch {
    return [...DEFAULT_PLAYERS];
  }
}

function savePlayerScore(username, score, total) {
  const list = loadLeaderboard();
  const existingIndex = list.findIndex(
    (p) => p.username.toLowerCase() === username.toLowerCase()
  );

  if (existingIndex !== -1) {
    // Keep their highest score, update display casing
    list[existingIndex].username = username;
    if (score >= list[existingIndex].score) {
      list[existingIndex].score = score;
      list[existingIndex].total = total;
    }
  } else {
    list.push({ username, score, total });
  }

  // Sort highest score first
  list.sort((a, b) => b.score - a.score || a.username.localeCompare(b.username));

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }

  return list;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderLeaderboard(container, highlightUsername = "") {
  const list = loadLeaderboard();
  list.sort((a, b) => b.score - a.score || a.username.localeCompare(b.username));

  const medals = ["🥇", "🥈", "🥉"];

  container.innerHTML = list
    .map((player, index) => {
      const isCurrent =
        highlightUsername &&
        player.username.toLowerCase() === highlightUsername.toLowerCase();
      const rankLabel = medals[index] || `#${index + 1}`;
      return `
        <div class="leader-row ${isCurrent ? "current-user" : ""}">
          <div class="leader-left">
            <span class="rank-badge">${rankLabel}</span>
            <span>
              ${escapeHtml(player.username)}
              ${isCurrent ? '<span class="you-tag">YOU</span>' : ""}
            </span>
          </div>
          <span class="leader-score">${player.score} / ${player.total}</span>
        </div>
      `;
    })
    .join("");
}

// ==========================================
// 4. APP STATE & DOM REFERENCES
// ==========================================
let currentUser = "";
let currentIndex = 0;
let score = 0;
let answeredCurrent = false;
let userHistory = []; // Stores every answer for the Error Log & Full Review
let currentReviewFilter = "errors";

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const playerBadge = document.getElementById("player-badge");
const soundToggle = document.getElementById("sound-toggle");

const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username-input");
const loginError = document.getElementById("login-error");
const startLeaderboardList = document.getElementById("start-leaderboard-list");

const partBadge = document.getElementById("part-badge");
const questionCounter = document.getElementById("question-counter");
const progressFill = document.getElementById("progress-fill");
const liveScore = document.getElementById("live-score");
const categoryTag = document.getElementById("category-tag");
const questionText = document.getElementById("question-text");
const questionHint = document.getElementById("question-hint");

const mcqContainer = document.getElementById("mcq-container");
const blankContainer = document.getElementById("blank-container");
const blankInput = document.getElementById("blank-input");
const checkBlankBtn = document.getElementById("check-blank-btn");
const blankWarning = document.getElementById("blank-warning");

const feedbackBox = document.getElementById("feedback-box");
const feedbackIcon = document.getElementById("feedback-icon");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackCorrectAnswer = document.getElementById("feedback-correct-answer");
const feedbackExplanation = document.getElementById("feedback-explanation");
const nextBtn = document.getElementById("next-btn");

const resultEmoji = document.getElementById("result-emoji");
const resultGreeting = document.getElementById("result-greeting");
const finalScoreEl = document.getElementById("final-score");
const finalPercentEl = document.getElementById("final-percent");
const finalRankEl = document.getElementById("final-rank");
const resultMessage = document.getElementById("result-message");
const finalLeaderboardList = document.getElementById("final-leaderboard-list");

const tabErrors = document.getElementById("tab-errors");
const tabAll = document.getElementById("tab-all");
const mistakeCountEl = document.getElementById("mistake-count");
const reviewList = document.getElementById("review-list");

const playAgainBtn = document.getElementById("play-again-btn");
const switchUserBtn = document.getElementById("switch-user-btn");

// ==========================================
// 5. CORE GAME FLOW
// ==========================================
function init() {
  renderLeaderboard(startLeaderboardList);
}

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.textContent = soundEnabled ? "🔊 Sound On" : "🔇 Muted";
  if (soundEnabled) playClickSound();
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = usernameInput.value.trim();
  if (!name) {
    loginError.classList.remove("hidden");
    playWrongSound();
    return;
  }
  loginError.classList.add("hidden");
  currentUser = name;
  playClickSound();
  startQuiz();
});

function startQuiz() {
  currentIndex = 0;
  score = 0;
  userHistory = [];
  answeredCurrent = false;

  playerBadge.textContent = `👤 ${currentUser}`;
  playerBadge.classList.remove("hidden");

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  renderQuestion();
}

function renderQuestion() {
  answeredCurrent = false;
  const q = QUESTIONS[currentIndex];
  const total = QUESTIONS.length;

  // Update progress & badges
  partBadge.textContent = q.part;
  questionCounter.textContent = `Question ${currentIndex + 1} / ${total}`;
  liveScore.textContent = score;
  categoryTag.textContent = q.category;

  const progressPercent = (currentIndex / total) * 100;
  progressFill.style.width = `${Math.max(progressPercent, 4)}%`;

  // Render question & hint
  questionText.textContent = q.question;
  if (q.hint) {
    questionHint.textContent = q.hint;
    questionHint.classList.remove("hidden");
  } else {
    questionHint.classList.add("hidden");
  }

  // Hide feedback until answered
  feedbackBox.classList.add("hidden");
  feedbackBox.classList.remove("correct", "wrong");
  blankWarning.classList.add("hidden");

  if (q.type === "mcq") {
    blankContainer.classList.add("hidden");
    mcqContainer.classList.remove("hidden");
    renderMcqOptions(q);
  } else {
    mcqContainer.classList.add("hidden");
    blankContainer.classList.remove("hidden");
    blankInput.value = "";
    blankInput.disabled = false;
    checkBlankBtn.disabled = false;
    blankInput.focus();
  }
}

function renderMcqOptions(q) {
  const letters = ["A", "B", "C", "D"];
  mcqContainer.innerHTML = "";

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.innerHTML = `
      <span class="option-letter">${letters[idx]}</span>
      <span>${escapeHtml(optText)}</span>
    `;
    btn.addEventListener("click", () => handleMcqAnswer(idx, btn));
    mcqContainer.appendChild(btn);
  });
}

function handleMcqAnswer(selectedIndex, clickedBtn) {
  if (answeredCurrent) return;
  answeredCurrent = true;

  const q = QUESTIONS[currentIndex];
  const isCorrect = selectedIndex === q.answer;
  const allButtons = mcqContainer.querySelectorAll(".option-btn");

  allButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) {
      btn.classList.add("correct");
    }
  });

  if (!isCorrect) {
    clickedBtn.classList.add("wrong");
  }

  recordAndShowFeedback({
    isCorrect,
    userAnswerText: q.options[selectedIndex],
    correctAnswerText: q.options[q.answer],
    explanation: q.explanation
  });
}

function handleBlankSubmit() {
  if (answeredCurrent) return;

  const rawInput = blankInput.value.trim();
  if (!rawInput) {
    blankWarning.classList.remove("hidden");
    playWrongSound();
    blankInput.focus();
    return;
  }

  blankWarning.classList.add("hidden");
  answeredCurrent = true;
  blankInput.disabled = true;
  checkBlankBtn.disabled = true;

  const q = QUESTIONS[currentIndex];
  // Normalize: lowercase and remove trailing punctuation like periods or commas
  const normalized = rawInput.toLowerCase().replace(/[.,!?;:]+$/g, "").trim();
  const isCorrect = q.answers.includes(normalized);

  recordAndShowFeedback({
    isCorrect,
    userAnswerText: rawInput,
    correctAnswerText: q.displayAnswer,
    explanation: q.explanation
  });
}

checkBlankBtn.addEventListener("click", handleBlankSubmit);

blankInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    if (!answeredCurrent) {
      handleBlankSubmit();
    } else {
      goToNextQuestion();
    }
  }
});

function recordAndShowFeedback({ isCorrect, userAnswerText, correctAnswerText, explanation }) {
  const q = QUESTIONS[currentIndex];

  if (isCorrect) {
    score++;
    liveScore.textContent = score;
    playCorrectSound();
  } else {
    playWrongSound();
  }

  // Update progress bar to reflect completed question
  const completedPercent = ((currentIndex + 1) / QUESTIONS.length) * 100;
  progressFill.style.width = `${completedPercent}%`;

  // Save to review log
  userHistory.push({
    number: currentIndex + 1,
    part: q.part,
    category: q.category,
    question: q.question,
    userAnswer: userAnswerText,
    correctAnswer: correctAnswerText,
    explanation,
    isCorrect
  });

  // Display instant feedback box
  feedbackBox.classList.remove("hidden", "correct", "wrong");
  feedbackBox.classList.add(isCorrect ? "correct" : "wrong");

  if (isCorrect) {
    feedbackIcon.textContent = "🌟";
    feedbackTitle.textContent = "Awesome! That's correct!";
    feedbackCorrectAnswer.classList.add("hidden");
  } else {
    feedbackIcon.textContent = "🐣";
    feedbackTitle.textContent = "Not quite! Let's check why:";
    feedbackCorrectAnswer.textContent = `Correct Answer: ${correctAnswerText}`;
    feedbackCorrectAnswer.classList.remove("hidden");
  }

  feedbackExplanation.textContent = `💡 ${explanation}`;
  nextBtn.textContent =
    currentIndex === QUESTIONS.length - 1 ? "See My Results! 🏆" : "Next Question ➡️";
}

function goToNextQuestion() {
  playClickSound();
  if (currentIndex < QUESTIONS.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

nextBtn.addEventListener("click", goToNextQuestion);

// ==========================================
// 6. RESULTS, RANKING & ERROR LOG
// ==========================================
function finishQuiz() {
  playFanfareSound();
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = QUESTIONS.length;
  const percent = Math.round((score / total) * 100);
  const leaderboard = savePlayerScore(currentUser, score, total);
  const rankIndex = leaderboard.findIndex(
    (p) => p.username.toLowerCase() === currentUser.toLowerCase()
  );
  const rank = rankIndex !== -1 ? rankIndex + 1 : leaderboard.length;

  resultGreeting.textContent = `Great effort, ${currentUser}! Here is how you did:`;
  finalScoreEl.textContent = `${score} / ${total}`;
  finalPercentEl.textContent = `${percent}%`;
  finalRankEl.textContent = `#${rank} of ${leaderboard.length}`;

  if (percent >= 90) {
    resultEmoji.textContent = "🏆🌟🐝";
    resultMessage.textContent = "Superstar Writer! Your SPM writing format and linkers are on point!";
  } else if (percent >= 70) {
    resultEmoji.textContent = "🌻🎉✏️";
    resultMessage.textContent = "Great job! Check your Error Log below to polish the few tricky ones.";
  } else if (percent >= 50) {
    resultEmoji.textContent = "🌱😊📘";
    resultMessage.textContent = "Nice try! Read through your Error Log below—you'll level up fast!";
  } else {
    resultEmoji.textContent = "🐣💛📝";
    resultMessage.textContent = "Good practice! Use the Error Log below to learn the rules and try again!";
  }

  renderLeaderboard(finalLeaderboardList, currentUser);

  const mistakes = userHistory.filter((item) => !item.isCorrect);
  mistakeCountEl.textContent = mistakes.length;

  // Default to Mistakes Only (Error Log)
  currentReviewFilter = "errors";
  updateReviewTabs();
  renderReviewLog();
}

function updateReviewTabs() {
  tabErrors.classList.toggle("active", currentReviewFilter === "errors");
  tabAll.classList.toggle("active", currentReviewFilter === "all");
}

function renderReviewLog() {
  const items =
    currentReviewFilter === "errors"
      ? userHistory.filter((h) => !h.isCorrect)
      : userHistory;

  if (currentReviewFilter === "errors" && items.length === 0) {
    reviewList.innerHTML = `
      <div class="perfect-log-box">
        🎉 Zero mistakes! You got every single question right! Click "All 25 Questions" to review all explanations.
      </div>
    `;
    return;
  }

  reviewList.innerHTML = items
    .map((item) => {
      const statusClass = item.isCorrect ? "is-correct" : "is-wrong";
      const badgeClass = item.isCorrect ? "correct" : "wrong";
      const badgeText = item.isCorrect ? "✅ Correct" : "❌ Incorrect";

      return `
        <article class="review-item ${statusClass}">
          <div class="review-top">
            <span class="review-qnum">Q${item.number} • ${escapeHtml(item.category)}</span>
            <span class="status-pill ${badgeClass}">${badgeText}</span>
          </div>
          <p class="review-question">${escapeHtml(item.question)}</p>
          <div class="review-answers">
            <div>
              <strong>Your answer:</strong>
              <span class="${item.isCorrect ? "ans-correct" : "ans-wrong"}">${escapeHtml(item.userAnswer)}</span>
            </div>
            ${
              !item.isCorrect
                ? `<div><strong>Correct answer:</strong> <span class="ans-correct">${escapeHtml(item.correctAnswer)}</span></div>`
                : ""
            }
          </div>
          <div class="why-box">
            <strong>💡 Why:</strong> ${escapeHtml(item.explanation)}
          </div>
        </article>
      `;
    })
    .join("");
}

tabErrors.addEventListener("click", () => {
  playClickSound();
  currentReviewFilter = "errors";
  updateReviewTabs();
  renderReviewLog();
});

tabAll.addEventListener("click", () => {
  playClickSound();
  currentReviewFilter = "all";
  updateReviewTabs();
  renderReviewLog();
});

playAgainBtn.addEventListener("click", () => {
  playClickSound();
  startQuiz();
});

switchUserBtn.addEventListener("click", () => {
  playClickSound();
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  playerBadge.classList.add("hidden");
  usernameInput.value = "";
  renderLeaderboard(startLeaderboardList);
  usernameInput.focus();
});

// Boot up the app
init();
