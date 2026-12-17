import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MensajesBase } from '../../shared/mensajes/mensajes-base';

@Component({
  selector: 'app-mensajes-cliente',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './mensajes-cliente.html',
  styleUrl: './mensajes-cliente.css'
})
export class MensajesCliente extends MensajesBase {}
