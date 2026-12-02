import 'dotenv/config'

import express from 'express'

import './config/connection.js'

import noteRoutes from './routes/noteRoutes.js'
import userRoutes from './routes/userRoutes.js'

// bring in cors
import cors from 'cors'

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));
app.use(express.json());

app.get('/test', (req, res) => {
    res.json('Hello World! (from Server)')
})
 
app.use('/api/notes', noteRoutes);
app.use('/api/users', userRoutes);
 
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));