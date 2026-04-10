import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { SocketProvider } from './context/SocketContext';
import { UserProvider } from './context/UserContext';
import Navbar from './components/layout/Navbar';
import LandingPage from './pages/LandingPage';
import MapPage from './pages/MapPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import './App.css';

function App() {
  return (
    <SocketProvider>
      <UserProvider>
        <Router>
          <div className="app">
            <Navbar />
            <main className="app-main">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/map" element={<MapPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/profile" element={<ProfilePage />} />
              </Routes>
            </main>
          </div>
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: 'rgba(18, 18, 26, 0.95)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(16px)',
                borderRadius: '12px',
                fontSize: '0.9rem',
                fontFamily: 'Inter, sans-serif',
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
              },
              success: {
                iconTheme: {
                  primary: '#00ff88',
                  secondary: '#000'
                }
              },
              error: {
                iconTheme: {
                  primary: '#ff3355',
                  secondary: '#fff'
                }
              }
            }}
          />
        </Router>
      </UserProvider>
    </SocketProvider>
  );
}

export default App;
