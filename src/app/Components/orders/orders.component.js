
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';



import { Subscription } from 'rxjs';



@Component({
    selector: 'app-orders',
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './orders.component.html',
    styleUrl: './orders.component.css',
    standalone: true
})
export class OrdersComponent  {

    __init() {this.CartDatas = []}
    __init2() {this.TotalPrice = 0}

     __init3() {this.cartSubscription = new Subscription()}

    constructor( _cartService,  _staticProductsService) {;this._cartService = _cartService;this._staticProductsService = _staticProductsService;OrdersComponent.prototype.__init.call(this);OrdersComponent.prototype.__init2.call(this);OrdersComponent.prototype.__init3.call(this); }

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

    removeFromCart(productId) {
        this._cartService.removeFromCart(productId);
    }

    updateQuantity(productId, quantity) {
        this._cartService.updateQuantity(productId, quantity);
    }

    incrementQuantity(productId) {
        const product = this._staticProductsService.getProductById(productId);
        const cartItem = this.CartDatas.find(item => item.id === productId);
        if (product && cartItem && cartItem.quantity < product.quantity) {
            this._cartService.updateQuantity(productId, cartItem.quantity + 1);
        }
    }

    decrementQuantity(productId) {
        const cartItem = this.CartDatas.find(item => item.id === productId);
        if (cartItem && cartItem.quantity > 1) {
            this._cartService.updateQuantity(productId, cartItem.quantity - 1);
        }
    }

    clearCart() {
        this._cartService.clearCart();
    }

    getTotalQuantity() {
        return this.CartDatas.reduce((sum, item) => sum + item.quantity, 0);
    }

    trackById(index, item) {
        return item.id;
    }

    getProductStock(productId) {
        const product = this._staticProductsService.getProductById(productId);
        return product ? product.quantity : 0;
    }
}
