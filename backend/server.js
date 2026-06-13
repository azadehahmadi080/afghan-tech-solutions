const express = require('express');
const cors = require('cors');
require('dotenv').config({ quiet: true });
const servicesRouter = require('./routes/services');
const projectsRouter = require('./routes/projects');
const teamRouter = require('./routes/team');
const contactRouter = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Afghan Tech Solutions API is running' });
});

app.use('/api/services', servicesRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/team', teamRouter);
app.use('/api/contact', contactRouter);

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, message: 'Server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
