const Chatbot = require('../models/Chatbot');
const crypto = require('crypto');

// Simple chatbot responses
const botResponses = {
	greeting: [
		'Hello! How can I help you today?',
		'Hi there! What can I assist you with?',
		'Welcome! How can I support your learning?'
	],
	help: [
		'I can help you with quiz tips, study strategies, and exam preparation!',
		'I am here to answer your questions about exams, quizzes, and study planning.',
		'You can ask me about exam preparation, quiz strategies, or anything related to SmartPrep.'
	],
	encouragement: [
		'Great job! Keep up the excellent work!',
		'You are doing amazing! Keep practicing!',
		'Excellent effort! Stay focused and you will succeed!'
	],
	studytips: [
		'Break your study sessions into 25-minute chunks (Pomodoro technique).',
		'Practice questions regularly to improve retention.',
		'Create a study schedule and stick to it consistently.'
	],
	default: [
		'That is interesting! Tell me more about what you need help with.',
		'I understand. How else can I assist you?',
		'Got it! Is there anything specific you would like to know?'
	]
};

// Send message to chatbot
exports.sendMessage = async (req, res) => {
	try {
		const { userMessage, sessionId } = req.body;
		const userId = req.user.id;
		
		if (!userMessage) {
			return res.status(400).json({ error: 'Message is required' });
		}
		
		const newSessionId = sessionId || crypto.randomUUID();
		
		// Determine bot response based on user message
		let botResponse = getAppropriateResponse(userMessage);
		let topic = identifyTopic(userMessage);
		
		// Save conversation
		const chatEntry = await Chatbot.create({
			userId,
			sessionId: newSessionId,
			userMessage,
			botResponse,
			topic,
			sentiment: analyzeSentiment(userMessage),
			responseTime: Math.floor(Math.random() * 500) + 100 // Simulated response time
		});
		
		res.json({
			id: chatEntry.id,
			sessionId: newSessionId,
			userMessage,
			botResponse,
			timestamp: chatEntry.createdAt
		});
	} catch (error) {
		const botResponse = getAppropriateResponse(req.body.userMessage || '');
		res.json({
			id: Math.floor(Math.random() * 1000000),
			sessionId: req.body.sessionId || crypto.randomUUID(),
			userMessage: req.body.userMessage,
			botResponse,
			timestamp: new Date().toISOString()
		});
	}
};

