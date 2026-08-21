'use client';

import React, { useState, useEffect, useRef } from 'react';
import { textModel } from '../lib/firebase/ai';
import { useAuth } from '../lib/firebase/auth';

export default function ChatModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    const { user } = useAuth();
    const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
        { role: 'model', text: 'Namaste! I am SAHAY AI. How can I assist you with government schemes today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Initialize chat session on mount
    const chatSessionRef = useRef<any>(null);

    useEffect(() => {
        if (!chatSessionRef.current) {
            chatSessionRef.current = textModel.startChat({
                history: [
                    {
                        role: "user",
                        parts: [{ text: "I am an Indian citizen looking for government schemes." }],
                    },
                    {
                        role: "model",
                        parts: [{ text: "Namaste! I am SAHAY AI. How can I assist you with government schemes today?" }],
                    },
                ],
            });
        }
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    if (!isOpen) return null;

    const sendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || !chatSessionRef.current) return;

        const userMessage = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
        setIsTyping(true);

        try {
            // Add context if user is signed in
            const contextPrefix = user ? `[Context: My name is ${user.displayName}.] ` : '';
            const result = await chatSessionRef.current.sendMessage(contextPrefix + userMessage);
            const responseText = result.response.text();
            setMessages(prev => [...prev, { role: 'model', text: responseText }]);
        } catch (error) {
            console.error("Chat Error:", error);
            setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I am having trouble connecting right now. Please try again later.' }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-md p-4 md:p-0">
            <div className="glass-panel w-full max-w-2xl rounded-[2rem] shadow-2xl flex flex-col h-[80vh] md:h-[600px] overflow-hidden animate-in fade-in zoom-in-95 duration-300">

                {/* Header */}
                <div className="bg-gradient-to-r from-primary to-info-sky text-on-primary p-5 flex items-center justify-between border-b border-white/20">
                    <div className="flex items-center gap-4">
                        <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm shadow-inner">
                            <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
                        </div>
                        <div>
                            <h2 className="font-title-lg text-title-lg font-bold">SAHAY AI Assistant</h2>
                            <p className="font-label-sm text-label-sm opacity-90">Powered by Google Gemini</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur-sm">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-surface">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] rounded-2xl p-4 ${msg.role === 'user'
                                    ? 'bg-primary-container text-on-primary-container rounded-tr-sm'
                                    : 'bg-surface-container-high text-on-surface rounded-tl-sm border border-outline-variant'
                                }`}>
                                {msg.role === 'model' && (
                                    <div className="flex items-center gap-2 mb-1 opacity-70">
                                        <span className="material-symbols-outlined text-[16px]">smart_toy</span>
                                        <span className="font-label-sm text-label-sm font-bold">SAHAY AI</span>
                                    </div>
                                )}
                                <p className="font-body-md text-body-md whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="bg-surface-container-high text-on-surface rounded-2xl rounded-tl-sm p-4 border border-outline-variant flex gap-1">
                                <div className="w-2 h-2 bg-outline rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-outline rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                <div className="w-2 h-2 bg-outline rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={sendMessage} className="p-4 bg-surface-container-lowest border-t border-outline-variant flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about schemes, eligibility, or application process..."
                        className="flex-1 bg-surface-container rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all border border-transparent focus:border-primary text-body-md font-body-md text-on-surface"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isTyping}
                        className="bg-primary text-on-primary p-3 rounded-xl disabled:opacity-50 transition-all hover:bg-primary/90 active:scale-95 flex items-center justify-center"
                    >
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
                    </button>
                </form>
            </div>
        </div>
    );
}