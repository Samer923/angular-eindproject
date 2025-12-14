import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { InstrumentService } from '../../services/instrument.services';
import { Instrument } from '../../models/instrument.model';
import { catchError, of } from 'rxjs';

@Component({
        selector: 'app-instrument-delete',
        templateUrl: './instrument-delete.html',
        styleUrls: ['./instrument-delete.css']
})
export class InstrumentDeleteComponent implements OnInit {

        currentInstrumentId!: number;
        instrumentName: string | null = null;
        loading: boolean = true;
        errorMessage: string | null = null;
        private cdr = inject(ChangeDetectorRef);

        constructor(
                private route: ActivatedRoute,
                private router: Router,
                private instrumentService: InstrumentService,


        ) { }

        ngOnInit(): void {
                this.route.paramMap.subscribe(params => {
                        const idParam = params.get('id');
                        if (idParam) {

                                this.currentInstrumentId = +idParam;
                                this.loadInstrumentDetails(this.currentInstrumentId);
                                this.cdr.detectChanges();
                        }
                });
        }

        loadInstrumentDetails(id: number): void {
                this.loading = true;
                this.errorMessage = null;

                this.instrumentService.getInstrumentById(id)
                        .pipe(
                                catchError(error => {
                                        console.error('Fout bij het laden van instrument:', error);
                                        this.errorMessage = 'Instrument niet gevonden (ID: ' + id + ').';
                                        this.loading = false;

                                        return of(null as any);
                                })
                        )
                        .subscribe(instrument => {
                                if (instrument) {
                                        this.instrumentName = instrument.name;
                                } else if (!this.errorMessage) {
                                        this.errorMessage = 'Kon instrument niet laden.';
                                        this.cdr.detectChanges();
                                }
                                this.loading = false;
                                this.cdr.detectChanges();

                        });
        }


        onDeleteConfirmed(): void {
                this.loading = true;
                this.errorMessage = null;

                this.instrumentService.deleteInstrument(this.currentInstrumentId)
                        .pipe(
                                catchError(error => {
                                        console.error('Fout bij het verwijderen van instrument:', error);
                                        this.errorMessage = 'Fout bij het verwijderen van instrument.';
                                        this.loading = false;
                                        this.cdr.detectChanges();

                                        return of(null);
                                })
                        )
                        .subscribe(() => {

                               

                                this.router.navigate(['/instruments']);
                                this.cdr.detectChanges();

                        });
        }

        onCancel(): void {
                this.router.navigate(['/details', this.currentInstrumentId]);
                this.cdr.detectChanges();
        }
}