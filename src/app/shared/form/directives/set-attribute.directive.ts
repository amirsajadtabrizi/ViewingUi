import {Directive, Input, ViewContainerRef} from '@angular/core';

@Directive({
  selector: '[appSetAttribute]',
  standalone: true
})
export class SetAttributeDirective {
  @Input() appSetAttribute: any;
  @Input('attributeValue') attributeValue: any;
  @Input('condition') condition: any;

  constructor(private readonly viewContainerRef: ViewContainerRef) { }

  ngAfterViewInit(): void {
    if (this.condition) {
      const el = this.viewContainerRef.element.nativeElement as HTMLInputElement;

      el.setAttribute(this.appSetAttribute, this.attributeValue);
      console.log(el)
    }
  }

}
