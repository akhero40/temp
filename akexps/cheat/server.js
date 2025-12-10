const express = require('express');
const connectDb = require('./connectDb');
const studentRoutes = require('./routes/students');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDb();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set view engine
app.set('view engine', 'ejs');
app.set('views', './views');

// Routes
app.use('/students', studentRoutes);

// Redirect root to /students
app.get('/', (req, res) => {
  res.redirect('/students');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
