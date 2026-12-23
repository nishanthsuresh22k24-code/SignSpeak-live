// Find the two buttons and the two sections
const tabSign = document.getElementById("tab-sign");
const tabSpeak = document.getElementById("tab-speak");
const modeSign = document.getElementById("mode-sign");
const modeSpeak = document.getElementById("mode-speak");

// When "Sign → Speak" button is clicked
tabSign.addEventListener("click", function () {
  tabSign.classList.add("active");
  tabSpeak.classList.remove("active");
  modeSign.classList.remove("hidden");
  modeSpeak.classList.add("hidden");
});

// When "Speak → Sign" button is clicked
tabSpeak.addEventListener("click", function () {
  tabSpeak.classList.add("active");
  tabSign.classList.remove("active");
  modeSpeak.classList.remove("hidden");
  modeSign.classList.add("hidden");
});
// ---------- Camera ----------
const video = document.getElementById("camera");
const prediction = document.getElementById("prediction");
const btnCamera = document.getElementById("btn-camera");

btnCamera.addEventListener("click", async function () {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user" },
      audio: false,
    });
    video.srcObject = stream;
    await video.play();
    btnCamera.textContent = "📷 Camera on";
    prediction.textContent = "Camera is working";
  } catch (error) {
    prediction.textContent = "Camera permission denied";
  }
});
// ---------- Hand tracking ----------
const canvas = document.getElementById("overlay");
const ctx = canvas.getContext("2d");
let handsStarted = false;

function onHandResults(results) {
  canvas.width = video.videoWidth || 640;
  canvas.height = video.videoHeight || 480;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    const landmarks = results.multiHandLandmarks[0];
    drawConnectors(ctx, landmarks, HAND_CONNECTIONS, {
      color: "#38bdf8",
      lineWidth: 3,
    });
    drawLandmarks(ctx, landmarks, {
      color: "#facc15",
      lineWidth: 1,
      radius: 3,
    });
    showGesture(landmarks);
  } else {
    prediction.textContent = "No hand detected";
  }
}

async function startHandTracking() {
  if (handsStarted) return;
  if (typeof Hands === "undefined") {
    prediction.textContent = "MediaPipe not loaded — check internet";
    return;
  }
  handsStarted = true;

  const hands = new Hands({
    locateFile: function (file) {
      return "https://cdn.jsdelivr.net/npm/@mediapipe/hands/" + file;
    },
  });
  hands.setOptions({
    maxNumHands: 2,
    modelComplexity: 1,
    minDetectionConfidence: 0.6,
    minTrackingConfidence: 0.6,
  });
  hands.onResults(onHandResults);
async function frameLoop() {
  try {
    if (video.readyState >= 2) {
      await hands.send({ image: video });
    }
  } catch (error) {
    console.log("Hand tracking retry:", error);
  }
  requestAnimationFrame(frameLoop);
}
frameLoop();
}

btnCamera.addEventListener("click", function () {
  setTimeout(startHandTracking, 1000);
});
// ---------- Sign recognition ----------
function isFingerUp(landmarks, tip, joint) {
  return landmarks[tip].y < landmarks[joint].y;
}

function classifyGesture(landmarks) {
  const indexUp = isFingerUp(landmarks, 8, 6);
  const middleUp = isFingerUp(landmarks, 12, 10);
  const ringUp = isFingerUp(landmarks, 16, 14);
  const pinkyUp = isFingerUp(landmarks, 20, 18);

  // Thumb sticking out sideways
  const thumbOut =
    Math.abs(landmarks[4].x - landmarks[17].x) >
    Math.abs(landmarks[3].x - landmarks[17].x);

  if (indexUp && middleUp && ringUp && pinkyUp) return "Hello";
  if (indexUp && middleUp && ringUp && !pinkyUp) return "Water";
  if (indexUp && middleUp && !ringUp && !pinkyUp) return "Thank you";
  if (indexUp && !middleUp && !ringUp && !pinkyUp) return "Help";
  if (!indexUp && !middleUp && !ringUp && !pinkyUp && thumbOut) return "Yes";
  if (!indexUp && !middleUp && !ringUp && !pinkyUp && !thumbOut) return "No";
  return null;
}

function speakWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-IN";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

let stableGesture = null;
let stableCount = 0;
let lastSpokenAt = 0;

