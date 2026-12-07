import createApp from './src/app.js';

const app = createApp();
const PORT = process.env.PORT || 5000;

// Global error handling
app.use((err, _req, res, _next) => {
  console.error('Unexpected error:', err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;