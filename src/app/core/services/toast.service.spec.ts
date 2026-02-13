import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ToastService } from './toast.service';

describe('ToastService', () => {
  let service: ToastService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [ToastService] });
    service = TestBed.inject(ToastService);
  });

  afterEach(() => service.clear());

  it('should initialize with empty toasts', () => {
    expect(service.toasts()).toEqual([]);
  });

  it('should add a success toast', () => {
    service.success('OK');
    expect(service.toasts()).toHaveLength(1);
    expect(service.toasts()[0].type).toBe('success');
    expect(service.toasts()[0].message).toBe('OK');
  });

  it('should add error, warning and info toasts', () => {
    service.error('Error');
    service.warning('Warning');
    service.info('Info');
    const types = service.toasts().map((t) => t.type);
    expect(types).toEqual(['error', 'warning', 'info']);
  });

  it('should remove a toast by ID', () => {
    service.success('A');
    service.success('B');
    const id = service.toasts()[0].id;
    service.remove(id);
    expect(service.toasts()).toHaveLength(1);
    expect(service.toasts()[0].message).toBe('B');
  });

  it('should clear all toasts', () => {
    service.success('A');
    service.error('B');
    service.clear();
    expect(service.toasts()).toHaveLength(0);
  });

  it('should auto-remove after duration', fakeAsync(() => {
    service.success('Auto', 1000);
    expect(service.toasts()).toHaveLength(1);
    tick(1000);
    expect(service.toasts()).toHaveLength(0);
  }));

  it('should generate unique IDs', () => {
    service.success('A');
    service.success('B');
    const ids = service.toasts().map((t) => t.id);
    expect(new Set(ids).size).toBe(2);
  });
});
