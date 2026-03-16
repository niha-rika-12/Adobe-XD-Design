
// export default Landing;
import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';

// --- LANDING SCREEN COMPONENT (Now with working buttons) ---
const LandingScreen = () => {
  const navigate = useNavigate(); // This is the "engine" that makes buttons work

  return (
    <>
      <h1 className="welcome-title">Welcome to PopX</h1>
      <p className="welcome-subtext">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit,
      </p>
      
      {/* Click this to go to signup */}
      <button className="btn-blue" onClick={() => navigate('/signup')}>
        Create Account
      </button>
      
      {/* Click this to go to login */}
      <button className="btn-blue-light" onClick={() => navigate('/login')}>
        Already Registered? Login
      </button>
    </>
  );
};

// --- DUMMY COMPONENTS (So the app doesn't crash when you click) ---
const Login = () => <h1 className="welcome-title">Login Page</h1>;
const Signup = () => <h1 className="welcome-title">Signup Page</h1>;

// --- LAYOUT COMPONENT ---
function Layout({ children, pageName }) {
  const navigate = useNavigate();

  return (
    <div className="browser-wrapper">
      <nav className="top-navbar">
        <div 
          style={{display:'flex', alignItems:'center', cursor:'pointer'}} 
          onClick={() => navigate('/')}
        >
          <span style={{marginRight: '12px', fontSize: '20px', color: '#666'}}>⠿</span>
          <span style={{color: '#666', fontSize: '16px'}}>devtask</span>
          <span style={{margin: '0 12px', color: '#CCC'}}>&gt;</span>
          <b style={{color: 'black', fontSize: '16px'}}>{pageName}</b>
        </div>
      </nav>

      <div className="center-viewport">
        <div className="mobile-box">
          {children}
        </div>

        <div className="bottom-nav">
          <button className="nav-icon" onClick={() => navigate('/')}>🏠</button>
          <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
            <button className="nav-icon" style={{fontSize: '16px'}}>❮</button>
            <span style={{fontSize: '12px', color: '#666', fontWeight: '500'}}>1 of 4</span>
            <button className="nav-icon" style={{fontSize: '16px'}}>❯</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- MAIN APP ---
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout pageName="Landing Screen"><LandingScreen /></Layout>} />
        <Route path="/login" element={<Layout pageName="Login Screen"><Login /></Layout>} />
        <Route path="/signup" element={<Layout pageName="Signup Screen"><Signup /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}