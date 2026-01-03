import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { InstrumentService } from '../../services/instrument.services';
import { Instrument } from '../../models/instrument.model';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { first, switchMap } from 'rxjs/operators';

@Component({
    selector: 'app-instrument-add',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './instrument-add.html',
    styleUrls: ['./instrument-add.css']
})
export class InstrumentAddComponent implements OnInit {
    instrumentForm!: FormGroup;
    isSubmitting: boolean = false;
    private cdr = inject(ChangeDetectorRef);

    public categoryOptions: string[] = ['Bass', 'Drums'];

    constructor(
        private fb: FormBuilder,
        private router: Router,
        private instrumentService: InstrumentService
    ) { }

    ngOnInit(): void {
        this.instrumentForm = this.fb.group({
            name: ['', Validators.required],
            code: ['', Validators.required],
            price: [0, [Validators.required, Validators.min(1)]],
            category: [this.categoryOptions[0], Validators.required],
            description: ['', Validators.required]
        });
    }

    public onSubmit(): void {
        if (this.instrumentForm.invalid) {
            alert('Vul alle verplichte velden correct in.');
            this.instrumentForm.markAllAsTouched();
            this.cdr.detectChanges();
            return;
        }

        this.isSubmitting = true;

        this.instrumentService.getInstruments()
            .pipe(
                first(),
                switchMap((instruments: Instrument[]) => {


                    let maxId = 0;
                    if (instruments && instruments.length > 0) {
                        maxId = Math.max(...instruments.map(i => parseInt(i.id.toString(), 10) || 0));
                    }

                    const nextIdNumber = maxId + 1;


                    const nextIdString = nextIdNumber.toString();

                    const newInstrument = {
                        ...this.instrumentForm.value,

                        id: nextIdString as unknown as number
                    } as Instrument;



                    return this.instrumentService.addInstrument(newInstrument);
                })
            )
            .subscribe({
                next: (addedInstrument) => {
                    


                    this.router.navigate(['/instruments']);

                    this.isSubmitting = false;
                    this.cdr.detectChanges();
                },
                error: (error) => {
                    console.error('Fout bij het toevoegen van instrument:', error);
                    alert('Fout bij het toevoegen. Zie console voor details.');
                    this.isSubmitting = false;
                    this.cdr.detectChanges();
                }
            });}
                 onCancel(): void {
                this.router.navigate(['/instruments']);
                this.cdr.detectChanges();
        }
            
    }
