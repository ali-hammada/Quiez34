import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from "@angular/router";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbDropdownModule, NgbDropdown } from '@ng-bootstrap/ng-bootstrap';

import { CartService } from '../../Services/cart.service';
import { AuthService } from '../../Services/auth.service';
import { WishListService } from '../../Services/wish-list.service';
import { IUser } from '../../Models/iuser';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule, NgbDropdownModule],
    templateUrl: './header.component.html',
    styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit, OnDestroy {
    cartItemCount: number = 0;
    wishListItemCount: number = 0;
    currentUser: IUser | null = null;
    searchTerm: string = '';
    isMenuCollapsed: boolean = true;
    private cartSubscription: Subscription = new Subscription();
    private wishListSubscription: Subscription = new Subscription();
    private authSubscription: Subscription = new Subscription();

    @ViewChild('userDropdown', { static: false }) userDropdown!: NgbDropdown;

    constructor(private cartService: CartService, private authService: AuthService, private wishListService: WishListService, private router: Router) { }

    ngOnInit(): void {
        this.cartSubscription = this.cartService.getCartItems().subscribe(items => {
            this.cartItemCount = this.cartService.getTotalQuantity();
        });

        this.wishListSubscription = this.wishListService.getWishListItems().subscribe(items => {
            this.wishListItemCount = items.length;
        });

        this.authSubscription = this.authService.currentUser$.subscribe(user => {
            this.currentUser = user;
        });
    }

    ngOnDestroy(): void {
        this.cartSubscription.unsubscribe();
        this.wishListSubscription.unsubscribe();
        this.authSubscription.unsubscribe();
    }

    logout(): void {
        this.authService.logout();
    }

    searchProducts(): void {
        if (this.searchTerm.trim()) {
            this.router.navigate(['/products'], { queryParams: { search: this.searchTerm.trim() } });
        }
    }

    openSearchModal(): void {
        // For now, just navigate to products page. You can implement a modal later if needed.
        this.router.navigate(['/products']);
    }

    getUserInitials(name: string): string {
        if (!name) return '';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }

    onDropdownMouseEnter(): void {
        if (this.userDropdown) {
            this.userDropdown.open();
        }
    }

    onDropdownMouseLeave(): void {
        if (this.userDropdown) {
            this.userDropdown.close();
        }
    }
}
