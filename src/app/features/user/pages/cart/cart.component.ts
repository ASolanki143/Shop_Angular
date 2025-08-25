import { Component, signal } from '@angular/core';
import { CartItemService } from '../../services/cart-item.service';
import { ApiResponse } from '../../../../core/models/api-response.model';
import { CartItem } from '../../../../core/models/cart-item.model';
import { CurrencyPipe } from '@angular/common';
import { InvoiceService } from '../../services/invoice/invoice.service';
import { Router } from '@angular/router';

declare var bootstrap: any;

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  totalAmount = signal<number>(0);
  cartItems = signal<CartItem[]>([]);
  errorMessage = '';
  loading = signal<boolean>(true);

  // For modal
  selectedCartItem: CartItem | null = null;
  modalQuantity = signal<number>(1);

  constructor(
    private cartItemService : CartItemService,
    private invoiceService : InvoiceService,
    private router : Router
  ){}
  
  ngOnInit(){
    this.fetchAllCartItem();
  }

  fetchAllCartItem(){
    this.loading.set(true);
    this.cartItemService.getAllCartItem().subscribe({
      next : (res : ApiResponse<CartItem[]>) => {
        if(res.success && res.data){
          this.cartItems.set(res.data);
          let total = 0;
          res.data.forEach(v => total += v.totalAmount || 0);
          this.totalAmount.set(total);
        } else {
          this.errorMessage = res.message;
        }
        this.loading.set(false);
      },
      error : (err) => {
        this.errorMessage = "Something went wrong. Please try again.";
        this.loading.set(false);
      }
    })
  }

  increaseQuantity(cartItemId : number | null, quantity : number | null){
    this.updateQuantity(cartItemId || 0,(quantity || 0 )+1);
  }

  decreaseQuantity(cartItemId : number | null, quantity : number | null){
    if(quantity == 1){
      if(confirm("Are you want to remove product??")){
        this.removeCartItem(cartItemId || 0);
        return;
      }
    }
    this.updateQuantity(cartItemId || 0,(quantity || 0)-1);
  }

  updateQuantity(cartItemId : number , quantity : number){
    this.cartItemService.updateCartItem(cartItemId , quantity).subscribe({
      next : (res : ApiResponse<null>) => {
        if(res.success){
          this.fetchAllCartItem();
        } else {
          alert(res.message);
        }
      },
      error : (err) => {
        this.errorMessage = err.message;
      }
    })
  }

  removeCartItem(cartItemId : number){
    this.cartItemService.removeCartItem(cartItemId).subscribe({
      next : (res : ApiResponse<null>) => {
        if(res.success){
          alert("Cart Item removed successfully");
          this.fetchAllCartItem();
        } else {
          alert(res.message);
        }
      },
      error : (err) => {
        this.errorMessage = err.message;
      }
    })
  }

  createInvoice(){
    this.invoiceService.createInvoice().subscribe({
      next : (res : ApiResponse<null>) => {
        if(res.success){
          alert("Payout Successful.");
          this.router.navigate(['/user/invoice']);
        } else {
          this.errorMessage = res.message;
        }
      },
      error : (err) => {
        this.errorMessage = 'Something went wrong. Please try again.'
      }
    })
  }

  // ------------------------
  // Modal Update Feature
  // ------------------------

  openUpdateModal(item: CartItem) {
    this.selectedCartItem = item;
    this.modalQuantity.set(item.quantity);
  }

  increaseModalQuantity() {
    this.modalQuantity.update(q => q + 1);
  }

  decreaseModalQuantity() {
    this.modalQuantity.update(q => q > 1 ? q - 1 : 1);
  }

  confirmUpdateQuantity() {
    if (!this.selectedCartItem) return;

    this.cartItemService.updateCartItem(this.selectedCartItem.cartItemID || 0, this.modalQuantity()).subscribe({
      next: (res: ApiResponse<null>) => {
        if(res.success){
          // Refresh cart
          this.fetchAllCartItem();

          // Hide modal
          const modalEl = document.getElementById("updateQtyModal");
          if (modalEl) {
            const modal = bootstrap.Modal.getInstance(modalEl);
            if (modal) modal.hide();
          }

          this.selectedCartItem = null;
        } else {
          alert(res.message);
        }
      },
      error: (err) => {
        this.errorMessage = "Something went wrong while updating quantity.";
      }
    })
  }
}
