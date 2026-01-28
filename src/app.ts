import express, { Request, Response } from 'express';
import morgan from 'morgan';
// import helmet from 'helmet';
import compression from 'compression';
import { checkOverload, countConnect } from './helpers/check.db';
import router from './routes/index';
import { stat } from 'node:fs';
// import {} from './routes'
// import database from './config/database';
const app = express();
//init middlewares
app.use(morgan('dev'));
// app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//init db
require('./config/database');
countConnect();
checkOverload();

app.use('/', router);
app.use((err: any, req: Request, res: Response, next: Function) => {
  const statusCode = err.status || 500;
  return res.status(statusCode).json({
    status: 'error',
    code: statusCode,
    message: err.message || 'Internal server error',
  });
});
// app.post('/webhook', (req: Request, res: Response) => {
//   console.log('Webhook received:', req.body);
//   res.status(200).send('Webhook received');
// });

//init routes
// app.use('/', router);//init error handling

// module.exports = app;
export default app;