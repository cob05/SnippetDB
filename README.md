# SnippetDB - Code Snippet Manager

A modern web application for managing and organizing code snippets. Built with Flask (backend) and React (frontend), SnippetDB provides a clean interface to create, read, update, and delete code snippets with powerful search and filtering capabilities.

## Tech Stack

| Component | Technology |
|-----------|------------|
| **Backend** | Flask 3.0.0, Flask-SQLAlchemy, Flask-CORS |
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS |
| **Database** | SQLite (with SQLAlchemy ORM) |
| **Containerization** | Docker, Docker Compose |
| **Syntax Highlighting** | react-syntax-highlighter |
| **HTTP Client** | Axios |
| **Routing** | React Router DOM |
| **Icons** | Lucide React |

## Features

- **Full CRUD Operations** - Create, read, update, and delete code snippets
- **Search Functionality** - Search snippets by title and description
- **Language Filtering** - Filter snippets by programming language
- **Syntax Highlighting** - Beautiful code display with language-specific highlighting
- **Dark/Light Mode** - Toggle between dark and light themes
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Real-time Updates** - Instant feedback when adding or editing snippets
- **Code Copying** - One-click copy code to clipboard
- **Modal Interface** - Clean modal dialogs for viewing and editing snippets
- **Error Handling** - Comprehensive error messages and validation
- **Empty States** - Friendly empty state messages when no snippets exist
- **Loading States** - Visual feedback during data fetching

## Prerequisites

### Required Software

| Software | Minimum Version | Recommended Version |
|----------|-----------------|---------------------|
| Python | 3.10+ | 3.11+ |
| Node.js | 18+ | 20+ |
| npm | 9+ | 10+ |
| Docker (optional) | 20.10+ | 24+ |
| Docker Compose (optional) | 2.0+ | 2.20+ |

### Required Tools

- **git** - For cloning the repository
- **pip** - Python package manager (included with Python)
- **npm** - Node.js package manager (included with Node.js)

## Project Structure

```
SnippetDB/
├── backend/
│   ├── .dockerignore          # Docker ignore patterns
│   ├── Dockerfile             # Backend container image
│   ├── app.py                 # Flask application and API endpoints
│   ├── instance/              # SQLite database directory (created at runtime)
│   ├── requirements.txt       # Python dependencies
│   └── seed_data.py           # Database seeding script
├── frontend/
│   ├── .dockerignore          # Docker ignore patterns
│   ├── Dockerfile             # Frontend container image
│   ├── index.html             # HTML entry point
│   ├── nginx.conf             # Nginx configuration for production
│   ├── package.json           # Node.js dependencies and scripts
│   ├── postcss.config.js      # PostCSS configuration
│   ├── tailwind.config.js     # Tailwind CSS configuration
│   ├── tsconfig.json          # TypeScript configuration
│   ├── tsconfig.node.json     # TypeScript config for Node.js
│   ├── vite.config.ts         # Vite build configuration
│   └── src/
│       ├── App.tsx            # Main React application component
│       ├── index.css          # Global styles
│       ├── main.tsx           # React entry point
│       ├── vite-env.d.ts      # Vite type definitions
│       ├── components/        # React components
│       │   ├── CodeHighlighter.tsx   # Syntax highlighting component
│       │   ├── EditorModal.tsx       # Modal for creating/editing snippets
│       │   ├── EmptyState.tsx        # Empty state display
│       │   ├── FilterDropdown.tsx    # Language filter dropdown
│       │   ├── Header.tsx            # Application header
│       │   ├── LoadingSpinner.tsx    # Loading indicator
│       │   ├── SearchBar.tsx         # Search input component
│       │   ├── SnippetCard.tsx       # Individual snippet card
│       │   ├── SnippetList.tsx       # List of snippet cards
│       │   ├── SnippetModal.tsx      # Modal for viewing snippets
│       │   └── ThemeToggle.tsx       # Dark/light mode toggle
│       ├── contexts/          # React contexts
│       │   └── ThemeContext.tsx      # Theme management context
│       ├── hooks/             # Custom React hooks
│       │   ├── useSnippets.ts        # Snippet data fetching hook
│       │   └── useTheme.ts           # Theme management hook
│       ├── pages/             # Page components
│       │   ├── Dashboard.tsx          # Main dashboard page
│       │   └── NotFound.tsx           # 404 error page
│       ├── services/          # API services
│       │   └── api.ts                 # Axios API client
│       └── types/             # TypeScript type definitions
│           └── snippet.ts            # Snippet data types
├── docker-compose.yml         # Docker Compose configuration
└── README.md                  # This file
```

