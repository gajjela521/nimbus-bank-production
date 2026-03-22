'use client';

import { useState, FormEvent } from 'react';
import { Send, User as UserIcon, Bot, Banknote } from 'lucide-react';

type Message = { id: string; role: 'user' | 'bot'; content: string };

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Fallback / real backend placeholder URL when deployed to render
  const API_URL = 'https://nimbus-bank-net-orchestrator.onrender.com/api/v1/chat/process';

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ UserPrompt: userMessage.content })
      });

      if (!res.ok) throw new Error('Network error');
      const data = await res.json();

      const botMessage: Message = { 
        id: (Date.now() + 1).toString(), 
        role: 'bot', 
        content: data.output || data.Output || "I'm sorry, I couldn't process your request." 
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
       // Mocked fallback if the Render backend isn't awake/configured yet
       const botMessage: Message = { 
        id: (Date.now() + 1).toString(), 
        role: 'bot', 
        content: "We're matching your query via Semantic Routing! (Backend simulation: " + userMessage.content + ")" 
      };
      setMessages(prev => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="glow-bg"></div>
      
      <header className="header">
        <a href="/" className="logo">
          <div className="logo-icon">
            <Banknote size={20} color="white" />
          </div>
          Nimbus Bank
        </a>
        <nav className="nav-links">
          <a href="#" className="nav-link">Personal</a>
          <a href="#" className="nav-link">Business</a>
          <a href="#" className="nav-link">Wealth</a>
        </nav>
      </header>

      <main className="main-content">
        <div className="hero animate-fade-in">
          <h1>Intelligent Banking. Built for You.</h1>
          <p>
            Experience financial freedom with Nimbus Bank. Ask our intelligent assistant about Home Loans, Credit Cards, Eligibility, and Interest Rates.
          </p>
        </div>

        <div className="chat-container animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="chat-header">
            <div className="avatar bot">
              <Bot size={20} />
            </div>
            <div>
              <h3>Nimbus AI Assistant</h3>
            </div>
            <span className="badge" style={{ marginLeft: 'auto' }}>Agent Active</span>
          </div>

          <div className="messages">
            {messages.length === 0 && (
              <div className="message bot">
                <div className="avatar bot">
                  <Bot size={20} />
                </div>
                <div className="bubble">
                  Hello! I am the Nimbus Bank intelligent assistant. How can I help you today?
                  Try asking me: &quot;What are the requirements for a home loan?&quot;
                </div>
              </div>
            )}
            
            {messages.map((message) => (
              <div key={message.id} className={`message ${message.role === 'user' ? 'user' : 'bot'}`}>
                <div className={`avatar ${message.role === 'user' ? 'user' : 'bot'}`}>
                  {message.role === 'user' ? <UserIcon size={20} /> : <Bot size={20} />}
                </div>
                <div className="bubble">
                  {message.content}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="message bot">
                <div className="avatar bot">
                  <Bot size={20} />
                </div>
                <div className="bubble" style={{ opacity: 0.7 }}>
                  Searching knowledge base and analyzing queries...
                </div>
              </div>
            )}
          </div>

          <div className="chat-input-wrapper">
            <form onSubmit={handleFormSubmit} className="chat-form">
              <input
                type="text"
                placeholder="Ask about interest rates, loans, or credit cards..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="chat-input"
                disabled={isLoading}
              />
              <button 
                type="submit" 
                className="send-button"
                disabled={isLoading || input.trim() === ''}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
