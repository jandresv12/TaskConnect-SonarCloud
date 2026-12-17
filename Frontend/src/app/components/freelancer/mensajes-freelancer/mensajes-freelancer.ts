import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MensajesBase } from '../../shared/mensajes/mensajes-base';

@Component({
  selector: 'app-mensajes-freelancer',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './mensajes-freelancer.html',
  styleUrl: './mensajes-freelancer.css'
})
export class MensajesFreelancer extends MensajesBase {}
