import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

/** Proveedores comunes para todas las pruebas: rutas vacías y un HTTP simulado,
 *  para que ninguna prueba llame a la API real. */
export default [provideRouter([]), provideHttpClient(), provideHttpClientTesting()];
