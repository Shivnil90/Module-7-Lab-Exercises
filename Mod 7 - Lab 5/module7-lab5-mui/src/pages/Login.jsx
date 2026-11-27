
import { useState } from 'react';

import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  Box,
} from '@mui/material';

import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (event) => {
    event.preventDefault();
    setError('');

    if (
      email === 'student@example.com' &&
      password === 'Student@123'
    ) {
      sessionStorage.setItem('isLoggedIn', 'true');
      navigate('/home');
    } else {
      setError('Invalid email address or password.');
    }
  };

  return (
    <Container maxWidth="sm" className="login-container">
      <Paper
        className="login-paper"
        elevation={4}
      >
        <Typography
          variant="h4"
          className="login-title"
          gutterBottom
        >
          Welcome Back
        </Typography>

        <Typography
          variant="body2"
          className="login-description"
        >
          Sign in to access your Bitcoin Tracker dashboard.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleLogin}
        >
          <TextField
            label="Email Address"
            type="email"
            fullWidth
            required
            margin="normal"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            required
            margin="normal"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            sx={{ mt: 3 }}
          >
            Sign In
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default Login;
