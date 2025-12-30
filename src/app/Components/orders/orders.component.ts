import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CartData } from '../../Models/cart-data';
import { CartService } from '../../Services/cart.service';
import { StaticProductsService } from '../../Services/static-products.service';
import { Subscription } from 'rxjs';
import { Iproducts } from '../../Models/iproducts';


@Component({
    selector: 'app-orders',
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './orders.component.html',
    styleUrl: './orders.component.css',
    standalone: true
})
export class OrdersComponent implements OnInit, OnDestroy {

    CartDatas: CartData[] = [];
    TotalPrice: number = 0;

    private cartSubscription: Subscription = new Subscription();

    constructor(private _cartService: CartService, private _staticProductsService: StaticProductsService) { }

    ngOnInit() {
        this.cartSubscription = this._cartService.getCartItems().subscribe(items => {
            this.CartDatas = items;
            this.TotalPrice = this._cartService.getTotalPrice();
        });
    }

    ngOnDestroy() {
        if (this.cartSubscription) {
            this.cartSubscription.unsubscribe();
        }
    }

    removeFromCart(productId: number) {
        this._cartService.removeFromCart(productId);
    }

    updateQuantity(productId: number, quantity: number) {
        this._cartService.updateQuantity(productId, quantity);
    }

    incrementQuantity(productId: number) {
        const product = this._staticProductsService.getProductById(productId);
        const cartItem = this.CartDatas.find(item => item.id === productId);
        if (product && cartItem && cartItem.quantity < product.quantity) {
            this._cartService.updateQuantity(productId, cartItem.quantity + 1);
        }
    }

    decrementQuantity(productId: number) {
        const cartItem = this.CartDatas.find(item => item.id === productId);
        if (cartItem && cartItem.quantity > 1) {
            this._cartService.updateQuantity(productId, cartItem.quantity - 1);
        }
    }

    clearCart() {
        this._cartService.clearCart();
    }

    getTotalQuantity(): number {
        return this.CartDatas.reduce((sum, item) => sum + item.quantity, 0);
    }

    trackById(index: number, item: CartData): number {
        return item.id;
    }

    getProductStock(productId: number): number {
        const product = this._staticProductsService.getProductById(productId);
        return product ? product.quantity : 0;
    }
}
