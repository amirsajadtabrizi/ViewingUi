import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {DraggableDirective} from "@shared/directives/draggable.directive";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-confirm-modal',
  templateUrl: './confirm-modal.component.html',
  styleUrls: ['./confirm-modal.component.scss'],
  imports: [
    DraggableDirective,
    CommonModule
  ],
  standalone: true
})
export class ConfirmModalComponent {
  onEvent!: (any: any) => void;
  confirming: boolean = false;
  headerTitle!: string;
  headerClass!: string;
  context!: string;
  icon!: string;
  fillIcon!: string;
  strokeIcon!: string;
  btnSubmit: {name: string, cssClass: string} = {name: 'بله', cssClass: 'text-success'};
  btnCancel: {name: string, cssClass: string} = {name: 'خیر', cssClass: 'text-danger'};

  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
              public dialogRef: MatDialogRef<ConfirmModalComponent>,) {
  }

  ngOnInit() {
    if(this.data) {
      this.headerTitle = this.data.headerTitle;
      this.headerClass = this.data.headerClass;
      this.context = this.data.context;
      this.icon = this.data.icon;
      this.fillIcon = this.data.fillIcon;
      this.strokeIcon = this.data.strokeIcon;
      this.btnSubmit = this.data.btnSubmit ?? {name: 'بله', cssClass: 'text-success'};
      this.btnCancel = this.data.btnCancel ?? {name: 'خیر', cssClass: 'text-danger'};
    }
  }

  confirm() {
    if (this.confirming) {
      return;
    }
    this.confirming = true;
    this.data.onEvent({ action: 'confirm' });
  }

  closeDialog() {
    this.dialogRef.close();
  }

}
