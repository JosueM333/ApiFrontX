import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AtraccionService } from './atraccion';
import { API_BASE_URL } from '../config/api.config';

describe('AtraccionService', () => {
  let service: AtraccionService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AtraccionService,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: 'http://localhost/api' }
      ]
    });
    service = TestBed.inject(AtraccionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
