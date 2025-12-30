import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../Services/cart.service';
import { CartData } from '../../Models/cart-data';
import { StaticProductsService } from '../../Services/static-products.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-cart',
    imports: [CommonModule, RouterModule],
    templateUrl: './cart.component.html',
    styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit, OnDestroy {
    cartItems: CartData[] = [];
    totalPrice: number = 0;
    isLoading: boolean = false;
    totalQuantity: number = 0;
    private cartSubscription: Subscription = new Subscription();

    constructor(private cartService: CartService, private _staticProductsService: StaticProductsService) { }

    ngOnInit(): void {
        this.cartSubscription = this.cartService.getCartItems().subscribe(items => {
            this.cartItems = items;
            this.totalPrice = this.cartService.getTotalPrice();
            this.totalQuantity = this.cartService.getTotalQuantity();
        });
    }

    ngOnDestroy(): void {
        this.cartSubscription.unsubscribe();
    }

    updateQuantity(productId: number, quantity: string): void {
        const parsedQuantity = parseInt(quantity, 10);
        if (!isNaN(parsedQuantity) && parsedQuantity > 0) {
            this.cartService.updateQuantity(productId, parsedQuantity);
        }
    }

    removeItem(productId: number): void {
        this.cartService.removeFromCart(productId);
    }

    confirmRemoveItem(productId: number): void {
        if (confirm('Are you sure you want to remove this item from your cart?')) {
            this.removeItem(productId);
        }
    }

    clearCart(): void {
        this.cartService.clearCart();
    }

    confirmClearCart(): void {
        if (confirm('Are you sure you want to clear your entire cart?')) {
            this.isLoading = false;
            setTimeout(() => {
                this.cartService.clearCart();
                this.isLoading = true;
            }, 500); // Simulate async operation
        }
    }

    incrementQuantity(item: CartData): void {
        this.updateQuantity(item.id, (item.quantity + 1).toString());
    }

    decrementQuantity(item: CartData): void {
        if (item.quantity > 1) {
            this.updateQuantity(item.id, (item.quantity - 1).toString());
        }
    }

    getMaxQuantity(productId: number): number {
        const product = this._staticProductsService.getProductById(productId);
        return product ? product.quantity : 0;
    }
}
