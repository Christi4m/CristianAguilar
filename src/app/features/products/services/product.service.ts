import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { Product, ProductFormData } from '../../../core/models/product.model';
import { environment } from '../../../../environments/environment';

/**
 * Servicio de Productos
 * Equivalente al productService del proyecto React
 * Maneja todas las operaciones CRUD de productos financieros
 */
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);
  private readonly BASE_PATH = '/bp/products';
  private readonly baseUrl = environment.apiUrl;

  /**
   * Obtiene todos los productos
   * GET /bp/products
   */
  getProducts(): Observable<Product[]> {
    return this.http.get<any>(`${this.baseUrl}${this.BASE_PATH}`).pipe(
      map((response) => {
        // Manejo de diferentes formatos de respuesta (igual que en React)
        if (Array.isArray(response)) return response;
        if (response && Array.isArray(response.data)) return response.data;
        return [];
      }),
    );
  }

  /**
   * Obtiene un producto por ID
   * GET /bp/products/:id
   */
  getProductById(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}${this.BASE_PATH}/${id}`);
  }

  /**
   * Crea un nuevo producto
   * POST /bp/products
   */
  createProduct(product: ProductFormData): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}${this.BASE_PATH}`, product);
  }

  /**
   * Actualiza un producto existente
   * PUT /bp/products/:id
   */
  updateProduct(id: string, product: ProductFormData): Observable<Product> {
    return this.http.put<Product>(
      `${this.baseUrl}${this.BASE_PATH}/${id}`,
      product,
    );
  }

  /**
   * Elimina un producto
   * DELETE /bp/products/:id
   */
  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${this.BASE_PATH}/${id}`);
  }

  /**
   * Verifica si un ID de producto existe
   * GET /bp/products/verification/:id
   */
  verifyProductId(id: string): Observable<boolean> {
    return this.http
      .get<boolean>(`${this.baseUrl}${this.BASE_PATH}/verification/${id}`)
      .pipe(
        map((response) => response === true),
        catchError(() => {
          // Si el endpoint devuelve error, asumimos que no existe
          return of(false);
        }),
      );
  }
}
