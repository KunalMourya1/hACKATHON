'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LucideMessageCircle, LucideX, LucideSend, LucideLoader2, LucideSparkles, LucideTrash2 } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import type { ChatMessage } from '@/lib/types';

function renderMarkdown(text: string) {
  // Simple markdown renderer
  let html = text
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/^\| (.+)/gm, (match) => {
      const cells = match.split('|').filter(Boolean).map(c => c.trim());
      return '<tr>' + cells.map(c => `<td>${c}</td>`).join('') + '</tr>';
    })
    .replace(/^- (.*$)/gm, '<li>$1</li>')
    .replace(/^(\d+)\. (.*$)/gm, '<li>$2</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>');

  // Wrap in paragraph
  if (!html.startsWith('<')) html = '<p>' + html + '</p>';

  return html;
}

export function ChatPanel() {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    chatOpen, setChatOpen, chatMessages, addChatMessage,
    chatIdeaContext, setChatIdeaContext, clearChat
  } = useAppStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  useEffect(() => {
    if (chatOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [chatOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
      ideaContext: chatIdeaContext?.id,
    };

    addChatMessage(userMsg);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.content,
          ideaContext: chatIdeaContext,
          history: chatMessages.slice(-10),
        }),
      });

      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response || 'Sorry, I could not process that request.',
        timestamp: new Date().toISOString(),
      };

      addChatMessage(assistantMsg);
    } catch {
      addChatMessage({
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Connection error. Please try again.',
        timestamp: new Date().toISOString(),
      });
    }

    setIsLoading(false);
  };

  const quickPrompts = chatIdeaContext
    ? ['Give me MVP steps', 'What tech stack?', 'How to monetize?', 'Analyze competition']
    : ['What\'s trending?', 'How can you help?', 'Best startup ideas?'];

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!chatOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setChatOpen(true)}
            className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[60] w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/25 pulse-glow btn-press"
            id="chat-toggle"
          >
            <LucideMessageCircle className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {chatOpen && (
          <>
            {/* Backdrop on mobile */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-[59] md:hidden"
              onClick={() => setChatOpen(false)}
            />

            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-full md:w-[420px] z-[60] flex flex-col bg-[#0a0a0f] border-l border-white/[0.06]"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <LucideSparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">AI Assistant</h3>
                    <p className="text-[11px] text-gray-500">
                      {chatIdeaContext ? `Discussing: ${chatIdeaContext.title}` : 'Ask anything about startups'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {chatMessages.length > 0 && (
                    <button
                      onClick={() => { clearChat(); }}
                      className="p-2 rounded-lg hover:bg-white/5 text-gray-500 hover:text-gray-300 transition-colors"
                      title="Clear chat"
                    >
                      <LucideTrash2 className="w-4 h-4" />
                    </button>
                  )}
                  {chatIdeaContext && (
                    <button
                      onClick={() => setChatIdeaContext(null)}
                      className="px-2 py-1 text-[10px] font-mono rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors"
                    >
                      Clear context
                    </button>
                  )}
                  <button
                    onClick={() => setChatOpen(false)}
                    className="p-2 rounded-lg hover:bg-white/5 text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    <LucideX className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                {chatMessages.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-full text-center px-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
                      <LucideSparkles className="w-7 h-7 text-indigo-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">AI Startup Advisor</h3>
                    <p className="text-sm text-gray-500 mb-6 max-w-[280px]">
                      Ask me about ideas, tech stacks, MVPs, monetization, or market trends.
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {quickPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          onClick={() => { setInput(prompt); }}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-400 bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:text-gray-300 transition-all"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {chatMessages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-indigo-500/20 text-indigo-100 border border-indigo-500/20 rounded-br-sm'
                          : 'bg-white/[0.03] text-gray-300 border border-white/[0.06] rounded-bl-sm'
                      }`}
                    >
                      {msg.role === 'assistant' ? (
                        <div
                          className="chat-markdown"
                          dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
                        />
                      ) : (
                        msg.content
                      )}
                    </div>
                  </motion.div>
                ))}

                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2 text-gray-500 text-sm"
                  >
                    <LucideLoader2 className="w-4 h-4 animate-spin text-indigo-400" />
                    <span>Thinking...</span>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick prompts when there are messages */}
              {chatMessages.length > 0 && (
                <div className="px-5 py-2 flex gap-2 overflow-x-auto border-t border-white/[0.04]">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => setInput(prompt)}
                      className="flex-shrink-0 px-2.5 py-1 rounded-md text-[11px] font-medium text-gray-500 bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] hover:text-gray-400 transition-all"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="px-5 py-4 border-t border-white/[0.06]">
                <div className="flex items-center gap-2 bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2 focus-within:border-indigo-500/30 transition-colors">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about ideas, MVPs, tech stacks..."
                    className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                    disabled={isLoading}
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="p-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed btn-press"
                  >
                    <LucideSend className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
