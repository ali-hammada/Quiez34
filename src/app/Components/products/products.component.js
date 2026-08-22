import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { HighLightCardDirective } from "../../Directives/high-light-app.directive";
import { StockStatusPipe } from '../../Pipes/stock-status.pipe';


import { RouterLink, } from "@angular/router";


@Component({
    selector: 'app-products',
    standalone: true,
    imports: [CommonModule, FormsModule, StockStatusPipe, HighLightCardDirective, RouterLink],
    templateUrl: './products.component.html',
    styleUrl: './products.component.css',


})
export class ProductsComponent  {
    __init() {this.Products = []}
    __init2() {this.totalQuantity = 0}
    __init3() {this.filterdProducts = []}
    Input() __init4() {this.receivedCatId = 0}
    __init5() {this.isAddingToCart = {}}

    constructor( _StaticProductsService,  _cartService,  _router,  _activatedRoute) {;this._StaticProductsService = _StaticProductsService;this._cartService = _cartService;this._router = _router;this._activatedRoute = _activatedRoute;ProductsComponent.prototype.__init.call(this);ProductsComponent.prototype.__init2.call(this);ProductsComponent.prototype.__init3.call(this);ProductsComponent.prototype.__init4.call(this);ProductsComponent.prototype.__init5.call(this);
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
    async buy(quantity, product) {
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

    trackByProduct(index, product) {
        return product.id;
    }

    NavigateToDetails(id) {
        this._router.navigateByUrl(`/details/${id}`);
    }




}

