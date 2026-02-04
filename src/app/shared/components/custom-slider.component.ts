import {Component, EventEmitter, Input, Output, SimpleChanges} from "@angular/core";
import {MatSlider, MatSliderModule, MatSliderRangeThumb} from "@angular/material/slider";
import {FormsModule} from "@angular/forms";

export interface ISliderOption {ceil: number, floor: number, step: number, vertical: boolean, disabled: boolean}

@Component({
  selector: 'app-custom-slider',
  template: `
    <div #main
         class="main"
         [style.height]="sliderOption.vertical ? height : '100%'">
      @if (!sliderOption.vertical) {
        <div class="label horizontal-label">
          <div [style.opacity]="showLabelLow ? '1' : '0'">{{roundDownTwoDecimals(sliderOption.floor!)}}</div>
          <div [style.opacity]="showLabelHigh ? '1' : '0'">{{roundUpTwoDecimals(sliderOption.ceil!)}}</div>
        </div>
      }
      @if (sliderOption.vertical) {
        <div class="label vertical-label">
          <div [style.opacity]="setVerticalLabel(false) ? '1' : '0'">{{roundDownTwoDecimals(sliderOption.floor!)}}</div>
          <div [style.opacity]="setVerticalLabel(true) ? '1' : '0'">{{roundUpTwoDecimals(sliderOption.ceil!)}}</div>
        </div>
      }

      <div [class]="sliderOption.vertical ? 'vertical-container' : 'horizontal-container'"
           #slider
           [style.width]="sliderOption.vertical ? (main.offsetHeight - 32)+'px' : '100%'">
        <mat-slider
            discrete
            [min]="roundDownTwoDecimals(sliderOption.floor!)"
            [max]="roundUpTwoDecimals(sliderOption.ceil!)"
            [step]="sliderOption.step"
            [disabled]="sliderOption.disabled"
            class="custom-range-slider custom-slider">

          <input [(ngModel)]="sliderValueLow" matSliderStartThumb (input)="onSliderInput(slider, true)">
          <input [(ngModel)]="sliderValueHigh" matSliderEndThumb (input)="onSliderInput(slider, false)">
        </mat-slider>
      </div>

    </div>`,
  styles: `
    .main {
      width: 100%;
      height: 100%;
      display: flex;
      position: relative;
      align-items: center;
      justify-content: center
    }
    .vertical-container {
      transform: rotate(90deg);
      transform-origin: center center;
      position: absolute;
    }
    .label {
      display: flex;
      justify-content: space-between;
      position: absolute;
    }
    .horizontal-label {
      width: 100%;
      top: -26px;
      left: 10px;
    }
    .vertical-label {
      height: calc(100% + 20px);
      top: -13px;
      right: 0;
      bottom: 0;
      flex-direction: column-reverse;
      direction: ltr;
    }
  `,
  imports: [MatSlider, MatSliderRangeThumb, MatSliderModule, FormsModule],
  standalone: true
})

export class CustomSliderComponent {
  @Input() sliderOption!: ISliderOption;
  @Input() height!: string;
  @Input() sliderEvent!: { value: number; highValue: number };
  @Output() sliderResult = new EventEmitter<{ value: number, highValue: number }>();

  sliderValueLow!: number;
  sliderValueHigh!: number;

  debounceTimer: any;
  showLabelLow = false;
  showLabelHigh = false;



  roundUpTwoDecimals(number: number) {
    return Math.ceil(number * 10) / 10;
  }

  roundDownTwoDecimals(number: number) {
    return Math.floor(number * 10) / 10;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.sliderValueLow === undefined) {
      this.sliderValueLow = this.sliderEvent.value;
    }
    if (this.sliderValueHigh === undefined) {
      this.sliderValueHigh = this.sliderEvent.highValue;
    }

    if(changes.hasOwnProperty('sliderOption') && changes['sliderOption'].currentValue && changes['sliderOption'].previousValue && changes['sliderOption'].currentValue.floor !== changes['sliderOption'].previousValue.floor) {
      this.sliderValueLow = changes['sliderOption'].currentValue.floor;
      this.showLabelHigh = false;
      this.showLabelLow = false;
    }

    if(changes.hasOwnProperty('sliderOption') && changes['sliderOption'].currentValue && changes['sliderOption'].previousValue && changes['sliderOption'].currentValue.ceil !== changes['sliderOption'].previousValue.ceil) {
      this.sliderValueHigh = changes['sliderOption'].currentValue.ceil;
      this.showLabelHigh = false;
      this.showLabelLow = false;
    }
  }

  onSliderInput(element: HTMLElement, isLow: boolean) {
    clearTimeout(this.debounceTimer);

    const allStep = (Number(this.roundUpTwoDecimals(this.sliderOption.ceil!)) - Number(this.roundDownTwoDecimals(this.sliderOption.floor!)))/this.sliderOption.step;
    const moveLowStep = (Number(this.roundUpTwoDecimals(this.sliderOption.ceil)) - Number(this.roundDownTwoDecimals(this.sliderValueLow)))/this.sliderOption.step;
    const moveHighStep = (Number(this.roundUpTwoDecimals(this.sliderValueHigh)) - Number(this.roundDownTwoDecimals(this.sliderOption.floor!)))/this.sliderOption.step;
    const numStepLow = allStep - Math.ceil(moveLowStep);
    const numStepHigh = allStep - Math.ceil(moveHighStep);
    const oneOfStepWidth = Number(element.offsetWidth)/allStep;

    if(isLow) {
      if(this.sliderValueLow === undefined || Number(this.roundDownTwoDecimals(this.sliderValueLow)) == Number(this.roundDownTwoDecimals(this.sliderOption.floor!))) {
        this.showLabelLow = false;
      } else {
        if(oneOfStepWidth*numStepLow > String(this.roundDownTwoDecimals(this.sliderOption.floor!)).length * 9) {
          this.showLabelLow = true;
        } else {
          this.showLabelLow = false;
        }
      }
    }


    if(!isLow) {
      if(this.sliderValueHigh === undefined || Number(this.roundUpTwoDecimals(this.sliderValueHigh)) == Number(this.roundUpTwoDecimals(this.sliderOption.ceil!))) {
        this.showLabelHigh = false;
      } else {
        if(oneOfStepWidth*numStepHigh > String(this.roundUpTwoDecimals(this.sliderOption.ceil!)).length * 9) {
          this.showLabelHigh = true;
        } else {
          this.showLabelHigh = false;
        }
      }
    }


    this.debounceTimer = setTimeout(() => this.emitSliderValue(), 10);
  }

  setVerticalLabel(isHigh: boolean) {
    if(isHigh) {
      return Number(this.roundUpTwoDecimals(this.sliderValueHigh)) !== Number(this.roundUpTwoDecimals(this.sliderOption.ceil!))
    } else {
      return Number(this.roundDownTwoDecimals(this.sliderValueLow)) !== Number(this.roundDownTwoDecimals(this.sliderOption.floor!))
    }
  }

  emitSliderValue() {
    this.sliderResult.emit({value: this.sliderValueLow, highValue: this.sliderValueHigh});
  }
}
