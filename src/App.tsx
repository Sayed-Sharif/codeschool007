import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Save, 
  History, 
  Sparkles, 
  Code2, 
  User, 
  Trash2, 
  RefreshCw, 
  Terminal, 
  Copy, 
  Check, 
  BookOpen, 
  X, 
  Send, 
  HelpCircle, 
  ArrowRight,
  Maximize2,
  Minimize2,
  Settings,
  Flame,
  Layout,
  Lightbulb,
  CornerDownLeft,
  ChevronsUpDown
} from 'lucide-react';

// Starter templates for users to quickly load and learn
const CODE_TEMPLATES = [
  {
    id: 'welcome',
    title: 'স্বাগতম শুভেচ্ছা (Welcome card)',
    description: 'এইচটিএমএল, সিএসএস এবং অ্যানিমেশন দিয়ে সুন্দর কার্ড',
    code: `<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            color: white;
        }
        .card {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(12px);
            padding: 40px;
            border-radius: 24px;
            box-shadow: 0 15px 35px rgba(0,0,0,0.4), 0 0 1px rgba(255,255,255,0.15);
            border: 1px solid rgba(255,255,255,0.1);
            text-align: center;
            max-width: 420px;
            animation: fadeIn 1s ease-out;
        }
        h1 {
            background: linear-gradient(to right, #00f2fe, #4facfe);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 12px;
            font-size: 2.3em;
            font-weight: 800;
        }
        p {
            color: #94a3b8;
            font-size: 1.1em;
            line-height: 1.6;
        }
        .badge {
            display: inline-block;
            background: rgba(56, 189, 248, 0.15);
            color: #38bdf8;
            padding: 6px 14px;
            border-radius: 30px;
            font-size: 0.85em;
            font-weight: 600;
            margin-bottom: 20px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .btn {
            background: linear-gradient(90deg, #38bdf8, #0ea5e9);
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 50px;
            font-size: 1em;
            font-weight: bold;
            cursor: pointer;
            margin-top: 10px;
            transition: all 0.3s;
            box-shadow: 0 4px 15px rgba(56, 189, 248, 0.3);
        }
        .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(56, 189, 248, 0.5);
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>
</head>
<body>
    <div class="card">
        <span class="badge">কোড স্কুল লাইভ</span>
        <h1>স্বাগতম শুভেচ্ছা!</h1>
        <p>এটি একটি আধুনিক ইন্টারেক্টিভ লার্নিং প্লেগ্রাউন্ড। এখানে আপনার মনের মত কোড পরিবর্তন করে ডানে লাইভ আউটপুট দেখুন।</p>
        <button class="btn" onclick="alert('দারুণ! আপনার কোডটি সফলভাবে কাজ করছে 🎉')">টেস্ট করুন</button>
    </div>
</body>
</html>`
  },
  {
    id: 'glowing_button',
    title: 'অ্যানিমেটেড বাটন (Animated Button)',
    description: 'সিএসএস ট্রানজিশন এবং বর্ডার গ্লো স্টাইল',
    code: `<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            background-color: #090d16;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            font-family: system-ui, -apple-system, sans-serif;
        }
        .glowing-btn {
            position: relative;
            padding: 22px 45px;
            font-size: 1.3em;
            font-weight: bold;
            color: #38bdf8;
            background: #0f172a;
            border: 2px solid #38bdf8;
            border-radius: 16px;
            cursor: pointer;
            overflow: hidden;
            transition: all 0.4s ease;
            box-shadow: 0 0 15px rgba(56, 189, 248, 0.2);
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .glowing-btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(
                90deg,
                transparent,
                rgba(56, 189, 248, 0.4),
                transparent
            );
            transition: 0.5s;
        }
        .glowing-btn:hover::before {
            left: 100%;
        }
        .glowing-btn:hover {
            background: #38bdf8;
            color: #0f172a;
            box-shadow: 0 0 35px rgba(56, 189, 248, 0.9);
            transform: scale(1.05) translateY(-2px);
        }
    </style>
</head>
<body>
    <button class="glowing-btn">অ্যানিমেটেড বাটন</button>
</body>
</html>`
  },
  {
    id: 'digital_clock',
    title: 'লাইভ ডিজিটাল ঘড়ি (Digital Clock)',
    description: 'জাভাস্ক্রিপ্ট এবং ইন্টারভাল টাইমার হ্যান্ডলিং',
    code: `<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            background: #020617;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            font-family: 'JetBrains Mono', 'Fira Code', monospace;
        }
        .clock-container {
            background: rgba(15, 23, 42, 0.8);
            border: 2px solid #10b981;
            padding: 40px;
            border-radius: 24px;
            box-shadow: 0 10px 40px rgba(16, 185, 129, 0.2);
            text-align: center;
            min-width: 350px;
        }
        .time {
            font-size: 3.5em;
            color: #10b981;
            text-shadow: 0 0 15px rgba(16, 185, 129, 0.6);
            font-weight: 800;
            letter-spacing: 2px;
        }
        .date {
            margin-top: 15px;
            color: #64748b;
            font-size: 1.2em;
            font-weight: 500;
        }
    </style>
</head>
<body>
    <div class="clock-container">
        <div class="time" id="time">00:00:00 PM</div>
        <div class="date" id="date">লোডিং তারিখ...</div>
    </div>

    <script>
        function updateClock() {
            const now = new Date();
            let hours = now.getHours();
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            const ampm = hours >= 12 ? 'PM' : 'AM';
            
            hours = hours % 12;
            hours = hours ? hours : 12; // 12-hour format converter
            const hoursStr = String(hours).padStart(2, '0');

            document.getElementById('time').textContent = hoursStr + ":" + minutes + ":" + seconds + " " + ampm;
            
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            document.getElementById('date').textContent = now.toLocaleDateString('bn-BD', options);
        }

        setInterval(updateClock, 1000);
        updateClock();
    </script>
</body>
</html>`
  },
  {
    id: 'js_counter',
    title: 'ইন্ডাস্ট্রি কাউন্টার ইন্টারেকশন (Interactive Counter)',
    description: 'জাভাস্ক্রিপ্ট ইভেন্ট লিসেনার ও রকেট অ্যানিমেশন',
    code: `<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            background-color: #f8fafc;
            font-family: system-ui, -apple-system, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }
        .counter-card {
            text-align: center;
            background: white;
            padding: 45px 50px;
            border-radius: 24px;
            box-shadow: 0 20px 40px -10px rgba(0,0,0,0.1), 0 0 1px rgba(0,0,0,0.15);
            border: 1px solid #e2e8f0;
            max-width: 320px;
            width: 100%;
        }
        h2 {
            margin: 0;
            color: #1e293b;
            font-weight: 700;
        }
        .count {
            font-size: 5.5rem;
            font-weight: 800;
            color: #6366f1;
            margin: 15px 0;
            transition: all 0.1s ease;
            display: inline-block;
        }
        .btn-group {
            display: flex;
            gap: 12px;
            justify-content: center;
        }
        button {
            padding: 12px 24px;
            font-size: 1em;
            font-weight: 600;
            border: none;
            cursor: pointer;
            border-radius: 12px;
            transition: all 0.2s;
        }
        .add {
            background: #6366f1;
            color: white;
            box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
        }
        .add:hover { 
            background: #4f46e5;
            transform: translateY(-1px);
        }
        .reset {
            background: #e2e8f0;
            color: #475569;
        }
        .reset:hover { 
            background: #cbd5e1;
        }
    </style>
</head>
<body>
    <div class="counter-card">
        <h2>কাউন্টার প্লেগ্রাউন্ড</h2>
        <div class="count" id="count">0</div>
        <div class="btn-group">
            <button class="add" id="addBtn">+ বৃদ্ধি করুন</button>
            <button class="reset" id="resetBtn">রিসেট</button>
        </div>
    </div>

    <script>
        let count = 0;
        const countDisplay = document.getElementById('count');
        const addBtn = document.getElementById('addBtn');
        const resetBtn = document.getElementById('resetBtn');

        addBtn.addEventListener('click', () => {
            count++;
            countDisplay.textContent = count;
            countDisplay.style.transform = "scale(1.15) rotate(5deg)";
            setTimeout(() => { countDisplay.style.transform = "scale(1)"; }, 120);
        });

        resetBtn.addEventListener('click', () => {
            count = 0;
            countDisplay.textContent = count;
        });
    </script>
</body>
</html>`
  }
];

