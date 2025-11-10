// src/app/features/auth/auth-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './pages/login/login'; 
import { UserRegisterComponent } from './pages/user-register/user-register'; 

const routes: Routes = [
  { 
    path: 'login',                
    component: Login 
  },
  { 
    path: 'register',            
    component: UserRegisterComponent 
  },
  {
    path: '',                     
    redirectTo: 'login',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)], 
  exports: [RouterModule]
})
export class AuthRoutingModule { }