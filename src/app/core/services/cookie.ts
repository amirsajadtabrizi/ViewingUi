import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Cookie {

  constructor() { }

  // ست کردن کوکی
  setCookie(name: string, value: string, days: number, path: string = '/', secure: boolean = true, sameSite: 'Lax' | 'Strict' | 'None' = 'Strict') {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    let cookie = `${name}=${value}; expires=${date.toUTCString()}; path=${path}; SameSite=${sameSite}`;
    if (secure) {
      cookie += '; Secure';
    }
    document.cookie = cookie;
  }

  // گرفتن مقدار کوکی
  getCookie(name: string): string | null {
    const nameEQ = name + "=";
    const cookies = document.cookie.split(';');
    for (let c of cookies) {
      c = c.trim();
      if (c.startsWith(nameEQ)) {
        return c.substring(nameEQ.length);
      }
    }
    return null;
  }

  // حذف کوکی
  deleteCookie(name: string, path: string = '/') {
    document.cookie = `${name}=; path=${path}; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
  }
}
