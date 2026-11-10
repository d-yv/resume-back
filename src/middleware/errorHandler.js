import { isHttpError } from 'http-errors';
import { isCelebrateError } from 'celebrate';

export const errorHandler = (err, req, res, next) => {
  console.log('Error Middleware: ', err.message);

  if (isCelebrateError(err)) {
    return res.status(400).json({
      status: 400,
      message: 'Validation Error',
      details: err.details.get('body')?.details[0]?.message || err.message,
    });
  }

  if (isHttpError(err)) {
    return res.status(err.status).json({
      status: err.status,
      message: err.message || err.name,
    });
  }

  const isProd = process.env.NODE_ENV === 'production';

  res.status(500).json({
    status: 500,
    message: isProd ? 'Something broken' : err.message,
  });
};
