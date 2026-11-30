import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DateJour } from './date-jour';

describe('DateJour', () => {
  let component: DateJour;
  let fixture: ComponentFixture<DateJour>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DateJour],
    }).compileComponents();

    fixture = TestBed.createComponent(DateJour);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
