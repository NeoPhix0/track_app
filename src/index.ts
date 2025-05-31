import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { AppDataSource } from './db';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.use(cors({
    origin: 'http://localhost:4000',
}));

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

AppDataSource.initialize()
    .then(() => {
        console.log('Database connecter successfully');
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error during Data Source initialization: ', error);
        process.exit(1);
    });
