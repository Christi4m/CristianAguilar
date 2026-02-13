import { TestBed } from '@angular/core/testing';
import { LoadingService } from './loading.service';

describe('LoadingService', () => {
  let service: LoadingService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [LoadingService] });
    service = TestBed.inject(LoadingService);
  });

  it('should initialize with loading false', () => {
    expect(service.loading()).toBe(false);
    expect(service.loadingCount()).toBe(0);
  });

  it('should set loading to true on show()', () => {
    service.show();
    expect(service.loading()).toBe(true);
    expect(service.loadingCount()).toBe(1);
  });

  it('should handle concurrent show/hide correctly', () => {
    service.show();
    service.show();
    expect(service.loadingCount()).toBe(2);

    service.hide();
    expect(service.loading()).toBe(true);
    expect(service.loadingCount()).toBe(1);

    service.hide();
    expect(service.loading()).toBe(false);
    expect(service.loadingCount()).toBe(0);
  });

  it('should not go below 0 on hide', () => {
    service.hide();
    service.hide();
    expect(service.loadingCount()).toBe(0);
    expect(service.loading()).toBe(false);
  });

  it('should reset all state', () => {
    service.show();
    service.show();
    service.reset();
    expect(service.loading()).toBe(false);
    expect(service.loadingCount()).toBe(0);
  });
});
