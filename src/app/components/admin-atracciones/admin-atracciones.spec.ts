import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAtracciones } from './admin-atracciones';

describe('AdminAtracciones', () => {
  let component: AdminAtracciones;
  let fixture: ComponentFixture<AdminAtracciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAtracciones],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminAtracciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
