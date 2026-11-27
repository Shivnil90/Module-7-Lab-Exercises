
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
} from '@mui/material';

const posts = [
  {
    id: 1,
    title: 'Understanding Bitcoin',
    description:
      'Learn about Bitcoin, its decentralised structure and its role in digital finance.',
    category: 'Cryptocurrency',
  },
  {
    id: 2,
    title: 'Cryptocurrency Market',
    description:
      'Explore how cryptocurrency prices change and what influences market movements.',
    category: 'Market Analysis',
  },
  {
    id: 3,
    title: 'Digital Finance',
    description:
      'Discover how digital currencies are transforming modern financial services.',
    category: 'Digital Finance',
  },
];

function PostList() {
  return (
    <Box>
      <Typography
        variant="h5"
        className="post-list-heading"
        gutterBottom
      >
        Latest Posts
      </Typography>

      <Grid container spacing={3}>
        {posts.map((post) => (
          <Grid
            key={post.id}
            size={{ xs: 12, sm: 6, md: 4 }}
          >
            <Card className="post-card" elevation={2}>
              <CardContent>
                <Chip
                  label={post.category}
                  color="primary"
                  size="small"
                  sx={{ mb: 2 }}
                />

                <Typography
                  variant="h6"
                  className="post-card-title"
                  gutterBottom
                >
                  {post.title}
                </Typography>

                <Typography
                  variant="body2"
                  className="post-card-description"
                >
                  {post.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default PostList;
