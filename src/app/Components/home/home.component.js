
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';





@Component({
    selector: 'app-home',
    imports: [RouterModule, CommonModule],
    templateUrl: './home.component.html',
    styleUrl: './home.component.css'
})
export class HomeComponent  {
    __init() {this.featuredProducts = []}

    __init2() {this.categories = [
        { name: 'Laptops', icon: 'fas fa-laptop', count: 15 },
        { name: 'Smartphones', icon: 'fas fa-mobile-alt', count: 25 },
        { name: 'Printers', icon: 'fas fa-print', count: 10 },
        { name: 'Accessories', icon: 'fas fa-headphones', count: 30 },
        { name: 'Cameras', icon: 'fas fa-camera', count: 12 },
        { name: 'Tablets', icon: 'fas fa-tablet-alt', count: 18 }
    ]}

    constructor(
         productService,
         cartService,
         wishListService
    ) {;this.productService = productService;this.cartService = cartService;this.wishListService = wishListService;HomeComponent.prototype.__init.call(this);HomeComponent.prototype.__init2.call(this); }

    ngOnInit() {
        this.featuredProducts = this.productService.getAllproducts().slice(0, 4);
    }

    getCategoryName(catId) {
        const categoryMap = {
            1: 'Laptops',
            2: 'Smartphones',
            3: 'Printers',
            4: 'Accessories',
            5: 'Cameras',
            6: 'Tablets'
        };
        return categoryMap[catId] || 'General';
    }

    addToCart(product) {
        this.cartService.addToCart(product, 1);
    }

    addToWishlist(product) {
        this.wishListService.addToWishList(product);
    }
}
