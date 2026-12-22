
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Loader from "./components/Loader";
import ErrorBoundary from "./components/ErrorBoundary";

import { ThemeProvider } from "./context/ThemeContext";

const EmployeeList = lazy(() => import("./pages/EmployeeList"));
const EmployeeDetails = lazy(() => import("./pages/EmployeeDetails"));
const Favourites = lazy(() => import("./pages/Favourites"));
const NotFound = lazy(() => import("./pages/NotFound"));

import { useTheme } from "./context/ThemeContext";

const App = () => {
  const { theme } = useTheme();

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <div className={`app-container ${theme}`}>
          <Navbar />

          <div className="main-layout">
            <Sidebar />

            <main className="main-content">
              <Suspense fallback={<Loader message="Loading page..." />}>
                <Routes>
                  <Route
                    path="/"
                    element={<Navigate to="/employees" replace />}
                  />
                  <Route
                    path="/employees"
                    element={<EmployeeList />}
                  />
                  <Route
                    path="/employees/:id"
                    element={<EmployeeDetails />}
                  />
                  <Route
                    path="/favourites"
                    element={<Favourites />}
                  />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
          </div>
        </div>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

const RootApp = () => (
  <ThemeProvider>
    <App />
  </ThemeProvider>
);

export default RootApp;
