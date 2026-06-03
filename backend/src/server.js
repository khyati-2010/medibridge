import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import doctorRoutes from './routes/doctorRoutes.js';
import requestRoutes from './routes/requestRoutes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Basic routes
app.use('/api/doctors', doctorRoutes);
app.use('/api/requests', requestRoutes);

app.get('/', (req, res) => {
  res.send('MediBridge API is running');
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/medibridge')
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });
