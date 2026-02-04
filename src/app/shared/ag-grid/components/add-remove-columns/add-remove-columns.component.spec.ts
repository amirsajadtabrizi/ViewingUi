import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddRemoveColumnsComponent } from './add-remove-columns.component';

describe('AddRemoveColumnsComponent', () => {
  let component: AddRemoveColumnsComponent;
  let fixture: ComponentFixture<AddRemoveColumnsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddRemoveColumnsComponent]
    });
    fixture = TestBed.createComponent(AddRemoveColumnsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
