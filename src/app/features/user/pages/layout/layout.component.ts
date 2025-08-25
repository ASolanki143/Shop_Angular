import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { ApiResponse } from '../../../../core/models/api-response.model';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

  constructor(private authServices : AuthService, private router : Router){}

  username : string | null  = '';

  ngOnInit(){
    this.username = this.authServices.userName();
  }

  logout(){
    if(!confirm("Are you sure want to logout??")) return;
    this.authServices.logout().subscribe({
      next : (res : ApiResponse<null>) => {
        console.log(res);
        if(res.success){
          this.router.navigate(['/']);
        }
        else{
          alert(res.message);
        }
      },
      error : (err) => {
        console.log(err.message);
      }
    })
  }
}
