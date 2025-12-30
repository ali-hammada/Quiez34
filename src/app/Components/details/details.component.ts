import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StaticProductsService } from '../../Services/static-products.service';
import { CartService } from '../../Services/cart.service';
import { WishListService } from '../../Services/wish-list.service';
import { Iproducts } from '../../Models/iproducts';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-details',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './details.component.html',
    styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit {

    currentID: number = 0;
    prod: Iproducts | null = null;
    selectedQuantity: number = 1;

    constructor(
        private _activatedroute: ActivatedRoute,
        private _staticproducts: StaticProductsService,
        private _cartService: CartService,
        private _wishListService: WishListService
    ) {

    }

    ngOnInit(): void {
        this.currentID = Number(this._activatedroute.snapshot.paramMap.get('id'));
        this.prod = this._staticproducts.getProductById(this.currentID);
    }

    onImageError(event: Event): void {
        const imgElement = event.target as HTMLImageElement;
        imgElement.src = 'assets/img/placeholder.png'; // Fallback image
        console.error('Image failed to load:', imgElement.alt);
    }

    increaseQuantity(): void {
        if (this.prod && this.selectedQuantity < this.prod.quantity) {
            this.selectedQuantity++;
        }
    }

    decreaseQuantity(): void {
        if (this.selectedQuantity > 1) {
            this.selectedQuantity--;
        }
    }

    addToCart(): void {
        if (this.prod) {
            this._cartService.addToCart(this.prod, this.selectedQuantity);
            alert(`Added ${this.selectedQuantity} ${this.prod.name}(s) to cart!`);
        }
    }

    addToWishList(): void {
        if (this.prod) {
            this._wishListService.addToWishList(this.prod);
            alert(`${this.prod.name} added to wish list!`);
        }
    }

    isInWishList(): boolean {
        return this.prod ? this._wishListService.isInWishList(this.prod.id) : false;
    }

}
