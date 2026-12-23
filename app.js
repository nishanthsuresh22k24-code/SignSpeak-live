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