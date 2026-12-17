import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../../environments/environment';
import { MensajesCliente } from '../../cliente/mensajes-cliente/mensajes-cliente';
import { MensajesFreelancer } from '../../freelancer/mensajes-freelancer/mensajes-freelancer';

const contrato = (id: number, contraparte: number, titulo: string, estado = 'activo') => ({
  id_contrato: id, id_proyecto: id, id_freelancer: 1, fecha_inicio: '2026-12-01', estado,
  id_usuario_contraparte: contraparte, nombre_contraparte: `Persona ${contraparte}`, titulo_proyecto: titulo
});

const roles = [
  { rol: 'cliente', componente: MensajesCliente },
  { rol: 'freelancer', componente: MensajesFreelancer }
];

describe.each(roles)('Chat del $rol', ({ componente }) => {
  const api = environment.apiUrl;

  function abrirChat() {
    const fixture = TestBed.createComponent(componente);
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    http.expectOne(`${api}/contratos/mios`).flush({
      contratos: [contrato(1, 7, 'Logo'), contrato(2, 7, 'Web'), contrato(3, 8, 'App'), contrato(4, 9, 'Viejo', 'completado')]
    });
    http.expectOne(`${api}/mensajes/conversacion/7`).flush({ conversacion: [] });
    return { chat: fixture.componentInstance, http };
  }

  it('agrupa los contratos activos por persona', () => {
    const { chat } = abrirChat();
    expect(chat.conversaciones().map(c => c.idUsuarioContraparte)).toEqual([7, 8]);
    expect(chat.conversaciones()[0].proyectos).toEqual(['Logo', 'Web']);
  });

  it('no envía mensajes vacíos o solo con espacios', () => {
    const { chat, http } = abrirChat();
    chat.formMensaje.setValue({ texto: '   ' });
    chat.enviar();
    expect(http.match(`${api}/mensajes`)).toHaveLength(0);
  });

  it('envía el texto sin espacios sobrantes y recarga la conversación', () => {
    const { chat, http } = abrirChat();
    chat.formMensaje.setValue({ texto: '  Hola  ' });
    chat.enviar();
    const envio = http.expectOne(`${api}/mensajes`);
    expect(envio.request.body).toEqual({ destinatario: 7, contenido: 'Hola' });
    envio.flush({ datos: {} });
    http.expectOne(`${api}/mensajes/conversacion/7`).flush({ conversacion: [] });
    expect(chat.formMensaje.value.texto).toBeNull();
  });
});