function showGesture(landmarks) {
  const gesture = classifyGesture(landmarks);

  if (!gesture) {
    prediction.textContent = "Gesture not recognised";
    stableGesture = null;
    stableCount = 0;
    return;
  }

  prediction.textContent = gesture;

  if (gesture === stableGesture) {
    stableCount = stableCount + 1;
  } else {
    stableGesture = gesture;
    stableCount = 1;
  }

  // Speak only after holding the sign steady,
  // so it does not repeat again and again
  const now = Date.now();
  if (stableCount === 15 && now - lastSpokenAt > 2000) {
    addWord(gesture);
    lastSpokenAt = now;
  }
}
// ---------- Sentence building ----------
const sentenceEl = document.getElementById("sentence");
const btnSpeakSentence = document.getElementById("btn-speak-sentence");
const btnClear = document.getElementById("btn-clear");
let sentenceWords = [];

function renderSentence() {
  sentenceEl.textContent = sentenceWords.length
    ? sentenceWords.join(" ")
    : "(empty)";
}

function addWord(word) {
  sentenceWords.push(word);
  renderSentence();
}

btnSpeakSentence.addEventListener("click", function () {
  speakWord(sentenceWords.join(" "));
});

btnClear.addEventListener("click", function () {
  sentenceWords = [];
  renderSentence();
});
// ---------- Speak to Sign ----------
const signIcon = document.getElementById("sign-icon");
const signWord = document.getElementById("sign-word");
const textInput = document.getElementById("text-input");
const btnShowSign = document.getElementById("btn-show-sign");
const btnMic = document.getElementById("btn-mic");
const phraseGrid = document.getElementById("phrase-grid");
let signTimer = null;

const WORD_ICONS = {
  hello: "👋", thank: "🙏", you: "👉", please: "🙏", wait: "✋",
  help: "🆘", doctor: "🩺", hospital: "🏥", pain: "🤕", water: "💧",
  food: "🍽️", money: "💰", bill: "🧾", name: "🪪", yes: "👍",
  no: "👎", where: "📍", when: "🕐", come: "👋", go: "🚶",
  medicine: "💊", emergency: "🚨", sorry: "😔",
};

const PHRASES = [
  "Hello",
  "Thank you",
  "Please wait",
  "I need help",
  "Where is the doctor",
  "I have pain",
  "I need water",
  "How much is this",
  "Please give the bill",
  "What is your name",
  "Yes",
  "No",
];

function showSignStep(icon, word) {
  signIcon.textContent = icon;
  signWord.textContent = word;
  signIcon.classList.remove("pop");
  void signIcon.offsetWidth;
  signIcon.classList.add("pop");
}

function showSignsForText(text) {
  const clean = text.trim().toLowerCase().replace(/[^a-z\s]/g, "");
  if (!clean) return;
  clearInterval(signTimer);

  const steps = [];
  for (const word of clean.split(/\s+/)) {
    if (WORD_ICONS[word]) {
      steps.push({ icon: WORD_ICONS[word], word: word });
    } else {
      for (const letter of word.toUpperCase()) {
        steps.push({ icon: "🔤", word: letter });
      }
    }
  }

  let index = 0;
  showSignStep(steps[0].icon, steps[0].word);
  signTimer = setInterval(function () {
    index = index + 1;
    if (index >= steps.length) {
      clearInterval(signTimer);
      return;
    }
    showSignStep(steps[index].icon, steps[index].word);
  }, 1100);
}

btnShowSign.addEventListener("click", function () {
  showSignsForText(textInput.value);
});

textInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    showSignsForText(textInput.value);
  }
});

for (const phrase of PHRASES) {
  const button = document.createElement("button");
  button.textContent = phrase;
  button.addEventListener("click", function () {
    textInput.value = phrase;
    showSignsForText(phrase);
  });
  phraseGrid.appendChild(button);
}

btnMic.addEventListener("click", function () {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    signWord.textContent = "Voice input not supported — please type";
    return;
  }
  const recognition = new Recognition();
  recognition.lang = "en-IN";
  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript;
    textInput.value = transcript;
    showSignsForText(transcript);
  };
  recognition.start();
  signWord.textContent = "Listening… speak now";
});
// ---------- Installable app (PWA) ----------
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js");
}