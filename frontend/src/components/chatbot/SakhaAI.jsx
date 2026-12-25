
import React, { useEffect, useRef, useState } from "react";
import {
  Bot, X, Send, Sparkles, UserRound, MessageCircle,
  Trash2, History, Plus, ArrowLeft, Languages,
  ChevronDown, BriefcaseBusiness, FileText, GraduationCap,
  Mic, Clock3, Zap, ShieldCheck,
} from "lucide-react";

const STORAGE_KEY = "careerSakha_chatHistory";
const LANGUAGE_KEY = "careerSakha_chatLanguage";

const welcomeMessages = {
  hinglish: {
    id: "welcome",
    role: "assistant",
    text: "Namaste! 👋 Main SakhaAI hoon, aapka personal career assistant. Aapke career goals, skills aur future planning mein main aapki help karunga. Aaj hum kya explore karein?",
  },
  hindi: {
    id: "welcome",
    role: "assistant",
    text: "नमस्ते! 👋 मैं SakhaAI हूँ, आपका पर्सनल करियर असिस्टेंट। आपके करियर लक्ष्य, कौशल और भविष्य की योजना बनाने में मैं आपकी मदद करूंगा। आज हम क्या जानें?",
  },
  english: {
    id: "welcome",
    role: "assistant",
    text: "Hello! 👋 I'm SakhaAI, your personal career assistant. I can help you explore career goals, skills and future opportunities. What would you like to explore today?",
  },
};

