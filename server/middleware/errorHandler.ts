import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import multer from 'multer';
import { config } from '../config.js';

export class HttpError extends Error {
  status: number;
  code: string;

  constructor(status: number, message: string, code = 'HTTP_ERROR') {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message, code: err.code });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'Validation failed',
      code: 'VALIDATION_ERROR',
      details: err.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      })),
    });
    return;
  }

  if (err instanceof multer.MulterError) {
    const message =
      err.code === 'LIMIT_FILE_SIZE'
        ? 'File exceeds maximum allowed upload size (5 MB).'
        : `Upload error: ${err.message}`;
    res.status(400).json({ error: message, code: 'UPLOAD_ERROR' });
    return;
  }

  if (err instanceof SyntaxError && (err as { status?: number }).status === 400 && 'body' in err) {
    res.status(400).json({ error: 'Malformed JSON request body.', code: 'INVALID_JSON' });
    return;
  }

  if (err instanceof Error && err.message === 'Origin not allowed by CORS policy') {
    res.status(403).json({ error: 'Origin not allowed by CORS policy.', code: 'CORS_FORBIDDEN' });
    return;
  }

  if (!config.isProd) {
    console.error('[SERVER ERROR]', err);
  } else {
    console.error('[SERVER ERROR]', err instanceof Error ? err.message : 'Unknown error');
  }

  res.status(500).json({
    error: 'An unexpected server error occurred.',
    code: 'INTERNAL_SERVER_ERROR',
  });
}
