const app = require('./app');
const sequelize = require('./config/db');
const initDb = require('./config/initDb');

const port = process.env.PORT || 5000;

const startServer = () => {
	app.listen(port, () => console.log(`Server running on port ${port}`));
};

async function boot() {
	try {
		await initDb();
		await sequelize.sync();
		console.log('Database synced');
		startServer();
	} catch (error) {
		console.error('Unable to initialize and sync database:', error.message);
		console.warn('Starting server in demo mode (mock data enabled)');
		startServer();
	}
}

boot();

