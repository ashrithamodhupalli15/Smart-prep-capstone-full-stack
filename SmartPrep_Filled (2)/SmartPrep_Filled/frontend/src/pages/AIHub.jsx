import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';
import AnimatedButton from '../components/ui/AnimatedButton';
import { Send, Bot, Sparkles, User, ThumbsUp, ThumbsDown, Trash2 } from 'lucide-react';

// Client-side fallback NLP match engine
const getBrowserFallbackResponse = (message) => {
	const lower = message.toLowerCase();
	if (lower.includes('docker') || lower.includes('container')) {
		return `### 🐳 Docker & Containers (Offline Mode)

Docker is a containerization platform. 

**Key terms:**
*   **Image**: Template / Blueprint
*   **Container**: Running application instance
*   **Dockerfile**: Recipe to build images

\`\`\`bash
# Build an image
docker build -t app .
# Run container
docker run -d -p 8080:80 app
\`\`\``;
	}
	if (lower.includes('kubernetes') || lower.includes('k8s')) {
		return `### ☸️ Kubernetes (Offline Mode)

Kubernetes orchestrates multiple containerized apps.

**Core structures:**
*   **Pod**: Smallest deployable unit (holds containers)
*   **Node**: Worker machine (VM or server)
*   **Deployment**: Controls pods and replicas`;
	}
	if (lower.includes('upsc') || lower.includes('civil')) {
		return `### 🏛️ UPSC Civil Services (Offline Mode)

The UPSC exam recruits civil servants in India.
*   **Prelims**: Objective (GS + CSAT aptitude)
*   **Mains**: 9 descriptive papers
*   **Interview**: Suitability test`;
	}
	if (lower.includes('ssc') || lower.includes('cgl')) {
		return `### 📋 SSC CGL Strategy (Offline Mode)

*   **Quantitative Aptitude**: Focus on speed calculations.
*   **General Awareness**: Revise previous years' papers (PYQs).
*   **Practice**: Take mock tests regularly!`;
	}
	if (lower.includes('bank') || lower.includes('ibps') || lower.includes('sbi')) {
		return `### 🏦 Banking Prep (Offline Mode)

Banking exams require massive speed.
*   Simplification and Data Interpretation are high-scoring.
*   Solve puzzles with strict limits (e.g. 3 mins per puzzle).`;
	}
	if (lower.includes('railway') || lower.includes('rrb')) {
		return `### 🚂 Railway RRB (Offline Mode)

General Science and basic Arithmetic are key here. Review CBSE Class 10 Science textbooks.`;
	}
	if (lower.includes('study') || lower.includes('plan') || lower.includes('schedule') || lower.includes('tip')) {
		return `### 📅 Study tips:
1. Use **Pomodoro** (25 mins work, 5 mins break) in the **Planner** page.
2. Review notes using **Active Recall** (quiz yourself).`;
	}
	if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
		return `Hi! I am your study buddy 🤖 (Offline mode). Ask me about Docker, Kubernetes, or exam strategies (UPSC, SSC, Banking, Railway)!`;
	}
	return `I'm operating in offline mode. Ask me about Docker/Kubernetes, UPSC, SSC, Banking, or study tips!`;
};

