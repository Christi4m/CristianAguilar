import {
  Component,
  inject,
  OnInit,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { ToastService } from '../../../../core/services/toast.service';
import { ConfirmDialogService } from '../../../../core/services/confirm-dialog.service';
import {
  ProductFormData,
  ProductError,
} from '../../../../core/models/product.model';

/**
 * Componente de formulario de productos
 * Equivalente al ProductForm del proyecto React
 * Maneja creación y edición de productos
 */
@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductFormComponent implements OnInit {
  private productService = inject(ProductService);
  private toastService = inject(ToastService);
  private confirmDialogService = inject(ConfirmDialogService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);

  productForm!: FormGroup;
  isEditMode = signal<boolean>(false);
  productId = signal<string | null>(null);
  customErrors = signal<ProductError>({});

  get hasCustomErrors(): boolean {
    return Object.keys(this.customErrors()).length > 0;
  }

  ngOnInit(): void {
    this.initForm();

    // Detectar modo edición
    this.route.params.subscribe((params) => {
      if (params['id']) {
        this.isEditMode.set(true);
        this.productId.set(params['id']);
        this.loadProduct(params['id']);
      }
    });

    // Calcular fecha de revisión automáticamente
    this.productForm.get('date_release')?.valueChanges.subscribe((value) => {
      if (value) {
        const revisionDate = this.calculateRevisionDate(value);
        this.productForm.patchValue(
          { date_revision: revisionDate },
          { emitEvent: false },
        );
        // Validar fecha en tiempo real
        this.validateReleaseDate();
      }
    });

    // Validar ID en tiempo real (solo en modo creación)
    this.productForm.get('id')?.valueChanges.subscribe((value) => {
      if (!this.isEditMode() && value) {
        this.validateProductId();
      }
    });

    // Validar campos en tiempo real
    this.productForm.get('name')?.valueChanges.subscribe(() => {
      this.productForm.get('name')?.markAsTouched();
    });

    this.productForm.get('description')?.valueChanges.subscribe(() => {
      this.productForm.get('description')?.markAsTouched();
    });

    this.productForm.get('logo')?.valueChanges.subscribe(() => {
      this.productForm.get('logo')?.markAsTouched();
    });
  }

  initForm(): void {
    this.productForm = this.fb.group({
      id: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(10),
        ],
      ],
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(100),
        ],
      ],
      description: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(200),
        ],
      ],
      logo: ['', Validators.required],
      date_release: ['', Validators.required],
      date_revision: [{ value: '', disabled: true }],
    });
  }

  loadProduct(id: string): void {
    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.productForm.patchValue(product);
        // En modo edición, el ID no se puede editar
        this.productForm.get('id')?.disable();
      },
      error: (error) => {
        console.error('Error loading product:', error);
        this.toastService.error('Error al cargar el producto');
        this.router.navigate(['/products']);
      },
    });
  }

  calculateRevisionDate(releaseDate: string): string {
    if (!releaseDate) return '';
    const date = new Date(releaseDate);
    date.setFullYear(date.getFullYear() + 1);
    return date.toISOString().split('T')[0];
  }

  async validateProductId(): Promise<void> {
    const idControl = this.productForm.get('id');
    if (!idControl || this.isEditMode()) return;

    const id = idControl.value?.trim();

    // Limpiar error de ID primero
    const errors = this.customErrors();
    const { id: _, ...rest } = errors;
    this.customErrors.set(rest);

    if (!id || id.length < 3 || id.length > 10) return;

    this.productService.verifyProductId(id).subscribe({
      next: (exists) => {
        const currentErrors = this.customErrors();
        if (exists) {
          this.customErrors.set({
            ...currentErrors,
            id: 'ID no válido! Este ID ya existe',
          });
        }
      },
      error: (error) => {
        console.error('Error verifying ID:', error);
      },
    });
  }

  validateReleaseDate(): void {
    const releaseDateControl = this.productForm.get('date_release');
    if (!releaseDateControl) return;

    const value = releaseDateControl.value;

    // Limpiar error de fecha primero
    const errors = this.customErrors();
    const { date_release: _, ...rest } = errors;
    this.customErrors.set(rest);

    if (!value) return;

    // Obtener fecha de hoy en formato YYYY-MM-DD (local)
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const todayString = `${year}-${month}-${day}`;

    // Comparar strings de fechas directamente
    if (value < todayString) {
      this.customErrors.set({
        ...this.customErrors(),
        date_release:
          'Fecha de liberación debe ser igual o mayor a la fecha actual',
      });
    }
  }

  getFieldError(field: string): string | null {
    const control = this.productForm.get(field);
    const customError = this.customErrors()[field as keyof ProductError];

    // Mostrar custom errors inmediatamente
    if (customError) return customError;

    // Mostrar errores de validación si el campo tiene valor o ha sido tocado
    if (!control || !control.errors) return null;

    const hasValue =
      control.value && control.value.toString().trim().length > 0;
    if (!control.touched && !hasValue) return null;

    if (control.errors['required'])
      return `${this.getFieldLabel(field)} es requerido`;
    if (control.errors['minlength']) {
      const min = control.errors['minlength'].requiredLength;
      return `${this.getFieldLabel(field)} debe tener entre ${min} y ${control.errors['minlength'].requiredLength === 3 ? 10 : 200} caracteres`;
    }
    if (control.errors['maxlength']) {
      const max = control.errors['maxlength'].requiredLength;
      const min = field === 'id' ? 3 : field === 'name' ? 5 : 10;
      return `${this.getFieldLabel(field)} debe tener entre ${min} y ${max} caracteres`;
    }

    return null;
  }

  getFieldLabel(field: string): string {
    const labels: Record<string, string> = {
      id: 'ID',
      name: 'Nombre',
      description: 'Descripción',
      logo: 'Logo',
      date_release: 'Fecha de liberación',
      date_revision: 'Fecha de revisión',
    };
    return labels[field] || field;
  }

  onSubmit(): void {
    // Marcar todos los campos como touched para mostrar errores
    Object.keys(this.productForm.controls).forEach((key) => {
      this.productForm.get(key)?.markAsTouched();
    });

    // Validar custom errors
    if (Object.keys(this.customErrors()).length > 0) {
      this.toastService.warning('Por favor corrija los errores del formulario');
      return;
    }

    if (this.productForm.invalid) {
      this.toastService.warning(
        'Por favor complete todos los campos requeridos',
      );
      return;
    }

    const formValue = this.productForm.getRawValue() as ProductFormData;

    if (this.isEditMode() && this.productId()) {
      this.confirmAndUpdate(this.productId()!, formValue);
    } else {
      this.createProduct(formValue);
    }
  }

  async confirmAndUpdate(id: string, data: ProductFormData): Promise<void> {
    const confirmed = await this.confirmDialogService.confirm({
      message: `¿Está seguro de editar la información del producto <strong>${data.name}</strong>?`,
      confirmText: 'Actualizar',
      cancelText: 'Cancelar',
    });
    if (confirmed) {
      this.updateProduct(id, data);
    }
  }

  createProduct(data: ProductFormData): void {
    this.productService.createProduct(data).subscribe({
      next: () => {
        this.toastService.success('Producto creado exitosamente');
        this.router.navigate(['/products']);
      },
      error: (error) => {
        console.error('Error creating product:', error);
        this.toastService.error('Error al crear el producto');
      },
    });
  }

  updateProduct(id: string, data: ProductFormData): void {
    this.productService.updateProduct(id, data).subscribe({
      next: (response) => {
        this.toastService.success('Producto actualizado exitosamente');
        this.router.navigate(['/products']);
      },
      error: (error) => {
        console.error('Error updating product:', error);
        this.toastService.error('Error al actualizar el producto');
      },
    });
  }

  onReset(): void {
    this.productForm.reset();
    this.customErrors.set({});
  }
}
