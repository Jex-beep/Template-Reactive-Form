import { Routes } from '@angular/router';
import { TemplateDemo } from './template-demo/template-demo';
import { ReactiveDemo } from './reactive-demo/reactive-demo';

export const routes: Routes = [
  { path: 'template-driven', component: TemplateDemo },
  { path: 'reactive', component: ReactiveDemo },
  { path: '', redirectTo: 'template-driven', pathMatch: 'full' }
];
