
import { RouterLink, RouterLinkActive, } from "@angular/router";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbDropdownModule, } from '@ng-bootstrap/ng-bootstrap';





import { Subscription } from 'rxjs';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule, NgbDropdownModule],
    templateUrl: './header.component.html',
    styleUrl: './header.component.css'
})
export class HeaderComponent  {
    __init() {this.cartItemCount = 0}
    __init2() {this.wishListItemCount = 0}
    __init3() {this.currentUser = null}
    __init4() {this.searchTerm = ''}
    __init5() {this.isMenuCollapsed = true}
     __init6() {this.cartSubscription = new Subscription()}
     __init7() {this.wishListSubscription = new Subscription()}
     __init8() {this.authSubscription = new Subscription()}

    ViewChild('userDropdown', { static: false }) 

    constructor( cartService,  authService,  wishListService,  router) {;this.cartService = cartService;this.authService = authService;this.wishListService = wishListService;this.router = router;HeaderComponent.prototype.__init.call(this);HeaderComponent.prototype.__init2.call(this);HeaderComponent.prototype.__init3.call(this);HeaderComponent.prototype.__init4.call(this);HeaderComponent.prototype.__init5.call(this);HeaderComponent.prototype.__init6.call(this);HeaderComponent.prototype.__init7.call(this);HeaderComponent.prototype.__init8.call(this); }

    ngOnInit() {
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

    ngOnDestroy() {
        this.cartSubscription.unsubscribe();
        this.wishListSubscription.unsubscribe();
        this.authSubscription.unsubscribe();
    }

    logout() {
        this.authService.logout();
    }

    searchProducts() {
        if (this.searchTerm.trim()) {
            this.router.navigate(['/products'], { queryParams: { search: this.searchTerm.trim() } });
        }
    }

    openSearchModal() {
        // For now, just navigate to products page. You can implement a modal later if needed.
        this.router.navigate(['/products']);
    }

    getUserInitials(name) {
        if (!name) return '';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }

    onDropdownMouseEnter() {
        if (this.userDropdown) {
            this.userDropdown.open();
        }
    }

    onDropdownMouseLeave() {
        if (this.userDropdown) {
            this.userDropdown.close();
        }
    }
}
