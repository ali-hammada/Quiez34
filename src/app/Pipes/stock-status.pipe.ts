import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'StockStatus'
})
export class StockStatusPipe implements PipeTransform {

    transform(value: number): string {
        if (value === 0) {
            return 'Out of Stock';
        } else {
            return 'In Stock';
        }
    }

}