## Installation & Setup

### Option 1: Using Docker Compose (Recommended)

This is the easiest way to run SnippetDB as it handles all dependencies automatically.

#### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd SnippetDB
```

#### Step 2: Build and Start Containers

```bash
docker-compose up --build
```

This command will:
- Build the backend and frontend Docker images
- Start both services
- Create a volume for persistent database storage

#### Step 3: Access the Application

Once the containers are running, open your browser and navigate to:

```
http://localhost
```

The frontend is served on port 80, and the backend API is available on port 5000.

#### Step 4: Stop the Containers

To stop the running containers:

```bash
docker-compose down
```

To stop and remove all data (including the database):

```bash
docker-compose down -v
```

### Option 2: Running Without Docker

If you prefer to run the application directly on your machine.

#### Backend Setup

1. **Navigate to the backend directory:**

```bash
cd backend
```

2. **Create a virtual environment (recommended):**

```bash
python -m venv venv
```

3. **Activate the virtual environment:**

- On Windows:
```bash
venv\Scripts\activate
```

- On macOS/Linux:
```bash
source venv/bin/activate
```

4. **Install Python dependencies:**

```bash
pip install -r requirements.txt
```

5. **Run the Flask server:**

```bash
python app.py
```

The backend will start on `http://localhost:5000`

#### Frontend Setup

1. **Open a new terminal and navigate to the frontend directory:**

```bash
cd frontend
```

2. **Install Node.js dependencies:**

```bash
npm install
```

3. **Run the Vite development server:**

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

#### Running Both Services Concurrently

You need to run both the backend and frontend simultaneously. Here are some options:

**Option A: Use two separate terminal windows**
- Terminal 1: Run the backend (as shown above)
- Terminal 2: Run the frontend (as shown above)

**Option B: Use a process manager like `concurrently`**

1. Install concurrently globally:
```bash
npm install -g concurrently
```

2. Run both services from the root directory:
```bash
concurrently "cd backend && python app.py" "cd frontend && npm run dev"
```

## Database Seeding

The `seed_data.py` script populates the database with example code snippets across multiple programming languages.

### Running the Seed Script

#### From Docker

1. **Access the backend container:**

```bash
docker exec -it snippetdb-backend bash
```

2. **Run the seed script:**

```bash
python seed_data.py
```

3. **Exit the container:**

```bash
exit
```

#### Without Docker

1. **Navigate to the backend directory:**

```bash
cd backend
```

2. **Run the seed script:**

```bash
python seed_data.py
```

### Seeded Data

The seed script creates 8 example snippets in the following languages:

| Title | Language | Tags |
|-------|----------|------|
| Python File Reader with Context Manager | Python | file-handling, utility, error-handling |
| JavaScript Debounce Function | JavaScript | utility, performance, event-handling |
| HTML Card Component Template | HTML | component, template, accessibility |
| CSS Fade In Animation | CSS | animation, keyframes, utility |
| SQL Join Query with Aggregation | SQL | join, aggregation, query |
| TypeScript API Response Interface | TypeScript | types, interfaces, api |
| Bash Backup Script | Bash | backup, automation, shell-script |
| JSON Configuration Example | JSON | configuration, settings, example |

## API Documentation

The backend provides a RESTful API for managing code snippets. All endpoints return JSON responses.

### Base URL

```
http://localhost:5000/api
```

### Endpoints

#### 1. Get All Snippets

Retrieve all snippets with optional search filtering.

**Endpoint:** `GET /api/snippets`

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| search | string | No | Search query to filter by title or description |

**Request Example:**

```bash
# Get all snippets
curl http://localhost:5000/api/snippets

# Search snippets
curl "http://localhost:5000/api/snippets?search=python"
```

