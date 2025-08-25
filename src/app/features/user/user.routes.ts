import { Routes } from "@angular/router";
import { LayoutComponent } from "./pages/layout/layout.component";
import { DashboardComponent } from "./pages/dashboard/dashboard.component";
import { ProductListComponent } from "./pages/product-list/product-list.component";
import { CartComponent } from "./pages/cart/cart.component";
import { InvoiceListCommponent } from "./pages/invoice-list/invoice-list.commponent";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { ProductService } from "./services/product.service";
import { CartItemService } from "./services/cart-item.service";

export const userRoutes : Routes = [
    {
        path : '',
        providers : [CurrencyPipe, ProductService,CartItemService,DatePipe],
        component : LayoutComponent,
        children : [
            {
                path : 'dashboard',
                component : DashboardComponent
            },
            {
                path : 'product-list',
                component : ProductListComponent
            },
            {
                path : 'cart',
                component : CartComponent
            },
            {
                path : 'invoice',
                component : InvoiceListCommponent
            }
        ]
    }
]