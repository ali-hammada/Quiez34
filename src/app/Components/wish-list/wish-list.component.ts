import { Component, OnInit } from '@angular/core';
import { WishListService } from '../../Services/wish-list.service';
import { CartService } from '../../Services/cart.service';
import { Iproducts } from '../../Models/iproducts';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
    selector: 'app-wish-list',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './wish-list.component.html',
    styleUrl: './wish-list.component.css'
})
export class WishListComponent implements OnInit {
    wishListItems: Iproducts[] = [];

    constructor(
        private _wishListService: WishListService,
        private _cartService: CartService
    ) { }

    ngOnInit(): void {
        this._wishListService.getWishListItems().subscribe(items => {
            this.wishListItems = items;
        });
    }

    removeFromWishList(productId: number): void {
        this._wishListService.removeFromWishList(productId);
    }

    addToCart(product: Iproducts): void {
        this._cartService.addToCart(product, 1);
        alert(`${product.name} added to cart!`);
    }

    clearWishList(): void {
        this._wishListService.clearWishList();
    }
}
