import { Injectable } from '@angular/core';
import { Product } from '../../../core/models/product.model';
import { ApiService } from '../../../core/services/api.service';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../../core/models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private api : ApiService) {}

  getAllProducts() : Observable<ApiResponse<Product[]>>{
    return this.api.get<Product[]>('product');
  }

  addProduct(product : Partial<Product>) : Observable<ApiResponse<null>>{
    return this.api.post<null>('product',product);
  }

  editProduct(productId : number, product : Product) : Observable<ApiResponse<null>>{
    return this.api.put<null>(`product/${productId}`,product);
  }

  deleteProduct(productId : number) : Observable<ApiResponse<null>>{
    return this.api.patch<null>(`product/${productId}`,null);
  }
}
