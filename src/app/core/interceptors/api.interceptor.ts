import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Interceptor HTTP para agregar headers personalizados
 * Equivalente al axios.config del proyecto React
 */
export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  // Agregar header de autorId como en el proyecto React
  const modifiedReq = req.clone({
    setHeaders: {
      authorId: '1', // Valor por defecto como en el proyecto React
    },
  });

  return next(modifiedReq);
};
