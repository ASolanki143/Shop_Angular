import { Injectable, signal } from '@angular/core';
import { ApiService } from './api.service';
import { Observable, tap } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';

interface LoginDto {
  UserName: string | null;
  Password: string | null;
}

interface LoginResponse {
    userName: string;
    userId: number;
    email: string;
    role: 'User' | 'Manager'
}

interface LogoutResponse{
  success : boolean;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  userName = signal<string | null>( localStorage.getItem("username"));
  role = signal<'User' | 'Manager' | null>(localStorage.getItem("role") as any || null); 

  constructor(private api : ApiService){}

  login(logindata : LoginDto) : Observable<ApiResponse<LoginResponse>>{
    return this.api.post<LoginResponse>('user/loginuser',logindata).pipe(
      tap(res => {
        console.log("Res : "+res);
        if(res?.success && res.data){
          console.log(res)
          localStorage.setItem('username',res.data.userName);
          localStorage.setItem('role',res.data.role);
          this.userName.set(res.data.userName);
          this.role.set(res.data.role);
        }
      })
    )
  }

  logout() : Observable<ApiResponse<null>>{
    return this.api.post<null>('user/logout',null).pipe(
      tap(res => {
        console.log("Res : "+res);
        if(res?.success){
          this.userName.set('');
          this.role.set(null);
          localStorage.removeItem('username');
          localStorage.removeItem('role');
        }
      })
    )
  }

  isLoggedIn(): boolean {
    return !!this.userName();
  }

  hasRole(roles: Array<'User' | 'Manager'>): boolean {
    const r = this.role();
    return !!r && roles.includes(r);
  }
}
