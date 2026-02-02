import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config(); // Load environment variables
import cookieParser from 'cookie-parser'; //use for send cookie
import connectDB from './config/mongodb.js'; //connect database function
import authRouter from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';

const port = process.env.PORT ?? 5000;
const app = express();
const allowedOrigins = ['http://localhost:5173', 'http://192.168.0.104:5173']; // Add your production URL here

//Mongodb connection
connectDB();

// Middleware to parse JSON bodies
app.use(express.json());
app.use(cookieParser()); //this use to parses the cookies attached to the client request object. If a request comes with Cookie: token=abc123, You can access it using this: returns "abc123"
app.use(cors({origin: allowedOrigins, credentials: true})); // This enables Cross-Origin Resource Sharing (CORS). Required when your frontend (e.g., React app at localhost:3000) sends requests to the backend (e.g., Node.js at localhost:5000) with credentials (cookies, headers).

app.get('/', (_req: Request, res: Response)=> res.send("API Working"));
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

app.listen(Number(port), ()=> {
    console.log(`server started on port: http://localhost:${port}`)
});

