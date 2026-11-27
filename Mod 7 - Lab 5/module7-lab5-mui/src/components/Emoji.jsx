
import { Box, Typography } from '@mui/material';
import { useMood } from '../context/MoodContext';

function Emoji() {
  const { currentMood } = useMood();

  return (
    <Box sx={{ textAlign: 'center', my: 2 }}>
      <Typography variant="h2">
        {currentMood.emoji}
      </Typography>

      <Typography variant="h6" color="text.secondary">
        Current Mood: {currentMood.name}
      </Typography>
    </Box>
  );
}

export default Emoji;
