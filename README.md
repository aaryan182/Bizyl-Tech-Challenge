# 🚀 Bizyl Tech Challenge - Job Board Application

A modern job board application built with React frontend and Node.js backend, featuring job listing, filtering and management capabilities.

## 🎯 Overview

This project is a full stack job board application that allows users to:

- View job listings sorted by posting date
- Filter jobs by type (full-time, part-time, remote)
- Add new job postings with validation
- Experience a responsive and user-friendly interface


### 🔧 Backend Features

- **RESTful API**: Clean API endpoints for job management
- **Input Validation**: Comprehensive validation for job postings
- **Error Handling**: Proper error responses and status codes
- **Data Sorting**: Jobs automatically sorted by posting date (newest first)

### 📊 Data Management

- **Job Types**: Support for full-time, part-time, and remote positions
- **Salary Display**: Formatted salary display with proper number formatting
- **Date Handling**: Proper date formatting and sorting
- **Search & Filter**: Client-side filtering for optimal performance

## 🏗️ Architecture

```mermaid
graph TB
    subgraph "Frontend (React)"
        A[JobList Component] --> B[useJobs Hook]
        A --> C[JobTypeFilter]
        A --> D[JobsList]
        A --> E[JobItem]
        A --> F[LoadingSpinner]
        A --> G[ErrorMessage]

        B --> H[API Calls]
        C --> I[Filter State]
        D --> J[Filtered Jobs]
    end

    subgraph "Backend (Node.js/Express)"
        H --> K[Express Router]
        K --> L[GET /jobs]
        K --> M[POST /jobs]

        L --> N[Sort Jobs by Date]
        M --> O[Validate Input]
        M --> P[Create Job Object]

        N --> Q[Return Sorted Jobs]
        O --> R[Return Validation Errors]
        P --> S[Save Job & Return]
    end

    subgraph "Data Layer"
        T[In-Memory Job Storage]
        Q --> T
        S --> T
    end

    style A fill:#e1f5fe
    style K fill:#f3e5f5
    style T fill:#e8f5e8
```

## 🛠️ Tech Stack

### Frontend

- **React 18+**: Modern React with hooks and functional components
- **JavaScript (ES6+)**: Modern JavaScript features
- **CSS-in-JS**: Inline styles for component styling

### Backend

- **Node.js**: Server-side JavaScript runtime
- **Express.js**: Web application framework
- **RESTful API**: Standard HTTP methods and status codes

### Development Tools

- **Git**: Version control
- **npm**: Package management
- **ESLint**: Code linting (recommended)

## 📁 Project Structure

```
Bizyl Tech Challenge/
├── 📄 README.md                    # Project documentation
├── 📄 README_Bizyl_Challenge.txt   # Original challenge requirements
├── 📄 SOLUTION_README.md           # Detailed solution documentation
├── 📄 jobsRoute.js                 # Backend API routes
├── 📄 JobList.jsx                  # Main React component
```

### Adding New Jobs

1. Use the API endpoint `POST /api/jobs`
2. Include required fields:
   ```json
   {
     "title": "Software Engineer",
     "type": "full-time",
     "salary": 80000,
     "postedDate": "2024-01-15"
   }
   ```

### Filtering Jobs

- Select "All Types" to view all jobs
- Select "Full-time" to view only full-time positions
- Select "Part-time" to view only part-time positions
- Select "Remote" to view only remote positions

## 🔌 API Documentation

### Endpoints

#### GET /api/jobs

Retrieves all jobs sorted by posting date (newest first).

**Response:**

```json
[
  {
    "id": 3,
    "title": "Full Stack Dev",
    "type": "remote",
    "salary": 90000,
    "postedDate": "2024-08-03"
  },
  {
    "id": 2,
    "title": "Backend Developer",
    "type": "part-time",
    "salary": 40000,
    "postedDate": "2024-08-02"
  }
]
```

#### POST /api/jobs

Creates a new job posting with validation.

**Request Body:**

```json
{
  "title": "Frontend Developer",
  "type": "full-time",
  "salary": 75000,
  "postedDate": "2024-01-15"
}
```

**Validation Rules:**

- `title`: Required, non-empty string
- `salary`: Optional, must be a positive number
- `type`: Optional, defaults to "full-time"
- `postedDate`: Optional, defaults to current date

**Success Response (201):**

```json
{
  "id": 4,
  "title": "Frontend Developer",
  "type": "full-time",
  "salary": 75000,
  "postedDate": "2024-01-15"
}
```

