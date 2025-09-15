export function speakText(text: string, lang: string = "ru-RU") {
  if ("speechSynthesis" in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang; // Example: "ru-RU" for Russian, "es-ES" for Spanish
    utterance.rate = 0.9;  // Slightly slower for clarity
    speechSynthesis.speak(utterance);
  } else {
    alert("Sorry, your browser does not support speech synthesis.");
  }
}