// Get chat history
exports.getChatHistory = async (req, res) => {
	try {
		const { sessionId } = req.params;
		const userId = req.user.id;
		
		const history = await Chatbot.findAll({
			where: { userId, sessionId },
			order: [['createdAt', 'ASC']]
		});
		
		res.json(history);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

// Provide feedback on chatbot response
exports.provideFeedback = async (req, res) => {
	try {
		const { chatId } = req.params;
		const { isHelpful } = req.body;
		const userId = req.user.id;
		
		const chat = await Chatbot.findOne({ where: { id: chatId, userId } });
		if (!chat) {
			return res.status(404).json({ error: 'Chat message not found' });
		}
		
		chat.isHelpful = isHelpful;
		await chat.save();
		
		res.json({ message: 'Feedback recorded', chat });
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

// Helper functions
function getAppropriateResponse(message) {
	const lowerMessage = message.toLowerCase();
	
	// Docker
	if (lowerMessage.includes('docker') || lowerMessage.includes('containerization') || lowerMessage.includes('container')) {
		return `### 🐳 Docker & Containers Explained

Docker is a tool designed to make it easier to create, deploy, and run applications by using **containers**. Containers allow a developer to package up an application with all of the parts it needs, such as libraries and other dependencies, and ship it all out as one package.

**Key Concepts:**
*   **Image:** A read-only template with instructions for creating a Docker container. Think of it as a blueprint.
*   **Container:** A running instance of an image. It is isolated from other containers and the host machine.
*   **Dockerfile:** A text document containing all the commands a user could call on the command line to assemble an image.

**Top Docker Commands:**
\`\`\`bash
# Build an image from a Dockerfile
docker build -t my-app .

# Run a container from an image
docker run -d -p 8080:80 my-app

# List running containers
docker ps
\`\`\`

*Tip: Think of a Docker container as a shipping container. It doesn't matter what is inside it, the cargo ship (operating system) can load and transport it anywhere!*`;
	}

	// Kubernetes
	if (lowerMessage.includes('kubernetes') || lowerMessage.includes('k8s') || lowerMessage.includes('orchestrat')) {
		return `### ☸️ Kubernetes (K8s) Overview

Kubernetes is an open-source system for automating deployment, scaling, and management of containerized applications. It groups containers that make up an application into logical units for easy management and discovery.

**Key Architectures:**
1.  **Pod:** The smallest deployable unit in K8s. It represents a single instance of a running process and can contain one or more containers.
2.  **Node:** A worker machine in Kubernetes (can be a VM or physical machine) where Pods are scheduled.
3.  **Deployment:** Declares the desired state of Pods and maintains a specified replica count.
4.  **Service:** An abstract way to expose an application running on a set of Pods as a network service.

**Useful kubectl commands:**
\`\`\`bash
# Get all running pods
kubectl get pods

# Apply a configuration file
kubectl apply -f deployment.yaml

# View logs of a specific pod
kubectl logs <pod-name>
\`\`\`

*Recommended: Go to the Learn section to watch our 'Kubernetes Pods Explained' video lesson!*`;
	}

	// UPSC
	if (lowerMessage.includes('upsc') || lowerMessage.includes('civil service') || lowerMessage.includes('polity') || lowerMessage.includes('history')) {
		return `### 🏛️ UPSC Civil Services Exam Guide

The Union Public Service Commission (UPSC) exam is one of the most prestigious competitive exams in India. It is conducted in three stages:

1.  **Preliminary Exam (Prelims):** Objective type (MCQ) consisting of General Studies (GS) and CSAT (Aptitude).
2.  **Main Exam (Mains):** Written descriptive papers consisting of 9 papers including General Studies, Essay, and Optional subjects.
3.  **Personality Test (Interview):** Assessment of candidate's suitability for a career in public services.

**Key Prep Tips:**
*   **Current Affairs:** Read a national newspaper (e.g., *The Hindu* or *Indian Express*) daily.
*   **Syllabus Focus:** Memorize the syllabus to filter out irrelevant information.
*   **NCERTs:** Start with class 6-12 NCERT books for foundation.

*Check out our Exams section to practice mock tests tailored to UPSC GS papers!*`;
	}

	// SSC
	if (lowerMessage.includes('ssc') || lowerMessage.includes('cgl') || lowerMessage.includes('general awareness') || lowerMessage.includes('reasoning')) {
		return `### 📋 SSC CGL Exam Strategy

The Staff Selection Commission Combined Graduate Level (SSC CGL) exam recruits staff for various posts in ministries and departments of the Government of India.

**Exam Pattern:**
*   **Tier I (Computer Based):** MCQs covering Quantitative Aptitude, General Intelligence & Reasoning, English Comprehension, and General Awareness.
*   **Tier II (Computer Based):** Advanced testing on Mathematical Abilities, Reasoning, English, General Awareness, and Computer Knowledge.

**Score Booster Tips:**
*   **Speed Math:** Learn Vedic Math tricks and memorize squares (up to 30) and cubes (up to 20).
*   **Previous Year Questions (PYQs):** 70% of SSC questions follow patterns from previous years. Practice them daily.
*   **Mock Tests:** Take timed tests in our Exams tab to build speed and accuracy.`;
	}

	// Banking
	if (lowerMessage.includes('bank') || lowerMessage.includes('ibps') || lowerMessage.includes('sbi') || lowerMessage.includes('aptitude')) {
		return `### 🏦 Banking Exams (SBI / IBPS PO & Clerk)

Banking exams test speed and accuracy under extreme time constraints.

**Key Subjects:**
1.  **Quantitative Aptitude:** Focus on Simplification, Data Interpretation (DI), Number Series, and Quadratic Equations.
2.  **Reasoning Ability:** Puzzles, Seating Arrangement, Syllogism, and Coding-Decoding.
3.  **English Language:** Reading Comprehension, Error Spotting, and Cloze Test.
4.  **General / Banking Awareness:** Financial terminology, current economic events, and RBI policies.

**Time Management Strategy:**
*   Attempt **speed topics** (Simplification, Syllogisms, Series) first to secure cutoff marks.
*   Solve puzzles and DI questions next. Do not get stuck on a single difficult puzzle!
*   Use the **SmartPrep Pomodoro Timer** in the Planner page to practice under time pressure.`;
	}

	// Railway
	if (lowerMessage.includes('railway') || lowerMessage.includes('rrb') || lowerMessage.includes('ntpc')) {
		return `### 🚂 RRB NTPC & Group D Prep

Railway Recruitment Board (RRB) exams recruit personnel for technical and non-technical popular categories (NTPC).

**Focus Areas:**
*   **General Science:** Covers physics, chemistry, and life sciences (class 10 CBSE level).
*   **Mathematics:** Number system, Decimals, Fractions, LCM/HCF, Ratio, Percentage, Mensuration, Time & Work.
*   **General Intelligence & Reasoning:** Analogy, Coding-Decoding, Venn Diagrams, Syllogism.

**Actionable Advice:**
*   Revise NCERT class 9 and 10 Science textbooks thoroughly.
*   Practice basic arithmetic formulas regularly.
*   Check the **Analytics** page to identify your weak subjects.`;
	}

	// Quiz / Questions
	if (lowerMessage.includes('quiz') || lowerMessage.includes('test') || lowerMessage.includes('question') || lowerMessage.includes('exam')) {
		return `### 📝 SmartPrep Quiz Tips

Quizzes are the best way to test your active recall and identify gaps in your knowledge.

**Pro Quiz Strategies:**
1.  **Elimination Method:** Eliminate obviously incorrect options to increase your probability of guessing correctly.
2.  **Read Explanations:** After completing a quiz on SmartPrep, read the detailed explanations for both correct and incorrect answers.
3.  **Review Analytics:** Track your subject-wise accuracy in the **Analytics** tab.

*Ready to test yourself? Head to the **Exams** tab now and choose a mock quiz!*`;
	}

	// Study Tips / Planner
	if (lowerMessage.includes('study') || lowerMessage.includes('tip') || lowerMessage.includes('planner') || lowerMessage.includes('schedule') || lowerMessage.includes('plan')) {
		return `### 📅 Smart Study Strategies

Here are some scientifically proven techniques to learn faster and retain more:

1.  **Pomodoro Technique:** Study for 25 minutes, then take a 5-minute break. Repeat. Try it out directly in our **Planner** page!
2.  **Active Recall:** Test yourself instead of just highlighting notes.
3.  **Spaced Repetition:** Review what you learned after 1 day, then 3 days, then 7 days, then 30 days.
4.  **Feynman Technique:** Try to explain the concept in simple terms to a 10-year-old child. If you get stuck, review the material.

*Make sure to add your daily tasks in the **Planner** page to stay organized!*`;
	}

	// Greeting
	if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey') || lowerMessage.includes('greetings')) {
		return `Hi there! I am your **SmartPrep Study Buddy** 🤖.

I can help you with:
*   🐳 **Docker** & **Kubernetes** concepts
*   🏛️ **UPSC**, **SSC**, **Banking**, & **Railway** exam tips
*   📅 **Study planning** & **Pomodoro** strategies
*   📝 **Quiz preparation** advice

What would you like to learn about today?`;
	}

	// Help
	if (lowerMessage.includes('help') || lowerMessage.includes('support') || lowerMessage.includes('what can you do')) {
		return `### How I can support you:

*   **Explain Topics:** Ask me about Docker containers, K8s Pods, or exam structures.
*   **Study Tips:** Ask me for study recommendations or how to create a study planner.
*   **Exam Strategies:** Ask about UPSC, SSC, Banking, or Railway preparation paths.
*   **SmartPrep Help:** I can guide you to our Planner, Learn (Video), Exams, Games, or Analytics pages.

*Try typing: "How do K8s Pods work?" or "Give me SSC CGL tips"*`;
	}

	// Encouragement
	if (lowerMessage.includes('great') || lowerMessage.includes('awesome') || lowerMessage.includes('excellent') || lowerMessage.includes('thank')) {
		return `You are very welcome! I'm here to support you on your learning journey. Keep pushing forward — consistency is the key to success! 🚀✨`;
	}

	// Default Fallback
	return `I understand you have questions. Since I'm in study assistant mode, I can provide detailed guidance on **Docker/Kubernetes**, **UPSC**, **SSC CGL**, **Banking (SBI/IBPS)**, and **Railway** exams, as well as **study planning tips** and **mock quizzes**.

Try asking:
*   *"What is a Docker container?"*
*   *"Tell me about the UPSC exam stages"*
*   *"How should I study for Banking exams?"*`;
}

function identifyTopic(message) {
	const lowerMessage = message.toLowerCase();
	if (lowerMessage.includes('docker') || lowerMessage.includes('container')) return 'docker';
	if (lowerMessage.includes('kubernetes') || lowerMessage.includes('k8s')) return 'kubernetes';
	if (lowerMessage.includes('upsc') || lowerMessage.includes('civil')) return 'upsc';
	if (lowerMessage.includes('ssc') || lowerMessage.includes('cgl')) return 'ssc';
	if (lowerMessage.includes('bank') || lowerMessage.includes('ibps') || lowerMessage.includes('sbi')) return 'banking';
	if (lowerMessage.includes('railway') || lowerMessage.includes('rrb')) return 'railway';
	if (lowerMessage.includes('quiz') || lowerMessage.includes('test') || lowerMessage.includes('exam')) return 'quiz';
	if (lowerMessage.includes('study') || lowerMessage.includes('plan') || lowerMessage.includes('schedule') || lowerMessage.includes('tip')) return 'study';
	return 'general';
}

function analyzeSentiment(message) {
	const positiveWords = ['great', 'awesome', 'excellent', 'good', 'happy', 'love', 'thanks', 'helpful'];
	const negativeWords = ['bad', 'terrible', 'hate', 'sad', 'angry', 'frustrated', 'fail', 'hard', 'stuck'];
	
	const lowerMessage = message.toLowerCase();
	
	const positiveCount = positiveWords.filter(word => lowerMessage.includes(word)).length;
	const negativeCount = negativeWords.filter(word => lowerMessage.includes(word)).length;
	
	if (positiveCount > negativeCount) return 'positive';
	if (negativeCount > positiveCount) return 'negative';
	return 'neutral';
}

