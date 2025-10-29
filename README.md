# Task Manager Frontend

A modern React application for managing tasks, built with TypeScript, Vite, and Bootstrap.

## Features

- ✅ Create, read, update, and delete tasks
- ✅ Mark tasks as completed with TaskStatus enum (PENDING, COMPLETED, IN_PROGRESS, CANCELLED)
- ✅ Due date support with overdue detection
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern UI with Bootstrap 5
- ✅ API integration with environment configuration
- ✅ Error handling and loading states
- ✅ TypeScript for type safety

## Project Structure

```
src/
├── components/          # React components
│   ├── Header/         # App header component
│   ├── TaskForm/       # Task creation form
│   ├── TaskList/       # Task list container
│   └── TaskCard/       # Individual task card
├── config/             # Configuration files
│   └── env.ts         # Environment variables
├── services/           # API services
│   └── api.ts         # API service layer
├── types/              # TypeScript type definitions
│   └── task.ts        # Task interface
├── App.tsx            # Main app component
├── App.css            # App styles
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
   - Copy `.env.example` to `.env` (if it doesn't exist)
   - Update `VITE_API_BASE_URL` with your API endpoint

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Environment Variables

Create a `.env` file in the root directory:

```
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

**Note:** In Vite, all environment variables must be prefixed with `VITE_` to be accessible in the client code.

## API Endpoints

The application expects the following API endpoints:

- `GET /tasks` - Get all tasks
- `GET /tasks/:id` - Get task by ID
- `POST /tasks` - Create a new task
- `PUT /tasks/:id/complete` - Mark task as completed
- `DELETE /tasks/:id` - Delete a task

### Task Object Structure

```typescript
enum TaskStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  IN_PROGRESS = 'IN_PROGRESS',
  CANCELLED = 'CANCELLED'
}

interface Task {
  id?: number;
  title: string;
  description?: string;
  dueDate?: string; // ISO date string (LocalDate from backend)
  status: TaskStatus;
  createdAt?: string; // ISO datetime string (Instant from backend)
  updatedAt?: string; // ISO datetime string (Instant from backend)
}
```

### Task Form Data

```typescript
interface TaskFormData {
  title: string; // Required, 3-120 characters
  description: string; // Optional, max 2000 characters
  dueDate?: string; // Optional, ISO date string
}
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Bootstrap 5** - CSS framework
- **React Bootstrap** - Bootstrap components for React
- **dotenv** - Environment variable management

## Development Guidelines

### Component Structure
- Each component is in its own folder with its own CSS file
- Components follow the single responsibility principle
- Props are typed using TypeScript interfaces

### API Service
- Centralized API service in `src/services/api.ts`
- All API calls go through the `apiService` class
- Error handling is implemented at the service level

### State Management
- Component-level state using React hooks
- State is lifted to the App component for sharing between components

## Best Practices Implemented

✅ **Clean Architecture**: Separation of concerns (components, services, types, config)  
✅ **TypeScript**: Full type safety across the application  
✅ **Error Handling**: Try-catch blocks and user-friendly error messages  
✅ **Loading States**: Visual feedback during API calls  
✅ **Form Validation**: Client-side validation for better UX  
✅ **Responsive Design**: Mobile-first approach with Bootstrap grid  
✅ **Code Organization**: Modular structure with reusable components  
✅ **Environment Configuration**: Externalized API configuration  

