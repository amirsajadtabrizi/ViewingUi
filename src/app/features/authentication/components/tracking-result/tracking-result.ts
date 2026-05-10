import {Component, signal} from '@angular/core';
import {Router} from '@angular/router';
import {finalize} from 'rxjs';

import {IStudyByTracingCodeResponse} from '@authentication/models';
import {AuthService} from '@core/services';
import {IStudyGid} from '@study/models';
import {SnackBarAdapterService} from '@shared/services';

@Component({
  selector: 'app-tracking-result',
  templateUrl: './tracking-result.html',
  styleUrl: './tracking-result.scss'
})
export class TrackingResult {
  study = signal<IStudyByTracingCodeResponse | null>(null);
  trackingCode = signal<string>('');
  studyHistory = signal<IStudyGid[]>([]);
  loadingHistory = signal<boolean>(false);
  historyLoaded = signal<boolean>(false);

  constructor(private authService: AuthService,
              private router: Router,
              private snackBar: SnackBarAdapterService) {}

  ngOnInit() {
    const cachedTrackingCode = sessionStorage.getItem('tracking_code');
    if (cachedTrackingCode) {
      this.trackingCode.set(cachedTrackingCode);
    }

    const stateStudy = history.state?.study as IStudyByTracingCodeResponse | undefined;
    if (stateStudy?.viewerUrl) {
      this.study.set(stateStudy);
      return;
    }

    const cached = sessionStorage.getItem('tracking_result');
    if (cached) {
      try {
        const parsed = JSON.parse(cached) as IStudyByTracingCodeResponse;
        if (parsed?.viewerUrl) {
          this.study.set(parsed);
          return;
        }
      } catch {
      }
    }
  }

  openImage() {
    const viewerUrl = this.study()?.viewerUrl;
    if (!viewerUrl || !/^https?:\/\//i.test(viewerUrl.trim())) {
      this.snackBar.open('لینک نمایش تصویر معتبر نیست.', 'error');
      return;
    }
    window.open(viewerUrl, '_blank');
  }

  openHistoryImage(study: any) {
    const viewerUrl = study?.viewerUrl;
    if (!viewerUrl || !/^https?:\/\//i.test(String(viewerUrl).trim())) {
      this.snackBar.open('لینک نمایش تصویر معتبر نیست.', 'error');
      return;
    }
    window.open(String(viewerUrl).trim(), '_blank');
  }

  loadStudyHistory() {
    const finalTracingCode = sessionStorage.getItem('tracking_code');

    if (!finalTracingCode) {
      this.snackBar.open('کد رهگیری یافت نشد.', 'error');
      return;
    }

    this.loadingHistory.set(true);
    this.authService.getUserStudiesByTracingCode(finalTracingCode).pipe(
      finalize(() => this.loadingHistory.set(false))
    ).subscribe({
      next: response => {
        const items = this.extractStudies(response);
        this.studyHistory.set(items);
        this.historyLoaded.set(true);
      },
      error: () => {
        this.studyHistory.set([]);
        this.historyLoaded.set(true);
        this.snackBar.open('دریافت سوابق بیمار با خطا مواجه شد.', 'error');
      }
    });
  }

  backToTracking() {
    this.router.navigate(['/']);
  }

  private extractStudies(response: any): IStudyGid[] {
    const items = response?.data?.items ?? response?.data ?? response?.items ?? response ?? [];
    return Array.isArray(items) ? items : [];
  }
}
