import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StaticProductsService } from '../../Services/static-products.service';
import { Iproducts } from '../../Models/iproducts';

@Component({
    selector: 'app-home',
    imports: [RouterModule, CommonModule],
    templateUrl: './home.component.html',
    styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
    featuredProducts: Iproducts[] = [];

    constructor(private productService: StaticProductsService) { }

    ngOnInit(): void {
        // Get first 4 products as featured
        this.featuredProducts = this.productService.getAllproducts().slice(0, 4);
    }
}
