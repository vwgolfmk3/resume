import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ChatMessage from './ChatMessage';
import resumeData from '../../data/resume.json';

interface Message {
    id: string;
    text: string;
    isUser: boolean;
}

const INITIAL_MESSAGE = {
    id: 'welcome',
    text: "Result: Hi there! I'm Brian's AI assistant. I can tell you about his experience, skills, or projects. What would you like to know?",
    isUser: false,
};

const SUGGESTED_QUESTIONS = [
    "Tell me about your experience",
    "What are your technical skills?",
    "How can I contact you?",
    "Show me your education"
];

const ChatInterface: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const generateResponse = (query: string): string => {
        const lowerQuery = query.toLowerCase();

        if (lowerQuery.includes('experience') || lowerQuery.includes('work') || lowerQuery.includes('job')) {
            return `Brian has over ${new Date().getFullYear() - 2020} years of experience. Currently, he is a ${resumeData.work[0].position} at ${resumeData.work[0].company}. Previously, he worked at ${resumeData.work[1].company}.`;
        }
        if (lowerQuery.includes('skill') || lowerQuery.includes('stack') || lowerQuery.includes('tech')) {
            const allSkills = resumeData.skills.flatMap(s => s.keywords).join(', ');
            return `Brian is proficient in: ${allSkills}.`;
        }
        if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('reach')) {
            return `You can reach Brian at ${resumeData.basics.email} or connect via LinkedIn at ${resumeData.basics.profiles[0]?.url}.`;
        }
        if (lowerQuery.includes('education') || lowerQuery.includes('study') || lowerQuery.includes('university')) {
            const edu = resumeData.education[0];
            return `Brian studied ${edu.area} at ${edu.institution}.`;
        }

        return "I focused on Brian's professional background. Try asking about his experience, skills, or education!";
    };

    const handleSend = async (text: string) => {
        if (!text.trim()) return;

        const userMsg: Message = { id: Date.now().toString(), text, isUser: true };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate AI delay
        setTimeout(() => {
            const responseText = generateResponse(text);
            const aiMsg: Message = { id: (Date.now() + 1).toString(), text: responseText, isUser: false };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1200);
    };

    return (
        <div className="flex flex-col h-[600px] w-full max-w-2xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
            {/* Header */}
            <div className="p-4 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
                    <Sparkles className="text-white w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">AI Assistant</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Online
                    </p>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950/50">
                <AnimatePresence>
                    {messages.map((msg) => (
                        <ChatMessage key={msg.id} message={msg.text} isUser={msg.isUser} />
                    ))}
                </AnimatePresence>

                {isTyping && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-2 text-gray-400 text-sm ml-4"
                    >
                        <Sparkles size={14} className="animate-spin" />
                        Thinking...
                    </motion.div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions (only if few messages) */}
            {messages.length < 3 && (
                <div className="px-4 py-2 flex flex-wrap gap-2">
                    {SUGGESTED_QUESTIONS.map((q, i) => (
                        <button
                            key={i}
                            onClick={() => handleSend(q)}
                            className="text-xs px-3 py-1.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full transition-colors border border-transparent hover:border-gray-300 dark:hover:border-gray-600"
                        >
                            {q}
                        </button>
                    ))}
                </div>
            )}

            {/* Input */}
            <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                <div className="relative flex items-center">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                        placeholder="Ask anything about Brian..."
                        className="w-full pl-4 pr-12 py-3 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all border border-transparent focus:border-purple-500"
                    />
                    <button
                        onClick={() => handleSend(input)}
                        disabled={!input.trim() || isTyping}
                        className="absolute right-2 p-1.5 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:hover:bg-purple-600 text-white rounded-lg transition-colors shadow-lg shadow-purple-500/30"
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatInterface;
