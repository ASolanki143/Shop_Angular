import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiResponse } from '../../../../core/models/api-response.model';
import { Product } from '../../../../core/models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product',
  imports: [CurrencyPipe, CommonModule, FormsModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
  products: Product[] = [];
  loading = signal<boolean>(false);
  errorMessage = '';

  // unified modal fields
  formId: number | null = null;
  formProductName = '';
  formPrice: number | null = null;
  formQuantity: number | null = null;

  modalMode: 'add' | 'edit' = 'add';

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.fetchAllProducts();
  }

  fetchAllProducts() {
    this.loading.set(true);
    this.productService.getAllProducts().subscribe({
      next: (res: ApiResponse<Product[]>) => {
        if (!res.success) {
          this.errorMessage = res.message;
          this.loading.set(false);
          return;
        }
        this.products = res.data ?? [];
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage = 'Something went wrong. Please try again.';
        this.loading.set(false);
      }
    });
  }

  // Open modal in Add mode
  openAddModal() {
    this.modalMode = 'add';
    this.formId = null;
    this.formProductName = '';
    this.formPrice = null;
    this.formQuantity = null;
  }

  // Open modal in Edit mode
  openEditModal(p: Product) {
    this.modalMode = 'edit';
    this.formId = p.productID;
    this.formProductName = p.productName;
    this.formPrice = p.price;
    this.formQuantity = p.quantity;
  }

  // Save (Add or Edit)
  saveProduct() {
    if (this.modalMode === 'add') {
      const product = {
        productName: this.formProductName,
        price: this.formPrice!,
        quantity: this.formQuantity!
      };

      this.productService.addProduct(product).subscribe({
        next: (res: ApiResponse<null>) => {
          if (res.success) {
            alert("Product added successfully");
            this.fetchAllProducts();
            (document.getElementById("productModalClose") as HTMLButtonElement).click();
          } else {
            alert(res.message);
          }
        },
        error: () => alert('Something went wrong. Please try again.')
      });
    } else {
      const product: Product = {
        productID: this.formId!,
        productName: this.formProductName,
        price: this.formPrice!,
        quantity: this.formQuantity!
      };

      this.productService.editProduct(this.formId!, product).subscribe({
        next: (res: ApiResponse<null>) => {
          if (res.success) {
            alert("Product updated successfully!");
            this.fetchAllProducts();
            (document.getElementById("productModalClose") as HTMLButtonElement).click();
          } else {
            alert("Update failed: " + res.message);
          }
        },
        error: err => console.error("Error updating product:", err)
      });
    }
  }

  deleteProduct(productId: number) {
    if (!confirm("Are you sure want to delete??")) return;

    this.productService.deleteProduct(productId).subscribe({
      next: (res: ApiResponse<null>) => {
        if (res.success) {
          alert("Product deleted successfully");
          this.fetchAllProducts();
        } else {
          alert(res.message);
        }
      },
      error: () => {
        alert('Something went wrong. Please try again.');
      }
    });
  }
}
