
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import { MoodProvider } from './context/MoodContext';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import BitcoinRatesPage from './pages/BitcoinRatesPage';

import './App.css';

function RequireAuth({ children }) {
  const isLoggedIn =
    sessionStorage.getItem('isLoggedIn') === 'true';

  return isLoggedIn
    ? children
    : <Navigate to="/login" replace />;
}

function PublicRoute({ children }) {
  const isLoggedIn =
    sessionStorage.getItem('isLoggedIn') === 'true';

  return isLoggedIn
    ? <Navigate to="/home" replace />
    : children;
}

function App() {
  return (
    <MoodProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          <Route
            path="/home"
            element={
              <RequireAuth>
                <Home />
              </RequireAuth>
            }
          />

          <Route
            path="/bitcoin-rates"
            element={
              <RequireAuth>
                <BitcoinRatesPage />
              </RequireAuth>
            }
          />

          <Route
            path="*"
            element={<Navigate to="/login" replace />}
          />
        </Routes>
      </BrowserRouter>
    </MoodProvider>
  );
}

export default App;
