import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Instrument } from '../models/instrument.model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class InstrumentService {


  private apiUrl = 'http://localhost:3000/instruments';
  private http = inject(HttpClient);

  getInstruments(): Observable<Instrument[]> {
    return this.http.get<Instrument[]>(this.apiUrl);
  }


  getInstrumentById(id: number): Observable<Instrument | undefined> {

    return this.http.get<Instrument[]>(this.apiUrl).pipe(

      map(instruments => instruments.find(instrument => +instrument.id === id))
    );
  }


  updateInstrument(instrument: Instrument): Observable<Instrument> { 
    return this.http.put<Instrument>(`${this.apiUrl}/${instrument.id}`, instrument)
  }

  deleteInstrument(id: number): Observable<void> {
    // De DELETE-request retourneert meestal geen body, dus gebruiken we <void>
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  addInstrument(instrument: Instrument): Observable<Instrument> {
    return this.http.post<Instrument>(this.apiUrl, instrument);
  }
  

}