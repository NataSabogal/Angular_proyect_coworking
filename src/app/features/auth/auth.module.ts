import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthRoutingModule } from './auth-routing.module';
import { Login} from './pages/login/login';
import { AtomicModule } from '../../atomic/atomic.module';

@NgModule({
  declarations: [
    Login
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    AtomicModule  
  ]
})
export class AuthModule { }

