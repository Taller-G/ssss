import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('../components/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'users',
    loadComponent: () => import('../components/users/user-list/user-list.component').then(m => m.UserListComponent)
  },
  {
    path: 'users/new',
    loadComponent: () => import('../components/users/create-user/create-user.component').then(m => m.CreateUserComponent)
  },
  {
    path: 'users/:id',
    loadComponent: () => import('../components/users/user-detail/user-detail.component').then(m => m.UserDetailComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];