

import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { InstrumentService } from '../../services/instrument.services';
import { Instrument } from '../../models/instrument.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-instrument-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './instrument-edit.html',
  styleUrl: './instrument-edit.css',
})
export class InstrumentEditComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private instrumentService = inject(InstrumentService);
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);

  instrumentForm!: FormGroup;
  currentInstrumentId!: number;
  loading = true;
  errorMessage: string | null = null;

  categories = ['Bass', 'Drums'];

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const instrumentId = idParam ? +idParam : 0;

    this.currentInstrumentId = instrumentId;


    this.instrumentService.getInstrumentById(instrumentId).subscribe({
      next: (data) => {
        if (data) {

          this.initializeForm(data);
        } else {
          this.errorMessage = `Instrument met ID ${instrumentId} niet gevonden.`;
        }
        this.loading = false;
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        this.errorMessage = 'Fout bij het laden van instrument gegevens.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  initializeForm(instrument: Instrument | null): void {

    this.instrumentForm = this.fb.group({
      id: [instrument ? instrument.id : null],
      name: [instrument ? instrument.name : '', Validators.required],
      code: [instrument ? instrument.code : '', Validators.required],
      price: [instrument ? instrument.price : '', [Validators.required, Validators.min(0.01)]],
      description: [instrument ? instrument.description : ''],
      category: [instrument ? instrument.category : '', Validators.required]
    });

    this.instrumentForm.controls['category'].disable();
  }
                   onCancel(): void {
                this.router.navigate(['/instruments']);
                this.cdr.detectChanges();
        }



  onSubmit(): void {
    if (this.instrumentForm.valid) {
      this.loading = true;
      this.cdr.detectChanges();


      const updatedInstrument: Instrument = this.instrumentForm.getRawValue();

      this.instrumentService.updateInstrument(updatedInstrument).subscribe({
        next: () => {
          this.loading = false;

          this.router.navigate(['/instruments']);
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.errorMessage = 'Fout bij het opslaan van wijzigingen.';
          this.loading = false;
          this.cdr.detectChanges();
          console.error(err);
        }
      });
    }
    
  }



}