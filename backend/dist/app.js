import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { authRouter } from './routes/auth.js';
import { reportRouter } from './routes/report.js';
import { chatRouter } from './routes/chat.js';
import discoverRouter from './routes/discover.js';
import { errorHandler } from './middleware/errorHandler.js';
import { globalLimiter } from './middleware/rateLimit.js';
const app = express();
app.set('trust proxy', 1);
const allowedOrigins = [
    process.env.FRONTEND_URL,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
    process.env.VERCEL_BRANCH_URL ? `https://${process.env.VERCEL_BRANCH_URL}` : undefined,
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined,
    'http://localhost:5173',
].filter((origin) => Boolean(origin && origin !== 'enter your api'));
app.use(helmet());
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
            return;
        }
        callback(null, false);
    },
    credentials: true,
}));
app.use(compression({
    filter: (req, res) => {
        if (req.path.endsWith('/generate') || req.path.endsWith('/chat')) {
            return false;
        }
        return compression.filter(req, res);
    },
}));
app.use(express.json({ limit: '10kb' }));
app.use(globalLimiter);
// Routes
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
app.use('/api/auth', authRouter);
app.use('/api/report', reportRouter);
app.use('/api/reports', reportRouter); // alias for history
app.use('/api', chatRouter);
app.use('/api', discoverRouter);
// Error handler
app.use(errorHandler);
export { app };
export default app;
//# sourceMappingURL=app.js.map