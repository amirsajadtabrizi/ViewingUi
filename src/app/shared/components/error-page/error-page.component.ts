import {Component, EventEmitter, Input, Output} from '@angular/core';
import {ShareDataService} from "@shared/services/share-data.service";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-error-page',
  template: `
    <div class="main-error-page">
      @if (showIcon) {
        <img src="images/error-avatar.png" class="img-avatar" alt="">
      }
      <span>Error loading information</span>
      <button type="button" class="btn btn-primary-fill btn-lg" (click)="confirm()">
        <span [style.display]="confirming ? 'none' : 'inline'">Try again</span>
        <span [style.display]="confirming ? 'flex' : 'none'" class="spinner">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--white)" xmlns="http://www.w3.org/2000/svg"><path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" opacity=".25"/><path d="M10.14,1.16a11,11,0,0,0-9,8.92A1.59,1.59,0,0,0,2.46,12,1.52,1.52,0,0,0,4.11,10.7a8,8,0,0,1,6.66-6.61A1.42,1.42,0,0,0,12,2.69h0A1.57,1.57,0,0,0,10.14,1.16Z"><animateTransform attributeName="transform" type="rotate" dur="0.75s" values="0 12 12;360 12 12" repeatCount="indefinite"/></path></svg>
            <span>In progress ...</span>
        </span>
      </button>
    </div>
  `,
  styles: [`
    .main-error-page {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      cursor: default;
    }
    .img-avatar {
      width: 50%;
      height: 50%;
      max-width: 164px;
      max-height: 160px;
    }
    .btn-lg {
      display: flex;
      align-items: center;
      border-radius: 6px;
      padding: 4px 16px;
      position: relative;
      font-size: 12px;
    }

    .spinner {
      /*display: flex;*/
      align-items: center;
      justify-content: center;
      gap: 6px;
    }
  `],
  imports:[CommonModule]
})
export class ErrorPageComponent {

  //@Input() confirming: boolean = false;
  confirming!: boolean;
  @Input('confirming') set setConfirm(val: boolean) {
    this.confirming = val;
  };
  @Input() showIcon = true;
  @Output() actionEmitter: EventEmitter<boolean> = new EventEmitter<boolean>();

  constructor(private sharedDataService: ShareDataService) {}

  ngOnInit() {
    this.sharedDataService.getData('confirmingErrorPage').data.subscribe((data) => {
      if(data !== undefined && data !== null) {
        this.confirming = data;
      }
    })
  }

  confirm() {
    if (this.confirming !== null && this.confirming !== undefined) {
      if(this.confirming) {return;}
      this.confirming = true;
    }
    this.actionEmitter.emit(true);
  }

}
