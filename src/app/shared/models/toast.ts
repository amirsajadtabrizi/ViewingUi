export interface IToast {
  type: 'warning' | 'info' | 'success' | 'error' | 'animateIcon';
  title?: string;
  message: string;
  icon?: string;
  stop?: boolean;
}

export enum ColorToast {
  warning = 'var(--orange)',
  info = 'var(--blueNew)',
  success = 'var(--green-1)',
  error = 'var(--red-1)',
  animateIcon = 'var(--pics)'
}

export enum IconToast {
  warning = '#warning-toast',
  info = '#info-toast',
  success = '#success-toast',
  error = '#error-toast',
  animateIcon = '#animate-icon-toast'
}
