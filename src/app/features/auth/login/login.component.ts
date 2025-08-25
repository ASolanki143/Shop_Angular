import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { ApiResponse } from '../../../core/models/api-response.model';
interface LoginResponse {
    userName: string;
    userId: number;
    email: string;
    role: 'User' | 'Manager'
}
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  errorMsg = signal<string>("");
  showPassword = signal<boolean>(false);

  form;

  constructor(private fb : FormBuilder, private router : Router, private auth : AuthService){
    this.form = this.fb.group({
      UserName : ['',Validators.required],
      Password : ['',Validators.required]
    });
  }

  toggle(){
    this.showPassword.update(v => !v);
  }

  onSubmit(){
    this.errorMsg.set('');
    if(this.form.invalid){
      this.errorMsg.set("All field is required")
      return;
    }
    this.auth.login(this.form.getRawValue()).subscribe({
      next : (res : ApiResponse<LoginResponse>) => {
        console.log("Res in login component ",res.data);

        if(res.data?.role == 'User'){
          this.router.navigate(['user']);
        }
        else if(res.data?.role == 'Manager'){
          this.router.navigate(['manager'])
        }

        if(res.statusCode != 200){
          this.errorMsg.set(res.message);
        }
      },
      error : err => {
        console.log(err.message);
        this.errorMsg.set(err.message);
      }
    })
  }


}
