import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth-guard';

export const routes: Routes = [
  { 
    path: 'login',
    loadComponent: () => 
      import('./pages/login/login').then(m => m.LoginComponent)
  },
  { 
    path: 'registro',
    loadComponent: () => 
      import('./pages/registro/registro').then(m => m.RegistroComponent)
  },
  { 
    path: '',
    loadComponent: () => 
      import('./pages/dashboard-layout/dashboard-layout').then(m => m.DashboardLayoutComponent),
    canActivate: [authGuard], 
    
    children: [
      { 
        path: '', 
        loadComponent: () => 
          import('./pages/dashboard-home/dashboard-home').then(m => m.DashboardHomeComponent),
        pathMatch: 'full'
      },{
        path: 'agregar-mascota',
        loadComponent: () => 
          import('./pages/mascotas/agregar-mascota/agregar-mascota').then(m => m.AgregarMascotaComponent)
      },
      {
        path: 'ver-mascotas',
        loadComponent: () => 
          import('./pages/mascotas/lista-mascotas/lista-mascotas').then(m => m.ListaMascotasComponent)
      },
      {
        path: 'agendar-cita',
        loadComponent: () => 
          import('./pages/citas/agendar-cita/agendar-cita').then(m => m.AgendarCitaComponent)
      },
      {
        path: 'ver-citas',
        loadComponent: () => 
          import('./pages/citas/ver-citas/ver-citas').then(m => m.VerCitasComponent)
      },
      {
        path: 'editar-perfil',
        loadComponent: () => 
          import('./pages/perfil/editar-perfil/editar-perfil').then(m => m.EditarPerfilComponent)
      },

    ]
  },

  { 
    path: '**', 
    redirectTo: '' 
  }
];