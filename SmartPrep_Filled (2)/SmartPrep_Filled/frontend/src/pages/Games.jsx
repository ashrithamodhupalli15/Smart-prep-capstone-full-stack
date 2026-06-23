import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import api from '../services/api';
import AnimatedButton from '../components/ui/AnimatedButton';
import { useGamification } from '../contexts/GamificationContext';
import { Gift, Sparkles, Trophy, Gamepad2, X, RotateCcw, Award } from 'lucide-react';

const WHEEL_SEGMENTS = [
	{ label: '50 XP', color: '#8b5cf6', emoji: '⭐' },
	{ label: '25 Coins', color: '#f59e0b', emoji: '🪙' },
	{ label: 'Badge', color: '#22c55e', emoji: '🏅' },
	{ label: '100 XP', color: '#06b6d4', emoji: '💫' },
	{ label: 'Try Again', color: '#ef4444', emoji: '🔄' },
	{ label: '10 Coins', color: '#ec4899', emoji: '✨' },
	{ label: 'Shield', color: '#a855f7', emoji: '🛡️' },
	{ label: '75 XP', color: '#14b8a6', emoji: '🚀' }
];

const MINI_GAMES = [
	{ id: 'emoji-match', name: 'Emoji Match', emoji: '🎭', description: 'Match the educational emojis before time runs out!' },
	{ id: 'math-blitz', name: 'Math Blitz', emoji: '🔢', description: 'Quick aptitude arithmetic — beat the clock!' },
	{ id: 'word-scramble', name: 'Word Scramble', emoji: '🔤', description: 'Unscramble DevOps & exam terminology!' },
	{ id: 'memory-cards', name: 'Study Match', emoji: '🃏', description: 'Link DevOps and study terms with definitions!' }
];

// Synth sounds helper using Web Audio API
const playSound = (type) => {
	try {
		const ctx = new (window.AudioContext || window.webkitAudioContext)();
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.connect(gain);
		gain.connect(ctx.destination);
		
		if (type === 'correct') {
			osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
			gain.gain.setValueAtTime(0.08, ctx.currentTime);
			osc.start();
			osc.stop(ctx.currentTime + 0.12);
		} else if (type === 'incorrect') {
			osc.frequency.setValueAtTime(220, ctx.currentTime); // A3
			gain.gain.setValueAtTime(0.12, ctx.currentTime);
			osc.start();
			osc.stop(ctx.currentTime + 0.25);
		} else if (type === 'win') {
			const now = ctx.currentTime;
			gain.gain.setValueAtTime(0.08, now);
			osc.frequency.setValueAtTime(261.63, now); // C4
			osc.start();
			osc.frequency.setValueAtTime(329.63, now + 0.1); // E4
			osc.frequency.setValueAtTime(392.00, now + 0.2); // G4
			osc.frequency.setValueAtTime(523.25, now + 0.3); // C5
			osc.stop(now + 0.55);
		}
	} catch {
		// Ignore browser context blocks
	}
};

