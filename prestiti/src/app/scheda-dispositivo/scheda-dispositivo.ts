import { Component, input } from '@angular/core';
import { IDispositivo } from '../interfaces/i-dispositivo';

const VITA_ATTESA_ANNI_COSTANTE = 6;

@Component({
  imports: [],
  selector: 'app-scheda-dispositivo',
  styleUrl: './scheda-dispositivo.css',
  templateUrl: './scheda-dispositivo.html',
})
export class SchedaDispositivo {

  private readonly VITA_ATTESA_ANNI = 6;

  dispositivo = input.required<IDispositivo>();

  compatta = input<boolean>(false);

  percentualeVita(): number {
    const anniTrascorsi = new Date().getFullYear() - this.dispositivo().anno;
    const percentuale = (anniTrascorsi / this.VITA_ATTESA_ANNI) * 100;
    return Math.min(100, Math.max(0, Math.round(percentuale)));
  }


  richiedi(): void {
  }
}