const translations = {
  hinglish: {
    subtitle: "Your Career Companion",
    online: "Ready to help",
    banner: "Your career journey starts here",
    history: "Chat History",
    newChat: "New Chat",
    clear: "Clear",
    clearConfirm: "Kya aap apni poori chat history clear karna chahte hain?",
    back: "Chat par wapas jaayein",
    savedConversation: "Aapki saved conversation",
    youAsked: "Aapne poocha",
    noHistory: "Abhi koi chat history nahi hai",
    noHistoryText: "Aapki conversations yahan dikhengi.",
    clearHistory: "Poori History Clear Karein",
    tryAsking: "Aap ye pooch sakte hain",
    placeholder: "Apne career ke baare mein poochhein...",
    languageLabel: "Language",
    greeting: "Namaste! 👋",
    welcomeTitle: "Aapka future, aapki planning.",
    welcomeDescription: "Career choose karne se lekar interview preparation tak, apni journey yahin se shuru karein.",
    career: "Career guidance",
    resume: "Resume improvement",
    interview: "Interview preparation",
    internship: "Internship search",
    footer: "CareerSakha AI Assistant",
    typing: "SakhaAI soch raha hai...",
    demoReply: "Aapke question ke liye thanks! Abhi SakhaAI ki AI service connect nahi hui hai. AI integration ke baad main aapki profile, skills aur career goals ke according personalized guidance de paunga. Filhaal aap CareerSakha ke Career Tools aur Learning Center explore kar sakte hain.",
    timeLabel: "Abhi",
    micTitle: "Bolkar apna sawal poochhein",
    micListening: "Sun raha hoon...",
    micError: "Voice input start nahi ho paya. Dobara try karein.",
    micUnsupported: "Aapka browser voice input support nahi karta. Chrome use karein.",
    micPermission: "Microphone permission allow karein.",
    suggestions: [
      "Mere liye best career kya hai?",
      "Resume kaise improve karun?",
      "Interview ki preparation kaise karun?",
      "Internship kaise find karun?",
    ],
  },
  hindi: {
    subtitle: "आपका करियर साथी",
    online: "मदद के लिए तैयार",
    banner: "आपके करियर की शुरुआत यहां से",
    history: "चैट हिस्ट्री",
    newChat: "नई चैट",
    clear: "साफ करें",
    clearConfirm: "क्या आप अपनी पूरी चैट हिस्ट्री साफ करना चाहते हैं?",
    back: "चैट पर वापस जाएं",
    savedConversation: "आपकी सेव की गई बातचीत",
    youAsked: "आपने पूछा",
    noHistory: "अभी कोई चैट हिस्ट्री नहीं है",
    noHistoryText: "आपकी बातचीत यहां दिखाई देगी।",
    clearHistory: "पूरी हिस्ट्री साफ करें",
    tryAsking: "आप यह पूछ सकते हैं",
    placeholder: "अपने करियर के बारे में सवाल पूछें...",
    languageLabel: "भाषा",
    greeting: "नमस्ते! 👋",
    welcomeTitle: "आपका भविष्य, आपकी योजना।",
    welcomeDescription: "करियर चुनने से लेकर इंटरव्यू की तैयारी तक, अपनी यात्रा यहां से शुरू करें।",
    career: "करियर मार्गदर्शन",
    resume: "रिज्यूमे सुधार",
    interview: "इंटरव्यू की तैयारी",
    internship: "इंटर्नशिप खोजें",
    footer: "CareerSakha AI Assistant",
    typing: "SakhaAI सोच रहा है...",
    demoReply: "आपके सवाल के लिए धन्यवाद! अभी SakhaAI की AI सेवा कनेक्ट नहीं हुई है। AI इंटीग्रेशन के बाद मैं आपकी प्रोफाइल, कौशल और करियर लक्ष्यों के अनुसार व्यक्तिगत मार्गदर्शन दे सकूंगा। फिलहाल आप CareerSakha के Career Tools और Learning Center को देख सकते हैं।",
    timeLabel: "अभी",
    micTitle: "बोलकर अपना सवाल पूछें",
    micListening: "सुन रहा हूँ...",
    micError: "वॉइस इनपुट शुरू नहीं हो पाया। दोबारा कोशिश करें।",
    micUnsupported: "आपका ब्राउज़र वॉइस इनपुट सपोर्ट नहीं करता। Chrome इस्तेमाल करें।",
    micPermission: "माइक्रोफोन की अनुमति दें।",
    suggestions: [
      "मेरे लिए सबसे अच्छा करियर कौन सा है?",
      "मैं अपना रिज्यूमे कैसे सुधारूं?",
      "इंटरव्यू की तैयारी कैसे करूं?",
      "इंटर्नशिप कैसे खोजूं?",
    ],
  },
  english: {
    subtitle: "Your Career Companion",
    online: "Ready to help",
    banner: "Your career journey starts here",
    history: "Chat History",
    newChat: "New Chat",
    clear: "Clear",
    clearConfirm: "Are you sure you want to clear your complete chat history?",
    back: "Back to Chat",
    savedConversation: "Your saved conversation",
    youAsked: "You asked",
    noHistory: "No chat history yet",
    noHistoryText: "Your conversations will appear here.",
    clearHistory: "Clear Complete History",
    tryAsking: "You can ask me",
    placeholder: "Ask anything about your career...",
    languageLabel: "Language",
    greeting: "Hello! 👋",
    welcomeTitle: "Your future, your plan.",
    welcomeDescription: "From choosing a career to preparing for interviews, start your journey here.",
    career: "Career guidance",
    resume: "Resume improvement",
    interview: "Interview preparation",
    internship: "Find internships",
    footer: "CareerSakha AI Assistant",
    typing: "SakhaAI is thinking...",
    demoReply: "Thanks for your question! SakhaAI's AI service is not connected yet. After AI integration, I will provide personalized guidance based on your profile, skills and career goals. For now, you can explore CareerSakha's Career Tools and Learning Center.",
    timeLabel: "Now",
    micTitle: "Speak your question",
    micListening: "Listening...",
    micError: "Voice input could not start. Please try again.",
    micUnsupported: "Your browser does not support voice input. Please use Chrome.",
    micPermission: "Please allow microphone permission.",
    suggestions: [
      "What is the best career for me?",
      "How can I improve my resume?",
      "How should I prepare for interviews?",
      "How can I find internships?",
    ],
  },
};

const languageOptions = [
  { id: "hinglish", label: "Hinglish", detail: "WhatsApp Hindi" },
  { id: "hindi", label: "हिंदी", detail: "देवनागरी हिंदी" },
  { id: "english", label: "English", detail: "English language" },
];

const quickActions = [
  { icon: BriefcaseBusiness, key: "career", color: "text-blue-500", bg: "bg-blue-500/10", index: 0 },
  { icon: FileText, key: "resume", color: "text-violet-500", bg: "bg-violet-500/10", index: 1 },
  { icon: GraduationCap, key: "interview", color: "text-emerald-500", bg: "bg-emerald-500/10", index: 2 },
  { icon: Zap, key: "internship", color: "text-amber-500", bg: "bg-amber-500/10", index: 3 },
];

const getTime = (timestamp) =>
  new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

const SakhaAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const [showLanguages, setShowLanguages] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");

  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem(LANGUAGE_KEY);
      return ["hinglish", "hindi", "english"].includes(saved)
        ? saved
        : "hinglish";
    } catch {
      return "hinglish";
    }
  });

  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) && parsed.length
        ? parsed
        : [welcomeMessages.hinglish];
    } catch {
      return [welcomeMessages.hinglish];
    }
  });

  const messagesEndRef = useRef(null);
  const replyTimerRef = useRef(null);
  const recognitionRef = useRef(null);

  const t = translations[language];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (error) {
      console.error("Unable to save chat history:", error);
    }
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch (error) {
      console.error("Unable to save language:", error);
    }
  }, [language]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen, showHistory, isTyping]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
      if (recognitionRef.current) recognitionRef.current.abort();
    };
  }, []);

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    setShowLanguages(false);
    setVoiceError("");
  };

  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(t.micUnsupported);
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    setVoiceError("");

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;

      recognition.lang =
        language === "english" ? "en-IN" : "hi-IN";

      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceError("");
      };

      recognition.onresult = (event) => {
        let transcript = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }

        if (transcript.trim()) {
          setInput(transcript.trim());
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);

        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setVoiceError(t.micPermission);
        } else if (event.error !== "no-speech" && event.error !== "aborted") {
          setVoiceError(t.micError);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognition.start();
    } catch (error) {
      setIsListening(false);
      setVoiceError(t.micError);
    }
  };

  const handleSend = (message = input) => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || isTyping) return;

    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
      setIsListening(false);
    }

    setVoiceError("");

    const timestamp = Date.now();

    const userMessage = {
      id: `${timestamp}-user`,
      role: "user",
      text: trimmedMessage,
      timestamp,
    };

    setMessages((prev) => [
      ...prev.filter((item) => item.id !== "welcome"),
      userMessage,
    ]);

    setInput("");
    setShowHistory(false);
    setIsTyping(true);

    replyTimerRef.current = setTimeout(() => {
      const assistantMessage = {
        id: `${timestamp}-assistant`,
        role: "assistant",
        text: translations[language].demoReply,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1100);
  };

  const handleNewChat = () => {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    if (recognitionRef.current) recognitionRef.current.abort();

    recognitionRef.current = null;
    setIsListening(false);
    setVoiceError("");
    setIsTyping(false);
    setMessages([welcomeMessages[language]]);
    setInput("");
    setShowHistory(false);
    setShowLanguages(false);
  };

  const handleClearChat = () => {
    const confirmed = window.confirm(t.clearConfirm);
    if (!confirmed) return;

    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    if (recognitionRef.current) recognitionRef.current.abort();

    recognitionRef.current = null;
    setIsListening(false);
    setVoiceError("");
    setIsTyping(false);
    setMessages([welcomeMessages[language]]);
    setInput("");
    setShowHistory(false);
  };

  const getSuggestion = (index) => t.suggestions[index];

  return (
    <>
      <style>{`
        @keyframes sakha-pulse {
          0%, 100% { box-shadow: 0 10px 35px rgba(99,102,241,.28); }
          50% { box-shadow: 0 10px 45px rgba(139,92,246,.5); }
        }
        @keyframes sakha-pop {
          from { opacity: 0; transform: translateY(12px) scale(.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes sakha-dot {
          0%, 60%, 100% { transform: translateY(0); opacity: .4; }
          30% { transform: translateY(-5px); opacity: 1; }
        }
        .sakha-pop { animation: sakha-pop .25s ease-out both; }
        .sakha-dot { animation: sakha-dot 1s infinite ease-in-out; }
        .sakha-dot:nth-child(2) { animation-delay: .15s; }
        .sakha-dot:nth-child(3) { animation-delay: .3s; }
      `}</style>

      {/* Floating launcher */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close SakhaAI" : "Open SakhaAI"}
        className="fixed bottom-6 right-6 z-[1000] flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 text-white transition duration-300 hover:scale-110"
        style={{ animation: "sakha-pulse 3s infinite" }}
      >
        {isOpen ? <X size={27} /> : <MessageCircle size={29} />}
        {!isOpen && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-background bg-emerald-500 text-[10px] font-bold text-white">
            1
          </span>
        )}
      </button>

      {isOpen && (
        <div className="sakha-pop fixed bottom-24 right-4 z-[999] flex h-[min(680px,78vh)] w-[min(420px,calc(100vw-32px))] flex-col overflow-hidden rounded-[28px] border border-border bg-background shadow-2xl sm:right-6">

          {/* Premium header */}
          <div className="relative overflow-visible bg-gradient-to-br from-indigo-700 via-violet-700 to-purple-800 px-4 pb-5 pt-4 text-white">
            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-12 left-20 h-32 w-32 rounded-full bg-fuchsia-400/10 blur-2xl" />

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-lg backdrop-blur">
                  <Bot size={27} />
                  <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-violet-700 bg-emerald-400" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-extrabold tracking-tight">SakhaAI</h2>
                    <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[9px] font-bold tracking-wide">
                      BETA
                    </span>
                  </div>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-indigo-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {t.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <div className="relative">
                  <button
                    onClick={() => setShowLanguages((prev) => !prev)}
                    title={t.languageLabel}
                    aria-label={t.languageLabel}
                    aria-expanded={showLanguages}
                    className="flex items-center gap-1 rounded-xl bg-white/15 px-2.5 py-2 text-xs font-bold transition hover:bg-white/25"
                  >
                    <Languages size={16} />
                    {language === "hinglish" ? "HI" : language === "hindi" ? "हिं" : "EN"}
                    <ChevronDown size={12} />
                  </button>

                  {showLanguages && (
                    <div className="absolute right-0 top-12 z-[1100] w-48 overflow-hidden rounded-2xl border border-border bg-background p-1.5 text-foreground shadow-xl">
                      {languageOptions.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => changeLanguage(option.id)}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-indigo-500/10 ${
                            language === option.id ? "bg-indigo-500/10 text-indigo-600" : ""
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold">{option.label}</p>
                            <p className="text-[10px] text-muted-foreground">{option.detail}</p>
                          </div>
                          {language === option.id && <span>✓</span>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => {
                    setShowHistory((prev) => !prev);
                    setShowLanguages(false);
                  }}
                  title={t.history}
                  aria-label={t.history}
                  className="rounded-xl p-2 transition hover:bg-white/15"
                >
                  <History size={19} />
                </button>

                <button
                  onClick={handleNewChat}
                  title={t.newChat}
                  aria-label={t.newChat}
                  className="rounded-xl p-2 transition hover:bg-white/15"
                >
                  <Plus size={21} />
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="rounded-xl p-2 transition hover:bg-white/15"
                >
                  <X size={21} />
                </button>
              </div>
            </div>

            <div className="relative mt-4 flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-3 py-2.5 backdrop-blur">
              <div className="flex items-center gap-2 text-xs text-indigo-50">
                <ShieldCheck size={16} />
                {t.online}
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-indigo-100">
                <Sparkles size={13} />
                CareerSakha
              </div>
            </div>
          </div>

          {/* Banner */}
          <div className="flex items-center justify-between border-b border-border bg-indigo-500/[0.04] px-4 py-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600">
              <Sparkles size={14} />
              {t.banner}
            </div>
            <button
              onClick={handleClearChat}
              title={t.clear}
              className="flex items-center gap-1.5 text-xs text-muted-foreground transition hover:text-rose-500"
            >
              <Trash2 size={13} />
              {t.clear}
            </button>
          </div>

          {/* History */}
          {showHistory ? (
            <div className="flex flex-1 flex-col overflow-y-auto p-5">
              <button
                onClick={() => setShowHistory(false)}
                className="mb-5 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-indigo-600"
              >
                <ArrowLeft size={17} />
                {t.back}
              </button>

              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600">
                  <History size={22} />
                </div>
                <div>
                  <h3 className="font-bold">{t.history}</h3>
                  <p className="text-xs text-muted-foreground">{t.savedConversation}</p>
                </div>
              </div>

              {messages.filter((item) => item.role === "user").length > 0 ? (
                <div className="space-y-3">
                  {messages.filter((item) => item.role === "user").map((message) => (
                    <div key={message.id} className="rounded-2xl border border-border bg-card p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600">
                          <UserRound size={15} />
                          {t.youAsked}
                        </div>
                        {message.timestamp && (
                          <span className="text-[10px] text-muted-foreground">
                            {getTime(message.timestamp)}
                          </span>
                        )}
                      </div>
                      <p className="text-sm leading-6 text-foreground">{message.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-border px-4 py-12 text-center">
                  <History size={32} className="mx-auto text-muted-foreground" />
                  <h4 className="mt-3 font-semibold">{t.noHistory}</h4>
                  <p className="mt-1 text-xs text-muted-foreground">{t.noHistoryText}</p>
                </div>
              )}

              <button
                onClick={handleClearChat}
                className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-rose-500/20 py-3 text-sm font-semibold text-rose-500 transition hover:bg-rose-500/5"
              >
                <Trash2 size={17} />
                {t.clearHistory}
              </button>
            </div>
          ) : (
            <>
              {/* Conversation */}
              <div className="flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-background to-indigo-500/[0.025] p-4">
                {messages.map((message, index) => {
                  const isUser = message.role === "user";
                  const isWelcome = message.id === "welcome";

                  return (
                    <div
                      key={message.id}
                      className={`flex gap-2 ${isUser ? "flex-row-reverse" : "flex-row"} ${
                        index === messages.length - 1 ? "sakha-pop" : ""
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl ${
                          isUser
                            ? "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-white"
                            : "bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-md shadow-indigo-500/20"
                        }`}
                      >
                        {isUser ? <UserRound size={17} /> : <Bot size={18} />}
                      </div>

                      <div className={`max-w-[84%] ${isUser ? "text-right" : ""}`}>
                        <div
                          className={`rounded-2xl px-4 py-3 text-left text-sm leading-6 shadow-sm ${
                            isUser
                              ? "rounded-tr-sm bg-gradient-to-br from-indigo-600 to-violet-700 text-white"
                              : "rounded-tl-sm border border-border bg-card text-foreground"
                          }`}
                        >
                          {isWelcome && (
                            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-indigo-600">
                              <Sparkles size={13} />
                              SakhaAI
                            </div>
                          )}
                          {message.text}
                        </div>

                        {message.timestamp && (
                          <p className={`mt-1 px-1 text-[10px] text-muted-foreground ${isUser ? "text-right" : "text-left"}`}>
                            {getTime(message.timestamp)}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="flex items-center gap-2 sakha-pop">
                    <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white">
                      <Bot size={18} />
                    </div>
                    <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-border bg-card px-4 py-3">
                      <span className="text-xs text-muted-foreground">{t.typing}</span>
                      <div className="flex gap-1">
                        <span className="sakha-dot h-1.5 w-1.5 rounded-full bg-indigo-500" />
                        <span className="sakha-dot h-1.5 w-1.5 rounded-full bg-indigo-500" />
                        <span className="sakha-dot h-1.5 w-1.5 rounded-full bg-indigo-500" />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Welcome / quick actions */}
              {messages.length === 1 && (
                <div className="border-t border-border bg-background px-4 pb-3 pt-3">
                  <div className="mb-3 rounded-2xl bg-gradient-to-br from-indigo-500/[0.08] to-violet-500/[0.06] p-3">
                    <p className="text-xs font-semibold text-indigo-600">{t.greeting}</p>
                    <h3 className="mt-1 text-base font-extrabold tracking-tight text-foreground">
                      {t.welcomeTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {t.welcomeDescription}
                    </p>
                  </div>

                  <p className="mb-2 text-xs font-bold text-muted-foreground">{t.tryAsking}</p>

                  <div className="grid grid-cols-2 gap-2">
                    {quickActions.map((action) => {
                      const Icon = action.icon;
                      return (
                        <button
                          key={action.key}
                          onClick={() => handleSend(getSuggestion(action.index))}
                          className="flex min-h-[54px] items-center gap-2 rounded-xl border border-border bg-card px-2.5 py-2 text-left text-xs font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-indigo-500/[0.04]"
                        >
                          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${action.bg} ${action.color}`}>
                            <Icon size={16} />
                          </span>
                          <span className="leading-4">{t[action.key]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="border-t border-border bg-card p-3"
              >
                <div className="flex items-center gap-2 rounded-2xl border border-border bg-background p-1.5 transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/10">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={t.placeholder}
                    disabled={isTyping}
                    className="h-10 min-w-0 flex-1 bg-transparent px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-60"
                  />

                  {/* Voice input */}
                  <button
                    type="button"
                    onClick={handleVoiceInput}
                    disabled={isTyping}
                    title={isListening ? t.micListening : t.micTitle}
                    aria-label={isListening ? t.micListening : t.micTitle}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                      isListening
                        ? "animate-pulse bg-rose-500 text-white shadow-lg shadow-rose-500/30"
                        : "bg-indigo-500/10 text-indigo-600 hover:bg-indigo-500/20"
                    } disabled:cursor-not-allowed disabled:opacity-50`}
                  >
                    <Mic size={19} />
                  </button>

                  <button
                    type="submit"
                    disabled={!input.trim() || isTyping}
                    aria-label="Send message"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-md shadow-indigo-500/20 transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send size={18} />
                  </button>
                </div>

                {isListening && (
                  <p className="mt-2 text-center text-xs font-medium text-rose-500">
                    <span className="mr-1 inline-block h-2 w-2 animate-pulse rounded-full bg-rose-500" />
                    {t.micListening}
                  </p>
                )}

                {voiceError && (
                  <p role="alert" className="mt-2 text-center text-xs text-rose-500">
                    {voiceError}
                  </p>
                )}

                <div className="mt-2 flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground">
                  <Sparkles size={11} />
                  {t.footer}
                  <span>·</span>
                  <Clock3 size={11} />
                  {t.timeLabel}
                </div>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default SakhaAI;