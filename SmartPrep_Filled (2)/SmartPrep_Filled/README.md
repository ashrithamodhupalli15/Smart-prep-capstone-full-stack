# SmartPrep

DevOps-based automated competitive exam preparation and learning management platform.

## Overview

SmartPrep is a full-stack application for competitive exam preparation featuring:
- **Frontend**: React + Vite with modern dark theme UI
- **Backend**: Node.js/Express API with JWT authentication
- **Database**: MySQL with relational schema for exams, users, quizzes, and results
- **DevOps**: Docker Compose, Jenkins pipeline, and GitHub Actions CI/CD

## Project Structure

```
.
├── frontend/              # React Vite application
│   ├── src/
│   │   ├── components/   # Reusable UI components (Hero, Features, etc.)
│   │   ├── pages/        # Page components (Home, Login, Dashboard, etc.)
│   │   ├── services/     # API client and service wrappers
│   │   ├── App.jsx       # Main app with routes
│   │   ├── main.jsx      # React entrypoint
│   │   └── App.css       # Global dark theme styles
│   ├── Dockerfile        # Multi-stage React build → Nginx
│   ├── package.json      # Frontend dependencies
│   └── vite.config.js    # Vite build config
├── backend/              # Express.js API
│   ├── src/
│   │   ├── controllers/  # Request handlers (auth, quiz, planner, analytics)
│   │   ├── models/       # Sequelize ORM models
│   │   ├── routes/       # API route definitions
│   │   ├── middleware/   # Auth & error handling
│   │   ├── config/       # Database connection
│   │   ├── app.js        # Express app setup
│   │   └── server.js     # Server startup
│   ├── Dockerfile        # Node.js production image
│   ├── package.json      # Backend dependencies
│   └── .env              # Environment configuration
├── database/
│   ├── schema.sql        # MySQL table definitions
│   └── seed.sql          # Sample data
├── docker/
│   └── nginx.conf        # Nginx reverse proxy for frontend
├── jenkins/
│   └── Jenkinsfile       # Jenkins pipeline stages
├── .github/
│   └── workflows/
│       └── ci.yml        # GitHub Actions CI/CD workflow
├── docker-compose.yml    # Multi-container orchestration
└── README.md             # This file
```

## Quick Start

### Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for local development)
- MySQL 8.0 (if running outside containers)

### Option 1: Docker Compose (Recommended)

```bash
# Clone and navigate
git clone <repo-url>
cd SmartPrep_Filled

# Build and start all services
docker compose up --build

# Services will be available at:
# Frontend:  http://localhost:3000
# Backend:   http://localhost:5000
# Database:  localhost:3306
```

### Option 2: Local Development

**Backend:**
```bash
cd backend
npm install
npm run dev        # Requires MySQL running on port 3306
```

**Frontend (in another terminal):**
```bash
cd frontend
npm install
npm run dev        # Runs on http://localhost:5173
```

## API Endpoints

### Authentication
- `POST /api/auth/register` — Create new account
- `POST /api/auth/login` — Login and get JWT token

### Quiz
- `GET /api/quiz/list` — List all exams (requires auth)
- `GET /api/quiz/questions` — Get practice questions (requires auth)
- `POST /api/quiz/submit` — Submit quiz answers (requires auth)

### Planner
- `GET /api/planner/daily` — Get daily tasks (requires auth)

### Analytics
- `GET /api/analytics/summary` — Get progress summary (requires auth)

### Health Check
- `GET /api/health` — Service status (no auth required)

## Database Schema

**Tables:**
- `users` — Student accounts with roles (student/admin)
- `exams` — Competitive exams (UPSC, SSC, Banking, Railway, etc.)
- `quiz_questions` — MCQ questions with options and explanations
- `results` — Quiz attempt results and scores
- `study_materials` — PDF notes, video links, and resources
- `announcements` — Platform notifications
- `leaderboard` — Student rankings and weekly/monthly scores

## DevOps Workflow

### GitHub Actions CI Pipeline
Triggers on push/PR to `main` or `develop`:
1. Install dependencies (backend + frontend)
2. Run tests
3. Build React app → Vite output
4. Build Docker images for frontend, backend
5. Deploy with Docker Compose
6. Health check

