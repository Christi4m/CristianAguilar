import {
  Component,
  inject,
  OnInit,
  signal,
  computed,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { ToastService } from '../../../../core/services/toast.service';
import { Product } from '../../../../core/models/product.model';
import { PAGE_SIZE_OPTIONS } from '../../../../core/models/ui.model';
import { ProductTableComponent } from '../../components/product-table/product-table.component';
import { DeleteModalComponent } from '../../components/delete-modal/delete-modal.component';

/**
 * Componente de lista de productos
 * Equivalente a la página ProductList del proyecto React
 */
@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    ProductTableComponent,
    DeleteModalComponent,
  ],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsListComponent implements OnInit {
  private productService = inject(ProductService);
  private toastService = inject(ToastService);
  private router = inject(Router);
  private isLoading = false;

  // Signals
  products = signal<Product[]>([]);
  searchTerm = signal<string>('');
  pageSize = signal<number>(5);
  currentPage = signal<number>(1);
  productToDelete = signal<Product | null>(null);
  isDeleteModalOpen = signal<boolean>(false);

  // Opciones de paginación
  pageSizeOptions = PAGE_SIZE_OPTIONS;

  // Computed signals
  filteredProducts = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.products();

    return this.products().filter(
      (product) =>
        product.name.toLowerCase().includes(term) ||
        product.id.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term),
    );
  });

  paginatedProducts = computed(() => {
    const filtered = this.filteredProducts();
    const size = this.pageSize();
    const page = this.currentPage();
    const start = (page - 1) * size;
    return filtered.slice(start, start + size);
  });

  totalPages = computed(() => {
    return Math.ceil(this.filteredProducts().length / this.pageSize());
  });

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    if (this.isLoading) return; // Prevenir llamadas múltiples

    this.isLoading = true;
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.toastService.error('Error al cargar los productos');
        this.isLoading = false;
      },
    });
  }

  onSearchChange(term: string): void {
    this.searchTerm.set(term);
    this.currentPage.set(1); // Reset a la primera página
  }

  onPageSizeChange(size: number): void {
    this.pageSize.set(size);
    this.currentPage.set(1); // Reset a la primera página
  }

  onPageChange(page: number): void {
    this.currentPage.set(page);
  }

  onEdit(product: Product): void {
    this.router.navigate(['/products', 'edit', product.id]);
  }

  onDelete(product: Product): void {
    this.productToDelete.set(product);
    this.isDeleteModalOpen.set(true);
  }

  onDeleteConfirm(): void {
    const product = this.productToDelete();
    if (!product) return;

    this.productService.deleteProduct(product.id).subscribe({
      next: () => {
        this.toastService.success('Producto eliminado exitosamente');
        this.loadProducts();
        this.closeDeleteModal();
      },
      error: (error) => {
        console.error('Error deleting product:', error);
        this.toastService.error('Error al eliminar el producto');
      },
    });
  }

  closeDeleteModal(): void {
    this.isDeleteModalOpen.set(false);
    this.productToDelete.set(null);
  }
}
