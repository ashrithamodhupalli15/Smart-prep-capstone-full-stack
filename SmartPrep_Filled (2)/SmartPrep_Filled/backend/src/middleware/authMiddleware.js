const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
	const authHeader = req.headers.authorization || '';
	const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
	if (!token) {
		return res.status(401).json({ message: 'Authorization token is required' });
	}
	try {
		const payload = jwt.verify(token, process.env.JWT_SECRET || 'supersecretkey');
		req.user = payload;
		next();
	} catch (error) {
		return res.status(401).json({ message: 'Invalid or expired token' });
	}
};
