import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation,Link } from 'react-router-dom';
import profilePic from "./assets/profile.png";


const LandingScreen = () => {
  const navigate = useNavigate();
  return (
    <div className="landing-container">
      <h1 className="welcome-title">Welcome to PopX</h1>
      <p className="welcome-subtext">Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit,</p>
      <button className="btn-blue" onClick={() => navigate('/signup')}>Create Account</button>
      <button className="btn-blue-light" onClick={() => navigate('/login')}>Already Registered? Login</button>
    </div>
  );
};

const LoginScreen = () => {
  const navigate = useNavigate();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleLogin = () => {
    if (!email.includes("@gmail.com")) {
      alert("Enter valid email with @gmail.com");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    navigate("/profile");
  };

  return (
    <div style={{width: '100%'}}>
      <h1 className="welcome-title">Signin to your PopX account</h1>
      <p className="welcome-subtext">
        Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit,
      </p>

      <div className="input-group">
        <label className="floating-label">Email Address</label>
        <input
          type="email"
          className="custom-input"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label className="floating-label">Password</label>
        <input
          type="password"
          className="custom-input"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button className="btn-login-submit" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
};
const SignupScreen = () => {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("Marry Doe");

  const handleCreateAccount = () => {
    if (email.toLowerCase().includes("@gmail.com")) {
      navigate('/profile');
    } else {
      alert("Please enter a valid email address containing @gmail.com");
    }
  };

  return (
    <div style={{ width: '100%' }}>
      <h1 className="welcome-title">Create your PopX account</h1>

      <div className="input-group">
        <label className="floating-label">Full Name*</label>
        <input className="custom-input" defaultValue="Marry Doe" />
      </div>

      <div className="input-group">
        <label className="floating-label">Phone number*</label>
        <input className="custom-input" defaultValue="Marry Doe" />
      </div>

      <div className="input-group">
        <label className="floating-label">Email address*</label>
        <input 
          className="custom-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="example@gmail.com"
        />
      </div>

      <div className="input-group">
        <label className="floating-label">Password*</label>
        <input className="custom-input" defaultValue="Marry Doe" />
      </div>

      <div className="input-group">
        <label className="floating-label">Company name</label>
        <input className="custom-input" defaultValue="Marry Doe" />
      </div>

      <p style={{ fontSize: '13px', fontWeight: '600' }}>Are you an Agency?*</p>

      <div className="radio-group">
        <label><input type="radio" name="agency" defaultChecked /> Yes</label>
        <label><input type="radio" name="agency" /> No</label>
      </div>

      <button className="btn-blue" onClick={handleCreateAccount}>
        Create Account
      </button>
    </div>
  );
};

function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const steps = { "/": "1 of 4", "/login": "2 of 4", "/signup": "3 of 4", "/profile": "4 of 4" };
  const titles = { "/": "Landing Screen", "/login": "Login Screen", "/signup": "Signup screen", "/profile": "Profile" };

  return (
    <div className="browser-wrapper">
      <nav className="top-navbar">
        <span style={{color:'#666'}}>
  <i className="fa-solid fa-layer-group"></i> devtask &gt; <b>{titles[location.pathname]}</b>
</span>
      </nav>
      

      <div className="center-viewport">
        <div className="mobile-box">{children}</div>

        <div className="bottom-nav">

          <button className="nav-icon" onClick={() => navigate('/')}>
            <i className="fa-solid fa-house"></i>
          </button>

          <button className="nav-icon" onClick={() => navigate(-1)}>❮</button>

          <span className="page-text">{steps[location.pathname]}</span>

          <button
            className="nav-icon"
            onClick={() => {
              if (location.pathname === "/") navigate("/login");
              else if (location.pathname === "/login") navigate("/signup");
              else if (location.pathname === "/signup") navigate("/profile");
            }}
          >
            ❯
          </button>

        </div>
      </div>
    </div>
  );
}

const Profile = () => {
  const profileImageUrl = "https://i.imgur.com/k9b6o3E.jpeg";

  return (
    <div className="profile-container">

      <div className="profile-header-white">
        <h2 className="settings-text">Account Settings</h2>
      </div>

      <div className="profile-body-content">

        <div className="user-profile-header">

          <div className="avatar-wrapper">
            <img src={profilePic} alt="Marry Doe" className="user-avatar-img" />

            <div className="purple-camera-icon">
              <svg viewBox="0 0 24 24" fill="white" width="12px" height="12px">
                <path d="M12 9a3 3 0 100 6 3 3 0 000-6zm-7.6 1L3 11.4V19a2 2 0 002 2h14a2 2 0 002-2v-7.6l-1.4-1.4H15l-1-2h-4l-1 2H4.4z"></path>
              </svg>
            </div>
          </div>

          <div className="user-info-text">
            <h3 className="profile-user-name">Marry Doe</h3>
            <p className="profile-user-email">Marry@Gmail.Com</p>
          </div>

        </div>

        <p className="profile-description-text">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
          Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        <div className="dotted-separator"></div>

      </div>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/signup" element={<SignupScreen />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}