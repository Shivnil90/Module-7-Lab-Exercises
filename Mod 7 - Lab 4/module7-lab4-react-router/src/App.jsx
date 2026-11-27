
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { MoodProvider } from './context/MoodContext';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import BitcoinRatesPage from './pages/BitcoinRatesPage';

import './App.css';

function App() {
  return (
    <MoodProvider>
      <BrowserRouter>
        <div className="app">
          <Navbar />

          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route
              path="/bitcoin-rates"
              element={<BitcoinRatesPage />}
            />
          </Routes>
        </div>
      </BrowserRouter>
    </MoodProvider>
  );
}

export default App;