**Response Format (200 OK):**

```json
[
  {
    "id": 1,
    "title": "Python File Reader with Context Manager",
    "description": "A utility function to read file contents safely...",
    "code": "def read_file_safely(filepath):\n    ...",
    "language": "Python",
    "tags": "file-handling, utility, error-handling",
    "created_at": "2024-01-01T12:00:00",
    "updated_at": "2024-01-01T12:00:00"
  }
]
```

---

#### 2. Get Single Snippet

Retrieve a specific snippet by ID.

**Endpoint:** `GET /api/snippets/<id>`

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | The snippet ID |

**Request Example:**

```bash
curl http://localhost:5000/api/snippets/1
```

**Response Format (200 OK):**

```json
{
  "id": 1,
  "title": "Python File Reader with Context Manager",
  "description": "A utility function to read file contents safely...",
  "code": "def read_file_safely(filepath):\n    ...",
  "language": "Python",
  "tags": "file-handling, utility, error-handling",
  "created_at": "2024-01-01T12:00:00",
  "updated_at": "2024-01-01T12:00:00"
}
```

**Error Response (404 Not Found):**

```json
{
  "error": "Snippet not found"
}
```

---

#### 3. Create Snippet

Create a new code snippet.

**Endpoint:** `POST /api/snippets`

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | string | Yes | Unique title for the snippet |
| description | string | No | Description of the snippet |
| code | string | Yes | The code content |
| language | string | Yes | Programming language |
| tags | string | No | Comma-separated tags |

**Request Example:**

```bash
curl -X POST http://localhost:5000/api/snippets \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Hello World",
    "description": "A simple hello world example",
    "code": "print(\"Hello, World!\")",
    "language": "Python",
    "tags": "beginner, example"
  }'
```

**Response Format (201 Created):**

```json
{
  "id": 2,
  "title": "Hello World",
  "description": "A simple hello world example",
  "code": "print(\"Hello, World!\")",
  "language": "Python",
  "tags": "beginner, example",
  "created_at": "2024-01-01T12:30:00",
  "updated_at": "2024-01-01T12:30:00"
}
```

**Error Response (400 Bad Request):**

```json
{
  "error": "Missing required fields: title, code, language"
}
```

```json
{
  "error": "A snippet with this title already exists"
}
```

---

#### 4. Update Snippet

Update an existing snippet.

**Endpoint:** `PUT /api/snippets/<id>`

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | The snippet ID |

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | string | No | New title for the snippet |
| description | string | No | New description |
| code | string | No | New code content |
| language | string | No | New programming language |
| tags | string | No | New comma-separated tags |

**Request Example:**

```bash
curl -X PUT http://localhost:5000/api/snippets/1 \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Updated description",
    "tags": "file-handling, utility, error-handling, updated"
  }'
```

**Response Format (200 OK):**

```json
{
  "id": 1,
  "title": "Python File Reader with Context Manager",
  "description": "Updated description",
  "code": "def read_file_safely(filepath):\n    ...",
  "language": "Python",
  "tags": "file-handling, utility, error-handling, updated",
  "created_at": "2024-01-01T12:00:00",
  "updated_at": "2024-01-01T13:00:00"
}
```

**Error Response (404 Not Found):**

```json
{
  "error": "Snippet not found"
}
```

---

#### 5. Delete Snippet

Delete a snippet by ID.

**Endpoint:** `DELETE /api/snippets/<id>`

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | The snippet ID |

**Request Example:**

```bash
curl -X DELETE http://localhost:5000/api/snippets/1
```

**Response Format (200 OK):**

```json
{
  "message": "Snippet deleted successfully"
}
```

**Error Response (404 Not Found):**

```json
{
  "error": "Snippet not found"
}
```

---

### Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request - Invalid input or missing required fields |
| 404 | Not Found - Resource doesn't exist |
| 500 | Internal Server Error |

## Development Notes

### Adding New Features

#### Backend Changes

1. **Add new API endpoints** in [`backend/app.py`](backend/app.py)
2. **Update the Snippet model** if adding new fields
3. **Run migrations** if database schema changes (currently using auto-create)
4. **Test endpoints** with curl or Postman

