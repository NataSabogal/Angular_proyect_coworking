import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthRoutingModule } from './auth-routing.module';
import { Login} from './pages/login/login';
import { AtomicModule } from '../../atomic/atomic.module';
import { UserRegisterComponent } from './pages/user-register/user-register';

@NgModule({
  declarations: [
    Login,
    UserRegisterComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AuthRoutingModule,
    AtomicModule  
  ]
})
export class AuthModule { }

