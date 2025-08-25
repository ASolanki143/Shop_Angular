import { Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { CartItem } from '../../../core/models/cart-item.model';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../../core/models/api-response.model';
import { CartItemResponse } from '../models/cart-item-response.model';

interface CartItemRequest{
  productId : number;
  quantity : number;
}

@Injectable()
export class CartItemService {
  constructor(private api : ApiService){}

  getAllCartItem() : Observable<ApiResponse<CartItem[]>>{
    return this.api.get<CartItem[]>('cartitem');
  }

  checkForCart(productId : number) : Observable<ApiResponse<CartItemResponse>>{
    return this.api.get<CartItemResponse>(`cartitem/checkforcart/${productId}`);
  }

  addToCart(cartItem : CartItemRequest) : Observable<ApiResponse<null>>{
    return this.api.post<null>('cartitem',cartItem);
  }

  updateCartItem(cartItemId : number , quantity : number) : Observable<ApiResponse<null>>{
    return this.api.patch<null>(`cartitem/${cartItemId}`,{quantity});
  }

  removeCartItem(cartItemId : number) : Observable<ApiResponse<null>>{
    return this.api.delete<null>(`cartitem/${cartItemId}`);
  }
}
