import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ProductsListComponent } from './products-list.component';
import { ProductService } from '../../services/product.service';
import { ToastService } from '../../../../core/services/toast.service';
import { Product } from '../../../../core/models/product.model';
import { of, throwError } from 'rxjs';
import { signal } from '@angular/core';

describe('ProductsListComponent', () => {
  let component: ProductsListComponent;
  let fixture: ComponentFixture<ProductsListComponent>;
  let productService: jest.Mocked<ProductService>;
  let toastService: jest.Mocked<ToastService>;
  let router: Router;

  const mockProducts: Product[] = [
    {
      id: 'TEST-001',
      name: 'Product A',
      description: 'Description A',
      logo: 'https://example.com/a.png',
      date_release: '2024-01-01',
      date_revision: '2025-01-01',
    },
    {
      id: 'TEST-002',
      name: 'Product B',
      description: 'Description B',
      logo: 'https://example.com/b.png',
      date_release: '2024-06-01',
      date_revision: '2025-06-01',
    },
  ];

  beforeEach(async () => {
    const productServiceMock = {
      getProducts: jest.fn().mockReturnValue(of(mockProducts)),
      deleteProduct: jest.fn().mockReturnValue(of(undefined)),
    } as any;

    const toastServiceMock = {
      success: jest.fn(),
      error: jest.fn(),
      warning: jest.fn(),
      toasts: signal([]),
    } as any;

    await TestBed.configureTestingModule({
      imports: [ProductsListComponent],
      providers: [
        { provide: ProductService, useValue: productServiceMock },
        { provide: ToastService, useValue: toastServiceMock },
        provideRouter([{ path: 'products', children: [] }]),
      ],
    }).compileComponents();

    productService = TestBed.inject(ProductService) as any;
    toastService = TestBed.inject(ToastService) as any;
    router = TestBed.inject(Router);
    jest.spyOn(router, 'navigate');

    fixture = TestBed.createComponent(ProductsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load products on init', () => {
    expect(productService.getProducts).toHaveBeenCalled();
    expect(component.products()).toEqual(mockProducts);
  });

  it('should filter products by search term', () => {
    component.onSearchChange('Product A');
    expect(component.filteredProducts().length).toBe(1);
    expect(component.filteredProducts()[0].id).toBe('TEST-001');
  });

  it('should reset to page 1 on search', () => {
    component.currentPage.set(3);
    component.onSearchChange('test');
    expect(component.currentPage()).toBe(1);
  });

  it('should paginate products', () => {
    component.pageSize.set(1);
    component.currentPage.set(1);
    expect(component.paginatedProducts().length).toBe(1);
    expect(component.paginatedProducts()[0].id).toBe('TEST-001');
  });

  it('should navigate on edit', () => {
    component.onEdit(mockProducts[0]);
    expect(router.navigate).toHaveBeenCalledWith([
      '/products',
      'edit',
      'TEST-001',
    ]);
  });

  it('should open delete modal', () => {
    component.onDelete(mockProducts[0]);
    expect(component.productToDelete()).toEqual(mockProducts[0]);
    expect(component.isDeleteModalOpen()).toBe(true);
  });

  it('should delete product and refresh', fakeAsync(() => {
    component.onDelete(mockProducts[0]);
    component.onDeleteConfirm();
    tick();
    expect(productService.deleteProduct).toHaveBeenCalledWith('TEST-001');
    expect(toastService.success).toHaveBeenCalledWith(
      'Producto eliminado exitosamente',
    );
  }));

  it('should handle delete error', fakeAsync(() => {
    productService.deleteProduct = jest
      .fn()
      .mockReturnValue(throwError(() => new Error('fail'))) as any;
    component.onDelete(mockProducts[0]);
    component.onDeleteConfirm();
    tick();
    expect(toastService.error).toHaveBeenCalledWith(
      'Error al eliminar el producto',
    );
  }));

  it('should handle load error', fakeAsync(() => {
    productService.getProducts = jest
      .fn()
      .mockReturnValue(throwError(() => new Error('fail'))) as any;
    (component as any).isLoading = false;
    component.loadProducts();
    tick();
    expect(toastService.error).toHaveBeenCalledWith(
      'Error al cargar los productos',
    );
  }));
});
