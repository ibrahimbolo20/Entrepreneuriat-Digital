import uploadRoutes from './routes/upload.js';

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const initDB = require('./initDB');

const uploadRoutes = require('./routes/upload');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ 
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true 
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Upload
app.use('/api/upload', uploadRoutes);

// Routes
app.use('/api/auth',       require('./routes/auth'));
app.use('/api/projects',   require('./routes/projects'));
app.use('/api/funding',    require('./routes/funding'));
app.use('/api/formations', require('./routes/formations'));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Entrepreneuriat Digital API',
    time: new Date().toISOString()
  });
});

app.use((req, res) =>
  res.status(404).json({
    error: `Route ${req.method} ${req.path} introuvable.`
  })
);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: 'Erreur serveur.'
  });
});


const start = async () => {
  try {
    await initDB();

    app.listen(PORT, () => {
      console.log(`\n🚀 Serveur sur http://localhost:${PORT}`);
      console.log(`📋 Health: http://localhost:${PORT}/api/health\n`);
    });

  } catch (err) {
    console.error('❌ Démarrage impossible :', err.message);
    process.exit(1);
  }
};

start();