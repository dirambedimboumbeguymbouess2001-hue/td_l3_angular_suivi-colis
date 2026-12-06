import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ColisListe } from './colis-liste';

describe('ColisListe', () => {
  let component: ColisListe;
  let fixture: ComponentFixture<ColisListe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColisListe],
    }).compileComponents();

    fixture = TestBed.createComponent(ColisListe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
