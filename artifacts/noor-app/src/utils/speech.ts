let voicesLoaded = false;
let arabicVoice: SpeechSynthesisVoice | null = null;
let noVoiceToastShown = false;

function showNoVoiceToast(): void {
  if (noVoiceToastShown) return;
  noVoiceToastShown = true;

  const toast = document.createElement("div");
  toast.textContent =
    "💡 لتفعيل النطق: Settings > Time & Language > Speech > Add voices > Arabic";
  Object.assign(toast.style, {
    position: "fixed",
    bottom: "24px",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: "9999",
    background: "#FFF3CD",
    color: "#856404",
    borderRadius: "12px",
    padding: "16px 24px",
    fontFamily: "Cairo, sans-serif",
    fontSize: "15px",
    direction: "rtl",
    boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
    maxWidth: "90vw",
    textAlign: "center",
    pointerEvents: "none",
  });
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.transition = "opacity 0.4s";
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

function loadVoices(): Promise<void> {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      arabicVoice = voices.find((v) => v.lang.startsWith("ar")) ?? null;
      if (!arabicVoice) showNoVoiceToast();
      voicesLoaded = true;
      resolve();
    } else {
      window.speechSynthesis.onvoiceschanged = () => {
        const v2 = window.speechSynthesis.getVoices();
        arabicVoice = v2.find((v) => v.lang.startsWith("ar")) ?? null;
        if (!arabicVoice) showNoVoiceToast();
        voicesLoaded = true;
        resolve();
      };
      // Fallback if onvoiceschanged never fires (some browsers)
      setTimeout(() => {
        if (!voicesLoaded) {
          voicesLoaded = true;
          resolve();
        }
      }, 2000);
    }
  });
}

export async function speakArabic(text: string): Promise<void> {
  try {
    if (!window.speechSynthesis) return;
    if (!voicesLoaded) await loadVoices();

    // Chrome: cancel any ongoing speech first with a small gap
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      await new Promise<void>((r) => setTimeout(r, 200));
    } else {
      window.speechSynthesis.cancel();
      await new Promise<void>((r) => setTimeout(r, 100));
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = arabicVoice ? arabicVoice.lang : "ar-SA";
    if (arabicVoice) utterance.voice = arabicVoice;
    utterance.rate = 0.8;
    utterance.pitch = 1.1;
    utterance.volume = 1.0;

    window.speechSynthesis.speak(utterance);

    // Chrome keepalive: prevents speech from freezing after ~15s
    const chromeKeepAlive = setInterval(() => {
      if (!window.speechSynthesis.speaking) {
        clearInterval(chromeKeepAlive);
        return;
      }
      window.speechSynthesis.pause();
      window.speechSynthesis.resume();
    }, 5000);

    utterance.onend = () => clearInterval(chromeKeepAlive);
    utterance.onerror = () => clearInterval(chromeKeepAlive);
  } catch (e) {
    console.warn("Speech failed silently:", e);
  }
}
