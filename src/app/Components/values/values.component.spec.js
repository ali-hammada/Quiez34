import { TestBed } from '@angular/core/testing';

import { ValuesComponent } from './values.component';

describe('ValuesComponent', () => {
  let component;
  let fixture;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValuesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValuesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
