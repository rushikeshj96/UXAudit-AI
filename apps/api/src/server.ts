import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import webhookRoutes from './routes/webhooks';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/webhooks', webhookRoutes);

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'UXAudit AI API' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
