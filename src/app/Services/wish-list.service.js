
import { BehaviorSubject, } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class WishListService {
     __init() {this.wishListItems = []}
     __init2() {this.wishListSubject = new BehaviorSubject([])}
      __init3() {this.WISH_LIST_KEY = 'wishListItems'}

    constructor() {;WishListService.prototype.__init.call(this);WishListService.prototype.__init2.call(this);WishListService.prototype.__init3.call(this);
        this.loadWishListFromStorage();
    }

    // Observable to subscribe to wish list changes
    getWishListItems() {
        return this.wishListSubject.asObservable();
    }

    // Get current wish list items synchronously
    getCurrentWishListItems() {
        return [...this.wishListItems];
    }

    // Add item to wish list
    addToWishList(product) {
        const existingItem = this.wishListItems.find(item => item.id === product.id);

        if (!existingItem) {
            this.wishListItems.push(product);
            this.saveWishListToStorage();
            this.wishListSubject.next([...this.wishListItems]);
        }
    }

    // Remove item from wish list
    removeFromWishList(productId) {
        this.wishListItems = this.wishListItems.filter(item => item.id !== productId);
        this.saveWishListToStorage();
        this.wishListSubject.next([...this.wishListItems]);
    }

    // Check if item is in wish list
    isInWishList(productId) {
        return this.wishListItems.some(item => item.id === productId);
    }

    // Clear entire wish list
    clearWishList() {
        this.wishListItems = [];
        this.saveWishListToStorage();
        this.wishListSubject.next([]);
    }

    // Private methods for localStorage
     saveWishListToStorage() {
        localStorage.setItem(this.WISH_LIST_KEY, JSON.stringify(this.wishListItems));
    }

     loadWishListFromStorage() {
        const storedWishList = localStorage.getItem(this.WISH_LIST_KEY);
        if (storedWishList) {
            this.wishListItems = JSON.parse(storedWishList);
            this.wishListSubject.next([...this.wishListItems]);
        }
    }
}
