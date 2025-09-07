import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import model from './schema/userschema.js'; 
import cors from 'cors';
import jwt from 'jsonwebtoken';
import authRoutes from './routes/authRoutes.js'
import incomeRoutes from './routes/incomeRoutes.js'
import expenseRoutes from './routes/expenseRoutes.js'
import dashboardRoutes from './routes/dashboardRoutes.js'

const app = express();
dotenv.config();

app.use(express.json());
app.use(cors());


const allowedOrigins = [
  "http://localhost:5173",
  "https://expense-tracker-app-1-x6hv.onrender.com"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true); // allow Postman or curl
    callback(null, allowedOrigins.includes(origin));
  },
  credentials: true
}));




try {
    mongoose.connect(process.env.MONGODB_URI)
    console.log("MongoDB connected!!")
}
catch (error) {
    console.error(error)
}



export const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // "Bearer <token>"

  if (!token) return res.status(401).json({ message: 'Access Denied. No token.' });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified; // Add user info to request
    next(); // Go to the actual route
  } catch (err) {
    res.status(403).json({ message: 'Invalid Token' });
  }
};

app.use('/api/auth',authRoutes);
app.use('/api/income',verifyToken,incomeRoutes);
app.use('/api/expense',verifyToken,expenseRoutes);
app.use('/api/dashboard',verifyToken,dashboardRoutes);


app.get('/dashboard', verifyToken, (req, res) => {
  res.send("Dashboard");
});


app.listen(process.env.PORT, () => {
    console.log("App is running on", process.env.PORT);
})