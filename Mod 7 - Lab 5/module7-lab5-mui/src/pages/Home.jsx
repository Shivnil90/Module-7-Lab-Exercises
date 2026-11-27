
import {
  Container,
  Typography,
  Paper,
  Box,
} from '@mui/material';

import Emoji from '../components/Emoji';
import PostList from '../components/PostList';

function Home() {
  return (
    <Container maxWidth="lg" className="page-container">
      <Paper elevation={2} className="home-hero">
        <Typography variant="h4" gutterBottom>
          Welcome to Bitcoin Tracker
        </Typography>

        <Typography variant="body1" color="text.secondary">
          Track Bitcoin exchange rates and explore cryptocurrency information.
        </Typography>

        <Emoji />
      </Paper>

      <Box className="post-list">
        <PostList />
      </Box>
    </Container>
  );
}

export default Home;
