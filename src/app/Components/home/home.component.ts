import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StaticProductsService } from '../../Services/static-products.service';
import { Iproducts } from '../../Models/iproducts';
import { CartService } from '../../Services/cart.service';
import { WishListService } from '../../Services/wish-list.service';

@Component({
    selector: 'app-home',
    imports: [RouterModule, CommonModule],
    templateUrl: './home.component.html',
    styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
    featuredProducts: Iproducts[] = [];

    categories = [
        { name: 'Laptops', icon: 'fas fa-laptop', count: 15 },
        { name: 'Smartphones', icon: 'fas fa-mobile-alt', count: 25 },
        { name: 'Printers', icon: 'fas fa-print', count: 10 },
        { name: 'Accessories', icon: 'fas fa-headphones', count: 30 },
        { name: 'Cameras', icon: 'fas fa-camera', count: 12 },
        { name: 'Tablets', icon: 'fas fa-tablet-alt', count: 18 }
    ];

    constructor(
        private productService: StaticProductsService,
        private cartService: CartService,
        private wishListService: WishListService
    ) { }

    ngOnInit(): void {
        this.featuredProducts = this.productService.getAllproducts().slice(0, 4);
    }

    getCategoryName(catId: number): string {
        const categoryMap: { [key: number]: string } = {
            1: 'Laptops',
            2: 'Smartphones',
            3: 'Printers',
            4: 'Accessories',
            5: 'Cameras',
            6: 'Tablets'
        };
        return categoryMap[catId] || 'General';
    }

    addToCart(product: Iproducts): void {
        this.cartService.addToCart(product, 1);
    }

    addToWishlist(product: Iproducts): void {
        this.wishListService.addToWishList(product);
    }
}
