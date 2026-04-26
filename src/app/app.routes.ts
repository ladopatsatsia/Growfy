import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ArViewerComponent } from './ar-viewer/ar-viewer.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'ar-viewer', component: ArViewerComponent }
];
