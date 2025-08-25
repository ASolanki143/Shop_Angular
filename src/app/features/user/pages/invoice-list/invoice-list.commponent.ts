import { Component, signal } from '@angular/core';
import { InvoiceService } from '../../services/invoice/invoice.service';
import { ApiResponse } from '../../../../core/models/api-response.model';
import { Invoice } from '../../../../core/models/invoice.model';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { InvoiceItem } from '../../../../core/models/invoice-item.model';

@Component({
  selector: 'app-invoice-list',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './invoice-list.commponent.html',
  styleUrl: './invoice-list.commponent.css'
})
export class InvoiceListCommponent {
  errorMessage = '';
  invoices : Invoice[] = [];
  loading = signal<boolean>(false);
  currentInvoiceId = signal<number>(0);
  invoiceItems = signal<InvoiceItem[]>([]);

  constructor(private InvoiceService : InvoiceService){}

  ngOnInit(){
    this.fetchAllInvoice();
  }

  fetchAllInvoice(){
    this.loading.set(true);
    this.InvoiceService.getAllInvoice().subscribe({
      next : (res : ApiResponse<Invoice[]>) => {
        console.log(res);
        if(res.success && res.data){
          this.invoices = res.data;
        }
        else{
          this.errorMessage = res.message;
        }
        this.loading.set(false);
      },
      error : (err) => {
        console.log(err);
        this.errorMessage = 'Something went wrong. Please try again.';
        this.loading.set(false);
      }
    })
  }

  showInvoiceItems(invoiceId : number){
    this.loading.set(true);
    this.currentInvoiceId.set(invoiceId);
    this.InvoiceService.getInvoiceItems(invoiceId).subscribe({
      next : (res : ApiResponse<InvoiceItem[]>) => {
        console.log(res)
        if(res.success && res.data){
          this.invoiceItems.set(res.data);
        }
        else{
          this.errorMessage = res.message;
        }
        this.loading.set(false);
      },
      error : (err) => {
        console.log(err);
        this.errorMessage = 'Something went wrong. Please try again';
        this.loading.set(false);
      }
    })
  }
}