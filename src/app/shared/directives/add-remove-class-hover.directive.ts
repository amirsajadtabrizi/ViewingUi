import {Directive, ElementRef, HostListener, Input} from '@angular/core';

@Directive({
  selector: '[appAddRemoveClassHover]',
  standalone: true
})
export class AddRemoveClassHoverDirective {

  @Input() appAddRemoveClassHover!: string;
  @Input() siblingClassName!: string;
  @Input() mainClassName!: string;
  siblingElement: any;

  constructor(public el: ElementRef) {}

  ngOnInit() {
    this.siblingElement = document.getElementsByClassName(this.siblingClassName)
    this.mouseOver()
    this.mouseOut()
  }

  @HostListener("mouseover")
  mouseOver() {
    if(this.siblingElement && this.siblingElement.length > 0 && this.el.nativeElement.classList.contains(this.mainClassName)) {
      this.siblingElement[0].classList.add(this.appAddRemoveClassHover)
    }
  }

  @HostListener("mouseout")
  mouseOut() {
    if(this.siblingElement && this.siblingElement.length > 0 && this.el.nativeElement.classList.contains(this.mainClassName)) {
      this.siblingElement[0].classList.remove(this.appAddRemoveClassHover)
    }
  }

}
