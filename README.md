# Dashboard Management System

A full-stack dashboard application for managers and employees with task management, polling system, and email notifications.

## Features

### For Managers
- Create and assign tasks to employees
- Track task progress and status
- Create polls for team decisions
- View poll results and analytics
- Manage user accounts
- Email notifications for task assignments

### For Employees
- View assigned tasks
- Update task status
- Participate in polls
- Receive email notifications

### Technical Features
- JWT-based authentication
- Role-based access control
- Real-time email notifications
- RESTful API design
- Modern React frontend
- PostgreSQL database
- Docker containerization

## Tech Stack

### Backend
- **Spring Boot 3.2.0** - Main framework
- **Spring Security** - Authentication & authorization
- **Spring Data JPA** - Database operations
- **PostgreSQL** - Database
- **JWT** - Token-based authentication
- **Spring Mail** - Email notifications

### Frontend
- **React.js** - UI framework
- **TailwindCSS** - Styling
- **Axios** - HTTP client
- **React Router** - Navigation

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## Project Structure

```
dashboard-app/
├── backend/                          # Spring Boot API
│   ├── src/main/java/com/dashboard/
│   │   ├── DashboardApplication.java
│   │   ├── config/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── model/
│   │   ├── dto/
│   │   └── security/
│   ├── src/main/resources/
│   └── pom.xml
├── frontend/                         # React App
├── docker-compose.yml
├── Dockerfile
└── README.md
```

## Quick Start

### Prerequisites
- Docker and Docker Compose
- Java 17 (for local development)
- Node.js 16+ (for frontend development)
- PostgreSQL (for local development)

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dashboard-app
   ```

2. **Set up environment variables**
   ```bash
   # Create .env file
   cp .env.example .env
   
   # Edit .env file with your email credentials
   MAIL_USERNAME=your-email@gmail.com
   MAIL_PASSWORD=your-app-password
   JWT_SECRET=your-super-secret-jwt-key
   ```

3. **Start the application**
   ```bash
   docker-compose up -d
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - Database: localhost:5432

### Local Development

#### Backend Setup

1. **Install dependencies**
   ```bash
   cd backend
   mvn clean install
   ```

2. **Configure database**
   - Create PostgreSQL database: `dashboard_db`
   - Update `application.yml` with your database credentials

3. **Run the application**
   ```bash
   mvn spring-boot:run
   ```

#### Frontend Setup

1. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start development server**
   ```bash
   npm start
   ```

## API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/auth/register` | Register new user |

### Task Endpoints

| Method | Endpoint | Description | Role Required |
|--------|----------|-------------|---------------|
| POST | `/api/tasks` | Create task | MANAGER |
| GET | `/api/tasks` | Get user's tasks | ALL |
| GET | `/api/tasks/assigned` | Get assigned tasks | ALL |
| GET | `/api/tasks/created` | Get created tasks | MANAGER |
| GET | `/api/tasks/{id}` | Get task by ID | ALL |
| PUT | `/api/tasks/{id}/status` | Update task status | ALL |
| DELETE | `/api/tasks/{id}` | Delete task | MANAGER |

### Poll Endpoints

| Method | Endpoint | Description | Role Required |
|--------|----------|-------------|---------------|
| POST | `/api/polls` | Create poll | MANAGER |
| GET | `/api/polls` | Get active polls | ALL |
| GET | `/api/polls/created` | Get created polls | MANAGER |
| GET | `/api/polls/{id}` | Get poll by ID | ALL |
| POST | `/api/polls/{id}/vote` | Vote in poll | ALL |
| GET | `/api/polls/{id}/results` | Get poll results | ALL |
| PUT | `/api/polls/{id}/close` | Close poll | MANAGER |

### User Endpoints

| Method | Endpoint | Description | Role Required |
|--------|----------|-------------|---------------|
| GET | `/api/users` | Get all users | MANAGER |
| GET | `/api/users/role/{role}` | Get users by role | MANAGER |
| GET | `/api/users/{id}` | Get user by ID | MANAGER |
| POST | `/api/users` | Create user | MANAGER |
| PUT | `/api/users/{id}` | Update user | MANAGER |
| DELETE | `/api/users/{id}` | Delete user | MANAGER |

## Sample Data

The application comes with sample data for testing:

### Users
- **Manager**: manager@company.com / password123
- **Employee 1**: employee1@company.com / password123
- **Employee 2**: employee2@company.com / password123
- **Employee 3**: employee3@company.com / password123

### Sample Tasks
- Complete Project Documentation (HIGH priority)
- Review Code Changes (MEDIUM priority)
- Setup Development Environment (COMPLETED)
- Bug Fix in Login Module (URGENT priority)

### Sample Polls
- Team Lunch Preference (Active)
- Meeting Time Preference (Active)
- Office Decoration Theme (Closed)

## Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MAIL_USERNAME` | Gmail username | your-email@gmail.com |
| `MAIL_PASSWORD` | Gmail app password | your-app-password |
| `JWT_SECRET` | JWT signing secret | your-super-secret-jwt-key |
| `SPRING_DATASOURCE_URL` | Database URL | jdbc:postgresql://localhost:5432/dashboard_db |
| `SPRING_DATASOURCE_USERNAME` | Database username | postgres |
| `SPRING_DATASOURCE_PASSWORD` | Database password | password |

### Email Configuration

To enable email notifications:

1. **Enable 2-factor authentication** on your Gmail account
2. **Generate an app password** for the application
3. **Set environment variables**:
   ```bash
   MAIL_USERNAME=your-email@gmail.com
   MAIL_PASSWORD=your-app-password
   ```

## Testing

### API Testing

Import the provided Postman collection:
```bash
Dashboard_API.postman_collection.json
```

### Manual Testing

1. **Login as Manager**
   - Email: manager@company.com
   - Password: password123

2. **Create a task**
   - Navigate to Tasks page
   - Click "Create Task"
   - Fill in details and assign to an employee

3. **Create a poll**
   - Navigate to Polls page
   - Click "Create Poll"
   - Add options and set expiration

4. **Login as Employee**
   - Email: employee1@company.com
   - Password: password123

5. **Update task status**
   - View assigned tasks
   - Click on a task and update status

6. **Vote in poll**
   - View active polls
   - Select an option and vote

## Deployment

### Production Deployment

1. **Update environment variables** for production
2. **Build Docker images**:
   ```bash
   docker-compose build
   ```
3. **Deploy to your preferred platform**:
   - AWS ECS
   - Google Cloud Run
   - Azure Container Instances
   - Heroku
   - Railway
   - Render

### Environment-Specific Configurations

Create different configuration files:
- `application-dev.yml` - Development
- `application-prod.yml` - Production
- `application-test.yml` - Testing

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## Roadmap

### Future Features
- [ ] Real-time notifications (WebSocket)
- [ ] File upload for tasks
- [ ] Advanced reporting and analytics
- [ ] Mobile app
- [ ] Integration with external tools (Slack, Teams)
- [ ] AI-powered task suggestions
- [ ] Calendar integration
- [ ] Time tracking
- [ ] Project management features 