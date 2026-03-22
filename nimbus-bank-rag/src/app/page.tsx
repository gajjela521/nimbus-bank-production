'use client';

import { useChat } from 'ai/react';
import { Send, User as UserIcon, Bot, Banknote } from 'lucide-react';
import { FormEvent } from 'react';

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat();

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim() === '') return;
    handleSubmit(e);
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
                  Try asking me: "What are the requirements for a home loan?"
                </div>
              </div>
            )}
            
            {messages.map((message) => (
              <div key={message.id} className={\`message \${message.role === 'user' ? 'user' : 'bot'}\`}>
                <div className={\`avatar \${message.role === 'user' ? 'user' : 'bot'}\`}>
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
                onChange={handleInputChange}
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
