import { Routes } from '@angular/router'; 
import { MainLayoutComponent } from './layout/main-layout/main-layout.component'; 
import { HomeComponent } from './pages/home/home.component'; 
import { AboutComponent } from './pages/about/about.component'; 
import { NotFoundComponent } from './pages/not-found/not-found.component'; 

export const routes: Routes = [ 
  { 
    path: '', 
    component: MainLayoutComponent, 
    children: [ 
      { path: '', component: HomeComponent }, 
      { path: 'about', component: AboutComponent }, 
      { 
        path: 'students', 
        loadChildren: () => 
          import('./students/students.routes').then((m) => m.STUDENT_ROUTES), 
      }, 
    ], 
  }, 
  { path: '**', component: NotFoundComponent }, 
];
