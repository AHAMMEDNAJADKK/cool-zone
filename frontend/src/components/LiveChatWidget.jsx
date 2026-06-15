import { useState, useEffect, useRef } from 'react';
import { useStore } from '../store/store';
import { translations } from '../store/translations';
import { MessageCircle, X, Send, Minus, RefreshCw, Download, Star } from 'lucide-react';

export default function LiveChatWidget() {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);
  
  const language = useStore((state) => state.language);
  const chatOpen = useStore((state) => state.chatOpen);
  const setChatOpen = useStore((state) => state.setChatOpen);
  const chatMessages = useStore((state) => state.chatMessages);
  const addChatMessage = useStore((state) => state.addChatMessage);
  const isEscalated = useStore((state) => state.isEscalated);
  const setEscalated = useStore((state) => state.setEscalated);
  const isAgentTyping = useStore((state) => state.isAgentTyping);
  const setAgentTyping = useStore((state) => state.setAgentTyping);
  const agentInfo = useStore((state) => state.agentInfo);
  const initializeChat = useStore((state) => state.initializeChat);
  const resetChat = useStore((state) => state.resetChat);
  const navigateTo = useStore((state) => state.navigateTo);

  const t = translations[language];

  useEffect(() => {
    initializeChat();
  }, [initializeChat]);

  useEffect(() => {
    if (chatOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, chatOpen, isAgentTyping]);

  const handleLinkClick = (href, e) => {
    e.preventDefault();
    setChatOpen(false);
    navigateTo(href);
  };

  const handleQuickReply = (option, text) => {
    addChatMessage({ sender: 'user', text });
    
    setTimeout(() => {
      let replyText = '';
      if (option === 'book') {
        replyText = 'You can book an appointment in 3 easy ways:\n1. Call: +91 8139091615\n2. WhatsApp: +91 8139091615\n3. Website: Click "Book Appointment Now" in the header to use our 8-step form.';
      } else if (option === 'hours') {
        replyText = 'We are available 24/7!\n- Regular Service Slots: 9 AM - 9 PM\n- Emergency Service: Available 24 hours a day, 365 days a year.';
      } else if (option === 'pricing') {
        replyText = 'Our service plans are:\n- Basic: ₹499/service call\n- Standard: ₹799/month (Includes priority support)\n- Premium: ₹1299/month (Includes 24/7 Emergency)\nGo to our Packages page for a full comparison.';
      } else if (option === 'track') {
        replyText = 'Yes! Once your appointment is confirmed, you will receive a tracking ID. Go to the Track page to view your technician moving live on the map.';
      } else if (option === 'cancel') {
        replyText = 'You can cancel any booking free of charge up to 4 hours before your slot. After that, a 50% call-out fee may apply. To cancel, please message our live support.';
      }
      
      addChatMessage({ sender: 'bot', text: replyText });
    }, 600);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText;
    addChatMessage({ sender: 'user', text: userText });
    setInputText('');

    if (isEscalated) {
      setAgentTyping(true);
      setTimeout(() => {
        setAgentTyping(false);
        const agentReplies = [
          "Let me look up your appointment details.",
          "Sure, I can help you with that. Could you please provide your phone number?",
          "Alright, I am checking technician availability in Malappuram for you.",
          "Perfect. Let me verify the warranty eligibility on your replaced parts.",
          "I have noted your issue. We can assign Muhammed Shafi to visit your home today. Does that work?"
        ];
        const randomReply = agentReplies[Math.floor(Math.random() * agentReplies.length)];
        addChatMessage({
          sender: 'agent',
          text: `[${agentInfo.name}]: ${randomReply}`
        });
      }, 1500);
    } else {
      const txt = userText.toLowerCase();
      setTimeout(() => {
        if (txt.includes('price') || txt.includes('charge') || txt.includes('cost')) {
          addChatMessage({ sender: 'bot', text: 'Our service rates start at ₹499. Would you like to check our detailed package plans?' });
        } else if (txt.includes('book') || txt.includes('appoint') || txt.includes('schedule')) {
          addChatMessage({ sender: 'bot', text: 'You can use the Book page on our header, or I can connect you to a live support agent. Type "agent" or click below to connect.' });
        } else if (txt.includes('track') || txt.includes('map') || txt.includes('technician')) {
          addChatMessage({ sender: 'bot', text: 'Please enter your Confirmation ID on our Track page to see your technician\'s live location.' });
        } else if (txt.includes('agent') || txt.includes('human') || txt.includes('help') || txt.includes('talk')) {
          escalateToAgent();
        } else {
          addChatMessage({
            sender: 'bot',
            text: 'I\'m a helper bot. If you need complex support, you can connect with a live customer agent. Would you like me to transfer you?',
            showEscalate: true
          });
        }
      }, 700);
    }
  };

  const escalateToAgent = () => {
    addChatMessage({ sender: 'bot', text: 'Connecting you with our support desk in Malappuram...' });
    setAgentTyping(true);
    
    setTimeout(() => {
      setAgentTyping(false);
      const agent = {
        name: 'Faisal Rahman',
        role: 'Senior Coordinator',
        rating: '4.9'
      };
      setEscalated(true, agent);
      addChatMessage({
        sender: 'agent',
        text: `[System]: Agent Faisal Rahman has joined the conversation.`
      });
      addChatMessage({
        sender: 'agent',
        text: `Hello! I am Faisal Rahman. I see you need assistance. How can I help you today?`
      });
    }, 2000);
  };

  const downloadTranscript = () => {
    const formatted = chatMessages
      .map(m => `[${new Date(m.time).toLocaleTimeString()}] ${m.sender === 'user' ? 'Customer' : m.sender === 'agent' ? 'Agent' : 'Bot'}: ${m.text}`)
      .join('\n');
    
    const blob = new Blob([formatted], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `coolzone-chat-${useStore.getState().chatSessionId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  if (!chatOpen) {
    return (
      <button
        onClick={() => setChatOpen(true)}
        className="fixed bottom-6 right-6 bg-primary-green hover:bg-primary-green/90 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 z-50 flex items-center justify-center cursor-pointer"
        title="Live Chat Support"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-white animate-bounce">
          1
        </span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 max-w-[90vw] h-[500px] bg-white rounded-2xl shadow-2xl border border-light-gray flex flex-col z-50 overflow-hidden transition-all duration-300">
      {/* Header */}
      <div className="bg-[#2C3E50] text-white p-4 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <span className="w-10 h-10 bg-primary-green text-white rounded-full flex items-center justify-center font-bold font-poppins">
              CZ
            </span>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-[#2C3E50] rounded-full"></span>
          </div>
          <div>
            <h4 className="font-poppins font-bold text-sm leading-tight">Cool Zone Support</h4>
            <span className="text-[10px] text-green-300 font-semibold tracking-wide uppercase">
              {isEscalated ? 'Live Coordinator' : 'Online Bot'}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={downloadTranscript}
            className="p-1 text-gray-300 hover:text-white hover:bg-gray-700 rounded transition-colors cursor-pointer"
            title="Download Transcript"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={resetChat}
            className="p-1 text-gray-300 hover:text-white hover:bg-gray-700 rounded transition-colors cursor-pointer"
            title="Reset Chat"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setChatOpen(false)}
            className="p-1 text-gray-300 hover:text-white hover:bg-gray-700 rounded transition-colors cursor-pointer"
            title="Minimize"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Agent details panel if escalated */}
      {isEscalated && agentInfo && (
        <div className="bg-light-green/20 px-4 py-2 border-b border-light-gray flex items-center justify-between text-xs text-dark-blue shrink-0">
          <div className="flex items-center gap-1.5 font-medium">
            <span>Assigned: <strong>{agentInfo.name}</strong> ({agentInfo.role})</span>
          </div>
          <div className="flex items-center gap-0.5 font-semibold text-yellow-600 bg-white px-1.5 py-0.5 rounded shadow-xs">
            <span>{agentInfo.rating}</span>
            <Star className="w-3 h-3 fill-yellow-600 text-yellow-600" />
          </div>
        </div>
      )}

      {/* Messages area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/50">
        {chatMessages.map((msg, index) => {
          const isUser = msg.sender === 'user';
          const isSystem = msg.text.startsWith('[System]');
          
          if (isSystem) {
            return (
              <div key={index} className="text-center text-[10px] font-semibold uppercase tracking-wider text-gray-400 my-2">
                {msg.text.replace('[System]: ', '')}
              </div>
            );
          }

          return (
            <div key={index} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-xs ${
                isUser 
                  ? 'bg-primary-green text-white rounded-br-none' 
                  : 'bg-white text-dark-blue border border-gray-150 rounded-bl-none'
              }`}>
                <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                <span className={`block text-[9px] mt-1.5 text-right ${isUser ? 'text-green-100' : 'text-gray-400'}`}>
                  {new Date(msg.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                
                {/* Custom escalation button */}
                {msg.showEscalate && !isEscalated && (
                  <button
                    onClick={escalateToAgent}
                    className="mt-2.5 w-full bg-primary-green hover:bg-primary-green/90 text-white text-xs font-semibold py-1.5 px-3 rounded-lg transition-colors cursor-pointer"
                  >
                    Connect with Live Coordinator
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isAgentTyping && (
          <div className="flex justify-start">
            <div className="bg-white text-dark-blue border border-gray-150 rounded-2xl rounded-bl-none px-4 py-2.5 shadow-xs flex items-center gap-1">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick replies for bot mode */}
      {!isEscalated && (
        <div className="p-2.5 border-t border-light-gray bg-white flex flex-wrap gap-1.5 shrink-0 text-[11px] font-semibold text-dark-blue">
          <button
            onClick={() => handleQuickReply('book', 'How do I book a service?')}
            className="border border-light-gray hover:border-primary-green hover:text-primary-green px-2.5 py-1 rounded-full transition-colors cursor-pointer"
          >
            🗓️ Book Appointment
          </button>
          <button
            onClick={() => handleQuickReply('pricing', 'What are the charges?')}
            className="border border-light-gray hover:border-primary-green hover:text-primary-green px-2.5 py-1 rounded-full transition-colors cursor-pointer"
          >
            💰 Check Pricing
          </button>
          <button
            onClick={() => handleQuickReply('track', 'Can I track technician?')}
            className="border border-light-gray hover:border-primary-green hover:text-primary-green px-2.5 py-1 rounded-full transition-colors cursor-pointer"
          >
            📍 Live Tracking
          </button>
          <button
            onClick={() => handleQuickReply('hours', 'What are your hours?')}
            className="border border-light-gray hover:border-primary-green hover:text-primary-green px-2.5 py-1 rounded-full transition-colors cursor-pointer"
          >
            🕒 Service Hours
          </button>
          <button
            onClick={escalateToAgent}
            className="bg-light-green/20 hover:bg-light-green/45 text-primary-green px-2.5 py-1 rounded-full transition-colors ml-auto cursor-pointer"
          >
            👤 Talk to Agent
          </button>
        </div>
      )}

      {/* Chat input */}
      <form onSubmit={handleSendMessage} className="p-3 border-t border-light-gray bg-white flex gap-2 items-center shrink-0">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={isEscalated ? "Type message to coordinator..." : "Ask me anything..."}
          className="flex-1 border border-light-gray rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary-green"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="bg-primary-green hover:bg-primary-green/90 text-white p-2 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
