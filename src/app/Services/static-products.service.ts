import { Injectable } from '@angular/core';
import { Iproducts } from '../Models/iproducts';

@Injectable({
    providedIn: 'root'
})
export class StaticProductsService {


    products: Iproducts[] = [];
    constructor() {
        this.products = [
            { id: 1, name: "Dell Laptop", CatId: 1, quantity: 15, price: 50000, imageurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuJ_s4MlZIW1nKxOZ2TFv6r7kq2s5QroCQQw&s" },
            { id: 2, name: "iPhone 17", CatId: 2, quantity: 2, price: 70000, imageurl: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQLfXtfZbGDiF8fCerW0zxtDerqtV0YfjRRQbzmSEPLMst-oAdNtdotcWh79Td9H1aJXqC0FhXxolNnmfkm5dIvghVggs4le__QP95oIllgcqXadDpYQiXPxV1rsTJ6NYN7tqDiXTLDCQc&usqp=CAc" },
            { id: 3, name: "Samsung Galaxy S21", CatId: 2, quantity: 1, price: 60000, imageurl: "https://telfonak.com/wp-content/uploads/2023/08/s21ultra.jpg" },
            { id: 4, name: "HP Printer", CatId: 3, quantity: 11, price: 15000, imageurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDX4ZOv5mbkgxAU_V9uYby6aKn9HNeQthOyg&s" },
            { id: 5, name: "Logitech Mouse", CatId: 4, quantity: 3, price: 2000, imageurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu0dVeC97C6pXT5TJg2KtnB3tCfWj_x9URgg&s" },
            {
                id: 6, name: "Sony Headphones", CatId: 4, quantity: 30, price: 3000, imageurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT066oSHhiW3SM192jJqn8exZjjOaGb7SKiVw&s"
            },
            {
                id: 7, name: "Canon DSLR Camera", CatId: 5, quantity: 5, price: 45000, imageurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThbahNLsF4JwCwfv_dzM0HcgmIcfpyUVzOtQ&s"
            },
            {
                id: 8, name: "iphone 17 pro max", CatId: 6, quantity: 12, price: 8000, imageurl: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQLfXtfZbGDiF8fCerW0zxtDerqtV0YfjRRQbzmSEPLMst-oAdNtdotcWh79Td9H1aJXqC0FhXxolNnmfkm5dIvghVggs4le__QP95oIllgcqXadDpYQiXPxV1rsTJ6NYN7tqDiXTLDCQc&usqp=CAc",

            },
            {
                id: 9, name: "iphone 17 pro max", CatId: 6, quantity: 12, price: 8000, imageurl: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQLfXtfZbGDiF8fCerW0zxtDerqtV0YfjRRQbzmSEPLMst-oAdNtdotcWh79Td9H1aJXqC0FhXxolNnmfkm5dIvghVggs4le__QP95oIllgcqXadDpYQiXPxV1rsTJ6NYN7tqDiXTLDCQc&usqp=CAc",

            },
            {
                id: 10, name: "Canon DSLR Camera", CatId: 5, quantity: 5, price: 45000, imageurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThbahNLsF4JwCwfv_dzM0HcgmIcfpyUVzOtQ&s"
            },

            { id: 11, name: "Logitech Mouse", CatId: 4, quantity: 3, price: 2000, imageurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu0dVeC97C6pXT5TJg2KtnB3tCfWj_x9URgg&s" },
            { id: 12, name: "Samsung Galaxy S21", CatId: 2, quantity: 1, price: 60000, imageurl: "https://telfonak.com/wp-content/uploads/2023/08/s21ultra.jpg" },


        ];
    }

    getAllproducts(): Iproducts[] {
        return this.products;
    }

    getProductById(id: number): Iproducts | null {
        let FoundedProduct = this.products.find((prd) => prd.id == id);
        return FoundedProduct ? FoundedProduct : null;


    }
    getProductByCatId(catId: number): Iproducts[] {

        if (catId == 0)
            return this.products;
        return this.products.filter(
            (prd) => prd.CatId == catId
        );


    }


}

