import { Injectable } from '@angular/core';
import {MatSnackBar} from "@angular/material/snack-bar";
import {IToast} from "@shared/models";
import {ToastComponent} from "@shared/components/toast/toast.component";

@Injectable({providedIn: 'root'})
export class SnackBarAdapterService {

  constructor(private snackBar: MatSnackBar) { }

  open(message: string, level: 'warning' | 'info' | 'success' | 'error' | 'animateIcon', title?: string ) {
    let toast: IToast = {
      type: level,
      message: message,
      title: title ? title : this.setTitle(level)
    };

    return this.snackBar.openFromComponent(ToastComponent, {
      horizontalPosition: 'center',
      verticalPosition: 'top',
      data: toast,
      //duration: duration * 1000
    });
  }

  setTitle(level: string) {
    switch (level){
      case 'error':
        return 'Error'
      case 'info':
        return 'Information'
      case 'warning':
        return 'Warning'
      case 'success':
        return 'Success'
      case 'animateIcon':
        return 'Waiting'
    }
    return 'Alarm'
  }
}
