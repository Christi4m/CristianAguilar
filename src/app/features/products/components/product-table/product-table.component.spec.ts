import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductTableComponent } from './product-table.component';
import { Product } from '../../../../core/models/product.model';

describe('ProductTableComponent', () => {
  let component: ProductTableComponent;
  let fixture: ComponentFixture<ProductTableComponent>;

  const mockProducts: Product[] = [
    {
      id: 'TEST-001',
      name: 'Product 1',
      description: 'Desc 1',
      logo: 'https://example.com/logo1.png',
      date_release: '2024-01-15',
      date_revision: '2025-01-15',
    },
    {
      id: 'TEST-002',
      name: 'Product 2',
      description: 'Desc 2',
      logo: '',
      date_release: '2024-02-20',
      date_revision: '2025-02-20',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductTableComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductTableComponent);
    component = fixture.componentInstance;
    component.products = mockProducts;
    component.totalProducts = mockProducts.length;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render product rows', () => {
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(2);
  });

  it('should toggle menu', () => {
    component.toggleMenu('TEST-001');
    expect(component.openMenuId).toBe('TEST-001');
    component.toggleMenu('TEST-001');
    expect(component.openMenuId).toBeNull();
  });

  it('should emit edit event', () => {
    jest.spyOn(component.edit, 'emit');
    component.onEditClick(mockProducts[0]);
    expect(component.edit.emit).toHaveBeenCalledWith(mockProducts[0]);
    expect(component.openMenuId).toBeNull();
  });

  it('should emit delete event', () => {
    jest.spyOn(component.delete, 'emit');
    component.onDeleteClick(mockProducts[0]);
    expect(component.delete.emit).toHaveBeenCalledWith(mockProducts[0]);
  });

  it('should calculate total pages', () => {
    component.totalProducts = 12;
    component.itemsPerPage = 5;
    expect(component.totalPages).toBe(3);
  });

  it('should emit page change', () => {
    jest.spyOn(component.pageChange, 'emit');
    component.onPageChange(2);
    expect(component.pageChange.emit).toHaveBeenCalledWith(2);
  });

  it('should emit items per page change and reset page', () => {
    jest.spyOn(component.itemsPerPageChange, 'emit');
    jest.spyOn(component.pageChange, 'emit');
    component.onItemsPerPageChange(10);
    expect(component.itemsPerPageChange.emit).toHaveBeenCalledWith(10);
    expect(component.pageChange.emit).toHaveBeenCalledWith(1);
  });

  it('should format date correctly', () => {
    const result = component.formatDate('2024-01-15');
    expect(result).toContain('2024');
  });

  it('should track image errors', () => {
    expect(component.hasImageError('TEST-001')).toBe(false);
    component.onImageError('TEST-001');
    expect(component.hasImageError('TEST-001')).toBe(true);
  });
});
