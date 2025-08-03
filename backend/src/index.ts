import express from 'express';
import dotenv from 'dotenv';
import fileUploadRoutes from './routes/uploadRoutes';
import cors from 'cors';


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔍 Log every incoming request
app.use((req, res, next) => {
  console.log(`➡️ ${req.method} ${req.path}`);
  next();
});

// ✅ Mount your upload routes once
app.use('/api/upload', fileUploadRoutes);

// ✅ Simple health check route
app.get('/', (req, res) => {
  res.send('✅ API is alive!');
});

const PORT = process.env.PORT || 4000; // Try port 4000 instead of 5000
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
