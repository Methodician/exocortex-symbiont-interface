"use client";

import React, { useState } from 'react';
import { ThreadMessage } from '@/models/Artifact';
import { MessageBubble } from './MessageBubble';
import { Send } from 'lucide-react';

export const ChatInterface = () => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<ThreadMessage[]>([
        { id: '1', role: 'system', content: 'Exocortex initialized. The Ground is firm.', timestamp: Date.now() },
        { id: '2', role: 'assistant', content: 'I am ready. What shall we co-create today?', timestamp: Date.now() + 1000 },
    ]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newMessage: ThreadMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: Date.now(),
        };

        setMessages(prev => [...prev, newMessage]);
        setInput('');

        // Mock response for now
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: 'I have logged that artifact effectively.',
                timestamp: Date.now(),
            }]);
        }, 1000);
    };

    return (
        <div className="flex flex-col h-full w-full max-w-4xl mx-auto">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col scrollbar-thin">
                {messages.map(msg => (
                    <MessageBubble key={msg.id} message={msg} />
                ))}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/5 bg-black/20 backdrop-blur-xl">
                <form onSubmit={handleSend} className="relative flex items-center">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your thought..."
                        className="w-full bg-zinc-900/50 border border-white/10 rounded-full px-6 py-4 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all"
                    />
                    <button
                        type="submit"
                        className="absolute right-2 p-2 bg-indigo-600 rounded-full hover:bg-indigo-500 transition-colors text-white disabled:opacity-50"
                        disabled={!input.trim()}
                    >
                        <Send size={18} />
                    </button>
                </form>
            </div>
        </div>
    );
};
