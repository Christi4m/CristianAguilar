import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { Product, ProductFormData } from '../../../core/models/product.model';
import { environment } from '../../../../environments/environment';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;
  const baseUrl = `${environment.apiUrl}/bp/products`;

  const mockProduct: Product = {
    id: 'TEST-001',
    name: 'Test Product',
    description: 'Test Description',
    logo: 'https://example.com/logo.png',
    date_release: '2024-01-01',
    date_revision: '2025-01-01',
  };

  const mockFormData: ProductFormData = {
    id: 'TEST-001',
    name: 'Test Product',
    description: 'Test Description',
    logo: 'https://example.com/logo.png',
    date_release: '2024-01-01',
    date_revision: '2025-01-01',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService],
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should fetch products (array response)', (done) => {
    service.getProducts().subscribe((products) => {
      expect(products).toEqual([mockProduct]);
      done();
    });
    httpMock.expectOne(baseUrl).flush([mockProduct]);
  });

  it('should fetch products (wrapped response)', (done) => {
    service.getProducts().subscribe((products) => {
      expect(products).toEqual([mockProduct]);
      done();
    });
    httpMock.expectOne(baseUrl).flush({ data: [mockProduct] });
  });

  it('should get product by ID', (done) => {
    service.getProductById('TEST-001').subscribe((product) => {
      expect(product).toEqual(mockProduct);
      done();
    });
    const req = httpMock.expectOne(`${baseUrl}/TEST-001`);
    expect(req.request.method).toBe('GET');
    req.flush(mockProduct);
  });

  it('should create a product', (done) => {
    service.createProduct(mockFormData).subscribe((product) => {
      expect(product.id).toBe('TEST-001');
      done();
    });
    const req = httpMock.expectOne(baseUrl);
    expect(req.request.method).toBe('POST');
    req.flush(mockProduct);
  });

  it('should update a product', (done) => {
    service.updateProduct('TEST-001', mockFormData).subscribe((product) => {
      expect(product.name).toBe('Updated');
      done();
    });
    const req = httpMock.expectOne(`${baseUrl}/TEST-001`);
    expect(req.request.method).toBe('PUT');
    req.flush({ ...mockProduct, name: 'Updated' });
  });

  it('should delete a product', (done) => {
    service.deleteProduct('TEST-001').subscribe(() => {
      expect(true).toBeTruthy();
      done();
    });
    const req = httpMock.expectOne(`${baseUrl}/TEST-001`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should verify product ID exists', (done) => {
    service.verifyProductId('TEST-001').subscribe((exists) => {
      expect(exists).toBe(true);
      done();
    });
    httpMock.expectOne(`${baseUrl}/verification/TEST-001`).flush(true);
  });

  it('should return false on verify error', (done) => {
    service.verifyProductId('BAD').subscribe((exists) => {
      expect(exists).toBe(false);
      done();
    });
    httpMock
      .expectOne(`${baseUrl}/verification/BAD`)
      .flush('Error', { status: 500, statusText: 'Server Error' });
  });
});