#### Frontend Changes

1. **Add new components** in [`frontend/src/components/`](frontend/src/components/)
2. **Update types** in [`frontend/src/types/snippet.ts`](frontend/src/types/snippet.ts)
3. **Add API methods** in [`frontend/src/services/api.ts`](frontend/src/services/api.ts)
4. **Update routing** in [`frontend/src/App.tsx`](frontend/src/App.tsx)

### Code Structure Overview

**Backend:**
- [`app.py`](backend/app.py) - Main Flask application with all API endpoints
- [`seed_data.py`](backend/seed_data.py) - Database seeding script
- [`requirements.txt`](backend/requirements.txt) - Python dependencies

**Frontend:**
- **Components** - Reusable UI components
- **Contexts** - Global state management (Theme)
- **Hooks** - Custom React hooks for data fetching and logic
- **Pages** - Route-level components
- **Services** - API communication layer
- **Types** - TypeScript type definitions

### Environment Variables

Currently, the application uses default configurations. The following can be configured:

**Backend:**
- `FLASK_ENV` - Flask environment (development/production)
- `FLASK_APP` - Flask application entry point
- `SQLALCHEMY_DATABASE_URI` - Database connection string

**Frontend:**
- `VITE_API_BASE_URL` - Backend API base URL (default: http://localhost:5000)

### Styling

The application uses Tailwind CSS for styling. To customize:

1. Edit [`frontend/tailwind.config.js`](frontend/tailwind.config.js) for theme customization
2. Add custom styles in [`frontend/src/index.css`](frontend/src/index.css)
3. Use Tailwind utility classes in components

## Troubleshooting

### Common Issues and Solutions

#### Port Already in Use

**Problem:** `Error: listen EADDRINUSE: address already in use`

**Solutions:**

1. **Find and kill the process using the port:**

- On Windows:
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

- On macOS/Linux:
```bash
lsof -ti:5000 | xargs kill -9
```

2. **Change the port in the configuration:**
- Backend: Edit [`backend/app.py`](backend/app.py) line 184
- Frontend: Edit [`frontend/vite.config.ts`](frontend/vite.config.ts)

#### Docker Container Issues

**Problem:** Containers fail to start or build

**Solutions:**

1. **Rebuild containers from scratch:**
```bash
docker-compose down
docker-compose build --no-cache
docker-compose up
```

2. **Check container logs:**
```bash
docker-compose logs backend
docker-compose logs frontend
```

3. **Remove all Docker data and start fresh:**
```bash
docker-compose down -v
docker system prune -a
```

#### Database Issues

**Problem:** Database not found or corrupted

**Solutions:**

1. **Delete the database file and let it recreate:**
```bash
rm backend/instance/snippets.db
```

2. **Re-seed the database:**
```bash
cd backend
python seed_data.py
```

#### Dependency Installation Issues

**Problem:** `pip install` or `npm install` fails

**Solutions:**

1. **Clear pip cache and reinstall:**
```bash
pip cache purge
pip install -r requirements.txt
```

2. **Clear npm cache and reinstall:**
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

3. **Use a virtual environment for Python dependencies:**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

#### CORS Errors

**Problem:** Browser shows CORS errors when accessing the API

**Solutions:**

1. **Ensure Flask-CORS is properly configured** in [`backend/app.py`](backend/app.py)
2. **Check that the frontend is making requests to the correct backend URL**
3. **If running locally, ensure both services are on the same origin or properly configured**

#### Frontend Build Issues

**Problem:** `npm run build` fails

**Solutions:**

1. **Check TypeScript errors:**
```bash
npx tsc --noEmit
```

2. **Run ESLint to check for linting issues:**
```bash
npm run lint
```

3. **Clear Vite cache:**
```bash
rm -rf node_modules/.vite
npm run build
```

### Getting Help

If you encounter issues not covered here:

1. Check the Docker container logs: `docker-compose logs`
2. Check browser console for frontend errors
3. Check terminal output for backend errors
4. Verify all prerequisites are installed correctly
5. Ensure you're using compatible versions of Python and Node.js

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Happy Coding!** 🚀

If you find this project helpful, please consider giving it a ⭐ on GitHub!
