import { Routes } from '@angular/router';
import { UserListComponent } from '../components/user-list/user-list.component';
import { UserCreateComponent } from '../components/user-create/user-create.component';
import { UserDetailComponent } from '../components/user-detail/user-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  { path: 'users', component: UserListComponent },
  { path: 'users/create', component: UserCreateComponent },
  { path: 'users/:id', component: UserDetailComponent },
];