### Jenkins Pipeline
Manual or scheduled trigger:
1. Checkout code
2. Install backend & frontend packages
3. Run backend tests
4. Build Docker images
5. Push to registry (optional)
6. Deploy locally with `docker compose up`

### Docker Architecture

```
Internet
  ↓
  └─ Nginx:80 (frontend container)
      ├─ Serves React build
      └─ Proxy /api → backend:5000

Backend (Node.js):5000
  ├─ Auth middleware (JWT verification)
  ├─ Route handlers
  └─ Sequelize ORM
      ↓
  MySQL:3306 (database)
      ├─ Reads schema.sql on startup
      └─ Persists in db_data volume
```

## Authentication Flow

1. User registers or logs in via frontend
2. Backend validates credentials, generates JWT token
3. Frontend stores token in localStorage
4. API interceptor attaches token to every request: `Authorization: Bearer <token>`
5. Backend middleware validates token on protected routes
6. Token expires in 7 days

## Configuration

### Backend Environment (`.env`)
```
PORT=5000
DB_HOST=db
DB_PORT=3306
DB_NAME=smartprep
DB_USER=smartprep
DB_PASSWORD=welcome123
JWT_SECRET=supersecretkey
NODE_ENV=production
```

### Frontend API Base
- Development: Vite proxy → http://localhost:5000
- Production: Nginx proxy → http://backend:5000 (Docker network)

## Development Notes

### Adding a New API Endpoint

1. **Create controller** in `backend/src/controllers/newController.js`
   ```javascript
   exports.getData = (req, res) => {
     res.json({ data: [] });
   };
   ```

2. **Create route** in `backend/src/routes/newRoutes.js`
   ```javascript
   const router = require('express').Router();
   const controller = require('../controllers/newController');
   const authMiddleware = require('../middleware/authMiddleware');
   
   router.get('/data', authMiddleware, controller.getData);
   module.exports = router;
   ```

3. **Register route** in `backend/src/app.js`
   ```javascript
   app.use('/api/new', require('./routes/newRoutes'));
   ```

### Adding a New Frontend Page

1. Create page in `frontend/src/pages/NewPage.jsx`
2. Add route in `frontend/src/App.jsx`
3. Link from `frontend/src/components/Navbar.jsx`

### Database Migration

To add a new table:
1. Modify `database/schema.sql`
2. Add seeding to `database/seed.sql` if needed
3. Restart containers: `docker compose restart db`

## Testing

### Backend Tests
```bash
cd backend
npm test
```

### Build Production Frontend
```bash
cd frontend
npm run build    # Creates dist/ folder
```

### Docker Build Test
```bash
docker compose build    # Builds all images
```

## Deployment

### Local Docker Compose
```bash
docker compose up -d    # Run in background
docker compose logs -f  # View logs
docker compose down     # Stop all services
```

### Production Checklist
- [ ] Update JWT_SECRET in `.env`
- [ ] Change DB passwords
- [ ] Set NODE_ENV=production
- [ ] Configure reverse proxy (Nginx/Apache)
- [ ] Enable HTTPS/SSL
- [ ] Set up monitoring/logging
- [ ] Configure persistent volumes for database
- [ ] Set up backup strategy

## Troubleshooting

**Database connection refused:**
```bash
docker compose logs db    # Check MySQL startup
docker compose restart db # Restart service
```

**Frontend can't reach backend API:**
- Check Nginx proxy config: `docker/nginx.conf`
- Verify backend container is running: `docker compose ps`
- Check backend health: `curl http://localhost:5000/api/health`

**Port already in use:**
```bash
# Change ports in docker-compose.yml or use:
docker compose down    # Clean up old containers
```

## Code Quality

- **ESLint**: Run linting (configure as needed)
- **Error Handling**: Try-catch in async controllers
- **Input Validation**: Middleware validates incoming data
- **SQL Injection**: Sequelize ORM prevents SQL injection
- **XSS Protection**: React auto-escapes JSX

## License

MIT - See LICENSE file

## Support

For issues, see GitHub Issues or contact the development team.

---

**Last Updated:** 2026-06-17  
**Stack:** React 18 + Express 4 + MySQL 8 + Docker + GitHub Actions + Jenkins
