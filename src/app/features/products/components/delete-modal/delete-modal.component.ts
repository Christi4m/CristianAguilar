import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../../core/models/product.model';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';

/**
 * Modal de confirmación para eliminar productos
 * Usa el componente genérico ConfirmDialogComponent
 */
@Component({
  selector: 'app-delete-modal',
  standalone: true,
  imports: [CommonModule, ConfirmDialogComponent],
  template: `
    <app-confirm-dialog
      [message]="getMessage()"
      confirmText="Confirmar"
      cancelText="Cancelar"
      (confirm)="onConfirm()"
      (cancel)="onCancel()"
    ></app-confirm-dialog>
  `,
})
export class DeleteModalComponent {
  @Input() product!: Product;
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  getMessage(): string {
    return `¿Estas seguro de eliminar el producto <strong>${this.product.name}</strong>?`;
  }

  onConfirm(): void {
    this.confirm.emit();
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
