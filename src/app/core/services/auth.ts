import { Injectable } from '@angular/core';
import {Observable, tap} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import { jwtDecode } from "jwt-decode";

import {RouteTags} from '@core/enums';
import {
  ILoginRequest,
  ILoginResponse,
  IRequestOtpRequest,
  IRequestResetPasswordOtpRequest,
  IResetPasswordRequest,
  IStudyByTracingCodeResponse,
  IUserInfo,
  IVerifyOtpRequest,
  IVerifyResetPasswordOtpRequest
} from '@authentication/models';
import {IStudyGid} from '@study/models';
import {Cookie} from '@core/services/cookie';

interface TokenPayload {
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})

export class AuthService {
  private readonly ACCESS_TOKEN_KEY = 'access_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';

  constructor(private httpClient: HttpClient,
              private cookieService: Cookie) {}

  login(loginRequest: ILoginRequest): Observable<ILoginResponse> {
    return this.httpClient.post<ILoginResponse>(`${RouteTags.AuthAccount}login`, loginRequest).pipe(
      tap(tokens => {
        this.saveTokens(tokens.access_token, tokens.refresh_token);
        this.decodeToken();
      })
    );
  }

  requestOtp(requestOtpRequest: IRequestOtpRequest): Observable<any> {
    return this.httpClient.post<any>(`${RouteTags.AuthAccount}RequestOtp`, requestOtpRequest);
  }

  verifyOtp(verifyOtpRequest: IVerifyOtpRequest): Observable<ILoginResponse> {
    return this.httpClient.post<ILoginResponse>(`${RouteTags.AuthAccount}VerifyOtp`, verifyOtpRequest).pipe(
      tap(tokens => {
        this.saveTokens(tokens.access_token, tokens.refresh_token);
        this.decodeToken();
      })
    );
  }

  requestResetPasswordOtp(request: IRequestResetPasswordOtpRequest): Observable<any> {
    return this.httpClient.post<any>(`${RouteTags.AuthAccount}RequestResetPasswordOtp`, request);
  }

  verifyResetPasswordOtp(request: IVerifyResetPasswordOtpRequest): Observable<any> {
    return this.httpClient.post<any>(`${RouteTags.AuthAccount}VerifyResetPasswordOtp`, request);
  }

  resetPassword(request: IResetPasswordRequest): Observable<any> {
    return this.httpClient.post<any>(`${RouteTags.AuthAccount}ResetPassword`, request);
  }

  getUserInfo() {
    return this.httpClient.get<IUserInfo>(`${RouteTags.AuthAccount}getUserInfo`);
  }

  refreshAccessToken(): Observable<ILoginResponse> {
    const refreshToken = this.getRefreshToken()
    return this.httpClient.post<any>(`${RouteTags.AuthAccount}refreshToken`, {refreshToken: refreshToken}).pipe(
      tap(tokens => {
        this.saveTokens(tokens.access_token, tokens.refresh_token);
        this.decodeToken();
      })
    );
  }

  logout(): Observable<boolean> {
    return this.httpClient.get<boolean>(`${RouteTags.AuthAccount}logout?refreshToken=${this.getRefreshToken()}`);
  }

  // ذخیره توکن‌ها
  saveTokens0(accessToken: string, refreshToken: string) {
    this.cookieService.setCookie(this.ACCESS_TOKEN_KEY, accessToken, 1); // 1 روز
    this.cookieService.setCookie(this.REFRESH_TOKEN_KEY, refreshToken, 7); // 7 روز
  }

   saveTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem(this.ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
  }

  // گرفتن توکن‌ها
  getAccessToken0(): string | null {
    return this.cookieService.getCookie(this.ACCESS_TOKEN_KEY);
  }

  getRefreshToken0(): string | null {
    return this.cookieService.getCookie(this.REFRESH_TOKEN_KEY);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.ACCESS_TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY);
  }
    // حذف توکن‌ها
 clearTokens0() {
    this.cookieService.deleteCookie(this.ACCESS_TOKEN_KEY);
    this.cookieService.deleteCookie(this.REFRESH_TOKEN_KEY);
  }
  clearTokens() {
    localStorage.removeItem(this.ACCESS_TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
  }


 

  // دیکد کردن توکن
  private decodeToken(): TokenPayload | null {
    const token = this.getAccessToken();
    if (!token) return null;

    try {
      return jwtDecode<TokenPayload>(token);
    } catch (e) {
      console.error('Invalid token', e);
      return null;
    }
  }

  // گرفتن role
  getUserRole(): string | null {
    const decoded = this.decodeToken();
    if (!decoded) return null;

    return decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || null;
  }

  // گرفتن username
  getUserName(): string | null {
    const decoded = this.decodeToken();
    if (!decoded) return null;

    return decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] || null;
  }

  // گرفتن کل claims
  getAllClaims(): TokenPayload | null {
    return this.decodeToken();
  }

  viewImageByTracingCode(tracingCode: string) {
    return this.httpClient.post<IStudyByTracingCodeResponse>(`${RouteTags.Study}GetStudyByTracingCode`, {tracingCode})
  }

  getUserStudiesByTracingCode(tracingCode: string) {
    return this.httpClient.post<IStudyGid[] | { data?: IStudyGid[]; items?: IStudyGid[] }>(
      `${RouteTags.Study}GetUserStudiesByTracingCode`,
      {tracingCode}
    );
  }

}
