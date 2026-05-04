import { useState, useEffect } from 'react';
import { flashcards } from './data/flashcards';
import Flashcard from './components/Flashcard';
import localforage from 'localforage';

function App() {
  const [selectedLang, setSelectedLang] = useState<'zh-TW' | 'en-US'>('zh-TW');
  const [interactionLog, setInteractionLog] = useState<Array<{label: string; timestamp: number}>>([]);
  const [showLog, setShowLog] = useState(false);
  const [breakTime, setBreakTime] = useState(false); // true when break reminder should show
  const [timer, setTimer] = useState<number>(0); // seconds elapsed

  // Load persisted settings on mount
  useEffect(() => {
    const loadSettings = async () => {
      const lang = await localforage.getItem<'zh-TW' | 'en-US'>('selectedLang');
      if (lang) setSelectedLang(lang);
      const log = await localforage.getItem<Array<{label: string; timestamp: number}>>('interactionLog');
      if (log) setInteractionLog(log);
    };
    loadSettings();
  }, []);

  // Save settings whenever they change
  useEffect(() => {
    localforage.setItem('selectedLang', selectedLang);
    localforage.setItem('interactionLog', interactionLog);
  }, [selectedLang, interactionLog]);

  // Usage timer: increment every second
  useEffect(() => {
    if (breakTime) return; // pause timer when break is shown
    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [breakTime]);

  // Check if time exceeded limit (5 minutes = 300 seconds)
  useEffect(() => {
    if (timer >= 300 && !breakTime) {
      setBreakTime(true);
    }
  }, [timer, breakTime]);

  const handleCardClick = (label: string) => {
    setInteractionLog(prev => [...prev, {label, timestamp: Date.now()}]);
  };

  // Filter flashcards by selected language
  const cards = flashcards.filter(card => card.lang === selectedLang);

  const handleBreakDismiss = () => {
    setBreakTime(false);
    setTimer(0); // reset timer after break
  };

  return (
    <>
      <header className="bg-white shadow-md p-4">
        <h1 className="text-2xl font-bold text-center">寶寶語言學習</h1>
        <div className="flex justify-center space-x-4 mt-2">
          <button
            onClick={() => setSelectedLang('zh-TW')}
            className={`${selectedLang === 'zh-TW' ? 'bg-blue-500 text-white' : 'bg-gray-300'} px-4 py-2 rounded`}
          >
            中文
          </button>
          <button
            onClick={() => setSelectedLang('en-US')}
            className={`${selectedLang === 'en-US' ? 'bg-blue-500 text-white' : 'bg-gray-300'} px-4 py-2 rounded`}
          >
            English
          </button>
        </div>
      </header>

      <main className="p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {cards.map((card, index) => (
            <Flashcard
              key={index}
              label={card.label}
              imageSrc={card.imageSrc}
              audioText={card.audioText}
              lang={card.lang}
              onClick={handleCardClick}
            />
          ))}
        </div>
      </main>

      {/* Simple log display for parents (collapsible) */}
      <div className="fixed bottom-4 right-4 bg-white shadow-md rounded p-4 max-w-xs">
        <button onClick={() => setShowLog(!showLog)} className="mb-2 text-sm">
          {showLog ? '隱藏紀錄' : '顯示互動紀錄'}
        </button>
        {showLog && (
          <div className="text-xs space-y-2">
            <h3 className="font-bold">互動紀錄</h3>
            {interactionLog.map((log, i) => (
              <div key={i} className="flex justify-between">
                <span>{log.label}</span>
                <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
              </div>
            ))}
            <button onClick={() => setInteractionLog([])} className="mt-2 text-blue-500 underline">
              清除紀錄
            </button>
          </div>
        )}
      </div>

      {/* Break reminder modal */}
      {breakTime && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 text-center max-w-md">
            <h2 className="text-2xl font-bold mb-4">時間到啦！</h2>
            <p className="mb-6">
              已使用 {Math.floor(timer / 60)} 分 {timer % 60} 秒，建議寶寶休息一下，讓眼睛和腦袋放鬆。
            </p>
            <button
              onClick={handleBreakDismiss}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
            >
              我知道了，休息一下
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;