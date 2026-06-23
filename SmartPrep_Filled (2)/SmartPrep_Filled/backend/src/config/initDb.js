const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const dbConfig = {
	host: process.env.DB_HOST || 'localhost',
	port: parseInt(process.env.DB_PORT || '3306', 10),
	user: process.env.DB_USER || 'smartprep',
	password: process.env.DB_PASSWORD || 'welcome123'
};

async function initializeDatabase() {
	let connection;
	try {
		console.log('Initializing database setup...');
		// Connect to MySQL server first (without database name)
		connection = await mysql.createConnection({
			host: dbConfig.host,
			port: dbConfig.port,
			user: dbConfig.user,
			password: dbConfig.password,
			multipleStatements: true
		});

		// Create database if not exists
		console.log(`Ensuring database '${process.env.DB_NAME || 'smartprep'}' exists...`);
		await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'smartprep'}\``);
		await connection.query(`USE \`${process.env.DB_NAME || 'smartprep'}\``);

		// Check if table 'users' exists
		const [tables] = await connection.query("SHOW TABLES LIKE 'users'");
		if (tables.length === 0) {
			console.log('Tables not found. Initializing schema and seed data...');

			// Read schema.sql
			const schemaPath = path.join(__dirname, '..', '..', '..', 'database', 'schema.sql');
			if (fs.existsSync(schemaPath)) {
				let schemaSql = fs.readFileSync(schemaPath, 'utf8');
				// Strip comments starting with -- or # and remove CREATE DATABASE/USE if needed
				schemaSql = schemaSql.replace(/CREATE DATABASE[\s\S]*?USE\s+\w+;/gi, ''); // remove creation if duplicate
				await connection.query(schemaSql);
				console.log('Database schema created successfully.');
			} else {
				console.warn('schema.sql not found at ' + schemaPath);
			}

			// Read seed.sql
			const seedPath = path.join(__dirname, '..', '..', '..', 'database', 'seed.sql');
			if (fs.existsSync(seedPath)) {
				const seedSql = fs.readFileSync(seedPath, 'utf8');
				await connection.query(seedSql);
				console.log('Seed data inserted successfully.');
			} else {
				console.warn('seed.sql not found at ' + seedPath);
			}
		} else {
			console.log('Database tables already exist. Skipping schema initialization.');
		}
	} catch (error) {
		console.error('Error initializing database:', error.message);
		throw error;
	} finally {
		if (connection) {
			await connection.end();
		}
	}
}

module.exports = initializeDatabase;
