import { Routes } from '@angular/router';
import { CatalogComponent } from './components/catalog/catalog';
import { AboutUsComponent } from './components/about-us/about-us';
import { InstrumentDetailComponent } from './components/instrument-details/instrument-details';
import { InstrumentEditComponent } from './components/instrument-edit/instrument-edit';


export const routes: Routes = [
    { path: '', redirectTo: 'instruments', pathMatch: 'full' },
    { path: 'instruments', component: CatalogComponent },
    { path: 'about', component: AboutUsComponent },
    { path: 'details/:id', component: InstrumentDetailComponent },
    { path: 'edit/:id', component: InstrumentEditComponent },



]