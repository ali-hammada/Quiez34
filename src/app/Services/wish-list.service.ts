import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Iproducts } from '../Models/iproducts';

@Injectable({
    providedIn: 'root'
})
export class WishListService {
    private wishListItems: Iproducts[] = [];
    private wishListSubject = new BehaviorSubject<Iproducts[]>([]);
    private readonly WISH_LIST_KEY = 'wishListItems';

    constructor() {
        this.loadWishListFromStorage();
    }

    // Observable to subscribe to wish list changes
    getWishListItems(): Observable<Iproducts[]> {
        return this.wishListSubject.asObservable();
    }

    // Get current wish list items synchronously
    getCurrentWishListItems(): Iproducts[] {
        return [...this.wishListItems];
    }

    // Add item to wish list
    addToWishList(product: Iproducts): void {
        const existingItem = this.wishListItems.find(item => item.id === product.id);

        if (!existingItem) {
            this.wishListItems.push(product);
            this.saveWishListToStorage();
            this.wishListSubject.next([...this.wishListItems]);
        }
    }

    // Remove item from wish list
    removeFromWishList(productId: number): void {
        this.wishListItems = this.wishListItems.filter(item => item.id !== productId);
        this.saveWishListToStorage();
        this.wishListSubject.next([...this.wishListItems]);
    }

    // Check if item is in wish list
    isInWishList(productId: number): boolean {
        return this.wishListItems.some(item => item.id === productId);
    }

    // Clear entire wish list
    clearWishList(): void {
        this.wishListItems = [];
        this.saveWishListToStorage();
        this.wishListSubject.next([]);
    }

    // Private methods for localStorage
    private saveWishListToStorage(): void {
        localStorage.setItem(this.WISH_LIST_KEY, JSON.stringify(this.wishListItems));
    }

    private loadWishListFromStorage(): void {
        const storedWishList = localStorage.getItem(this.WISH_LIST_KEY);
        if (storedWishList) {
            this.wishListItems = JSON.parse(storedWishList);
            this.wishListSubject.next([...this.wishListItems]);
        }
    }
}
