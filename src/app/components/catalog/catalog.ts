import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { InstrumentService } from '../../services/instrument.services';
import { CommonModule } from '@angular/common';
import { Instrument } from '../../models/instrument.model';
import { RouterLink } from '@angular/router'; 
import { FormsModule } from '@angular/forms'; 
import { InstrumentCardComponent } from '../instrument-card/instrument-card.component';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    RouterLink, 
    InstrumentCardComponent
  ],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class CatalogComponent implements OnInit {
  private instrumentService = inject(InstrumentService);
  private cdr = inject(ChangeDetectorRef);

  allInstruments: Instrument[] = [];
  filteredInstruments: Instrument[] = [];
  loading = true;
  errorMessage: string | null = null;

  searchTerm: string = '';
  selectedCategories: string[] = [];
  minPrice: number = 0;
  maxPrice: number = 1000;
  categories: string[] = ['Bass', 'Drums'];
  sortBy: 'price-asc' | 'price-desc' | 'name-asc' = 'name-asc';

  ngOnInit(): void {
    this.instrumentService.getInstruments().subscribe({
      next: (data) => {
        this.allInstruments = data;
        if (data.length > 0) {
          this.maxPrice = Math.max(...data.map(i => i.price));
        }
        this.applyFiltersAndSort();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Kon data niet laden.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onCategoryChange(category: string, event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    if (isChecked) {
      this.selectedCategories.push(category);
    } else {
      this.selectedCategories = this.selectedCategories.filter(c => c !== category);
    }
    this.applyFiltersAndSort();
  }

  applyFiltersAndSort(): void {
    let temp = [...this.allInstruments];

    if (this.searchTerm) {
      const s = this.searchTerm.toLowerCase();
      temp = temp.filter(i => i.name.toLowerCase().includes(s) || i.code.toLowerCase().includes(s));
    }

    if (this.selectedCategories.length > 0) {
      temp = temp.filter(i => this.selectedCategories.includes(i.category));
    }

    temp = temp.filter(i => i.price >= this.minPrice);

    temp.sort((a, b) => {
      if (this.sortBy === 'price-asc') return a.price - b.price;
      if (this.sortBy === 'price-desc') return b.price - a.price;
      return a.name.localeCompare(b.name);
    });

    this.filteredInstruments = temp;
    this.cdr.detectChanges();
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedCategories = [];
    this.minPrice = 0;
    this.sortBy = 'name-asc';
    this.applyFiltersAndSort();
  }
}