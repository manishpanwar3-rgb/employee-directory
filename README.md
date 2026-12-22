# PeopleHub – Employee Directory Management App

A React-based Employee Directory Management Application built using React, Vite, Zustand and React Router. This project demonstrates core and advanced React concepts through a practical employee management interface.

## Project Overview

PeopleHub is a simple employee management dashboard that allows users to view, search, filter and manage employee information.

The application includes employee listings, individual employee details, favourite employees, theme switching and employee management functionality.

The main objective of this project is to demonstrate the React concepts covered during the frontend training module.

## Features

### Employee Management
- Display employee information in reusable employee cards.
- View complete employee details.
- Add new employees.
- Delete existing employees.
- Search employees by name or email.
- Filter employees by department.

### Favourites
- Mark employees as favourites.
- Remove employees from favourites.
- View all favourite employees separately.

### User Interface
- Responsive dashboard layout.
- Sidebar navigation.
- Light and dark theme support.
- Loading indicators.
- Empty states and error handling.

### Navigation
- Employee directory page.
- Employee details page.
- Favourites page.
- 404 Not Found page.
- Dynamic employee routing.

### Performance and Optimization
- React.memo for component rendering optimization.
- useMemo for computed employee data.
- useCallback for optimized callbacks (planned extension).
- Lazy loading of pages.
- Suspense fallback.
- Virtualized employee list component using React Window.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend UI development |
| Vite | Development environment and build tool |
| JavaScript (ES6+) | Application logic |
| React Router DOM | Client-side routing |
| Zustand | Global state management |
| Context API | Theme management |
| React Hooks | Component state and lifecycle logic |
| React Window | List virtualization |
| Lucide React | Icons |
| CSS3 | Styling and responsive layout |

## Project Structure

```text
employee-directory/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── EmployeeCard.jsx
│   │   ├── SearchBar.jsx
│   │   ├── EmployeeForm.jsx
│   │   ├── Loader.jsx
│   │   ├── ErrorBoundary.jsx
│   │   └── VirtualizedEmployeeList.jsx
│   │
│   ├── context/
│   │   └── ThemeContext.jsx
│   │
│   ├── data/
│   │   └── employees.js
│   │
│   ├── hooks/
│   │   ├── useEmployees.js
│   │   └── useDebounce.js
│   │
│   ├── pages/
│   │   ├── EmployeeList.jsx
│   │   ├── EmployeeDetails.jsx
│   │   ├── Favourites.jsx
│   │   └── NotFound.jsx
│   │
│   ├── store/
│   │   └── employeeStore.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd employee-directory
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173/
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint checks |

## React Concepts Demonstrated

This project covers the following concepts from the React training module:

### 1. JSX and Project Setup
- JSX syntax.
- Vite project configuration.
- React application entry point.

### 2. Components and Props
- Functional components.
- Reusable components.
- Passing data through props.
- Component composition.

### 3. State and Hooks
- useState.
- useEffect.
- useMemo.
- useReducer.
- Custom hooks.
- useContext.

### 4. Event Handling and Rendering
- onClick and onChange events.
- Form submission.
- Conditional rendering.
- Rendering lists using map().
- Dynamic UI updates.

### 5. Routing
- BrowserRouter.
- Routes and Route.
- NavLink.
- useParams.
- Dynamic routing.
- Navigation between pages.

### 6. State Management
- Zustand for global employee state.
- Context API for theme management.
- Managing shared application state.

### 7. Performance Optimization
- React.memo.
- useMemo.
- Lazy loading.
- Suspense.
- React Window for virtualized lists.

### 8. Error Handling
- Error Boundary.
- Suspense fallback.
- Not Found page.
- Loading and empty states.

## Future Enhancements

- Integrate a real backend API.
- Add employee data persistence using a database.
- Implement authentication and authorization.
- Add employee editing functionality.
- Add pagination and advanced filtering.
- Add automated unit and integration tests.

## Author

Developed as part of a React Frontend Development Training Project.

**Project:** PeopleHub – Employee Directory Management App

**Purpose:** Practical implementation and demonstration of React fundamentals and advanced concepts.