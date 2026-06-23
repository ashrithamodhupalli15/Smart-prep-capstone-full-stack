const jwt = require('jsonwebtoken');

const demoUser = { id: 0, name: 'Bhavya', email: 'demo@smartprep.com', role: 'student' };

module.exports = (req, res, next) => {
	const authHeader = req.headers.authorization || '';
	const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

	if (!token) {
		req.user = demoUser;
		return next();
	}

	try {
		const payload = jwt.verify(token, process.env.JWT_SECRET || 'supersecretkey');
		req.user = payload;
		next();
	} catch (error) {
		req.user = demoUser;
		next();
	}
};
