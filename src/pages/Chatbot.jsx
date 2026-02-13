import React, { useState, useRef, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Send, User, Bot, Sparkles } from 'lucide-react';

const Chatbot = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm your AI Tutor. How can I help you learn today?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Mock AI Response
        setTimeout(() => {
            const botMsg = { id: Date.now() + 1, text: "That's a great question! Based on your current course, this concept relates to...", sender: 'bot' };
            setMessages(prev => [...prev, botMsg]);
        }, 1000);
    };

    return (
        <div style={{ height: 'calc(100vh - 140px)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '1rem' }}>
                <h1 style={{ fontSize: '1.75rem' }}>AI Tutor Chat</h1>
            </div>

            <Card style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
                <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {messages.map(msg => (
                        <div key={msg.id} style={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
                            <div style={{ display: 'flex', gap: '0.75rem', maxWidth: '80%', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row' }}>
                                <div style={{
                                    width: '36px', height: '36px', borderRadius: '50%',
                                    background: msg.sender === 'user' ? 'var(--color-surface)' : 'var(--color-primary)',
                                    border: msg.sender === 'user' ? '1px solid var(--color-border)' : 'none',
                                    color: msg.sender === 'user' ? 'var(--color-primary)' : 'white',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexShrink: 0
                                }}>
                                    {msg.sender === 'user' ? <User size={20} /> : <Bot size={20} />}
                                </div>
                                <div style={{
                                    padding: '1rem',
                                    borderRadius: '1rem',
                                    background: msg.sender === 'user' ? 'var(--color-primary)' : 'var(--color-background)',
                                    color: msg.sender === 'user' ? 'white' : 'var(--color-text-primary)',
                                    borderTopLeftRadius: msg.sender === 'bot' ? '4px' : '1rem',
                                    borderTopRightRadius: msg.sender === 'user' ? '4px' : '1rem'

                                }}>
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <div style={{ padding: '1rem', borderTop: '1px solid var(--color-border)', background: 'var(--color-surface)' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                        <Badge style={{ cursor: 'pointer', border: '1px solid var(--color-border)', background: 'transparent' }}>Generate Quiz</Badge>
                        <Badge style={{ cursor: 'pointer', border: '1px solid var(--color-border)', background: 'transparent' }}>Explain Concept</Badge>
                    </div>
                    <div className="input-group" style={{ flexDirection: 'row', gap: '0.5rem', margin: 0 }}>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Ask me anything..."
                            style={{ flex: 1 }}
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleSend()}
                        />
                        <Button onClick={handleSend} style={{ width: '48px', padding: 0 }}><Send size={20} /></Button>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default Chatbot;
