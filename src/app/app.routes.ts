import { Routes } from '@angular/router';
import {authGuard, studyAccessGuard} from '@core/gaurds';

export const routes: Routes = [
  // صفحه tracking باید اولین match خالی باشد و بدون guard
  {
    path: '',
    loadComponent: () =>
      import('@features/authentication/components/tracking-code/tracking-code')
        .then(c => c.TrackingCode),
    pathMatch: 'full'
  },
  {
    path: 'tracking-result',
    loadComponent: () =>
      import('@features/authentication/components/tracking-result/tracking-result')
        .then(c => c.TrackingResult),
    pathMatch: 'full'
  },

  // صفحات محافظت‌شده
  {
    path: '',
    loadComponent: () =>
      import('@features/main-page/components/main-page/main-page')
        .then(c => c.MainPage),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'study', pathMatch: 'full' },
      {
        path: 'study',
        canActivate: [studyAccessGuard],
        loadComponent: () => import('@features/study/components/study/study')
          .then(c => c.Study),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('@features/users/components/user-main/user-main')
            .then(c => c.UserMain),
      },
      {
        path: 'servers',
        loadComponent: () =>
          import('@features/reporting-server/components/reporting-server/reporting-server')
            .then(c => c.ReportingServer),
      },
      {
        path: 'imaging-service',
        loadComponent: () =>
          import('@features/imaging-service/components/imaging-service/imaging-service')
            .then(c => c.ImagingService),
      },
      {
        path: 'imaging-service-category',
        loadComponent: () =>
          import('@features/imaging-service-category/components/imaging-service-category/imaging-service-category')
            .then(c => c.ImagingServiceCategory),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('@mainPage/components/profile/profile')
            .then(c => c.Profile),
      }
    ]
  },

  // صفحه login جدا و بدون guard
  {
    path: 'login',
    loadComponent: () =>
      import('@features/authentication/components/log-in/log-in')
        .then(c => c.LogIn)
  },
  {
    path: 'login-phone',
    loadComponent: () =>
      import('@features/authentication/components/login-phone/login-phone')
        .then(c => c.LoginPhone)
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('@features/authentication/components/forgot-password/forgot-password')
        .then(c => c.ForgotPassword)
  },

  { path: '**', redirectTo: 'study' }
];
