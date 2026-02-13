import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
  flush,
} from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { provideRouter } from '@angular/router';
import { ProductFormComponent } from './product-form.component';
import { ProductService } from '../../services/product.service';
import { ToastService } from '../../../../core/services/toast.service';
import { ConfirmDialogService } from '../../../../core/services/confirm-dialog.service';
import { Product } from '../../../../core/models/product.model';
import { of, throwError } from 'rxjs';
import { signal } from '@angular/core';

describe('ProductFormComponent', () => {
  let component: ProductFormComponent;
  let fixture: ComponentFixture<ProductFormComponent>;
  let productService: any;
  let toastService: any;
  let confirmDialogService: any;
  let router: Router;

  const mockProduct: Product = {
    id: 'TEST-001',
    name: 'Test Product',
    description: 'Test Description for testing',
    logo: 'https://example.com/logo.png',
    date_release: '2024-01-01',
    date_revision: '2025-01-01',
  };

  beforeEach(async () => {
    productService = {
      getProductById: jest.fn().mockReturnValue(of(mockProduct)),
      createProduct: jest.fn().mockReturnValue(of(mockProduct)),
      updateProduct: jest.fn().mockReturnValue(of(mockProduct)),
      verifyProductId: jest.fn().mockReturnValue(of(false)),
    };

    toastService = {
      success: jest.fn(),
      error: jest.fn(),
      warning: jest.fn(),
      toasts: signal([]),
    };

    confirmDialogService = {
      confirm: jest.fn().mockResolvedValue(true),
      handleConfirm: jest.fn(),
      handleCancel: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [ProductFormComponent, ReactiveFormsModule],
      providers: [
        { provide: ProductService, useValue: productService },
        { provide: ToastService, useValue: toastService },
        { provide: ConfirmDialogService, useValue: confirmDialogService },
        provideRouter([{ path: 'products', children: [] }]),
        { provide: ActivatedRoute, useValue: { params: of({}) } },
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    jest.spyOn(router, 'navigate');

    fixture = TestBed.createComponent(ProductFormComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values', () => {
    fixture.detectChanges();
    expect(component.productForm.get('id')?.value).toBe('');
    expect(component.productForm.get('name')?.value).toBe('');
  });

  it('should be in create mode by default', () => {
    fixture.detectChanges();
    expect(component.isEditMode()).toBe(false);
  });

  it('should have required validators', () => {
    fixture.detectChanges();
    expect(component.productForm.get('id')?.hasError('required')).toBe(true);
    expect(component.productForm.get('name')?.hasError('required')).toBe(true);
  });

  it('should validate ID length (min 3, max 10)', () => {
    fixture.detectChanges();
    const id = component.productForm.get('id')!;
    id.setValue('AB');
    expect(id.hasError('minlength')).toBe(true);
    id.setValue('12345678901');
    expect(id.hasError('maxlength')).toBe(true);
    id.setValue('ABC');
    expect(id.hasError('minlength')).toBe(false);
  });

  it('should auto-calculate revision date (1 year later)', () => {
    fixture.detectChanges();
    component.productForm.get('date_release')?.setValue('2024-01-15');
    expect(component.productForm.get('date_revision')?.value).toBe(
      '2025-01-15',
    );
  });

  it('should validate release date is not in the past', () => {
    fixture.detectChanges();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const y = yesterday.getFullYear();
    const m = String(yesterday.getMonth() + 1).padStart(2, '0');
    const d = String(yesterday.getDate()).padStart(2, '0');

    component.productForm.get('date_release')?.setValue(`${y}-${m}-${d}`);
    component.validateReleaseDate();
    expect(component.customErrors()['date_release']).toBeTruthy();
  });

  it('should allow today as release date', () => {
    fixture.detectChanges();
    const today = new Date();
    const y = today.getFullYear();
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const d = String(today.getDate()).padStart(2, '0');

    component.productForm.get('date_release')?.setValue(`${y}-${m}-${d}`);
    component.validateReleaseDate();
    expect(component.customErrors()['date_release']).toBeUndefined();
  });

  it('should create product with valid data', fakeAsync(() => {
    fixture.detectChanges();
    component.productForm.setValue({
      id: 'NEW-001',
      name: 'New Product',
      description: 'New Description for testing',
      logo: 'https://example.com/new.png',
      date_release: '2024-12-01',
      date_revision: '2025-12-01',
    });
    component.customErrors.set({});
    component.onSubmit();
    tick();
    expect(productService.createProduct).toHaveBeenCalled();
    expect(toastService.success).toHaveBeenCalledWith(
      'Producto creado exitosamente',
    );
  }));

  it('should not submit invalid form', () => {
    fixture.detectChanges();
    component.onSubmit();
    expect(productService.createProduct).not.toHaveBeenCalled();
    expect(toastService.warning).toHaveBeenCalled();
  });

  it('should handle creation error', fakeAsync(() => {
    fixture.detectChanges();
    productService.createProduct.mockReturnValue(
      throwError(() => new Error('API Error')),
    );
    component.productForm.setValue({
      id: 'NEW-001',
      name: 'New Product',
      description: 'New Description for testing',
      logo: 'https://example.com/new.png',
      date_release: '2024-12-01',
      date_revision: '2025-12-01',
    });
    component.customErrors.set({});
    component.onSubmit();
    tick();
    expect(toastService.error).toHaveBeenCalledWith(
      'Error al crear el producto',
    );
  }));

  it('should reset form', () => {
    fixture.detectChanges();
    component.productForm.patchValue({ id: 'TEST', name: 'Test' });
    component.customErrors.set({ id: 'Error' });
    component.onReset();
    expect(component.productForm.get('id')?.value).toBeNull();
    expect(component.customErrors()).toEqual({});
  });

  describe('Edit Mode', () => {
    beforeEach(() => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [ProductFormComponent, ReactiveFormsModule],
        providers: [
          { provide: ProductService, useValue: productService },
          { provide: ToastService, useValue: toastService },
          { provide: ConfirmDialogService, useValue: confirmDialogService },
          provideRouter([{ path: 'products', children: [] }]),
          {
            provide: ActivatedRoute,
            useValue: { params: of({ id: 'TEST-001' }) },
          },
        ],
      });
      router = TestBed.inject(Router);
      jest.spyOn(router, 'navigate');
      fixture = TestBed.createComponent(ProductFormComponent);
      component = fixture.componentInstance;
    });

    it('should load product in edit mode', fakeAsync(() => {
      fixture.detectChanges();
      tick();
      expect(component.isEditMode()).toBe(true);
      expect(productService.getProductById).toHaveBeenCalledWith('TEST-001');
      expect(component.productForm.get('name')?.value).toBe(mockProduct.name);
    }));

    it('should disable ID in edit mode', fakeAsync(() => {
      fixture.detectChanges();
      tick();
      expect(component.productForm.get('id')?.disabled).toBe(true);
    }));

    it('should handle error loading product', fakeAsync(() => {
      productService.getProductById.mockReturnValue(
        throwError(() => new Error('Not found')),
      );
      fixture.detectChanges();
      tick();
      expect(toastService.error).toHaveBeenCalledWith(
        'Error al cargar el producto',
      );
      expect(router.navigate).toHaveBeenCalledWith(['/products']);
    }));

    it('should update product with confirmation', async () => {
      fixture.detectChanges();
      await fixture.whenStable();

      component.productForm.patchValue({
        name: 'Updated Product',
        description: 'Updated Description for testing',
        logo: 'https://example.com/updated.png',
        date_release: '2024-12-01',
        date_revision: '2025-12-01',
      });
      component.customErrors.set({});
      component.onSubmit();
      await fixture.whenStable();

      expect(confirmDialogService.confirm).toHaveBeenCalled();
      expect(productService.updateProduct).toHaveBeenCalledWith(
        'TEST-001',
        expect.any(Object),
      );
      expect(toastService.success).toHaveBeenCalledWith(
        'Producto actualizado exitosamente',
      );
    });

    it('should handle update error', async () => {
      fixture.detectChanges();
      await fixture.whenStable();

      productService.updateProduct.mockReturnValue(
        throwError(() => new Error('API Error')),
      );
      component.productForm.patchValue({
        name: 'Updated Product',
        description: 'Updated Description for testing',
        logo: 'https://example.com/updated.png',
        date_release: '2024-12-01',
        date_revision: '2025-12-01',
      });
      component.customErrors.set({});
      component.onSubmit();
      await fixture.whenStable();

      expect(toastService.error).toHaveBeenCalledWith(
        'Error al actualizar el producto',
      );
    });
  });
});
