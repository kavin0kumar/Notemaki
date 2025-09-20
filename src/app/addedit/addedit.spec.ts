import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Addedit } from './addedit';

describe('Addedit', () => {
  let component: Addedit;
  let fixture: ComponentFixture<Addedit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Addedit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Addedit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
