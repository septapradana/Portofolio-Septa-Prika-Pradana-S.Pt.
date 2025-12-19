
import React, { useState, useRef, useEffect } from 'react';
import { askConsultantStream } from '../services/geminiService';

const AIConsultant: React.FC = () => {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([
    { role: 'ai', content: "Hello! I'm Septa's AI Assistant. Ask me about his field experience in poultry, dairy, or GMP standards." }
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsStreaming(true);

    // Add empty AI message to stream into
    setMessages(prev => [...prev, { role: 'ai', content: '' }]);

    let fullResponse = '';
    try {
      const stream = askConsultantStream(userMsg);
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].content = fullResponse;
          return newMessages;
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <section id="ai-assistant" className="py-24 bg-stone-100">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 text-left">
            <h3 className="text-4xl font-bold text-green-900 mb-6 tracking-tight">Recruiter <br/><span className="text-green-600">Assistant</span></h3>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Skip the manual CV screening. Ask my AI twin about my specific experiences with 
              <strong> Broiler Breeders</strong>, <strong>Artificial Insemination</strong>, or <strong>Hatchery Sanitation</strong>.
            </p>
            <div className="flex gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className={`w-10 h-10 rounded-full border-2 border-white bg-green-${i+4}00 flex items-center justify-center text-xs font-bold text-white shadow-sm`}>
                    {i === 3 ? 'SP' : 'AI'}
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 flex items-center">Ask about skills, work history, or tech specs.</p>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[500px] border border-gray-100 relative">
              <div className="bg-green-800 p-5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center text-white font-mono text-sm">
                  AI
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm leading-tight">Career Consultant</h4>
                  <p className="text-green-300 text-[10px] uppercase tracking-widest font-bold">Active Assistant</p>
                </div>
              </div>

              <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-stone-50/50">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl px-5 py-3 shadow-sm text-sm ${
                      msg.role === 'user' 
                        ? 'bg-green-700 text-white rounded-tr-none' 
                        : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none leading-relaxed'
                    }`}>
                      {msg.content || (isStreaming && i === messages.length - 1 ? '...' : '')}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-100 bg-white">
                <div className="flex gap-2 p-1 bg-stone-100 rounded-2xl">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="E.g. Tell me about his poultry internship"
                    className="flex-1 bg-transparent border-none px-4 py-2 focus:ring-0 text-sm outline-none"
                  />
                  <button
                    onClick={handleSend}
                    disabled={isStreaming}
                    className="bg-green-600 hover:bg-green-700 text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-md transition-all active:scale-90 disabled:opacity-50"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIConsultant;
