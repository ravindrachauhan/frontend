import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeriodCellComponent } from './period-cell.component';

describe('PeriodCellComponent', () => {
  let component: PeriodCellComponent;
  let fixture: ComponentFixture<PeriodCellComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PeriodCellComponent]
    });
    fixture = TestBed.createComponent(PeriodCellComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