export default function Games() {
	const { addXp, addCoins } = useGamification();
	const [spinning, setSpinning] = useState(false);
	const [rotation, setRotation] = useState(0);
	const [reward, setReward] = useState(null);
	const [compliment, setCompliment] = useState('');
	const [activeGame, setActiveGame] = useState(null);
	const [dailyClaimed, setDailyClaimed] = useState(false);

	// Game State variables
	const [gameState, setGameState] = useState('start'); // start | playing | ended
	const [score, setScore] = useState(0);
	const [earnedXp, setEarnedXp] = useState(0);
	const [earnedCoins, setEarnedCoins] = useState(0);

	// 1. Emoji Match States
	const [emojiCards, setEmojiCards] = useState([]);
	const [flippedIndexes, setFlippedIndexes] = useState([]);
	const [matchedPairs, setMatchedPairs] = useState(0);

	// 2. Math Blitz States
	const [mathQuestion, setMathQuestion] = useState('');
	const [mathOptions, setMathOptions] = useState([]);
	const [mathAnswer, setMathAnswer] = useState(null);
	const [mathCount, setMathCount] = useState(0);
	const [mathTimer, setMathTimer] = useState(20);
	const timerRef = useRef(null);

	// 3. Word Scramble States
	const [scrambleList, setScrambleList] = useState([]);
	const [scrambleIndex, setScrambleIndex] = useState(0);
	const [scrambledWord, setScrambledWord] = useState('');
	const [scrambleInput, setScrambleInput] = useState('');
	const [scrambleFeedback, setScrambleFeedback] = useState('');

	// 4. Memory Cards States
	const [matchTerms, setMatchTerms] = useState([]);
	const [matchDefs, setMatchDefs] = useState([]);
	const [selectedTerm, setSelectedTerm] = useState(null);
	const [selectedDef, setSelectedDef] = useState(null);
	const [completedMatches, setCompletedMatches] = useState([]);

	useEffect(() => {
		api.get('/game/compliment').then((r) => setCompliment(r.data.compliment)).catch(() => {
			setCompliment('You are absolutely crushing it today! 🌟');
		});
		return () => clearInterval(timerRef.current);
	}, []);

	const spinWheel = async () => {
		if (spinning) return;
		setSpinning(true);
		const spins = 5 + Math.random() * 3;
		const segmentAngle = 360 / WHEEL_SEGMENTS.length;
		const randomSegment = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
		const newRotation = rotation + spins * 360 + randomSegment * segmentAngle;
		setRotation(newRotation);

		setTimeout(async () => {
			try {
				const res = await api.post('/game/spin');
				setReward(res.data);
				if (res.data.reward.type === 'xp') addXp(res.data.reward.value);
				if (res.data.reward.type === 'coins') addCoins(res.data.reward.value);
				confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
			} catch {
				setReward({ message: 'You won 50 XP! ⭐', reward: { label: '50 XP', emoji: '⭐', value: 50, type: 'xp' } });
				addXp(50);
				confetti({ particleCount: 80, spread: 60 });
			}
			setSpinning(false);
		}, 4000);
	};

	const claimDaily = async () => {
		try {
			const res = await api.post('/game/daily-reward');
			addCoins(res.data.coins);
			addXp(res.data.xp);
			setDailyClaimed(true);
			confetti({ particleCount: 150, spread: 100 });
		} catch {
			addCoins(25);
			addXp(50);
			setDailyClaimed(true);
		}
	};

	// Start a selected mini-game
	const startGame = (gameId) => {
		setGameState('playing');
		setScore(0);
		setFlippedIndexes([]);
		setMatchedPairs(0);
		setMathCount(0);
		setScrambleIndex(0);
		setScrambleInput('');
		setScrambleFeedback('');
		setCompletedMatches([]);
		setSelectedTerm(null);
		setSelectedDef(null);
		clearInterval(timerRef.current);

		if (gameId === 'emoji-match') {
			initEmojiMatch();
		} else if (gameId === 'math-blitz') {
			initMathBlitz();
		} else if (gameId === 'word-scramble') {
			initWordScramble();
		} else if (gameId === 'memory-cards') {
			initMemoryCards();
		}
	};

	// --- EMOJI MATCH GAME LOGIC ---
	const initEmojiMatch = () => {
		const emojis = ['🐳', '☸️', '🐙', '🐍', '🐳', '☸️', '🐙', '🐍'];
		// Shuffle array
		const shuffled = emojis
			.map((emoji, index) => ({ id: index, emoji, isFlipped: false, isMatched: false }))
			.sort(() => Math.random() - 0.5);
		setEmojiCards(shuffled);
	};

	const handleCardClick = (idx) => {
		if (flippedIndexes.length === 2 || emojiCards[idx].isFlipped || emojiCards[idx].isMatched) return;

		const updated = [...emojiCards];
		updated[idx].isFlipped = true;
		setEmojiCards(updated);

		const newFlipped = [...flippedIndexes, idx];
		setFlippedIndexes(newFlipped);

		if (newFlipped.length === 2) {
			const [firstIdx, secondIdx] = newFlipped;
			if (emojiCards[firstIdx].emoji === emojiCards[secondIdx].emoji) {
				// Matched
				playSound('correct');
				setTimeout(() => {
					const matched = emojiCards.map((c, i) =>
						i === firstIdx || i === secondIdx ? { ...c, isMatched: true, isFlipped: true } : c
					);
					setEmojiCards(matched);
					setFlippedIndexes([]);
					const pairs = matchedPairs + 1;
					setMatchedPairs(pairs);
					if (pairs === 4) {
						endMiniGame(100); // 100 points maximum
					}
				}, 500);
			} else {
				// Not Matched
				playSound('incorrect');
				setTimeout(() => {
					const closed = emojiCards.map((c, i) =>
						i === firstIdx || i === secondIdx ? { ...c, isFlipped: false } : c
					);
					setEmojiCards(closed);
					setFlippedIndexes([]);
				}, 1000);
			}
		}
	};

	// --- MATH BLITZ GAME LOGIC ---
	const initMathBlitz = () => {
		setMathTimer(20);
		generateMathQuestion();
		timerRef.current = setInterval(() => {
			setMathTimer((prev) => {
				if (prev <= 1) {
					clearInterval(timerRef.current);
					endMiniGame();
					return 0;
				}
				return prev - 1;
			});
		}, 1000);
	};

	const generateMathQuestion = () => {
		const types = ['+', '-', '*'];
		const type = types[Math.floor(Math.random() * types.length)];
		let a, b, answer;

		if (type === '+') {
			a = Math.floor(Math.random() * 80) + 10;
			b = Math.floor(Math.random() * 80) + 10;
			answer = a + b;
		} else if (type === '-') {
			a = Math.floor(Math.random() * 80) + 20;
			b = Math.floor(Math.random() * a);
			answer = a - b;
		} else {
			a = Math.floor(Math.random() * 12) + 2;
			b = Math.floor(Math.random() * 12) + 2;
			answer = a * b;
		}

		setMathQuestion(`${a} ${type} ${b} = ?`);
		setMathAnswer(answer);

		// Generate options
		const offsets = [-5, -2, 2, 5, 10, -10];
		const uniqueWrong = new Set();
		while (uniqueWrong.size < 3) {
			const offset = offsets[Math.floor(Math.random() * offsets.length)];
			const val = answer + offset;
			if (val !== answer && val > 0) uniqueWrong.add(val);
		}

		const opts = [answer, ...Array.from(uniqueWrong)].sort(() => Math.random() - 0.5);
		setMathOptions(opts);
	};

	const handleMathAnswer = (opt) => {
		const isCorrect = opt === mathAnswer;
		if (isCorrect) {
			playSound('correct');
			setScore((s) => s + 20);
		} else {
			playSound('incorrect');
		}

		const nextCount = mathCount + 1;
		setMathCount(nextCount);

		if (nextCount >= 5) {
			clearInterval(timerRef.current);
			// Calculate final points
			endMiniGame(isCorrect ? score + 20 : score);
		} else {
			generateMathQuestion();
		}
	};

	// --- WORD SCRAMBLE LOGIC ---
	const initWordScramble = () => {
		const words = [
			{ word: 'DOCKER', hint: 'Platform for containerizing applications' },
			{ word: 'KUBERNETES', hint: 'System for orchestrating containers' },
			{ word: 'JENKINS', hint: 'Popular tool for automation and CI/CD' },
			{ word: 'ANSIBLE', hint: 'Simple IT automation and config manager' },
			{ word: 'DATABASE', hint: 'Structured set of data stored in a computer' }
		].sort(() => Math.random() - 0.5);

		setScrambleList(words);
		displayScramble(words[0]);
	};

	const displayScramble = (wordObj) => {
		const word = wordObj.word;
		let scrambled = word;
		while (scrambled === word) {
			scrambled = word.split('').sort(() => Math.random() - 0.5).join('');
		}
		setScrambledWord(scrambled);
	};

	const submitScramble = () => {
		const targetWord = scrambleList[scrambleIndex].word;
		const isCorrect = scrambleInput.trim().toUpperCase() === targetWord;

		if (isCorrect) {
			playSound('correct');
			setScrambleFeedback('Correct! 🎉');
			setScore((s) => s + 20);
		} else {
			playSound('incorrect');
			setScrambleFeedback(`Wrong! It was: ${targetWord}`);
		}

		setTimeout(() => {
			setScrambleInput('');
			setScrambleFeedback('');
			const nextIdx = scrambleIndex + 1;
			if (nextIdx >= scrambleList.length) {
				endMiniGame(isCorrect ? score + 20 : score);
			} else {
				setScrambleIndex(nextIdx);
				displayScramble(scrambleList[nextIdx]);
			}
		}, 1500);
	};

	// --- STUDY MATCH LOGIC ---
	const initMemoryCards = () => {
		const data = [
			{ id: 1, term: 'Docker', def: 'Runs apps in container' },
			{ id: 2, term: 'Kubernetes', def: 'Orchestrates container cluster' },
			{ id: 3, term: 'Pod', def: 'Smallest deployable unit in K8s' },
			{ id: 4, term: 'Sequelize', def: 'ORM for Node.js databases' }
		];

		const termsList = data.map(d => ({ id: d.id, text: d.term })).sort(() => Math.random() - 0.5);
		const defsList = data.map(d => ({ id: d.id, text: d.def })).sort(() => Math.random() - 0.5);

		setMatchTerms(termsList);
		setMatchDefs(defsList);
	};

	const selectMatchItem = (type, item) => {
		if (type === 'term') {
			if (completedMatches.includes(item.id)) return;
			setSelectedTerm(item);
			if (selectedDef) checkStudyMatch(item, selectedDef);
		} else {
			if (completedMatches.includes(item.id)) return;
			setSelectedDef(item);
			if (selectedTerm) checkStudyMatch(selectedTerm, item);
		}
	};

	const checkStudyMatch = (term, def) => {
		if (term.id === def.id) {
			playSound('correct');
			const matchedList = [...completedMatches, term.id];
			setCompletedMatches(matchedList);
			setScore((s) => s + 25);
			setSelectedTerm(null);
			setSelectedDef(null);

			if (matchedList.length === 4) {
				endMiniGame(100);
			}
		} else {
			playSound('incorrect');
			setTimeout(() => {
				setSelectedTerm(null);
				setSelectedDef(null);
			}, 4000);
		}
	};

	// End mini-game and grant rewards
	const endMiniGame = (finalScore) => {
		const calculatedScore = finalScore !== undefined ? finalScore : score;
		setGameState('ended');
		setScore(calculatedScore);
		playSound('win');

		const xpReward = Math.round(calculatedScore * 0.4) + 15;
		const coinReward = Math.round(calculatedScore * 0.2) + 5;

		setEarnedXp(xpReward);
		setEarnedCoins(coinReward);
	};

	const claimGameRewards = async () => {
		try {
			// Submit game play record to backend
			await api.post('/game/achievement/unlock', {
				title: `Finished ${activeGame.name}`,
				description: `Scored ${score} points in ${activeGame.name}`,
				points: score,
				achievementType: 'game',
				badgeIcon: activeGame.emoji
			});
		} catch {
			// Fail silently, use local updates
		}

		addXp(earnedXp);
		addCoins(earnedCoins);
		confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
		setActiveGame(null);
	};

	return (
		<div className="games-page">
			<motion.div className="compliment-banner glass" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
				<Sparkles size={20} className="sparkle-icon" />
				<p>{compliment}</p>
			</motion.div>

			<h2>🎮 Fun Zone — Play & Earn Rewards!</h2>

			<div className="games-grid">
				<div className="spin-wheel-section glass">
					<h3>🎡 Spin the Wheel</h3>
					<div className="wheel-container">
						<motion.div
							className="wheel"
							animate={{ rotate: rotation }}
							transition={{ duration: 4, ease: [0.2, 0.8, 0.2, 1] }}
						>
							{WHEEL_SEGMENTS.map((seg, i) => (
								<div
									key={seg.label + '-' + i}
									className="wheel-segment"
									style={{
										transform: `rotate(${i * (360 / WHEEL_SEGMENTS.length)}deg)`,
										background: seg.color
									}}
								>
									<span>{seg.emoji}</span>
								</div>
							))}
						</motion.div>
						<div className="wheel-pointer">▼</div>
					</div>
					<AnimatedButton icon={Gift} onClick={spinWheel} disabled={spinning}>
						{spinning ? 'Spinning...' : 'Spin Now!'}
					</AnimatedButton>
					<AnimatePresence>
						{reward && (
							<motion.div
								className="reward-popup"
								initial={{ scale: 0 }}
								animate={{ scale: 1 }}
								exit={{ scale: 0 }}
							>
								🎉 {reward.message}
							</motion.div>
						)}
					</AnimatePresence>
				</div>

				<div className="daily-reward-section glass">
					<h3>🎁 Daily Reward</h3>
					<p>Claim your free coins and XP every day!</p>
					<div className="daily-gift-box">
						<span>🎁</span>
					</div>
					<AnimatedButton
						icon={Gift}
						onClick={claimDaily}
						disabled={dailyClaimed}
					>
						{dailyClaimed ? 'Claimed! Come back tomorrow' : 'Claim Daily Reward'}
					</AnimatedButton>
				</div>
			</div>

			<div className="mini-games-section">
				<h3><Gamepad2 size={22} /> Interactive Study Mini-Games</h3>
				<div className="mini-games-grid">
					{MINI_GAMES.map((game, i) => (
						<motion.button
							key={game.id}
							className="mini-game-card glass"
							onClick={() => {
								setActiveGame(game);
								setGameState('start');
							}}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: i * 0.1 }}
							whileHover={{ scale: 1.04, rotate: 0.5 }}
							whileTap={{ scale: 0.96 }}
						>
							<span className="mini-game-emoji">{game.emoji}</span>
							<h4>{game.name}</h4>
							<p>{game.description}</p>
						</motion.button>
					))}
				</div>
			</div>

			{/* Interactive Game Overlay Modals */}
			<AnimatePresence>
				{activeGame && (
					<motion.div
						className="game-modal-overlay"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
					>
						<motion.div
							className="game-modal glass"
							initial={{ scale: 0.85, y: 20 }}
							animate={{ scale: 1, y: 0 }}
							exit={{ scale: 0.85, y: 20 }}
							onClick={(e) => e.stopPropagation()}
							style={{ width: '100%', maxWidth: 460, padding: 24 }}
						>
							{/* Modal Header */}
							<div className="game-modal-header">
								<h3>{activeGame.emoji} {activeGame.name}</h3>
								<button className="close-game-btn" onClick={() => setActiveGame(null)} aria-label="Exit Game">
									<X size={18} />
								</button>
							</div>

							{/* 1. START STATE */}
							{gameState === 'start' && (
								<div className="game-start-pane">
									<p className="game-desc">{activeGame.description}</p>
									<div className="game-rules">
										<h5>Rules & Rewards</h5>
										<ul>
											{activeGame.id === 'emoji-match' && (
												<>
													<li>Flip cards to find identical DevOps/study pairs.</li>
													<li>Complete with minimum flips to score 100 points!</li>
												</>
											)}
											{activeGame.id === 'math-blitz' && (
												<>
													<li>Solve 5 arithmetic questions as quickly as possible.</li>
													<li>Each correct answer earns 20 points.</li>
												</>
											)}
											{activeGame.id === 'word-scramble' && (
												<>
													<li>Unscramble the letters to spell correct terms.</li>
													<li>5 words, 20 points each. Reads hints if stuck!</li>
												</>
											)}
											{activeGame.id === 'memory-cards' && (
												<>
													<li>Click a term card and then its definition.</li>
													<li>Secure all matches to win 100 points.</li>
												</>
											)}
											<li>Earn XP & Coins proportional to your final score!</li>
										</ul>
									</div>
									<AnimatedButton icon={Gamepad2} onClick={() => startGame(activeGame.id)}>
										Start Play
									</AnimatedButton>
								</div>
							)}

							{/* 2. PLAYING STATE */}
							{gameState === 'playing' && (
								<div className="game-playing-pane">
									{/* EMOJI MATCH GAMEPLAY */}
									{activeGame.id === 'emoji-match' && (
										<div className="emoji-match-board">
											<p className="game-sub-title">Match the matching pairs:</p>
											<div className="card-match-grid">
												{emojiCards.map((card, idx) => (
													<motion.button
														key={card.id}
														className={`match-card glass ${card.isFlipped || card.isMatched ? 'flipped' : ''}`}
														onClick={() => handleCardClick(idx)}
														whileHover={{ scale: card.isFlipped ? 1 : 1.05 }}
														whileTap={{ scale: 0.95 }}
													>
														{(card.isFlipped || card.isMatched) ? card.emoji : '❓'}
													</motion.button>
												))}
											</div>
										</div>
									)}

									{/* MATH BLITZ GAMEPLAY */}
									{activeGame.id === 'math-blitz' && (
										<div className="math-blitz-board">
											<div className="game-timer-bar">
												<span>⏱️ Time: <strong>{mathTimer}s</strong></span>
												<span>Q: <strong>{mathCount + 1}/5</strong></span>
											</div>
											<div className="math-question-card glass">
												<span>{mathQuestion}</span>
											</div>
											<div className="math-options-grid">
												{mathOptions.map((opt) => (
													<button
														key={opt}
														className="math-option-btn glass"
														onClick={() => handleMathAnswer(opt)}
													>
														{opt}
													</button>
												))}
											</div>
										</div>
									)}

									{/* WORD SCRAMBLE GAMEPLAY */}
									{activeGame.id === 'word-scramble' && (
										<div className="word-scramble-board">
											<p className="scramble-hints">💡 Hint: {scrambleList[scrambleIndex]?.hint}</p>
											<div className="scrambled-letters">
												{scrambledWord.split('').map((char, i) => (
													<span key={i} className="letter-tile">{char}</span>
												))}
											</div>
											<div className="scramble-submit-row">
												<input
													value={scrambleInput}
													onChange={(e) => setScrambleInput(e.target.value)}
													placeholder="Type unscrambled word..."
													disabled={scrambleFeedback !== ''}
													onKeyDown={(e) => e.key === 'Enter' && submitScramble()}
													aria-label="Your answer"
													required
												/>
												<AnimatedButton
													onClick={submitScramble}
													disabled={scrambleFeedback !== '' || !scrambleInput.trim()}
												>
													Submit
												</AnimatedButton>
											</div>
											{scrambleFeedback && (
												<p className={`scramble-feedback ${scrambleFeedback.startsWith('Correct') ? 'correct' : 'wrong'}`}>
													{scrambleFeedback}
												</p>
											)}
										</div>
									)}

									{/* STUDY MATCH GAMEPLAY */}
									{activeGame.id === 'memory-cards' && (
										<div className="study-match-board">
											<p className="game-sub-title">Link the Term to its Definition:</p>
											<div className="study-match-columns">
												<div className="study-match-column">
													<h5>Terms</h5>
													{matchTerms.map((t) => (
														<button
															key={t.id}
															className={`study-item-btn term glass ${selectedTerm?.id === t.id ? 'active' : ''} ${completedMatches.includes(t.id) ? 'matched' : ''}`}
															onClick={() => selectMatchItem('term', t)}
															disabled={completedMatches.includes(t.id)}
														>
															{t.text}
														</button>
													))}
												</div>
												<div className="study-match-column">
													<h5>Definitions</h5>
													{matchDefs.map((d) => (
														<button
															key={d.id}
															className={`study-item-btn definition glass ${selectedDef?.id === d.id ? 'active' : ''} ${completedMatches.includes(d.id) ? 'matched' : ''}`}
															onClick={() => selectMatchItem('def', d)}
															disabled={completedMatches.includes(d.id)}
														>
															{d.text}
														</button>
													))}
												</div>
											</div>
										</div>
									)}
								</div>
							)}

							{/* 3. ENDED STATE */}
							{gameState === 'ended' && (
								<div className="game-ended-pane">
									<Trophy size={48} className="game-trophy-icon" />
									<h4>Game Complete!</h4>
									<p>Excellent effort. You scored <strong>{score} points</strong>!</p>
									
									<div className="game-rewards-box glass">
										<h5>🎁 Rewards Claimable</h5>
										<div className="game-rewards-row">
											<span>⭐ +{earnedXp} XP</span>
											<span>🪙 +{earnedCoins} Coins</span>
										</div>
									</div>

									<div className="game-buttons-row">
										<button className="btn-secondary" onClick={() => startGame(activeGame.id)}>
											<RotateCcw size={16} /> Play Again
										</button>
										<AnimatedButton icon={Award} onClick={claimGameRewards}>
											Claim Rewards
										</AnimatedButton>
									</div>
								</div>
							)}
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
