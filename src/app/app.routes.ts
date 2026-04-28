import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Registro } from './components/registro/registro';
import { DetalleTour } from './components/detalle-tour/detalle-tour';
import { MisReservas } from './components/mis-reservas/mis-reservas';
import { AdminAtracciones } from './components/admin-atracciones/admin-atracciones';
import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  { path: 'tour/:id', component: DetalleTour },
  {
    path: 'mis-reservas',
    component: MisReservas,
    canActivate: [authGuard],
  },
  {
    path: 'admin/atracciones',
    component: AdminAtracciones,
    canActivate: [roleGuard],
    data: { role: 'admin' },
  },
  { path: '**', redirectTo: '' },
];
