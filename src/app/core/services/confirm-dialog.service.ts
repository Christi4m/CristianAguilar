import { Injectable, signal, computed } from '@angular/core';

export interface ConfirmDialogConfig {
  message: string;
  confirmText?: string;
  cancelText?: string;
}

interface DialogState {
  isOpen: boolean;
  config: ConfirmDialogConfig | null;
  resolve: ((value: boolean) => void) | null;
}

/**
 * Servicio para manejar diálogos de confirmación de manera global
 * Permite abrir diálogos desde cualquier componente o guard
 */
@Injectable({
  providedIn: 'root',
})
export class ConfirmDialogService {
  private dialogState = signal<DialogState>({
    isOpen: false,
    config: null,
    resolve: null,
  });

  readonly isOpen = computed(() => this.dialogState().isOpen);
  readonly config = computed(() => this.dialogState().config);

  /**
   * Abre un diálogo de confirmación y retorna una promesa
   * que se resuelve cuando el usuario confirma o cancela
   */
  confirm(config: ConfirmDialogConfig): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      this.dialogState.set({
        isOpen: true,
        config: {
          ...config,
          confirmText: config.confirmText || 'Confirmar',
          cancelText: config.cancelText || 'Cancelar',
        },
        resolve,
      });
    });
  }

  /**
   * Confirma el diálogo (usuario hizo clic en confirmar)
   */
  handleConfirm(): void {
    const state = this.dialogState();
    if (state.resolve) {
      state.resolve(true);
    }
    this.close();
  }

  /**
   * Cancela el diálogo (usuario hizo clic en cancelar o backdrop)
   */
  handleCancel(): void {
    const state = this.dialogState();
    if (state.resolve) {
      state.resolve(false);
    }
    this.close();
  }

  /**
   * Cierra el diálogo
   */
  private close(): void {
    this.dialogState.set({
      isOpen: false,
      config: null,
      resolve: null,
    });
  }
}
