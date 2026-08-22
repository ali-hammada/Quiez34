

@Pipe({
    name: 'StockStatus'
})
export class StockStatusPipe  {

    transform(value) {
        if (value === 0) {
            return 'Out of Stock';
        } else {
            return 'In Stock';
        }
    }

}
