import { create } from 'zustand';

export const useStore = create((set) => ({
  // Client-side Router State
  currentPath: '/',
  navigateTo: (path) => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
    set({ currentPath: path });
  },

  // Multi-language state
  language: 'en',
  setLanguage: (lang) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('coolzone_lang', lang);
    }
    set({ language: lang });
  },
  toggleLanguage: () => set((state) => {
    const nextLang = state.language === 'en' ? 'ml' : 'en';
    if (typeof window !== 'undefined') {
      localStorage.setItem('coolzone_lang', nextLang);
    }
    return { language: nextLang };
  }),
  initializeLanguage: () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('coolzone_lang');
      if (saved === 'en' || saved === 'ml') {
        set({ language: saved });
      }
    }
  },

  // Live Chat Widget State
  chatOpen: false,
  setChatOpen: (open) => set({ chatOpen: open }),
  chatMessages: [
    { sender: 'bot', text: 'Hi! 👋 Welcome to Cool Zone. How can we help you today?', time: new Date().toISOString() }
  ],
  chatSessionId: null,
  isEscalated: false,
  isAgentTyping: false,
  agentInfo: null,
  
  initializeChat: () => {
    if (typeof window !== 'undefined') {
      const savedId = localStorage.getItem('coolzone_chat_id');
      const savedMessages = localStorage.getItem('coolzone_chat_messages');
      const escalated = localStorage.getItem('coolzone_chat_escalated') === 'true';
      const agent = localStorage.getItem('coolzone_chat_agent');
      
      const sessionId = savedId || 'chat-' + Math.floor(100000 + Math.random() * 900000);
      if (!savedId) localStorage.setItem('coolzone_chat_id', sessionId);
      
      set({
        chatSessionId: sessionId,
        isEscalated: escalated,
        agentInfo: agent ? JSON.parse(agent) : null,
        chatMessages: savedMessages ? JSON.parse(savedMessages) : [
          { sender: 'bot', text: 'Hi! 👋 Welcome to Cool Zone. How can we help you today?', time: new Date().toISOString() }
        ]
      });
    }
  },

  addChatMessage: (msg) => set((state) => {
    const updated = [...state.chatMessages, { ...msg, time: new Date().toISOString() }];
    if (typeof window !== 'undefined') {
      localStorage.setItem('coolzone_chat_messages', JSON.stringify(updated));
    }
    
    // Save to server-side DB in background
    if (state.chatSessionId) {
      fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: state.chatSessionId,
          messages: updated,
          isEscalated: state.isEscalated,
          agentInfo: state.agentInfo
        })
      }).catch(e => console.error('Failed to sync chat:', e));
    }
    
    return { chatMessages: updated };
  }),

  setEscalated: (escalated, agent = null) => set((state) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('coolzone_chat_escalated', escalated ? 'true' : 'false');
      if (agent) localStorage.setItem('coolzone_chat_agent', JSON.stringify(agent));
      else localStorage.removeItem('coolzone_chat_agent');
    }
    return { isEscalated: escalated, agentInfo: agent };
  }),

  setAgentTyping: (typing) => set({ isAgentTyping: typing }),

  resetChat: () => set((state) => {
    const newId = 'chat-' + Math.floor(100000 + Math.random() * 900000);
    const initial = [{ sender: 'bot', text: 'Hi! 👋 Welcome to Cool Zone. How can we help you today?', time: new Date().toISOString() }];
    if (typeof window !== 'undefined') {
      localStorage.setItem('coolzone_chat_id', newId);
      localStorage.setItem('coolzone_chat_messages', JSON.stringify(initial));
      localStorage.setItem('coolzone_chat_escalated', 'false');
      localStorage.removeItem('coolzone_chat_agent');
    }
    return {
      chatSessionId: newId,
      chatMessages: initial,
      isEscalated: false,
      agentInfo: null,
      isAgentTyping: false
    };
  }),

  // Booking Form Cache State
  bookingCache: {},
  updateBookingCache: (updates) => set((state) => {
    const updated = { ...state.bookingCache, ...updates };
    if (typeof window !== 'undefined') {
      localStorage.setItem('coolzone_booking_cache', JSON.stringify(updated));
    }
    return { bookingCache: updated };
  }),
  loadBookingCache: () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('coolzone_booking_cache');
      if (saved) {
        set({ bookingCache: JSON.parse(saved) });
      }
    }
  },
  clearBookingCache: () => set(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('coolzone_booking_cache');
    }
    return { bookingCache: {} };
  })
}));
