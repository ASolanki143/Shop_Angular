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
  constructor(private authService: AuthService, private router : Router) {}

  username : string | null = '';

  ngOnInit(){
    this.username = this.authService.userName();
  }

  logout(){
    if(!confirm("Are you sure want to logout??")) return;
    this.authService.logout().subscribe({
      next : (res : ApiResponse<null>) => {
        if(!res.success){
          alert(res.message);
          return;
        }
        this.router.navigate(['/']);
      },
      error : (err) => {
        alert(err.message);
      }
    })
  }
}
