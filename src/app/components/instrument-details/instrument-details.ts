// src/app/components/instrument-detail/instrument-detail.component.ts
// Dit bestand is geoptimaliseerd om direct data op te halen op basis van de ID.

import { Component, OnInit, inject ,ChangeDetectorRef} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { InstrumentService } from '../../services/instrument.services';
import { Instrument } from '../../models/instrument.model';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-instrument-detail',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './instrument-details.html',
  styleUrl: './instrument-details.css',
})
export class InstrumentDetailComponent implements OnInit {

  private route = inject(ActivatedRoute); 
  private instrumentService = inject(InstrumentService);
  private cdr = inject(ChangeDetectorRef); 

  instrument: Instrument | undefined;
  loading = true;
  errorMessage: string | null = null;
  
  ngOnInit(): void {

    const idParam = this.route.snapshot.paramMap.get('id');
    const instrumentId = idParam ? +idParam : 0; 
    
 

    this.instrumentService.getInstrumentById(instrumentId).subscribe({
      next: (data) => {
        this.instrument = data;
        this.loading = false;

        if (!this.instrument) {
            this.errorMessage = `Instrument met ID ${instrumentId} is niet gevonden.`;
        }
        
        this.cdr.detectChanges();
      },
      error: (err) => {

        this.errorMessage = 'Fout bij het laden van instrument details.';
        this.loading = false;
        console.error(err);
        this.cdr.detectChanges();
      }
    });
  }
}