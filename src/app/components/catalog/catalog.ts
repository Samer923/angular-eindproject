import { Component, inject, OnInit ,ChangeDetectorRef} from '@angular/core';
import { InstrumentService } from '../../services/instrument.services';
import { CommonModule, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Instrument } from '../../models/instrument.model';

import { InstrumentCardComponent } from '../instrument-card/instrument-card.component'; // NIEUW

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, InstrumentCardComponent],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class CatalogComponent implements OnInit {

  private instrumentService = inject(InstrumentService);
  private cdr = inject(ChangeDetectorRef);
  instrumenten: Instrument[] = [];
  loading = true;
  errorMessage: string | null = null;

  

  
  ngOnInit(): void {
    this.instrumentService.getInstruments().subscribe({
      next: (data) => {
        this.instrumenten = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Fout bij het laden van instrumenten:', err);
        this.errorMessage = 'Kon de API niet bereiken. Draait de json-server?';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}