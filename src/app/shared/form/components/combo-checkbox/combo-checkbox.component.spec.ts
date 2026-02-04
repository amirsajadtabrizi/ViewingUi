import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComboCheckboxComponent } from './combo-checkbox.component';

describe('ComboCheckboxComponent', () => {
  let component: ComboCheckboxComponent;
  let fixture: ComponentFixture<ComboCheckboxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ComboCheckboxComponent]
    });
    fixture = TestBed.createComponent(ComboCheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
