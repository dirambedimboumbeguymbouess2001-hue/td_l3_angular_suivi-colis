import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ColisCarte } from './colis-carte';

describe('ColisCarte', () => {
  let component: ColisCarte;
  let fixture: ComponentFixture<ColisCarte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColisCarte],
    }).compileComponents();

    fixture = TestBed.createComponent(ColisCarte);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
