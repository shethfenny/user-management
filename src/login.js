import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.scss';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email and password are required');
      return;
    }
    if (!validateEmail(email)) {
      setError('Enter a valid email address');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    // Fake authentication for demo — replace with real API call
    if (email === 'text@abc.com' && password === '1234') {
      navigate('/');
    } else {
      setError('Invalid email or password');
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1>Sign In</h1>
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {error && <div className="form-error">{error}</div>}
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <div style={{ marginTop: 12, textAlign: 'right' }}>
            <button type="submit">Sign In</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
