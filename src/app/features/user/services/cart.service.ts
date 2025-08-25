import { Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../../core/models/api-response.model';
import { CartItem } from '../../../core/models/cart-item.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  constructor(private api : ApiService){}

  
}
