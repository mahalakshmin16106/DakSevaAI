
const messages = document.getElementById("messages");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const welcome = document.getElementById("welcome");
const language = document.getElementById("language");

const translations = {
  English: {
    brandSub: "Your Postal Assistant",
    newChat: "New Chat",
    quickServices: "QUICK SERVICES",
    speedPost: "Speed Post",
    trackParcel: "Track Parcel",
    pinHelp: "PIN Code Help",
    postOffice: "Post Office",
    complaints: "Complaints",
    secureTitle: "Secure Assistance",
    secureText: "Get postal information and guidance in one place.",
    officialLink: "Official India Post Website ↗",
    assistantTitle: "DakSeva Assistant",
    onlineStatus: "Online assistant",
    eyebrow: "YOUR DIGITAL POSTAL GUIDE",
    welcomeText: "Welcome to",
    welcomeDescription: "Your intelligent assistant for India Post services. Ask questions in English or Kannada.",
    suggestSpeed: "Speed Post Services",
    suggestSpeedDesc: "Learn about sending parcels quickly.",
    suggestTrack: "Track a Parcel",
    suggestTrackDesc: "Get guidance on parcel tracking.",
    suggestPin: "Find PIN Code",
    suggestPinDesc: "Get help with postal PIN codes.",
    suggestComplaint: "Register a Complaint",
    suggestComplaintDesc: "Learn how to raise postal complaints.",
    placeholder: "Ask anything about India Post...",
    disclaimer: "DakSeva AI provides guidance. Verify current tracking, rates and official information on the India Post website.",
    connecting: "Connecting to DakSeva AI...",
    connectionError: "Sorry, I couldn't connect. Please try again.",
    voiceUnsupported: "Voice input is not supported. Please use Google Chrome.",
    micError: "Microphone error. Please check microphone permission.",
    you: "You",
    menu: "Menu",
    mic: "Voice input",
    send: "Send message",
    title: "DakSeva AI - Postal Assistant"
  },

  Kannada: {
    brandSub: "ನಿಮ್ಮ ಅಂಚೆ ಸಹಾಯಕ",
    newChat: "ಹೊಸ ಚಾಟ್",
    quickServices: "ತ್ವರಿತ ಸೇವೆಗಳು",
    speedPost: "ಸ್ಪೀಡ್ ಪೋಸ್ಟ್",
    trackParcel: "ಪಾರ್ಸೆಲ್ ಟ್ರ್ಯಾಕ್",
    pinHelp: "ಪಿನ್ ಕೋಡ್ ಸಹಾಯ",
    postOffice: "ಅಂಚೆ ಕಚೇರಿ",
    complaints: "ದೂರುಗಳು",
    secureTitle: "ಸುರಕ್ಷಿತ ಸಹಾಯ",
    secureText: "ಅಂಚೆ ಮಾಹಿತಿ ಮತ್ತು ಮಾರ್ಗದರ್ಶನವನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಪಡೆಯಿರಿ.",
    officialLink: "ಅಧಿಕೃತ ಇಂಡಿಯಾ ಪೋಸ್ಟ್ ವೆಬ್‌ಸೈಟ್ ↗",
    assistantTitle: "ದಕ್‌ಸೇವಾ ಸಹಾಯಕ",
    onlineStatus: "ಆನ್‌ಲೈನ್ ಸಹಾಯಕ",
    eyebrow: "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಅಂಚೆ ಮಾರ್ಗದರ್ಶಿ",
    welcomeText: "ಸ್ವಾಗತ",
    welcomeDescription: "ಭಾರತೀಯ ಅಂಚೆ ಸೇವೆಗಳಿಗಾಗಿ ನಿಮ್ಮ ಬುದ್ಧಿವಂತ ಸಹಾಯಕ. ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.",
    suggestSpeed: "ಸ್ಪೀಡ್ ಪೋಸ್ಟ್ ಸೇವೆಗಳು",
    suggestSpeedDesc: "ಪಾರ್ಸೆಲ್‌ಗಳನ್ನು ವೇಗವಾಗಿ ಕಳುಹಿಸುವ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
    suggestTrack: "ಪಾರ್ಸೆಲ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    suggestTrackDesc: "ಪಾರ್ಸೆಲ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಕುರಿತು ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.",
    suggestPin: "ಪಿನ್ ಕೋಡ್ ಹುಡುಕಿ",
    suggestPinDesc: "ಅಂಚೆ ಪಿನ್ ಕೋಡ್‌ಗಳ ಕುರಿತು ಸಹಾಯ ಪಡೆಯಿರಿ.",
    suggestComplaint: "ದೂರು ಸಲ್ಲಿಸಿ",
    suggestComplaintDesc: "ಅಂಚೆ ಇಲಾಖೆಗೆ ದೂರು ಸಲ್ಲಿಸುವ ವಿಧಾನ ತಿಳಿಯಿರಿ.",
    placeholder: "ಭಾರತೀಯ ಅಂಚೆ ಸೇವೆಗಳ ಬಗ್ಗೆ ಏನನ್ನಾದರೂ ಕೇಳಿ...",
    disclaimer: "ದಕ್‌ಸೇವಾ AI ಮಾರ್ಗದರ್ಶನವನ್ನು ನೀಡುತ್ತದೆ. ಪ್ರಸ್ತುತ ಟ್ರ್ಯಾಕಿಂಗ್, ಶುಲ್ಕಗಳು ಮತ್ತು ಅಧಿಕೃತ ಮಾಹಿತಿಗಾಗಿ ಇಂಡಿಯಾ ಪೋಸ್ಟ್ ವೆಬ್‌ಸೈಟ್ ಪರಿಶೀಲಿಸಿ.",
    connecting: "ದಕ್‌ಸೇವಾ AI ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ...",
    connectionError: "ಕ್ಷಮಿಸಿ, ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    voiceUnsupported: "ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಗೂಗಲ್ ಕ್ರೋಮ್ ಬಳಸಿ.",
    micError: "ಮೈಕ್ರೊಫೋನ್ ದೋಷ. ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
    you: "ನೀವು",
    menu: "ಮೆನು",
    mic: "ಧ್ವನಿ ಇನ್‌ಪುಟ್",
    send: "ಸಂದೇಶ ಕಳುಹಿಸಿ",
    title: "ದಕ್‌ಸೇವಾ AI - ಅಂಚೆ ಸಹಾಯಕ"
  }
};

