import { Routes } from '@angular/router';
import { HomeComponent } from './Components/home/home.component';
import { ProductsComponent } from './Components/products/products.component';
import { AboutUsComponent } from './Components/about-us/about-us.component';
import { OrdersComponent } from './Components/orders/orders.component';
import { NotFoundComponent } from './Components/not-found/not-found.component';
import { VisionComponent } from './Components/vision/vision.component';
import { ValuesComponent } from './Components/values/values.component';
import { DetailsComponent } from './Components/details/details.component';
import { CartComponent } from './Components/cart/cart.component';
import { LogInComponent } from './Components/log-in/log-in.component';
import { SignUpComponent } from './Components/sign-up/sign-up.component';
import { ContactUsComponent } from './Components/contact-us/contact-us.component';
import { WishListComponent } from './Components/wish-list/wish-list.component';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: '/Home' },
    { path: 'Home', component: HomeComponent },
    { path: 'products', component: ProductsComponent },
    { path: 'details/:id', component: DetailsComponent },
    {
        path: 'about', component: AboutUsComponent,
        children: [
            {
                path: '', pathMatch: "full", redirectTo: 'vision'

            },
            {
                path: "vision", component: VisionComponent
            },
            {
                path: "values", component: ValuesComponent
            }

        ]

    },
    { path: 'order', component: OrdersComponent },
    { path: 'cart', component: CartComponent },
    { path: 'login', component: LogInComponent },
    { path: 'sign-up', component: SignUpComponent },
    { path: 'contact', component: ContactUsComponent },
    { path: 'wish-list', component: WishListComponent },
    { path: '**', component: NotFoundComponent }
];


