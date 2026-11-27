
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      email === 'student@example.com' &&
      password === 'Student@123'
    ) {
      sessionStorage.setItem('isLoggedIn', 'true');
      setError('');
      navigate('/home');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="page-container">
      <h1>Login Page</h1>
      <p>Please enter your login credentials.</p>

      <form className="login-form" onSubmit={handleSubmit}>
        <label htmlFor="email">Email Address</label>

        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="password">Password</label>

        <input
          type="password"
          id="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
