
import { BehaviorSubject, } from 'rxjs';



@Injectable({
    providedIn: 'root'
})
export class CartService {
     __init() {this.cartItems = []}
     __init2() {this.cartSubject = new BehaviorSubject([])}
      __init3() {this.CART_KEY = 'cartItems'}

    constructor( _staticProductsService) {;this._staticProductsService = _staticProductsService;CartService.prototype.__init.call(this);CartService.prototype.__init2.call(this);CartService.prototype.__init3.call(this);
        this.loadCartFromStorage();
    }

    // Observable to subscribe to cart changes
    getCartItems() {
        return this.cartSubject.asObservable();
    }

    // Get current cart items synchronously
    getCurrentCartItems() {
        return [...this.cartItems];
    }

    // Add item to cart
    addToCart(product, quantity) {
        const existingItem = this.cartItems.find(item => item.id === product.id);

        if (existingItem) {
            // Update quantity if item already exists
            existingItem.quantity += quantity;
            existingItem.total = existingItem.quantity * existingItem.price;
        } else {
            // Add new item
            const newItem = {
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
    removeFromCart(productId) {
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
    updateQuantity(productId, quantity) {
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
    clearCart() {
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
    getTotalPrice() {
        return this.cartItems.reduce((total, item) => total + item.total, 0);
    }

    // Get total quantity
    getTotalQuantity() {
        return this.cartItems.reduce((total, item) => total + item.quantity, 0);
    }

    // Private methods for localStorage
     saveCartToStorage() {
        localStorage.setItem(this.CART_KEY, JSON.stringify(this.cartItems));
    }

     loadCartFromStorage() {
        const storedCart = localStorage.getItem(this.CART_KEY);
        if (storedCart) {
            this.cartItems = JSON.parse(storedCart);
            this.cartSubject.next([...this.cartItems]);
        }
    }
}
