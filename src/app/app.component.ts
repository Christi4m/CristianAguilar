import { Component, inject } from '@angular/core';
import { LoaderComponent } from './shared/components/loader/loader.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { MainLayoutComponent } from './layouts/main-layout.component';
import { ConfirmDialogComponent } from './shared/components/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogService } from './core/services/confirm-dialog.service';

/**
 * Componente Raíz de la Aplicación
 * Equivalente al App.tsx del proyecto React
 * Incluye Loader, Toast, ConfirmDialog y MainLayout
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    LoaderComponent,
    ToastComponent,
    ConfirmDialogComponent,
    MainLayoutComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Sistema de Gestión de Productos Financieros';
  confirmDialogService = inject(ConfirmDialogService);
}
