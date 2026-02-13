import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoadingService } from '../../../core/services/loading.service';

/**
 * Componente Loader
 * Equivalente al Loader + LoadingHandler del proyecto React
 * Muestra un spinner de carga cuando loading es true
 */
@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss',
})
export class LoaderComponent {
  private loadingService = inject(LoadingService);

  @Input() color: string = 'white';
  @Input() label: string = 'Cargando...';

  // Signal reactiva del loading service
  loading = this.loadingService.loading;
}
