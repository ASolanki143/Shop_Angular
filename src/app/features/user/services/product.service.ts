import { Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../../core/models/api-response.model';
import { Product } from '../../../core/models/product.model';

@Injectable()
export class ProductService {

  constructor(private api : ApiService){}

  getProducts() : Observable<ApiResponse<Product[]>> {
    return this.api.get<Product[]>('product');
  }
}
