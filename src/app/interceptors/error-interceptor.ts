import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, EMPTY } from 'rxjs';
import Snackbar from 'awesome-snackbar';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  //if any error occurs due to http, it catches and prints it in snackbar
  return next(req).pipe(catchError((error) => {
    new Snackbar(`${error.message}`,
      { position: 'top-center', theme: 'light', timeout: 5000, actionText: 'X' }
    );
    return EMPTY;
  }));
};
