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
    btnCamera.textContent = "📷 Camera on";
    prediction.textContent = "Camera is working";
  } catch (error) {
    prediction.textContent = "Camera permission denied";
  }
});