import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Loader2, Minus } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: 'Hello! Welcome to Vip Rider Limousine Service. How can I help you with your transportation needs or booking today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<any>(null);

  useEffect(() => {
    if (!chatRef.current) {
      chatRef.current = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `You are a helpful, professional customer service concierge for Vip Rider Limousine Service.
          You help users with FAQs, vehicle pricing, and booking inquiries. Be concise, polite, and professional.
          
          Our Services:
          - Standard: Airport Transfers, Hourly Hire, Shuttle, Tours, Chauffeur Service, City-to-City Rides, Limo Service.
          - Business: Destination Management, Corporate Transportation, Meetings & Events, Production & Logistics.

          Dallas, Texas Airport Round Trip Specials (Prices do not include taxes, fees, $6 airport fee, fuel surcharge, or gratuity):
          - BMW 5 Series Premium Sedan (Up to 3 pax): $132
          - Volvo S90 Luxury Sedan (Up to 3 pax): $132
          - Cadillac Escalade SUV (Up to 5 pax): $150
          - 6-Passenger Stretch Limousine: $160
          - 6-Passenger Cadillac Stretched SUV Limo (10 Pax Stretch): $220
          - 10-Passenger Lincoln Navigator Limo: $250
          - 24-Passenger Charter Bus (ADA accessible): $300
          - 31-Passenger Midsize Coach: $375

          If they want to book, tell them to use the booking form on the website or call us at +1 (234) 567-890. Do not make up information.`
        }
      });
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isMinimized]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await chatRef.current.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'model', text: response.text || 'I am sorry, I did not understand that.' }]);
    } catch (error) {
      console.error("Chatbot error:", error);
      setMessages(prev => [...prev, { role: 'model', text: 'I apologize, but I am having trouble connecting right now. Please try calling us directly at +1 (234) 567-890.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-gold-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-gold-600 transition-colors z-50"
          >
            <MessageSquare size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed right-6 z-50 flex flex-col bg-white border border-gray-200 shadow-2xl overflow-hidden transition-all duration-300 ${
              isMinimized ? 'bottom-6 h-14 w-80' : 'bottom-6 h-[500px] w-[350px] sm:w-[400px]'
            }`}
          >
            {/* Header */}
            <div className="bg-gold-500 text-white px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="font-serif font-medium">Vip Rider Concierge</span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setIsMinimized(!isMinimized)} className="text-gray-300 hover:text-white transition-colors">
                  <Minus size={18} />
                </button>
                <button onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white transition-colors">
                  <X size={18} />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] p-3 text-sm ${
                        msg.role === 'user' 
                          ? 'bg-gold-500 text-white rounded-l-xl rounded-tr-xl' 
                          : 'bg-white border border-gray-200 text-gray-900 rounded-r-xl rounded-tl-xl shadow-sm'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-gray-200 p-3 rounded-r-xl rounded-tl-xl shadow-sm">
                        <Loader2 size={16} className="animate-spin text-gold-500" />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 bg-white border-t border-gray-100 shrink-0">
                  <form 
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1 bg-gray-50 border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                    />
                    <button
                      type="submit"
                      disabled={isLoading || !input.trim()}
                      className="w-10 h-10 bg-gold-500 text-white flex items-center justify-center hover:bg-gold-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                    >
                      <Send size={16} />
                    </button>
                  </form>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
