import { Routes } from '@angular/router';

import { Home } from './home/home';
import { TaskList } from './task-list/task-list';
import { TaskCreate } from './task-create/task-create';

export const routes: Routes = [
  { path: 'home', component: Home},
  { path: 'task-list', component: TaskList },
  { path: 'new', component: TaskCreate },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' }
];