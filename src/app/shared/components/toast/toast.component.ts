import {Component, ElementRef, Inject, ViewChild} from '@angular/core';
import {MAT_SNACK_BAR_DATA, MatSnackBarRef} from "@angular/material/snack-bar";
import {IToast} from "@shared/models";
import {ColorToast, IconToast} from "@shared/models/toast";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss'],
  standalone: true,
  imports: [
    CommonModule
  ]
})
export class ToastComponent {
  stopLoading = false;
  @ViewChild('progressBar') progressBar!: ElementRef;

  /** Data that was injected into the snack bar. */
  constructor(
    @Inject(MAT_SNACK_BAR_DATA) public data: IToast,
    private snackBarRef: MatSnackBarRef<ToastComponent>
  ) {
    this.snackBarRef.afterOpened().subscribe({
      next: () => {
          const duration = this.snackBarRef.containerInstance.snackBarConfig.duration;
          setTimeout(() => {
            if(!this.stopLoading) {
              this.closeToast()
            }
          }, 5000)
        },
      error: error => console.error(error)
    });
  }

  ngAfterViewInit(): void {
    this.listenToAnimationEnd();
  }

  listenToAnimationEnd(): void {
    if(this.progressBar) {
      this.progressBar.nativeElement.addEventListener('animationend', () => {
        this.closeToast()
      })
    }
  }

  setIcon(type: string): string {
    switch (type) {
      case 'warning':
        return IconToast.warning;
      case 'info':
        return IconToast.info;
      case 'success':
        return IconToast.success;
      case 'error':
        return IconToast.error;
      case 'animateIcon':
        return IconToast.animateIcon;
    }
    return IconToast.warning;
  }

  setColor(type: string): string {
    switch (type) {
      case 'warning':
        return ColorToast.warning;
      case 'info':
        return ColorToast.info;
      case 'success':
        return ColorToast.success;
      case 'error':
        return ColorToast.error;
      case 'animateIcon':
        return ColorToast.animateIcon;
    }
    return ColorToast.warning;
  }

  closeToast() {
    this.snackBarRef.dismiss()
  }

  hover(progressBar: HTMLElement, mode: 'enter' | 'leave') {
    if(mode == 'enter') {
      progressBar.style.setProperty('animation-play-state', 'paused')
      this.stopLoading = true;
    }

    if(mode == 'leave') {
      progressBar.style.setProperty('animation-play-state', 'running')
    }

  }

}
