import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';  // Import CORS
import dotenv from 'dotenv';

// Import Routes
import authRoutes from './Routes/authRoutes.js';
import doctorRoutes from './Routes/doctorRoutes.js';
import appointmentRoutes from './Routes/appointmentRoutes.js';
import pharmacyRoutes from './Routes/pharmacyRoutes.js';
import userRoutes from './Routes/userRoutes.js';
import medicineRoutes from './Routes/medicineRoutes.js';
import appointmentRouter from './Routes/appointmentRoutes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const db_user = process.env.DB_USER;
const db_name = process.env.DB_NAME;
const db_pass = process.env.DB_PASS;

// ✅ Enable CORS for all origins OR specify frontend origin
app.use(cors({
    origin: "http://localhost:5173", // Allow requests from your frontend
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// ✅ Handle preflight requests
app.options("*", cors());

// Middleware
app.use(express.json()); // Parses incoming JSON requests

// Define routes
app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/pharmacies', pharmacyRoutes);
app.use('/api/users', userRoutes);
app.use('/api/medicine', medicineRoutes);
app.use('/api/create', appointmentRouter);

// MongoDB Connection
const dbUri = `mongodb+srv://imariesandrine44:SSdxS1Qom43fcWpz@cluster0.yx9pjuu.mongodb.net`;

mongoose.set('strictQuery', false);
mongoose
    .connect(dbUri, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log('✅ Connected to MongoDB');
        app.listen(port, () => {
            console.log(`🚀 Server is running at http://localhost:${port}`);
        });
    })
    .catch((error) => {
        console.error('❌ MongoDB Connection Error:', error);
        process.exit(1); // Stop the app if database connection fails
    });
