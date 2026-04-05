import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import './src/config/db.js';
import authRoutes from './src/routes/auth.routes.js';
import setLocals from './src/middleware/setLocals.js';
import verifyToken from './src/middleware/verifyToken.js';
import recordsRoutes from './src/routes/records.routes.js';
import dashboardRoutes from './src/routes/dashboard.routes.js';
import adminRoutes from './src/routes/admin.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// 1. body parsing first
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// 2. cookies
app.use(cookieParser());

// 3. then locals (depends on cookies being parsed)
app.use(setLocals);

// routes
app.use('/auth', authRoutes);
app.use('/records', recordsRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/admin', adminRoutes);

app.get('/', (req, res) => res.redirect('/auth/login'));

export default app;