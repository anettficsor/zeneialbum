import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Albumok } from './albumok';

describe('Albumok', () => {
  let component: Albumok;
  let fixture: ComponentFixture<Albumok>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Albumok],
    }).compileComponents();

    fixture = TestBed.createComponent(Albumok);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
