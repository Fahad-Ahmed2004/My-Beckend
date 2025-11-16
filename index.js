import express from 'express';
import 'dotenv/config';
import chalk from 'chalk';
import cors from "cors";
import userRoutes from './Routers/routes.js';
import { dbconnected } from './DataBase/db.js';
const MONGODB_URI = process.env.MONGODB_URI
const PORT = process.env.PORT
const app = express()

app.use(express.json())

app.use(cors())

dbconnected();

app.use('/api', userRoutes)

app.listen(PORT, () => {
    console.log(chalk.bgBlueBright.whiteBright(`Server is now running on http://localhost${PORT}`))
})