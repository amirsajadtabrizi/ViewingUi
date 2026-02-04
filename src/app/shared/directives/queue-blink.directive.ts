import {Directive, ElementRef, Input, Renderer2, SimpleChanges} from '@angular/core';
import {debounceTime, Subject} from "rxjs";

@Directive({
  selector: '[appQueueBlink]',
  standalone: true
})
export class QueueBlinkDirective {

  @Input() appQueueBlink!: number;
  @Input() appQueueBlinkOld!: number;
  @Input('blinkChangeColor') blinkChangeColor: boolean | undefined = false;
  @Input('activeBlink') activeBlink: boolean | undefined = true;
  @Input('isPercentBlink') isPercentBlink: boolean | undefined = false;
  @Input('percentBlink') percentBlink: string | undefined;
  delaypipe$: Subject<ElementRef>;
  blinkClass = '';
  class = '';

  constructor(public el: ElementRef, public renderer: Renderer2) {
    this.delaypipe$ = new Subject();
    this.delaypipe$.pipe(debounceTime(500)).subscribe(element => {
      this.renderer.removeClass(element, 'bg-up');
      this.renderer.removeClass(element, 'bg-down');
      this.renderer.removeClass(element, 'bg-max');
      // }
    })

  }
  ngOnChanges(changes: SimpleChanges): void {

    if (this.activeBlink && changes.hasOwnProperty('appQueueBlink') && changes.hasOwnProperty('appQueueBlinkOld') && !this.isPercentBlink) {
      if (changes['appQueueBlink'].currentValue > changes['appQueueBlinkOld'].currentValue) {
        if (this.blinkChangeColor) {
          this.class = 'text-success';
          this.changeColor();
        }
        this.blinkClass = 'bg-up';
        this.blink();
      } else if (
        changes['appQueueBlink'].currentValue <
        changes['appQueueBlinkOld'].currentValue
      ) {
        if (this.blinkChangeColor) {
          this.class = 'text-danger';
          this.changeColor();
        }
        this.blinkClass = 'bg-down';
        this.blink();
      }
    } else {
      if (changes['appQueueBlink'].currentValue > changes['appQueueBlink'].previousValue) {
        if (this.blinkChangeColor) {
          this.class = 'text-success';
          this.changeColor();
        }
        this.blinkClass = 'bg-up';
        this.blink();
      } else if (
        changes['appQueueBlink'].currentValue <
        changes['appQueueBlink'].previousValue
      ) {
        if (this.blinkChangeColor) {
          this.class = 'text-danger';
          this.changeColor();
        }
        this.blinkClass = 'bg-down';
        this.blink();
      }
    }

    if (this.activeBlink && changes.hasOwnProperty('appQueueBlink') && this.isPercentBlink) {
      if (this.percentBlink == 'max') {
        this.blinkClass = 'bg-max';
        this.blink();
      } else if (this.percentBlink == 'min') {
        this.blinkClass = 'bg-down';
        this.blink();
      }
    }
  }

  private blink() {
    this.renderer.removeClass(this.el.nativeElement, 'bg-up');
    this.renderer.removeClass(this.el.nativeElement, 'bg-down');
    this.renderer.removeClass(this.el.nativeElement, 'bg-max');

    this.renderer.addClass(this.el.nativeElement, this.blinkClass);

    this.delaypipe$.next(this.el.nativeElement)
  }

  private changeColor() {
    this.renderer.removeClass(this.el.nativeElement, 'text-danger');
    this.renderer.removeClass(this.el.nativeElement, 'text-success');

    this.renderer.addClass(this.el.nativeElement, this.class);
  }

}