// Simple customized syntax highlighter parser for light-touch display
function parseHighlightedHTML(raw: string) {
  if (!raw) return '';
  
  // Safe HTML render escape
  let escaped = raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Inline CSS patterns
  escaped = escaped.replace(/(style=)(&quot;|")(.*?)(\&quot;|")/g, '$1<span class="text-emerald-300">$2$3$4</span>');

  // Attribute values
  escaped = escaped.replace(/(\s[a-zA-Z:-]+)=(&quot;|")(.*?)(\&quot;|")/g, ' <span class="text-amber-200">$1</span>=<span class="text-emerald-400">$2$3$4</span>');

  // Standard HTML tags
  escaped = escaped.replace(/(&lt;\/?[a-zA-Z0-9]+)(\s|&gt;)/g, '<span class="text-sky-400 font-semibold">$1</span>$2');
  escaped = escaped.replace(/(&lt;\/?[a-zA-Z0-9]+)$/g, '<span class="text-sky-400 font-semibold">$1</span>');
  escaped = escaped.replace(/(\/?&gt;)/g, '<span class="text-sky-400 font-semibold">$1</span>');

  // Comments
  escaped = escaped.replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="text-slate-500 italic">$1</span>');

  // Script tags keywords
  escaped = escaped.replace(/(function|const|let|var|return|if|else|document|window|alert|addEventListener|setInterval)(?=[ \(\.\{\}])/g, '<span class="text-purple-400 font-semibold">$1</span>');

  // Style attributes inside selectors
  escaped = escaped.replace(/([a-zA-Z0-9-]+)(\s*:)/g, '<span class="text-rose-400">$1</span>$2');

  return escaped;
}

export default function App() {
  const [code, setCode] = useState(CODE_TEMPLATES[0].code);
  const [userName, setUserName] = useState('');
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [savedSlotName, setSavedSlotName] = useState('');
  const [showHistoryPanel, setShowHistoryPanel] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(400); // AI Sidebar width
  const [isAiOpen, setIsAiOpen] = useState(true);
  const [previewTab, setPreviewTab] = useState<'output' | 'console'>('output');
  const [iframeLogs, setIframeLogs] = useState<{ level: 'log' | 'error' | 'warn'; text: string; time: string }[]>([]);
  const [toasts, setToasts] = useState<{ id: string; text: string; type: 'success' | 'info' | 'error' }[]>([]);
  
  // AI assistant chat states
  const [chatInput, setChatInput] = useState('');
  const [aiHistory, setAiHistory] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    {
      role: 'assistant',
      content: 'হ্যালো! কোড স্কুলে আপনাকে স্বাগত জানাচ্ছি। আমি আপনার এআই কোচ বা সহকারী। আপনার কোড লিখতে কোনো অসুবিধা হলে বা কোনো ভুল থাকলে আমাকে বলুন, আমি সাহায্য করবো!'
    }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // References
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlighterRef = useRef<HTMLPreElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Sync scrolling of textarea and pre highlights
  const handleScroll = () => {
    if (textareaRef.current && highlighterRef.current) {
      highlighterRef.current.scrollTop = textareaRef.current.scrollTop;
      highlighterRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  // Toast notifier
  const addToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Trigger preview compile with custom console interception
  const updatePreview = () => {
    if (!iframeRef.current) return;
    
    // Inject lightweight log stream logger
    const customConsoleLogger = `
      <script>
      (function() {
        // Clear parent console beforehand
        window.parent.postMessage({ type: 'LOG_CLEAR' }, '*');
        
        const _log = console.log;
        const _error = console.error;
        const _warn = console.warn;
        
        console.log = function(...args) {
          _log.apply(console, args);
          window.parent.postMessage({ 
            type: 'LOG_MESSAGE', 
            level: 'log', 
            text: args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' ') 
          }, '*');
        };
        
        console.error = function(...args) {
          _error.apply(console, args);
          window.parent.postMessage({ 
            type: 'LOG_MESSAGE', 
            level: 'error', 
            text: args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' ') 
          }, '*');
        };

        console.warn = function(...args) {
          _warn.apply(console, args);
          window.parent.postMessage({ 
            type: 'LOG_MESSAGE', 
            level: 'warn', 
            text: args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' ') 
          }, '*');
        };

        window.onerror = function(message, source, lineno, colno, error) {
          window.parent.postMessage({ 
            type: 'LOG_MESSAGE', 
            level: 'error', 
            text: message + ' (লাইন ' + lineno + ':' + colno + ')'
          }, '*');
          return false;
        };
      })();
      </script>
    `;

    // Process doc body
    let targetDoc = code;
    if (targetDoc.includes('</head>')) {
      targetDoc = targetDoc.replace('</head>', `${customConsoleLogger}</head>`);
    } else if (targetDoc.includes('<body>')) {
      targetDoc = targetDoc.replace('<body>', `<body>${customConsoleLogger}`);
    } else {
      targetDoc = customConsoleLogger + targetDoc;
    }

    try {
      const blob = new Blob([targetDoc], { type: 'text/html' });
      iframeRef.current.src = URL.createObjectURL(blob);
    } catch (e: any) {
      console.error('Failed to update preview src', e);
    }
  };

  // Reload action
  useEffect(() => {
    const timer = setTimeout(updatePreview, 400); // 400ms debounce
    return () => clearTimeout(timer);
  }, [code]);

  // Handle post messages for Iframe consoles
  useEffect(() => {
    const handleLogs = (e: MessageEvent) => {
      if (!e.data || typeof e.data !== 'object') return;
      if (e.data.type === 'LOG_CLEAR') {
        setIframeLogs([]);
      } else if (e.data.type === 'LOG_MESSAGE') {
        const timestamp = new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        setIframeLogs(prev => [...prev, { level: e.data.level, text: e.data.text, time: timestamp }]);
      }
    };

    window.addEventListener('message', handleLogs);
    return () => window.removeEventListener('message', handleLogs);
  }, []);

  // Initialize profile with LocalStorage username
  useEffect(() => {
    const savedName = localStorage.getItem('codeSchool_userName');
    if (!savedName) {
      setIsUserModalOpen(true);
    } else {
      setUserName(savedName);
    }

    // Load last session code if present on initial boot
    const lastCode = localStorage.getItem('codeSchool_lastSessionCode');
    if (lastCode) {
      setCode(lastCode);
    }
  }, []);

  // Sync edits to last session
  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setCode(val);
    localStorage.setItem('codeSchool_lastSessionCode', val);
  };

  // Submit User profile setup
  const saveUserProfile = (name: string) => {
    const cleaned = name.trim() || 'Guest Student';
    setUserName(cleaned);
    localStorage.setItem('codeSchool_userName', cleaned);
    setIsUserModalOpen(false);
    addToast(`${cleaned} হিসেবে প্রোফাইল সেটআপ সম্পন্ন হয়েছে!`, 'success');
  };

  // Save Code to history
  const handleSaveCode = () => {
    if (!code.trim()) {
      addToast('সেভ করার পূর্বে দয়া করে কিছু কোড লিখুন!', 'error');
      return;
    }
    const nameToSave = savedSlotName.trim() || `কোড স্লট ${new Date().toLocaleDateString('bn-BD')}`;
    const historyKey = `codeSchool_history_${userName || 'Guest'}`;
    
    let historyArray: { name: string; code: string; date: string }[] = [];
    try {
      const prev = localStorage.getItem(historyKey);
      if (prev) historyArray = JSON.parse(prev);
    } catch (e) {
      console.error(e);
    }

    // Filter duplicates and merge
    historyArray = historyArray.filter(h => h.name !== nameToSave);
    historyArray.unshift({
      name: nameToSave,
      code: code,
      date: new Date().toLocaleString('bn-BD')
    });

    // Max 10 slots
    if (historyArray.length > 10) {
      historyArray = historyArray.slice(0, 10);
    }

    localStorage.setItem(historyKey, JSON.stringify(historyArray));
    addToast(`"${nameToSave}" অত্যন্ত চমৎকারভাবে সেভ হয়েছে!`, 'success');
    setShowSaveModal(false);
    setSavedSlotName('');
  };

  // Load code from historical lists
  const handleLoadHistory = (itemCode: string) => {
    setCode(itemCode);
    updatePreview();
    setShowHistoryPanel(false);
    addToast('সংরক্ষিত হিস্ট্রি থেকে কোডটি সফলভাবে লোড হয়েছে!', 'success');
  };

  // Delete slot from histories
  const handleDeleteHistory = (indexToDelete: number) => {
    const historyKey = `codeSchool_history_${userName || 'Guest'}`;
    try {
      const prev = localStorage.getItem(historyKey);
      if (prev) {
        let historyArray = JSON.parse(prev);
        historyArray.splice(indexToDelete, 1);
        localStorage.setItem(historyKey, JSON.stringify(historyArray));
        addToast('হিস্ট্রি স্লটটি সফলভাবে মুছে ফেলা হয়েছে।', 'info');
        // Force state reload
        setShowHistoryPanel(false);
        setTimeout(() => setShowHistoryPanel(true), 150);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Quick Format/Prettify Code
  const handlePrettify = () => {
    try {
      // Basic aesthetic alignment helper for beginner code (remove double blank lines, clean tags wrapping)
      let pretty = code;
      // Simple indent parser logic can be complex, so we will perform smart lines trimming
      const lines = pretty.split('\n');
      let indent = 0;
      const formattedLines = lines.map(line => {
        let trimmed = line.trim();
        if (trimmed.startsWith('</') || trimmed.startsWith('}') || trimmed.startsWith('</script>') || trimmed.startsWith('</style>')) {
          indent = Math.max(0, indent - 4);
        }
        const formatted = ' '.repeat(indent) + trimmed;
        if (
          trimmed.startsWith('<div') || 
          trimmed.startsWith('<span') || 
          trimmed.startsWith('<html') || 
          trimmed.startsWith('<head') || 
          trimmed.startsWith('<body') || 
          trimmed.startsWith('<style') || 
          trimmed.startsWith('<script') || 
          trimmed.startsWith('ul') || 
          trimmed.startsWith('button') || 
          trimmed.endsWith('{')
        ) {
          if (!trimmed.endsWith('/>') && !trimmed.includes('</')) {
            indent += 4;
          }
        }
        return formatted;
      });
      setCode(formattedLines.join('\n'));
      addToast('কোড বিন্যাস (Formatting) সুন্দরভাবে সমন্বয় করা হয়েছে!', 'success');
    } catch (e) {
      addToast('কোড ফরমেট ব্যর্থ হয়েছে।', 'error');
    }
  };

  // Trigger Code Templates
  const handleLoadTemplate = (templateCode: string, title: string) => {
    setCode(templateCode);
    addToast(`"${title}" টেমপ্লেটটি লোড করা হয়েছে!`, 'success');
  };

  // Call Express API endpoint securely connecting to server-side Gemini
  const handleSendMessage = async (customPrompt?: string | null) => {
    const promptToSend = (customPrompt || chatInput).trim();
    if (!promptToSend) return;

    // Append to local message stack
    const newHistory = [...aiHistory, { role: 'user', content: promptToSend }];
    setAiHistory(newHistory as any);
    if (!customPrompt) setChatInput('');
    setIsAiLoading(true);

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptToSend,
          currentCode: code,
          history: aiHistory.slice(-5) // Send last 5 chats as context
        })
      });

      const data = await response.json();
      if (response.ok) {
        setAiHistory(prev => [...prev, { role: 'assistant', content: data.text }]);
      } else {
        setAiHistory(prev => [
          ...prev, 
          { 
            role: 'assistant', 
            content: `দুঃখিত! এআই সংযোগ ব্যাহত হয়েছে। ভুল বিবরণ: ${data.error || 'Unknown Error'}. আপনার Settings > Secrets প্যানেলে কি GEMINI_API_KEY সেট করা আছে?` 
          }
        ]);
      }
    } catch (e: any) {
      console.error(e);
      setAiHistory(prev => [
        ...prev, 
        { 
          role: 'assistant', 
          content: 'কোড সাহায্য চাইতে গিয়ে কানেকশন ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন বা আপনার সেটিংস চেক করুন।' 
        }
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Apply code snippet recommended by the AI Coach directly to the master workspace
  const handleApplyAiCode = (suggestedCode: string) => {
    if (!suggestedCode) return;
    
    // Clean code formatting wrapper indicators if there are any
    let cleaned = suggestedCode;
    const match = suggestedCode.match(/```html\s*([\s\S]*?)\s*```/);
    if (match && match[1]) {
      cleaned = match[1];
    } else {
      const fallbackMatch = suggestedCode.match(/```(?:css|javascript|js)?\s*([\s\S]*?)\s*```/);
      if (fallbackMatch && fallbackMatch[1]) {
        cleaned = fallbackMatch[1];
      }
    }

    setCode(cleaned);
    updatePreview();
    addToast('এআই কোডটি কোড স্কুলের এডিটরে সফলভাবে সংযুক্ত করা হয়েছে!', 'success');
  };

  // Basic markdown extraction from text
  const renderMessageContent = (message: string) => {
    // Detect code block tags starting with ```
    const codeBlocks = message.match(/```(?:html|css|js|javascript)?\s*([\s\S]*?)\s*```/g);
    
    if (!codeBlocks) {
      return message.split('\n').map((line, k) => (
        <p key={k} className="leading-relaxed mb-1 prose prose-invert text-slate-300 antialiased">{line}</p>
      ));
    }

    // Parse blocks and split text parts
    const parsedElements = [];
    let remainingText = message;

    while (remainingText.length > 0) {
      const startIndex = remainingText.indexOf('```');
      if (startIndex === -1) {
        parsedElements.push(
          <div key={remainingText} className="whitespace-pre-line text-slate-300 prose prose-invert text-sm leading-relaxed antialiased">
            {remainingText}
          </div>
        );
        break;
      }

      // Add pre-code text
      const preCode = remainingText.substring(0, startIndex);
      if (preCode) {
        parsedElements.push(
          <div key={preCode} className="whitespace-pre-line text-slate-300 prose prose-invert text-sm leading-relaxed antialiased">
            {preCode}
          </div>
        );
      }

      // Extract raw code inside backticks
      const nextEndIndex = remainingText.indexOf('```', startIndex + 3);
      if (nextEndIndex === -1) {
        // Unclosed code block
        const unclosedCode = remainingText.substring(startIndex + 3);
        parsedElements.push(
          <pre key="unclosed" className="bg-slate-900 border border-slate-700/60 text-slate-200 p-3 rounded-lg overflow-x-auto text-xs font-mono my-2 select-all">
            {unclosedCode}
          </pre>
        );
        break;
      }

      // Found block
      const fullCodeBlock = remainingText.substring(startIndex, nextEndIndex + 3);
      // Clean up headers
      const matchedCode = fullCodeBlock.replace(/```(?:html|css|javascript|js)?/, '').replace(/```$/, '').trim();

      parsedElements.push(
        <div key={matchedCode} className="my-3 border border-indigo-500/20 rounded-xl overflow-hidden shadow-lg shadow-indigo-950/20">
          <div className="bg-slate-950 px-3 py-2 border-b border-indigo-500/10 flex justify-between items-center text-xs text-slate-400">
            <span className="font-mono text-indigo-400 flex items-center gap-1.5 font-bold">
              <Code2 className="w-3.5 h-3.5" /> CODE SNIPPET
            </span>
            <button 
              onClick={() => handleApplyAiCode(matchedCode)}
              className="text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 px-2.5 py-1 rounded-md transition font-semibold flex items-center gap-1 bg-indigo-500/5 cursor-pointer"
            >
              <CornerDownLeft className="w-3 h-3" /> এডিটরে বসান (Use Code)
            </button>
          </div>
          <pre className="bg-slate-900 overflow-x-auto p-4 text-xs font-mono text-teal-200 whitespace-pre scrollbar-thin scrollbar-thumb-slate-800">
            {matchedCode}
          </pre>
        </div>
      );

      remainingText = remainingText.substring(nextEndIndex + 3);
    }

    return parsedElements;
  };

  // Common quick prompt suggestions for the student
  const QUICK_PROMPTS = [
    { title: '🐞 কোড চেক', text: 'আমার এই কোডটিতে কোনো ভুল আছে কি? থাকলে সহজ ভাষায় বুঝিয়ে দিন।' },
    { title: '💅 স্টাইল সুন্দর করুন', text: 'কোড স্কুলের এই কোডটির রঙ এবং ব্যাকগ্রাউন্ড স্টাইল সিএসএস ব্যবহার করে আরও দৃষ্টিনন্দন ও আকর্ষণীয় করে দাও।' },
    { title: '🎓 আমাকে একটা ক্যুইজ ধরো', text: 'এইচটিএমএল (HTML) এর ট্যাগ সংক্রান্ত একটি ছোট ক্যুইজ বা প্রশ্ন জিজ্ঞাসা করো।' },
    { title: '🚀 কোড ব্যাখ্যা', text: 'এই এডিটরের চমৎকার কোডটি লাইনে লাইনে সহজ বাংলায় ব্যাখ্যা করে দাও।' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-teal-500/40">
      
      {/* Toast Alert stack overlay */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map(t => (
          <div 
            key={t.id} 
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border transition duration-300 animate-slide-in-right ${
              t.type === 'success' 
                ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-300' 
                : t.type === 'error'
                ? 'bg-rose-950/90 border-rose-500/30 text-rose-300'
                : 'bg-indigo-950/90 border-indigo-500/30 text-indigo-300'
            }`}
          >
            {t.type === 'success' ? <Check className="w-5 h-5 text-emerald-400 shrink-0" /> : <Sparkles className="w-5 h-5 text-indigo-400 shrink-0" />}
            <span className="text-sm font-medium">{t.text}</span>
          </div>
        ))}
      </div>

      {/* Main Premium header */}
      <header className="bg-slate-900 border-b border-slate-800/80 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 sticky top-0 z-40 backdrop-blur-md bg-opacity-95">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-teal-500 to-indigo-500 p-2.5 rounded-xl shadow-lg shadow-indigo-550/10 flex items-center justify-center">
            <Code2 className="w-6 h-6 text-slate-905 font-bold" />
          </div>
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-indigo-400">Interactive Playground</span>
            <h1 className="text-2xl font-black bg-gradient-to-r from-teal-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent flex items-center gap-1.5">
              Code School <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-700/50 text-slate-300 normal-case">বাংলা এডিশন</span>
            </h1>
          </div>
        </div>

        {/* Action presets and profile section */}
        <div className="flex flex-wrap items-center gap-3.5">
          {/* Preset templates selector popdown */}
          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-750 border border-slate-700/60 rounded-xl text-sm font-semibold transition cursor-pointer text-slate-300">
              <BookOpen className="w-4 h-4 text-sky-400" />
              <span>স্টার্টার কোড টেমপ্লেট</span>
              <ChevronsUpDown className="w-3.5 h-3.5 text-slate-500" />
            </button>
            <div className="absolute right-0 top-full mt-2 w-72 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 hidden group-hover:block hover:block z-50 animate-fade-in">
              <span className="block px-3 py-1.5 text-xs font-black tracking-wider text-slate-500 uppercase">পছন্দসই প্রজেক্ট বেছে নিন:</span>
              <div className="h-px bg-slate-800 my-1"></div>
              {CODE_TEMPLATES.map(tmpl => (
                <button
                  key={tmpl.id}
                  onClick={() => handleLoadTemplate(tmpl.code, tmpl.title)}
                  className="w-full text-left p-2.5 rounded-lg hover:bg-slate-800/80 transition flex flex-col gap-0.5 cursor-pointer"
                >
                  <span className="text-sm font-semibold text-sky-300">{tmpl.title}</span>
                  <span className="text-xs text-slate-400 line-clamp-1">{tmpl.description}</span>
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setShowHistoryPanel(true)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-750 border border-slate-700/60 rounded-xl text-sm font-semibold transition cursor-pointer text-slate-300"
          >
            <History className="w-4 h-4 text-teal-400" />
            <span>ইতিহাস (History)</span>
          </button>

          <button 
            onClick={() => {
              setSavedSlotName(`কোড স্লট - ${new Date().toLocaleDateString('bn-BD')}`);
              setShowSaveModal(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-bold rounded-xl text-sm transition cursor-pointer shadow-lg shadow-emerald-505/10"
          >
            <Save className="w-4 h-4" />
            <span>সংরক্ষণ (Save)</span>
          </button>

          {/* User Display profile widget */}
          <div className="h-9 w-px bg-slate-800 hidden sm:block"></div>
          <button 
            onClick={() => setIsUserModalOpen(true)}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-slate-800/50 border border-transparent hover:border-slate-800 transition text-left cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-sky-500 flex items-center justify-center font-bold text-slate-950 shadow-inner">
              {userName ? userName.charAt(0).toUpperCase() : '🤖'}
            </div>
            <div className="hidden md:block">
              <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">ব্যবহারকারী</span>
              <span className="block text-sm font-bold text-amber-300">{userName || 'গেস্ট শিক্ষার্থী'}</span>
            </div>
          </button>

          {/* AI Companion Toggle Trigger */}
          <button 
            onClick={() => setIsAiOpen(!isAiOpen)}
            className={`p-2.5 rounded-xl transition cursor-pointer ${
              isAiOpen 
                ? 'bg-indigo-500 text-slate-950 font-bold shadow-lg shadow-indigo-505/20' 
                : 'bg-slate-850 hover:bg-slate-800 text-indigo-400 border border-slate-700/50'
            }`}
            title="এআই সহকারী ওপেন করুন"
          >
            <Sparkles className="w-5 h-5 animate-pulse" />
          </button>
        </div>
      </header>

      {/* Main Core Editor Structure */}
      <main className="flex-1 flex flex-col lg:flex-row relative">
        <div className="flex-1 flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-800/80 overflow-hidden">
          
          {/* Left code block layout */}
          <div className="flex-1 flex flex-col bg-[#14161d] relative">
            
            {/* Editor tools control bar */}
            <div className="bg-[#1b1e2a] border-b border-slate-800/60 px-5 py-2.5 flex justify-between items-center text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 relative items-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500"></span>
                </span>
                <span className="font-mono tracking-wider font-semibold uppercase text-teal-400">interactive_editor.html</span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={handlePrettify}
                  className="px-2.5 py-1 hover:bg-slate-850 bg-slate-900 border border-slate-800 rounded-md transition text-slate-300 font-semibold cursor-pointer"
                  title="কোডের লাইন সুন্দর করে বিন্যস্ত করুন"
                >
                  কোড সুন্দর সাজান Formatting
                </button>
                <div className="h-4 w-px bg-slate-800 mx-1"></div>
                <span className="text-[10px] bg-slate-800/80 border border-slate-700/40 px-2 py-0.5 rounded font-mono">
                  UTF-8
                </span>
                <span className="text-[10px] bg-slate-800/80 border border-slate-700/40 px-2 py-0.5 rounded font-mono">
                  HTML5
                </span>
              </div>
            </div>

            {/* Premium Dual layer Custom Highlighter Editor Canvas */}
            <div className="flex-1 relative overflow-hidden h-[300px] md:h-auto select-text font-mono" id="editor-field-anchor">
              {/* Back Layer Syntax Highlighting Block render */}
              <pre 
                ref={highlighterRef}
                className="absolute top-0 left-0 w-full h-full p-5 whitespace-pre-wrap break-all select-none overflow-auto text-sm leading-relaxed text-[#abb2bf] pointer-events-none"
                dangerouslySetInnerHTML={{ 
                  __html: parseHighlightedHTML(code) 
                }}
              />
              {/* Front Layer Transparent Textarea input handler */}
              <textarea
                ref={textareaRef}
                value={code}
                onChange={handleCodeChange}
                onScroll={handleScroll}
                placeholder="এখানে আপনার HTML, CSS বা JS কোড লিখুন..."
                className="absolute top-0 left-0 w-full h-full p-5 whitespace-pre-wrap break-all overflow-auto text-sm leading-relaxed bg-transparent text-transparent caret-indigo-400 border-none outline-none resize-none font-mono focus:ring-0 focus:outline-none"
                style={{
                  lineHeight: 'inherit',
                  fontFamily: 'inherit',
                }}
              />
            </div>
            
            {/* Minimal aesthetic feedback helper */}
            <div className="bg-slate-900/60 border-t border-slate-850 px-5 py-2 text-xs text-slate-500 flex justify-between items-center font-mono select-none">
              <span>কোড পরিবর্তনের সাথে সাথে ডানে আউটপুট আপডেট হবে।</span>
              <span className="font-semibold text-slate-400">{code?.length || 0} অক্ষরের কোড</span>
            </div>
          </div>

          {/* Right Live output panel */}
          <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden relative">
            
            {/* Live preview section tab headers */}
            <div className="bg-slate-900 border-b border-slate-800 px-4 py-2.5 flex justify-between items-center bg-opacity-70">
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setPreviewTab('output')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition flex items-center gap-1.5 cursor-pointer ${
                    previewTab === 'output' 
                      ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-md' 
                      : 'text-slate-400 hover:text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>লাইভ ফলাফল (Live Output)</span>
                </button>
                <button 
                  onClick={() => setPreviewTab('console')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition flex items-center gap-1.5 relative cursor-pointer ${
                    previewTab === 'console' 
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-md' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>রানিং কনসোল (Console Log)</span>
                  {iframeLogs.length > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 px-1 rounded-full bg-rose-500 text-[9px] text-[#fff] font-bold items-center justify-center animate-bounce">
                      {iframeLogs.length}
                    </span>
                  )}
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={updatePreview}
                  className="p-1 px-2 hover:bg-slate-800 rounded text-slate-400 hover:text-slate-200 transition flex items-center gap-1 cursor-pointer"
                  title="কোড পুনরায় রান করুন"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-bold">পুনরায় লোড</span>
                </button>
              </div>
            </div>

            {/* Conditional Content Viewer */}
            <div className="flex-1 bg-slate-950 flex flex-col p-4 relative" id="preview-panel-anchor">
              {previewTab === 'output' ? (
                <div className="w-full h-full bg-[#fff] rounded-xl overflow-hidden shadow-2xl border border-slate-800 flex flex-col">
                  <iframe 
                    ref={iframeRef}
                    id="preview-frame"
                    title="Live Running Output Code School Playground"
                    className="w-full flex-grow border-none"
                    sandbox="allow-scripts allow-modals"
                  />
                </div>
              ) : (
                /* Dynamic Custom Console log interceptor board */
                <div className="w-full h-full bg-[#111] rounded-xl p-4 border border-slate-800/80 font-mono text-xs flex flex-col overflow-hidden">
                  <div className="flex justify-between items-center mb-3 text-slate-500 border-b border-slate-800 pb-2">
                    <span className="text-[10px] tracking-wider uppercase font-black">JavaScript Outputs & Alerts:</span>
                    <button 
                      onClick={() => setIframeLogs([])}
                      className="text-slate-400 hover:text-rose-400 transition hover:bg-rose-500/10 px-2 py-0.5 rounded cursor-pointer"
                    >
                      Clear Logs
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                    {iframeLogs.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-2 font-sans py-12">
                        <Terminal className="w-8 h-8 opacity-40 text-slate-400" />
                        <p className="text-center">কনসোলে দেখার কোনো তথ্য নেই।<br/>জাভাস্ক্রিপ্ট রান করলে বা ভুল থাকলে এখানে দেখতে পাবেন!</p>
                      </div>
                    ) : (
                      iframeLogs.map((log, i) => (
                        <div 
                          key={i} 
                          className={`p-2.5 rounded-lg border flex gap-3 text-left animate-fade-in ${
                            log.level === 'error' 
                              ? 'bg-rose-955/20 border-rose-500/20 text-rose-300' 
                              : log.level === 'warn'
                              ? 'bg-amber-955/20 border-amber-500/20 text-amber-300'
                              : 'bg-slate-900 border-slate-800 text-slate-300'
                          }`}
                        >
                          <span className="text-[10px] font-semibold text-slate-500 shrink-0">{log.time}</span>
                          <span className="font-semibold shrink-0 uppercase tracking-widest text-[10px]">
                            {log.level === 'error' ? '🔴 ERR' : log.level === 'warn' ? '🟡 WRN' : '🟢 LOG'}
                          </span>
                          <p className="whitespace-pre-wrap break-all flex-1 text-slate-200 tracking-wide leading-relaxed">
                            {log.text}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Learning quote/tips ticker */}
            <div className="bg-slate-905 px-5 py-3 border-t border-slate-850 flex items-center gap-3 select-none">
              <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 animate-bounce" />
              <p className="text-xs text-slate-400 line-clamp-1 italic">
                প্র্যাকটিস টিপ: প্রতিটা HTML কোডের শুরু এবং শেষে সঠিক ট্যাগ দিয়ে ক্লোজ করতে ভুলবেন না!
              </p>
            </div>
          </div>

        </div>

        {/* AI Coding Assistant Sidebar Section */}
        {isAiOpen && (
          <aside 
            className="w-full lg:w-[420px] bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col justify-between shrink-0 shadow-2xl relative z-10 transition duration-300 animate-slide-in-right"
            style={{ width: window.innerWidth > 1024 ? `${sidebarWidth}px` : undefined }}
          >
            {/* Sidebar width handle resizer (Desktop only) */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-1.5 bg-slate-800 hover:bg-sky-500 cursor-col-resize hidden lg:block select-none transition"
              onMouseDown={(e) => {
                e.preventDefault();
                const startWidth = sidebarWidth;
                const startX = e.clientX;
                const onMouseMove = (moveEvent: MouseEvent) => {
                  const dif = moveEvent.clientX - startX;
                  const target = startWidth - dif;
                  if (target > 350 && target < 800) {
                    setSidebarWidth(target);
                  }
                };
                const onMouseUp = () => {
                  document.removeEventListener('mousemove', onMouseMove);
                  document.removeEventListener('mouseup', onMouseUp);
                };
                document.addEventListener('mousemove', onMouseMove);
                document.addEventListener('mouseup', onMouseUp);
              }}
            />

            {/* Sidebar header banner */}
            <div className="p-4 border-b border-slate-800 bg-slate-900 bg-opacity-80 flex justify-between items-center sticky top-0 bg-slate-900">
              <div className="flex items-center gap-2">
                <div className="bg-indigo-550/15 p-1.5 rounded-lg border border-indigo-500/20">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-indigo-300 uppercase tracking-wider flex items-center gap-1">
                    AI Coding Assistant <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/25 px-1.5 py-0.5 rounded font-extrabold">LIVE</span>
                  </h3>
                  <span className="text-xs text-slate-400 text-[11px]">আপনার কোড স্কুল গাইড ও এআই কোটিং পার্টনার</span>
                </div>
              </div>
              <button 
                onClick={() => setIsAiOpen(false)}
                className="p-1 px-1.5 text-slate-400 hover:text-slate-200 transition bg-slate-800 rounded-lg hover:bg-slate-750 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* AI Assistant Core Chat lists */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[380px] lg:max-h-none scrollbar-thin scrollbar-thumb-slate-800">
              {aiHistory.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex flex-col gap-1 text-left ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black px-1.5">
                    {msg.role === 'user' ? (userName || 'GUEST') : 'COACH - AI'}
                  </span>
                  
                  <div 
                    className={`max-w-[88%] p-3.5 rounded-2xl text-sm border shadow-lg ${
                      msg.role === 'user' 
                        ? 'bg-indigo-600 border-indigo-550/50 text-[#fff] rounded-tr-none' 
                        : 'bg-slate-850 border-slate-800 text-slate-200 rounded-tl-none leading-relaxed'
                    }`}
                  >
                    {renderMessageContent(msg.content)}
                  </div>
                </div>
              ))}

              {isAiLoading && (
                <div className="flex flex-col gap-1 items-start">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black px-1.5 animate-pulse">COACH - AI</span>
                  <div className="bg-slate-850 p-4 rounded-2xl rounded-tl-none border border-slate-800 min-w-[200px] flex items-center gap-3">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                    </span>
                    <span className="text-xs text-slate-400 font-medium">কোড পর্যবেক্ষণ ও চিন্তা করছি...</span>
                  </div>
                </div>
              )}
            </div>

            {/* AI Assistant footer panels, containing quick challenge selector pills */}
            <div className="p-4 bg-slate-900 border-t border-slate-800/80 space-y-3.5 sticky bottom-0 z-10 bg-slate-900 shadow-2xl">
              {/* Quick Prompt Pills suggestions */}
              <div className="flex flex-wrap gap-2">
                {QUICK_PROMPTS.map((qp, j) => (
                  <button
                    key={j}
                    onClick={() => handleSendMessage(qp.text)}
                    disabled={isAiLoading}
                    className="text-[11px] font-bold px-2.5 py-1.5 bg-slate-800 hover:bg-indigo-900/40 hover:text-indigo-300 text-slate-300 border border-slate-750 hover:border-indigo-500/20 rounded-full transition text-left shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    {qp.title}
                  </button>
                ))}
              </div>

              {/* Chat Text Input and trigger */}
              <div className="flex gap-2 relative">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="কোড সম্পর্কিত সমস্যা বা প্রশ্ন এখানে লিখুন..."
                  className="flex-1 bg-slate-950/80 border border-slate-800 focus:border-indigo-500/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-550/35 placeholder-slate-500 text-slate-200"
                  disabled={isAiLoading}
                />
                <button 
                  onClick={() => handleSendMessage()}
                  disabled={isAiLoading || !chatInput.trim()}
                  className="p-3 bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-600 hover:to-sky-600 disabled:from-slate-800 disabled:to-slate-800 text-slate-950 font-bold rounded-xl transition cursor-pointer flex items-center justify-center shadow-lg shadow-indigo-505/10 disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-slate-950 font-extrabold" />
                </button>
              </div>
              <span className="block text-[10px] text-center text-slate-500">গাইড হিসেবে এআই আপনার কারেন্ট কোড পর্যবেক্ষণ করতে পারে।</span>
            </div>
          </aside>
        )}
      </main>

      {/* FOOTER METRICS AND STATUS */}
      <footer className="bg-slate-950 border-t border-slate-900 px-6 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 gap-4">
        <p className="flex items-center gap-2">
          <span>© 2026 Code School.</span>
          <span className="h-3.5 w-px bg-slate-800"></span>
          <span>ইন্টারেক্টিভ লার্নিং প্লেগ্রাউন্ড</span>
        </p>
        <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-500 animate-pulse animate-duration-1000" />
            <span>প্র্যাকটিস শুরু করুন</span>
          </span>
          <span className="h-3 w-px bg-slate-800"></span>
          <span>Powered by Gemini AI 3.5</span>
        </div>
      </footer>

      {/* --- MODAL WIDGETS --- */}

      {/* 1. Welcoming Username setup Modal */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"></div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl relative z-10 animate-scale-up text-center space-y-5">
            <div className="w-14 h-14 bg-gradient-to-tr from-sky-400 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-indigo-505/20">
              <User className="w-8 h-8 text-slate-950" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-slate-150">আপনার প্রোফাইল সেটআপ</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                কোড স্কুলে স্বাগতম! প্র্যাকটিস শুরু করার আগে অনুগ্রহ করে আপনার নামটি বাংলা অথবা ইংরেজিতে লিখুন:
              </p>
            </div>
            <div>
              <input 
                type="text" 
                placeholder="যেমন: আবির বা Guest Student"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    saveUserProfile((e.target as HTMLInputElement).value);
                  }
                }}
                className="w-full bg-slate-950 border border-slate-805 px-4 py-3 rounded-xl focus:outline-none focus:border-sky-500 text-sm text-center font-bold text-sky-305"
                id="setup-user-name-input"
              />
            </div>
            <div className="pt-2">
              <button 
                onClick={() => {
                  const val = (document.getElementById('setup-user-name-input') as HTMLInputElement)?.value;
                  saveUserProfile(val);
                }}
                className="w-full py-3 bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-black rounded-xl hover:from-sky-500 hover:to-indigo-600 transition tracking-wide text-xs cursor-pointer shadow-lg shadow-sky-505/10"
              >
                আউটপুট প্লেগ্রাউন্ড শুরু করুন
              </button>
            </div>
            <span className="block text-[10px] text-slate-500">যেকোনো সময় উপরে ক্লিক করে প্রোফাইল এডিট করতে পারবেন।</span>
          </div>
        </div>
      )}

      {/* 2. Custom Save Code modal form */}
      {showSaveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"></div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl relative z-10 animate-scale-up space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-1.5">
                <Save className="w-5 h-5 text-emerald-400" /> কোড সেভ করুন
              </h3>
              <button 
                onClick={() => setShowSaveModal(false)}
                className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-semibold block uppercase">কোড স্লট বা প্রজেক্টের নাম:</label>
              <input 
                type="text" 
                value={savedSlotName}
                onChange={(e) => setSavedSlotName(e.target.value)}
                placeholder="যেমন: মাই অ্যানিমেটেড বাটন"
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 px-4 py-3 rounded-xl focus:outline-none text-sm text-emerald-305 font-bold"
              />
            </div>
            <p className="text-[11px] text-slate-500 leading-normal">
              সেভকৃত স্লটটি আপনার ব্রাউজারের লোকাল স্টোরেজে থাকবে এবং যেকোনো সময় লোড করতে পারবেন (সর্বোচ্চ ১০টি)।
            </p>
            <div className="pt-2 flex gap-3">
              <button 
                onClick={() => setShowSaveModal(false)}
                className="flex-1 py-3 bg-slate-800 hover:bg-slate-750 text-slate-350 rounded-xl transition text-xs font-bold cursor-pointer"
              >
                বাতিল করুন
              </button>
              <button 
                onClick={handleSaveCode}
                className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black rounded-xl hover:from-emerald-600 hover:to-teal-605 transition tracking-wide text-xs cursor-pointer shadow-lg shadow-emerald-505/10"
              >
                নিশ্চিত করুন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Load/Edit History Panel Slide drawer */}
      {showHistoryPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-end p-4">
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setShowHistoryPanel(false)}
          ></div>
          <div className="bg-slate-900 border-l border-slate-800 h-full max-w-sm w-full shadow-2xl relative z-10 animate-slide-in-right p-5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                <h3 className="text-lg font-bold text-slate-100 flex items-center gap-1.5">
                  <History className="w-5 h-5 text-teal-400" /> সংরক্ষিত কোডসমূহ (Saves)
                </h3>
                <button 
                  onClick={() => setShowHistoryPanel(false)}
                  className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Saved Slots list render */}
              <div className="mt-4 space-y-3.5 overflow-y-auto max-h-[72vh] pr-1 scrollbar-thin scrollbar-thumb-slate-800">
                {(() => {
                  const historyKey = `codeSchool_history_${userName || 'Guest'}`;
                  let loadedHistory: { name: string; code: string; date: string }[] = [];
                  try {
                    const prev = localStorage.getItem(historyKey);
                    if (prev) loadedHistory = JSON.parse(prev);
                  } catch (e) {
                    console.error(e);
                  }

                  if (loadedHistory.length === 0) {
                    return (
                      <div className="text-center py-12 text-slate-500 space-y-3">
                        <History className="w-10 h-10 opacity-30 mx-auto" />
                        <p className="text-sm">কোনো সংরক্ষিত কোড স্লট পাওয়া যায়নি। প্রথমে ডানের সেভ বাটন দিয়ে সেভ করুন!</p>
                      </div>
                    );
                  }

                  return loadedHistory.map((item, index) => (
                    <div 
                      key={index}
                      className="p-3 bg-slate-950 border border-slate-850 hover:border-slate-750 rounded-xl transition space-y-2 flex flex-col justify-between"
                    >
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <span className="block text-xs text-slate-500 font-mono tracking-wider">{item.date}</span>
                          <span className="block text-sm font-bold text-sky-400">{item.name}</span>
                        </div>
                        <button 
                          onClick={() => {
                            if (confirm(`আপনি কি স্লট "${item.name}" ডিলিট করতে চান?`)) {
                              handleDeleteHistory(index);
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-400 transition bg-slate-900 border border-slate-800 hover:border-rose-500/20 rounded cursor-pointer"
                          title="মুছে ফেলুন"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleLoadHistory(item.code)}
                          className="w-full py-1.5 text-xs font-bold bg-slate-900 border border-slate-800 hover:bg-slate-850 hover:border-slate-700 hover:text-slate-205 py-1.5 px-3 rounded-lg flex items-center justify-center gap-1 cursor-pointer transition"
                        >
                          কোড লোড করুন <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ));
                })()}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-850">
              <span className="block text-[11px] text-slate-550 text-center">লোকাল স্লট লিমিট: ১০টি। পরবর্তীতে ওভাররাইট করা হবে।</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
