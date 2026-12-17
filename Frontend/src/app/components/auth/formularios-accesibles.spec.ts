import { TestBed } from '@angular/core/testing';
import { PublicarProyecto } from '../cliente/publicar-proyecto/publicar-proyecto';
import { Login } from './login/login';
import { Registro } from './registro/registro';

const formularios = [
  { nombre: 'login', componente: Login },
  { nombre: 'registro', componente: Registro },
  { nombre: 'publicar proyecto', componente: PublicarProyecto }
];

describe.each(formularios)('Formulario de $nombre', ({ componente }) => {
  it('cada campo tiene una etiqueta asociada', async () => {
    const fixture = TestBed.createComponent<unknown>(componente);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    const campos = Array.from(html.querySelectorAll<HTMLInputElement>('input, select, textarea'));
    expect(campos.length).toBeGreaterThan(0);
    expect(campos.filter(c => !c.labels?.length && !c.getAttribute('aria-label'))).toEqual([]);
  });
});
