
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const createToken = (user) => {
	return jwt.sign(
		{ id: user.id, name: user.name, email: user.email, role: user.role },
		process.env.JWT_SECRET || 'supersecretkey',
		{ expiresIn: '7d' }
	);
};

exports.register = async (req, res, next) => {
	try {
		const { name, email, password } = req.body;
		if (!name || !email || !password) {
			return res.status(400).json({ message: 'Missing required fields' });
		}

		const existing = await User.findOne({ where: { email } });
		if (existing) {
			return res.status(409).json({ message: 'Email already registered' });
		}

		const hashedPassword = await bcrypt.hash(password, 10);
		const user = await User.create({ name, email, password: hashedPassword, role: 'student' });
		const token = createToken(user);
		res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
	} catch (error) {
		next(error);
	}
};

exports.login = async (req, res, next) => {
	try {
		const { email, password } = req.body;
		if (!email || !password) {
			return res.status(400).json({ message: 'Missing email or password' });
		}

		const user = await User.findOne({ where: { email } });
		if (!user || !(await bcrypt.compare(password, user.password))) {
			return res.status(401).json({ message: 'Invalid credentials' });
		}

		const token = createToken(user);
		res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
	} catch (error) {
		next(error);
	}
};
