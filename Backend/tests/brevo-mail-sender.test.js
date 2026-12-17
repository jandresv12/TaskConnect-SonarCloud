import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ErrorServicioExterno } from '../src/application/errors/errores.js';
import { BrevoMailSender } from '../src/infrastructure/mail/brevo-mail-sender.js';

const correo = { para: 'ana@correo.com', nombrePara: 'Ana', asunto: 'Código', html: '<p>123456</p>' };
const sender = new BrevoMailSender({ apiKey: 'clave-de-prueba', remitenteNombre: 'TaskConnect', remitenteCorreo: 'no-reply@correo.com' });

test('envía el correo con los datos del destinatario', async (t) => {
  const peticion = t.mock.method(globalThis, 'fetch', async () => new Response('{}', { status: 201 }));
  await sender.enviar(correo);
  const cuerpo = JSON.parse(peticion.mock.calls[0].arguments[1].body);
  assert.deepEqual(cuerpo.to, [{ email: 'ana@correo.com', name: 'Ana' }]);
  assert.equal(cuerpo.subject, 'Código');
});

test('si Brevo falla, avisa del error sin escribir la respuesta externa en el log', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('texto\nexterno', { status: 401 }));
  const log = t.mock.method(console, 'error', () => {});
  await assert.rejects(sender.enviar(correo), ErrorServicioExterno);
  const escrito = log.mock.calls[0].arguments.join(' ');
  assert.match(escrito, /401/);
  assert.doesNotMatch(escrito, /externo/);
});
