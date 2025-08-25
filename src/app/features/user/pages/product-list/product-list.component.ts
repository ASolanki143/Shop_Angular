import { Component, signal } from "@angular/core";
import { ApiResponse } from "../../../../core/models/api-response.model";
import { Product } from "../../../../core/models/product.model";
import { ProductService } from "../../services/product.service";
import { CartItemService } from "../../services/cart-item.service";
import { CommonModule } from "@angular/common";
import { CartItemResponse } from "../../models/cart-item-response.model";
declare var bootstrap: any
@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  imports: [CommonModule],
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  products: Product[] = [];
  loading = signal<boolean>(false);
  errorMessage = '';
  selectedProduct: Product | null = null;
  cartItemId: number | null = null;
  stockQty = signal<number>(0);
  qty = signal<number>(1);

  constructor(
    private productService: ProductService,
    private cartItemService: CartItemService
  ) { }

  ngOnInit() {
    this.fetchProducts();
  }

  fetchProducts() {
    this.loading.set(true);
    this.productService.getProducts().subscribe({
      next: (res: ApiResponse<Product[]>) => {
        if (res.success) {
          this.products = res.data ?? [];
        } else {
          this.errorMessage = res.message;
        }
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage = "Something went wrong. Please try again.";
        console.error(err);
        this.loading.set(false);
      }
    });
  }

  openModal(product: Product) {
    this.checkForCart(product);
  }

  checkForCart(product: Product) {
    this.cartItemService.checkForCart(product.productID).subscribe({
      next: (res: ApiResponse<CartItemResponse>) => {
        this.selectedProduct = product;
        if (res.success && res.data) {
          this.cartItemId = res.data.cartItemID || 0;
          this.stockQty.set(res.data.productStock);
        } else if (!res.success && res.data) {
          this.stockQty.set(res.data.productStock);
        }
      },
      error: (err) => {
        console.log("err ", err);
      }
    });
  }

  increaseQuantity() {
    if (this.qty() < this.stockQty()) {
      this.qty.update(v => v + 1);
    }
  }

  decreaseQuantity() {
    if (this.qty() > 1) {
      this.qty.update(v => v - 1);
    }
  }

  addToCart() {
    if (this.cartItemId == null) {
      if (this.selectedProduct?.productID == null || this.qty() == 0) {
        return;
      }
      this.cartItemService.addToCart({ productId: this.selectedProduct?.productID, quantity: this.qty() }).subscribe({
        next: (res: ApiResponse<null>) => {
          if (res.success) {
            alert("Product added in cart.");
            this.selectedProduct = null;
            this.qty.set(1);
            this.stockQty.set(0);
          }
          else {
            alert(res.message);
          }
        },
        error: (err) => {
          this.errorMessage = "Something went wrong. Please try again.";

        }
      })
    }
    else {
      this.cartItemService.updateCartItem(this.cartItemId,this.qty()).subscribe({
        next : (res : ApiResponse<null>) => {
          if(res.success){
            alert("Product added in cart.");
            this.selectedProduct = null;
            this.qty.set(1);
            this.stockQty.set(0);
          }
          else{
            alert(res.message);
          }
        },
        error: (err) => {
          this.errorMessage = "Something went wrong. Please try again.";

        }
      })
    }

    const quantityModal = document.getElementById("quantityModal");
    if(quantityModal){
      const model = bootstrap.Modal.getInstance(quantityModal);
      if(model){
        model.hide();
      }
    }
  }
}

