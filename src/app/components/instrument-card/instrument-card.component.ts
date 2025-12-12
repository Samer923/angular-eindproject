import { Component, input } from '@angular/core';
import { Instrument } from '../../models/instrument.model'; 
import { RouterLink } from '@angular/router';
import { CommonModule, CurrencyPipe, UpperCasePipe } from '@angular/common'; 

@Component({
  selector: 'app-instrument-card',
  standalone: true,
  imports: [RouterLink, CommonModule, CurrencyPipe, UpperCasePipe],
  templateUrl: './instrument-card.component.html',
  styleUrl: './instrument-card.component.css'
})
export class InstrumentCardComponent { 
  
  instrument = input.required<Instrument>();



  getInstrumentImage(): string {

    const categoryID = this.instrument().category; 
    return `/fotos/${categoryID}.jpg`;
}

}