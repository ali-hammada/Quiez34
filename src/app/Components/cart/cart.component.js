
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';



import { Subscription } from 'rxjs';

@Component({
    selector: 'app-cart',
    imports: [CommonModule, RouterModule],
    templateUrl: './cart.component.html',
    styleUrl: './cart.component.css'
})
export class CartComponent  {
    __init() {this.cartItems = []}
    __init2() {this.totalPrice = 0}
    __init3() {this.isLoading = false}
    __init4() {this.totalQuantity = 0}
     __init5() {this.cartSubscription = new Subscription()}

    constructor( cartService,  _staticProductsService) {;this.cartService = cartService;this._staticProductsService = _staticProductsService;CartComponent.prototype.__init.call(this);CartComponent.prototype.__init2.call(this);CartComponent.prototype.__init3.call(this);CartComponent.prototype.__init4.call(this);CartComponent.prototype.__init5.call(this); }

    ngOnInit() {
        this.cartSubscription = this.cartService.getCartItems().subscribe(items => {
            this.cartItems = items;
            this.totalPrice = this.cartService.getTotalPrice();
            this.totalQuantity = this.cartService.getTotalQuantity();
        });
    }

    ngOnDestroy() {
        this.cartSubscription.unsubscribe();
    }

    updateQuantity(productId, quantity) {
        const parsedQuantity = parseInt(quantity, 10);
        if (!isNaN(parsedQuantity) && parsedQuantity > 0) {
            this.cartService.updateQuantity(productId, parsedQuantity);
        }
    }

    removeItem(productId) {
        this.cartService.removeFromCart(productId);
    }

    confirmRemoveItem(productId) {
        if (confirm('Are you sure you want to remove this item from your cart?')) {
            this.removeItem(productId);
        }
    }

    clearCart() {
        this.cartService.clearCart();
    }

    confirmClearCart() {
        if (confirm('Are you sure you want to clear your entire cart?')) {
            this.isLoading = false;
            setTimeout(() => {
                this.cartService.clearCart();
                this.isLoading = true;
            }, 500); // Simulate async operation
        }
    }

    incrementQuantity(item) {
        this.updateQuantity(item.id, (item.quantity + 1).toString());
    }

    decrementQuantity(item) {
        if (item.quantity > 1) {
            this.updateQuantity(item.id, (item.quantity - 1).toString());
        }
    }

    getMaxQuantity(productId) {
        const product = this._staticProductsService.getProductById(productId);
        return product ? product.quantity : 0;
    }
}
