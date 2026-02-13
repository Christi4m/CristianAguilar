import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../../core/models/product.model';
import { PAGE_SIZE_OPTIONS } from '../../../../core/models/ui.model';

/**
 * Componente de tabla de productos
 * Muestra los productos en formato tabla con acciones
 * Replicación exacta de ProductsTable.tsx de React
 */
@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-table.component.html',
  styleUrl: './product-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductTableComponent {
  @Input() products: Product[] = [];
  @Input() itemsPerPage: number = 5;
  @Input() currentPage: number = 1;
  @Input() totalProducts: number = 0;
  @Output() edit = new EventEmitter<Product>();
  @Output() delete = new EventEmitter<Product>();
  @Output() pageChange = new EventEmitter<number>();
  @Output() itemsPerPageChange = new EventEmitter<number>();

  openMenuId: string | null = null;
  pageSizeOptions = PAGE_SIZE_OPTIONS;
  imageErrors = new Set<string>(); // Track images that failed to load

  get totalPages(): number {
    return Math.ceil(this.totalProducts / this.itemsPerPage);
  }

  /**
   * TrackBy function para optimizar renderizado de productos
   */
  trackByProductId(index: number, product: Product): string {
    return product.id;
  }

  toggleMenu(id: string): void {
    this.openMenuId = this.openMenuId === id ? null : id;
  }

  onImageError(productId: string): void {
    this.imageErrors.add(productId);
  }

  hasImageError(productId: string): boolean {
    return this.imageErrors.has(productId);
  }

  onEditClick(product: Product): void {
    this.openMenuId = null;
    this.edit.emit(product);
  }

  onDeleteClick(product: Product): void {
    this.openMenuId = null;
    this.delete.emit(product);
  }

  onPageChange(page: number): void {
    this.pageChange.emit(page);
  }

  onItemsPerPageChange(items: number): void {
    this.itemsPerPageChange.emit(items);
    this.pageChange.emit(1); // Reset to first page
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  }
}
