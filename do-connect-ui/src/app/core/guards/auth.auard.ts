import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = () => {

  const token = localStorage.getItem('token');

  if (!token) {
    alert('Please login first');
    return false;
  }

  return true;
};