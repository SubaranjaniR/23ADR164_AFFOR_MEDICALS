import express from 'express';
import dotenv from 'dotenv';
import routes from './routes';
import { logger } from './middleware/logger';
import { errorHandler } from './middleware/errorHandler';
import { config } from './config';

// Load environment variables from .env file.
dotenv.config();

const app = express();
const port = config.PORT;

app.use(express.json());
app.use(logger); // Request logging middleware.

app.use('/', routes);

// Central error handler for all errors.
app.use(errorHandler);

app.listen(port, () => {
  console.log(`AffordMed backend listening on port ${port}`);
});

export default app;
