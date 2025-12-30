import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Iproducts } from '../../Models/iproducts';
import { HighLightCardDirective } from "../../Directives/high-light-app.directive";
import { StockStatusPipe } from '../../Pipes/stock-status.pipe';
import { StaticProductsService } from '../../Services/static-products.service'
import { CartService } from '../../Services/cart.service';
import { Router, RouterLink, ActivatedRoute } from "@angular/router";


@Component({
    selector: 'app-products',
    standalone: true,
    imports: [CommonModule, FormsModule, StockStatusPipe, HighLightCardDirective, RouterLink],
    templateUrl: './products.component.html',
    styleUrl: './products.component.css',


})
export class ProductsComponent implements OnChanges, OnInit {
    Products: Iproducts[] = [];
    totalQuantity: number = 0;
    filterdProducts: Iproducts[] = [];
    @Input() receivedCatId: number = 0;
    isAddingToCart: { [key: number]: boolean } = {};

    constructor(private _StaticProductsService: StaticProductsService, private _cartService: CartService, private _router: Router, private _activatedRoute: ActivatedRoute) {
        this.filterdProducts = this._StaticProductsService.getAllproducts();
    }

    ngOnChanges() {
        this.filterdProducts = this._StaticProductsService.getProductByCatId(this.receivedCatId);
    }

    ngOnInit() {
        this._activatedRoute.queryParams.subscribe(params => {
            const searchTerm = params['search'];
            if (searchTerm) {
                this.filterdProducts = this._StaticProductsService.getAllproducts().filter(product =>
                    product.name.toLowerCase().includes(searchTerm.toLowerCase())
                );
            } else {
                this.filterdProducts = this._StaticProductsService.getAllproducts();
            }
        });
    }
    async buy(quantity: string, product: Iproducts) {
        const Qty = +quantity;
        if (Qty <= 0 || Qty > product.quantity || this.isAddingToCart[product.id])
            return;

        this.isAddingToCart[product.id] = true;

        try {
            // Simulate async operation (replace with actual async cart service if needed)
            await new Promise(resolve => setTimeout(resolve, 800));

            product.quantity -= Qty;
            this._cartService.addToCart(product, Qty);
        } finally {
            this.isAddingToCart[product.id] = false;
        }
    }

    trackByProduct(index: number, product: Iproducts) {
        return product.id;
    }

    NavigateToDetails(id: number) {
        this._router.navigateByUrl(`/details/${id}`);
    }




}