**Error Response (400):**

```json
{
  "errors": ["Title is required", "Salary must be a positive number"]
}
```

## 🔄 Code Flow

### Frontend Data Flow

```mermaid
sequenceDiagram
    participant User
    participant JobList
    participant useJobs
    participant API
    participant Backend

    User->>JobList: Opens application
    JobList->>useJobs: Initialize hook
    useJobs->>API: GET /api/jobs
    API->>Backend: Request jobs
    Backend->>Backend: Sort by date
    Backend->>API: Return sorted jobs
    API->>useJobs: Jobs data
    useJobs->>JobList: Set jobs state
    JobList->>User: Display jobs

    User->>JobList: Select filter
    JobList->>JobList: Update filter state
    JobList->>JobList: Filter jobs locally
    JobList->>User: Show filtered results
```

### Backend Request Flow

```mermaid
flowchart TD
    A[HTTP Request] --> B{Method?}

    B -->|GET| C[GET /jobs]
    B -->|POST| D[POST /jobs]

    C --> E[Sort Jobs by Date]
    E --> F[Return JSON Response]

    D --> G[Extract Request Body]
    G --> H[Validate Input]
    H --> I{Valid?}

    I -->|No| J[Return 400 Error]
    I -->|Yes| K[Create Job Object]
    K --> L[Add to Jobs Array]
    L --> M[Return 201 Response]

    style A fill:#e3f2fd
    style F fill:#e8f5e8
    style J fill:#ffebee
    style M fill:#e8f5e8
```

## 🧩 Components Overview

### Frontend Components

```mermaid
graph TD
    A[JobList - Main Component] --> B[useJobs Hook]
    A --> C[JobTypeFilter]
    A --> D[JobsList]
    A --> E[LoadingSpinner]
    A --> F[ErrorMessage]

    D --> G[JobItem]
    D --> H[JobItem]
    D --> I[JobItem]

    B --> J[API Communication]
    C --> K[Filter State Management]
    D --> L[Job Filtering Logic]

    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style G fill:#fff3e0
    style H fill:#fff3e0
    style I fill:#fff3e0
```

### Component Responsibilities

| Component          | Purpose                       | Props                          | State                      |
| ------------------ | ----------------------------- | ------------------------------ | -------------------------- |
| **JobList**        | Main container component      | None                           | `filterType`               |
| **useJobs**        | Custom hook for data fetching | None                           | `jobs`, `loading`, `error` |
| **JobTypeFilter**  | Filter dropdown UI            | `filterType`, `onFilterChange` | None                       |
| **JobsList**       | Job list display              | `jobs`, `filterType`           | None                       |
| **JobItem**        | Individual job display        | `job`                          | None                       |
| **LoadingSpinner** | Loading indicator             | None                           | None                       |
| **ErrorMessage**   | Error display                 | None                           | None                       |

## 🛠️ Development

### Code Quality Features

#### Backend (`jobsRoute.js`)

- **Helper Functions**: Modular, reusable functions
- **Error Handling**: Comprehensive try-catch blocks
- **Input Validation**: Robust validation with detailed error messages
- **Code Organization**: Clear separation of concerns

#### Frontend (`JobList.jsx`)

- **Custom Hooks**: Separated data fetching logic
- **Component Composition**: Small, focused components
- **State Management**: Efficient state handling
- **Error Boundaries**: Proper error handling and display

### Key Functions

#### Backend Helper Functions

```javascript
// Sort jobs by posting date (newest first)
const sortJobsByDate = (jobsArray) => {
  return [...jobsArray].sort(
    (a, b) => new Date(b.postedDate) - new Date(a.postedDate)
  );
};

// Validate job input
const validateJobInput = ({ title, salary }) => {
  const errors = [];
  if (!title || title.trim() === "") {
    errors.push("Title is required");
  }
  if (salary !== undefined && (isNaN(Number(salary)) || Number(salary) < 0)) {
    errors.push("Salary must be a positive number");
  }
  return errors;
};
```

#### Frontend Custom Hook

```javascript
const useJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("/api/jobs");
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setJobs(data);
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return { jobs, loading, error };
};
```

## 🎯 Project Status

✅ **Completed Features:**

- Job listing with date sorting
- Job type filtering
- Input validation
- Error handling
- Responsive design
- Component modularity
- API documentation

🔄 **Future Enhancements:**

- Database integration
- User authentication
- Advanced search
- Job applications
- Email notifications
- Admin dashboard

---
