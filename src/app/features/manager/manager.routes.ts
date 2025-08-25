import { CurrencyPipe, DatePipe } from "@angular/common";
import { Routes } from "@angular/router";
import { DashboardComponent } from "./pages/dashboard/dashboard.component";
import { LayoutComponent } from "./pages/layout/layout.component";
import { ProductComponent } from "./pages/product/product.component";
import { ProductService } from "./services/product.service";

export const managerRoutes : Routes = [
    {
        path : '',
        providers : [CurrencyPipe, ProductService,DatePipe],
        component : LayoutComponent,
        children : [
            {
                path : '',
                component : DashboardComponent
            },
            {
                path : 'product-list',
                component : ProductComponent
            },
            // {
            //     path : 'cart',
            //     component : CartComponent
            // },
            // {
            //     path : 'invoice',
            //     component : InvoiceListCommponent
            // }
        ]
    }
]