// Render basic markdown into HTML nodes safely
const renderMarkdown = (text) => {
	if (!text) return '';
	let html = text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
	
	// Headers ### Title
	html = html.replace(/^### (.*$)/gim, '<h4>$1</h4>');
	
	// Bold **text**
	html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
	
	// Code block ```lang ... ```
	html = html.replace(/```(\w*)\n([\s\S]*?)\n```/g, '<pre class="chat-code-block"><code>$2</code></pre>');
	
	// Inline code `code`
	html = html.replace(/`(.*?)`/g, '<code>$1</code>');
	
	// Bullet points * item
	html = html.replace(/^\* (.*$)/gim, '<li>$1</li>');
	
	// Line breaks
	html = html.replace(/\n/g, '<br />');
	
	return html;
};

export default function AIHub() {
	const [sessionId, setSessionId] = useState('');
	const [messages, setMessages] = useState([]);
	const [input, setInput] = useState('');
	const [loading, setLoading] = useState(false);
	const [typingMessageId, setTypingMessageId] = useState(null);
	const [typingText, setTypingText] = useState('');
	const messagesEndRef = useRef(null);

	// Initialize session
	useEffect(() => {
		let sid = window.localStorage.getItem('smartprep_chat_session');
		if (!sid) {
			sid = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
			window.localStorage.setItem('smartprep_chat_session', sid);
		}
		setSessionId(sid);
		loadHistory(sid);
	}, []);

	// Auto-scroll to bottom of chat
	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [messages, typingText]);

	const loadHistory = async (sid) => {
		try {
			const res = await api.get(`/chatbot/history/${sid}`);
			const loaded = [];
			res.data.forEach(item => {
				loaded.push({ id: item.id + '-u', sender: 'user', text: item.userMessage, timestamp: item.createdAt });
				loaded.push({ id: item.id, sender: 'bot', text: item.botResponse, timestamp: item.createdAt, isHelpful: item.isHelpful });
			});
			setMessages(loaded);
		} catch (error) {
			// Fail silently, use local empty array
			setMessages([
				{
					id: 'welcome',
					sender: 'bot',
					text: 'Hi! I am your **SmartPrep Study Buddy** 🤖. Ask me about your studies, exam preparation (UPSC, SSC, Banking, Railway), or topics like Docker & Kubernetes!',
					timestamp: new Date()
				}
			]);
		}
	};

	const sendMessage = async () => {
		if (!input.trim() || loading) return;
		const userMsgText = input.trim();
		setInput('');
		setLoading(true);

		const userMsgId = 'user-' + Date.now();
		const botMsgId = 'bot-' + Date.now();

		// Add user message to UI
		setMessages((prev) => [...prev, { id: userMsgId, sender: 'user', text: userMsgText, timestamp: new Date() }]);

		try {
			const res = await api.post('/chatbot/message', { userMessage: userMsgText, sessionId });
			const { id, botResponse } = res.data;
			
			// Trigger typewriter effect for bot response
			animateBotResponse(id, botResponse);
		} catch (error) {
			// Backend is offline / failed: Trigger local browser fallback
			const fallbackText = getBrowserFallbackResponse(userMsgText);
			animateBotResponse(botMsgId, fallbackText);
		} finally {
			setLoading(false);
		}
	};

	const animateBotResponse = (id, text) => {
		setTypingMessageId(id);
		let i = 0;
		const interval = setInterval(() => {
			setTypingText(text.slice(0, i + 1));
			i++;
			if (i >= text.length) {
				clearInterval(interval);
				setMessages((prev) => [...prev, { id, sender: 'bot', text, timestamp: new Date(), isHelpful: null }]);
				setTypingMessageId(null);
				setTypingText('');
			}
		}, 10); // Super responsive typewriter speed
	};

	const handleFeedback = async (chatId, isHelpful) => {
		if (typeof chatId === 'string' && chatId.startsWith('bot-')) {
			// Fallback mock feedback
			updateFeedbackInUI(chatId, isHelpful);
			return;
		}

		try {
			await api.post(`/chatbot/feedback/${chatId}`, { isHelpful });
			updateFeedbackInUI(chatId, isHelpful);
		} catch {
			// Fallback local update
			updateFeedbackInUI(chatId, isHelpful);
		}
	};

	const updateFeedbackInUI = (chatId, isHelpful) => {
		setMessages((prev) =>
			prev.map((msg) => (msg.id === chatId ? { ...msg, isHelpful } : msg))
		);
	};

	const clearChat = () => {
		const newSid = Math.random().toString(36).substring(2, 15);
		window.localStorage.setItem('smartprep_chat_session', newSid);
		setSessionId(newSid);
		setMessages([
			{
				id: 'welcome',
				sender: 'bot',
				text: 'Hi! Chat cleared. Ask me anything about your exams or container study tracks! 🚀',
				timestamp: new Date()
			}
		]);
	};

	return (
		<div className="ai-hub-page">
			<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="ai-header-container">
				<div className="ai-title-row">
					<h2><Sparkles size={28} className="sparkle-icon" /> AI Study Assistant</h2>
					<button className="clear-chat-btn glass" onClick={clearChat} title="Clear conversation history">
						<Trash2 size={16} /> Clear Chat
					</button>
				</div>
				<p className="subtitle">Your 24/7 personalized tutor. Clear your doubts, get study tips, and build exam roadmaps.</p>
			</motion.div>

			<div className="ai-chat glass">
				<div className="ai-chat-header">
					<Bot size={24} className="bot-head-icon" />
					<div className="ai-chat-header-text">
						<span>SmartPrep AI Tutor</span>
						<span className="online-indicator">Online</span>
					</div>
				</div>

				<div className="ai-chat-body">
					{messages.length === 0 && !typingMessageId && (
						<p className="ai-placeholder">Ask me anything about your studies! 🚀</p>
					)}
					
					{messages.map((msg) => (
						<div key={msg.id} className={`chat-bubble-wrapper ${msg.sender === 'user' ? 'user-wrapper' : 'bot-wrapper'}`}>
							<div className="chat-avatar">
								{msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
							</div>
							<div className="chat-bubble-container">
								<div
									className={`chat-bubble ${msg.sender === 'user' ? 'user-bubble' : 'bot-bubble'}`}
									dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.text) }}
								/>
								{msg.sender === 'bot' && msg.id !== 'welcome' && (
									<div className="chat-feedback">
										<button
											className={`feedback-btn thumbs-up ${msg.isHelpful === true ? 'active' : ''}`}
											onClick={() => handleFeedback(msg.id, true)}
											aria-label="Thumbs up"
										>
											<ThumbsUp size={12} />
										</button>
										<button
											className={`feedback-btn thumbs-down ${msg.isHelpful === false ? 'active' : ''}`}
											onClick={() => handleFeedback(msg.id, false)}
											aria-label="Thumbs down"
										>
											<ThumbsDown size={12} />
										</button>
									</div>
								)}
							</div>
						</div>
					))}

					{/* Typewriter text for active animation */}
					{typingMessageId && (
						<div className="chat-bubble-wrapper bot-wrapper">
							<div className="chat-avatar">
								<Bot size={16} />
							</div>
							<div className="chat-bubble-container">
								<div
									className="chat-bubble bot-bubble"
									dangerouslySetInnerHTML={{ __html: renderMarkdown(typingText) }}
								/>
							</div>
						</div>
					)}

					<div ref={messagesEndRef} />
				</div>

				<div className="ai-chat-input">
					<input
						value={input}
						onChange={(e) => setInput(e.target.value)}
						placeholder="Ask about Kubernetes, UPSC, SSC, Banking, or study advice..."
						onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
						disabled={loading || typingMessageId !== null}
						aria-label="Ask AI tutor"
					/>
					<AnimatedButton
						icon={Send}
						onClick={sendMessage}
						disabled={loading || typingMessageId !== null || !input.trim()}
					>
						Send
					</AnimatedButton>
				</div>
			</div>
		</div>
	);
}
