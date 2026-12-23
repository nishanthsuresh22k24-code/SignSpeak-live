# 🤟 SignSpeak Live

A real-time Indian Sign Language (ISL) translator for accessible
communication at shops, hospitals, and offices.

**Live demo:** https://nishanthsuresh22k24-code.github.io/SignSpeak-live/

## Problem

Hearing-impaired people often struggle to communicate with people who
do not know sign language in everyday places like shops, hospitals,
and offices. Interpreters are not always available.

## Solution

SignSpeak Live works in two directions:

- **Sign → Speak:** The camera recognises hand gestures using
  MediaPipe hand tracking, builds a sentence, and speaks it aloud.
- **Speak → Sign:** Typed or spoken words are shown as animated
  sign cards, with quick phrases for common situations.

## Features

- Real-time hand tracking with 21 hand landmarks (MediaPipe)
- Gesture recognition for Hello, Yes, No, Thank you, Help, and Water
- Sentence building with speak and clear controls
- Text-to-speech output (Indian English)
- Voice input and quick-phrase buttons
- Works in the browser — no installation needed

## How to run

1. Open the live demo link above, or clone this repository.
2. Open the folder in VS Code.
3. Right-click `index.html` → **Open with Live Server**.
4. Click **Start camera** and allow camera permission.
5. Hold a gesture steady in front of the camera.

## Tech stack

- HTML, CSS, JavaScript
- MediaPipe Hands for hand-landmark tracking
- Web Speech API for speech output and voice input
- GitHub Pages for hosting

## Future work

- Train a model on the INCLUDE Indian Sign Language dataset
  (AI4Bharat / IIT Madras) for real ISL recognition
- Add ISL sign videos for the Speak → Sign mode
- Expand the sign vocabulary for hospital and office use
- Build an Android version

## Domain

Accessibility