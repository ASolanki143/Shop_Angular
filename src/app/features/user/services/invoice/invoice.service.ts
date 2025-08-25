import { Injectable } from '@angular/core';
import { ApiService } from '../../../../core/services/api.service';
import { Invoice } from '../../../../core/models/invoice.model';
import { InvoiceItem } from '../../../../core/models/invoice-item.model';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../../../core/models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
  constructor(private api : ApiService){}

  getAllInvoice() : Observable<ApiResponse<Invoice[]>>{
    return this.api.get<Invoice[]>('invoice');
  }

  getInvoiceItems(invoiceId : number) : Observable<ApiResponse<InvoiceItem[]>>{
    return this.api.get<InvoiceItem[]>(`invoiceitem/${invoiceId}`);
  }

  createInvoice() : Observable<ApiResponse<null>>{
    return this.api.post<null>('invoice',null);
  }
}
