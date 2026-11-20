import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { connectMongoDB } from './db/connectMongoDB.js';
import usersRoutes from './routes/usersRoutes.js';
import authRoutes from './routes/authRoutes.js';
import userContactsRoutes from './routes/userContactsRoutes.js';
import userDataRoutes from './routes/userDataRoutes.js';
import userProfilesRoutets from './routes/userProfilesRouters.js';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(express.json());
app.use(cors());
app.use(cookieParser());

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Server is working!!!' });
});

app.use(authRoutes);
app.use(usersRoutes);
app.use(userContactsRoutes);
app.use(userDataRoutes);
app.use(userProfilesRoutets);

app.use(notFoundHandler);
app.use(errorHandler);

await connectMongoDB();

app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
