import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SchedaDispositivo } from './scheda-dispositivo/scheda-dispositivo';
import { IDispositivo } from './interfaces/i-dispositivo';

@Component({
  imports: [RouterOutlet, SchedaDispositivo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly titolo = 'Prestito dei dispositivi';
  protected readonly istituto = 'ITT G. Marconi — Rovereto';

  protected readonly primoDispositivo: IDispositivo = {
    id: 1,
    inventario: 'INV-0101',
    tipo: 'notebook',
    marca: 'Lenovo',
    modello: 'ThinkPad L14',
    anno: 2023,
    stato: 'disponibile'
  }

  protected readonly secondoDispositivo: IDispositivo = {
    id: 5,
    inventario: 'INV-0203',
    tipo: 'tablet',
    marca: 'Samsung',
    modello: 'Galaxy Tab A9',
    anno: 2024,
    stato: 'disponibile'  
  }

  protected readonly terzoDispositivo: IDispositivo = {
    id: 8,
    inventario: 'INV-0305',
    tipo: 'proiettore',
    marca: 'Epson',
    modello: 'EB-685W',
    anno: 2021,
    stato: 'disponibile'
  }
}
