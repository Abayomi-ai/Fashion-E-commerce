import React, { useState, useEffect, useRef } from 'react';
import { FaRobot, FaTimes, FaPaperPlane, FaCommentDots } from 'react-icons/fa';

/**
 * ChatAssistant Component
 * A premium floating AI assistant widget for the ABDIDO store.
 * Provides automated responses to common customer queries with a high-end UI.
 */
const ChatAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Welcome to ABDIDO! I'm your virtual fashion assistant. How can I help you today?", sender: 'ai' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const suggestions = [
        { label: '🚚 Shipping', trigger: 'shipping' },
        { label: '🔄 Returns', trigger: 'return' },
        { label: '📏 Size Guide', trigger: 'size' },
        { label: '📍 Order Status', trigger: 'track' }
    ];

    // Auto-scroll to bottom of messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = (text = inputValue) => {
        const messageToSend = typeof text === 'string' ? text : inputValue;
        if (!messageToSend.trim()) return;

        const userMessage = { id: Date.now(), text: messageToSend, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        // Simulate AI thinking and responding
        setTimeout(() => {
            const aiResponse = getAIResponse(messageToSend.toLowerCase());
            setMessages(prev => [...prev, { id: Date.now() + 1, text: aiResponse, sender: 'ai' }]);
            setIsTyping(false);
        }, 800);
    };

    /**
     * getAIResponse
     * Smart FAQ logic to handle common keywords
     */
    const getAIResponse = (input) => {
        // Broaden matching for shipping
        if (input.includes('shipping') || input.includes('delivery') || input.includes('lagos') || input.includes('how long')) {
            return "At ABDIDO, we prioritize speed. Orders are typically delivered within 2 days across Lagos. For other regions, expect 3-5 business days.";
        }
        // Broaden matching for returns
        if (input.includes('return') || input.includes('exchange') || input.includes('refund') || input.includes('doesn\'t fit')) {
            return "We offer a 7-day hassle-free return and exchange policy. Items must be in their original, unworn condition. Your satisfaction is our priority.";
        }
        // Price/Value queries
        if (input.includes('price') || input.includes('cost') || input.includes('cheap') || input.includes('discount')) {
            return "We offer premium quality fashion at competitive prices. Keep an eye on our collections for exclusive seasonal offers!";
        }
        // Contact details
        if (input.includes('contact') || input.includes('help') || input.includes('talk') || input.includes('support') || input.includes('call')) {
            return "Our support team is ready to help! 📧 Email: Aladeabayomi07@gmail.com | 📞 Phone: 09044060640. We're based at 12 Imoru Street, Yaba, Lagos.";
        }
        // Size guide
        if (input.includes('size') || input.includes('fit') || input.includes('measurement')) {
            return "Our apparel follows international sizing standards. You can find a detailed size chart on every product page to ensure the perfect fit.";
        }
        // Tracking
        if (input.includes('track') || input.includes('where is') || input.includes('order status') || input.includes('my order')) {
            return "Tracking is easy! Just go to your Profile > My Orders. You'll find real-time status updates for every purchase.";
        }
        // Greetings
        if (input.includes('hello') || input.includes('hi ') || input.includes('hey') || input === 'hi') {
            return "Hello! I'm the ABDIDO Assistant. I can help with shipping info, size guides, returns, or tracking your order. What can I do for you?";
        }
        // Brand/Quality
        if (input.includes('quality') || input.includes('material') || input.includes('brand')) {
            return "ABDIDO stands for 'Quality, Style, and Sustainability.' We source the finest materials to ensure every piece feels as premium as it looks.";
        }

        return "I'm still learning! Would you like to check our FAQ, or should I direct you to our support team at Aladeabayomi07@gmail.com?";
    };

    return (
        <div className="fixed bottom-6 right-6 z-[999]">
            {/* Chat Bubble Launcher */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="w-14 h-14 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 group"
                >
                    <FaCommentDots className="text-white text-2xl group-hover:rotate-12 transition-transform" />
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                    </span>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="w-[350px] sm:w-[380px] h-[550px] bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 duration-500">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 flex items-center justify-between shadow-lg">
                        <div className="flex items-center gap-3 text-white">
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                <FaRobot className="text-xl" />
                            </div>
                            <div>
                                <h3 className="font-black text-sm tracking-widest uppercase">Abdido Assistant</h3>
                                <p className="text-[10px] text-white/70">Online & ready to help</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                            <FaTimes />
                        </button>
                    </div>

                    {/* Suggestions (Quick Actions) */}
                    <div className="px-6 py-4 flex gap-2 overflow-x-auto no-scrollbar border-b border-gray-100 bg-gray-50/30">
                        {suggestions.map((s) => (
                            <button
                                key={s.trigger}
                                onClick={() => handleSendMessage(s.trigger)}
                                className="whitespace-nowrap px-4 py-2 bg-white border border-gray-100 rounded-full text-xs font-bold text-indigo-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm"
                            >
                                {s.label}
                            </button>
                        ))}
                    </div>

                    {/* Messages Area */}
                    <div className="flex-grow overflow-y-auto p-6 space-y-4">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.sender === 'user'
                                        ? 'bg-indigo-600 text-white rounded-tr-none'
                                        : 'bg-gray-100 text-gray-800 rounded-tl-none'
                                        }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-tl-none flex gap-1">
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-75"></span>
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                        <div className="relative flex items-center">
                            <input
                                type="text"
                                placeholder="Ask me anything..."
                                className="w-full bg-white border border-gray-200 rounded-full px-5 py-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                            />
                            <button
                                onClick={() => handleSendMessage()}
                                className="absolute right-2 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 transition-colors shadow-lg"
                            >
                                <FaPaperPlane className="text-xs" />
                            </button>
                        </div>
                        <p className="text-[9px] text-gray-400 mt-2 text-center uppercase tracking-widest font-bold">
                            Powered by Abdido Fashion AI
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChatAssistant;
