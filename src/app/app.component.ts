import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./Components/header/header.component";
import { NgClass } from "../../node_modules/@angular/common/common_module.d-NEF7UaHr";
import { ProductsComponent } from "./Components/products/products.component";
import { OrdersComponent } from "./Components/orders/orders.component";
import { FooterComponent } from "./Components/footer/footer.component";

@Component({
    selector: 'app-root',
    imports: [HeaderComponent, FooterComponent, RouterOutlet],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {
    title = 'Quiez3';
}
