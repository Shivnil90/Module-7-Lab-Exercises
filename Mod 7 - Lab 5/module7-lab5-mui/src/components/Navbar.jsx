
import { useEffect, useState } from 'react';

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
} from '@mui/material';

import {
  NavLink,
  useNavigate,
  useLocation,
} from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [loggedIn, setLoggedIn] = useState(
    sessionStorage.getItem('isLoggedIn') === 'true'
  );

  // Synchronise login state whenever the route changes
  useEffect(() => {
    setLoggedIn(
      sessionStorage.getItem('isLoggedIn') === 'true'
    );
  }, [location.pathname]);

  const logout = () => {
    sessionStorage.removeItem('isLoggedIn');
    setLoggedIn(false);
    navigate('/login');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, fontWeight: 700 }}
        >
          Bitcoin Tracker
        </Typography>

        {loggedIn ? (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              color="inherit"
              component={NavLink}
              to="/home"
            >
              Home
            </Button>

            <Button
              color="inherit"
              component={NavLink}
              to="/bitcoin-rates"
            >
              Bitcoin Rates
            </Button>

            <Button
              color="inherit"
              onClick={logout}
            >
              Logout
            </Button>
          </Box>
        ) : (
          <Button
            color="inherit"
            component={NavLink}
            to="/login"
          >
            Login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
