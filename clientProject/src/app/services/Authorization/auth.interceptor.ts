import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // 1. שליפת הטוקן מהלוקל סטורג'
  const token = localStorage.getItem('token');

  // 2. אם קיים טוקן, נשכפל את הבקשה ונוסיף לה את ה-Header
  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}` // זה הפורמט שהשרת מצפה לו
      }
    });
    return next(cloned);
  }

  // 3. אם אין טוקן, הבקשה ממשיכה כרגיל (למשל בלוגין או הרשמה)
  return next(req);
};