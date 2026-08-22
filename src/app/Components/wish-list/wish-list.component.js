



import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
    selector: 'app-wish-list',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './wish-list.component.html',
    styleUrl: './wish-list.component.css'
})
export class WishListComponent  {
    __init() {this.wishListItems = []}

    constructor(
         _wishListService,
         _cartService
    ) {;this._wishListService = _wishListService;this._cartService = _cartService;WishListComponent.prototype.__init.call(this); }

    ngOnInit() {
        this._wishListService.getWishListItems().subscribe(items => {
            this.wishListItems = items;
        });
    }

    removeFromWishList(productId) {
        this._wishListService.removeFromWishList(productId);
    }

    addToCart(product) {
        this._cartService.addToCart(product, 1);
        alert(`${product.name} added to cart!`);
    }

    clearWishList() {
        this._wishListService.clearWishList();
    }
}
