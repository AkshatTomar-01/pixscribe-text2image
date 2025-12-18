import 'dotenv/config';
import express from 'express'
import cors from 'cors'
import userRouter from './routes/userRoutes.js';
import connectDB from './configs/mongodb.js';
import imageRouter from './routes/imageRoutes.js';

// App Config
const app = express();

// Initialize database connection (wrapped for Vercel serverless)
let dbConnected = false;
const initializeDB = async () => {
    if (!dbConnected) {
        await connectDB();
        dbConnected = true;
    }
};

// Initialize DB on first request
initializeDB().catch(console.error);

// Intialize Middlewares
app.use(express.json())
app.use(cors())

// API routes
app.use('/api/user',userRouter)
app.use('/api/image',imageRouter)

app.get('/', (req,res) => res.send("API Working"))

// Export for Vercel serverless
export default app;

// For local development
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => console.log('Server running on port ' + PORT));
}
