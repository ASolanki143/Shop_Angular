import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { catchError, of, throwError } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';

function getServerMessage(err: HttpErrorResponse): string {
  if (err.error && err.error.message) {
    return err.error.message;
  }
  if (err.message) {
    return err.message;
  }
  return 'Something went wrong!! Please try again.';
}

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const wrapStatus = [400, 404];

      if (wrapStatus.includes(error.status)) {
        const wrappedBody: ApiResponse<null> = {
          success: false,
          statusCode: error.status,
          message: getServerMessage(error),
          data: null,
        };
        const fakeOk = new HttpResponse<ApiResponse<null>>({
          status: 200,
          body: wrappedBody,
          url: error.url || req.url,
        });

        return of(fakeOk);
      }
      return throwError(() => error);
    })
  );
};