function currentLanguage() {
  return language.value === "Kannada" ? "Kannada" : "English";
}

function translatePage() {
  const lang = currentLanguage();
  const t = translations[lang];

  document.documentElement.lang = lang === "Kannada" ? "kn" : "en";
  document.title = t.title;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (t[key]) element.textContent = t[key];
  });

  input.placeholder = t.placeholder;
  input.setAttribute("aria-label", t.placeholder);

  document.getElementById("micBtn").title = t.mic;
  document.getElementById("micBtn").setAttribute("aria-label", t.mic);

  sendBtn.title = t.send;
  sendBtn.setAttribute("aria-label", t.send);

  document.getElementById("menuBtn").setAttribute("aria-label", t.menu);

  document.querySelectorAll("[data-prompt-en]").forEach(button => {
    button.dataset.prompt = lang === "Kannada"
      ? button.dataset.promptKn
      : button.dataset.promptEn;
  });

  document.querySelectorAll(".message.user .avatar").forEach(avatar => {
    avatar.textContent = t.you;
  });
}

function addMessage(text, type) {
  welcome.style.display = "none";

  const row = document.createElement("div");
  row.className = `message ${type}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = type === "user"
    ? translations[currentLanguage()].you
    : "✉";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  row.append(avatar, bubble);
  messages.appendChild(row);

  const chatArea = document.getElementById("chatArea");
  chatArea.scrollTop = chatArea.scrollHeight;

  return bubble;
}

async function sendMessage(text = input.value.trim()) {
  if (!text) return;

  const selectedLanguage = currentLanguage();

  addMessage(text, "user");

  input.value = "";
  input.style.height = "auto";
  sendBtn.disabled = true;

  const reply = addMessage(
    translations[selectedLanguage].connecting,
    "bot"
  );

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: text,
        language: selectedLanguage
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to get a response.");
    }

    reply.textContent = data.reply;
  } catch (error) {
    reply.textContent = translations[selectedLanguage].connectionError;
    console.error(error);
  } finally {
    sendBtn.disabled = false;
    input.focus();
  }
}

sendBtn.addEventListener("click", () => sendMessage());

input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});

input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = Math.min(input.scrollHeight, 120) + "px";
});

document.querySelectorAll("[data-prompt-en]").forEach(button => {
  button.addEventListener("click", () => {
    sendMessage(button.dataset.prompt);
  });
});

language.addEventListener("change", translatePage);

document.getElementById("newChat").addEventListener("click", () => {
  messages.innerHTML = "";
  welcome.style.display = "block";
  input.value = "";
  input.style.height = "auto";
  document.querySelector(".sidebar").classList.remove("open");
});

document.getElementById("micBtn").addEventListener("click", () => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert(translations[currentLanguage()].voiceUnsupported);
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = currentLanguage() === "Kannada"
    ? "kn-IN"
    : "en-IN";

  recognition.interimResults = false;

  recognition.onresult = event => {
    input.value = event.results[0][0].transcript;
    input.focus();
  };

  recognition.onerror = () => {
    alert(translations[currentLanguage()].micError);
  };

  recognition.start();
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("open");
});

translatePage();
