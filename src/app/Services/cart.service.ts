import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartData } from '../Models/cart-data';
import { StaticProductsService } from './static-products.service';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems: CartData[] = [];
    private cartSubject = new BehaviorSubject<CartData[]>([]);
    private readonly CART_KEY = 'cartItems';

    constructor(private _staticProductsService: StaticProductsService) {
        this.loadCartFromStorage();
    }

    // Observable to subscribe to cart changes
    getCartItems(): Observable<CartData[]> {
        return this.cartSubject.asObservable();
    }

    // Get current cart items synchronously
    getCurrentCartItems(): CartData[] {
        return [...this.cartItems];
    }

    // Add item to cart
    addToCart(product: any, quantity: number): void {
        const existingItem = this.cartItems.find(item => item.id === product.id);

        if (existingItem) {
            // Update quantity if item already exists
            existingItem.quantity += quantity;
            existingItem.total = existingItem.quantity * existingItem.price;
        } else {
            // Add new item
            const newItem: CartData = {
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity,
                total: quantity * product.price,
                imageurl: product.imageurl
            };
            this.cartItems.push(newItem);
        }

        this.saveCartToStorage();
        this.cartSubject.next([...this.cartItems]);
    }

    // Remove item from cart
    removeFromCart(productId: number): void {
        const itemToRemove = this.cartItems.find(item => item.id === productId);
        if (itemToRemove) {
            const product = this._staticProductsService.getProductById(productId);
            if (product) {
                product.quantity += itemToRemove.quantity;
            }
        }
        this.cartItems = this.cartItems.filter(item => item.id !== productId);
        this.saveCartToStorage();
        this.cartSubject.next([...this.cartItems]);
    }

    // Update quantity of an item
    updateQuantity(productId: number, quantity: number): void {
        const item = this.cartItems.find(item => item.id === productId);
        const product = this._staticProductsService.getProductById(productId);
        if (item && quantity > 0 && product && quantity <= product.quantity) {
            const oldQuantity = item.quantity;
            const diff = quantity - oldQuantity;
            product.quantity -= diff;
            item.quantity = quantity;
            item.total = item.quantity * item.price;
            this.saveCartToStorage();
            this.cartSubject.next([...this.cartItems]);
        } else if (item && quantity <= 0) {
            this.removeFromCart(productId);
        }
    }

    // Clear entire cart
    clearCart(): void {
        this.cartItems.forEach(item => {
            const product = this._staticProductsService.getProductById(item.id);
            if (product) {
                product.quantity += item.quantity;
            }
        });
        this.cartItems = [];
        this.saveCartToStorage();
        this.cartSubject.next([]);
    }

    // Get total price
    getTotalPrice(): number {
        return this.cartItems.reduce((total, item) => total + item.total, 0);
    }

    // Get total quantity
    getTotalQuantity(): number {
        return this.cartItems.reduce((total, item) => total + item.quantity, 0);
    }

    // Private methods for localStorage
    private saveCartToStorage(): void {
        localStorage.setItem(this.CART_KEY, JSON.stringify(this.cartItems));
    }

    private loadCartFromStorage(): void {
        const storedCart = localStorage.getItem(this.CART_KEY);
        if (storedCart) {
            this.cartItems = JSON.parse(storedCart);
            this.cartSubject.next([...this.cartItems]);
        }
    }
}
