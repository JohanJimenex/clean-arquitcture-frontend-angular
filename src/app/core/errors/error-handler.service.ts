import { ErrorHandler, Injectable } from '@angular/core';

import { AppError } from './app-error';

@Injectable({
  providedIn: 'root'
})
export class GlobalErrorHandlerService implements ErrorHandler {
  public handleError(error: unknown): void {
    const appError = error instanceof AppError
      ? error
      : new AppError('Unexpected application error', 'UNEXPECTED_ERROR', error);

    console.error('[GlobalErrorHandlerService]', appError);
  }
}
