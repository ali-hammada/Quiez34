

import { FormsModule } from '@angular/forms';




import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-details',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './details.component.html',
    styleUrl: './details.component.css'
})
export class DetailsComponent  {

    __init() {this.currentID = 0}
    __init2() {this.prod = null}
    __init3() {this.selectedQuantity = 1}

    constructor(
         _activatedroute,
         _staticproducts,
         _cartService,
         _wishListService
    ) {;this._activatedroute = _activatedroute;this._staticproducts = _staticproducts;this._cartService = _cartService;this._wishListService = _wishListService;DetailsComponent.prototype.__init.call(this);DetailsComponent.prototype.__init2.call(this);DetailsComponent.prototype.__init3.call(this);

    }

    ngOnInit() {
        this.currentID = Number(this._activatedroute.snapshot.paramMap.get('id'));
        this.prod = this._staticproducts.getProductById(this.currentID);
    }

    onImageError(event) {
        const imgElement = event.target ;
        imgElement.src = 'assets/img/placeholder.png'; // Fallback image
        console.error('Image failed to load:', imgElement.alt);
    }

    increaseQuantity() {
        if (this.prod && this.selectedQuantity < this.prod.quantity) {
            this.selectedQuantity++;
        }
    }

    decreaseQuantity() {
        if (this.selectedQuantity > 1) {
            this.selectedQuantity--;
        }
    }

    addToCart() {
        if (this.prod) {
            this._cartService.addToCart(this.prod, this.selectedQuantity);
            alert(`Added ${this.selectedQuantity} ${this.prod.name}(s) to cart!`);
        }
    }

    addToWishList() {
        if (this.prod) {
            this._wishListService.addToWishList(this.prod);
            alert(`${this.prod.name} added to wish list!`);
        }
    }

    isInWishList() {
        return this.prod ? this._wishListService.isInWishList(this.prod.id) : false;
    }

}
