import { Routes } from '@angular/router';

export const routes: Routes = [{
    path: '',
    loadComponent: () => import('../pages/access-control/access-control').then(m => m.AccessControl)
}];
