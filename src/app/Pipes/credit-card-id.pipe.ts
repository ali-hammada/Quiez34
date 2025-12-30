import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'creditCardId'
})
export class CreditCardIdPipe implements PipeTransform {

    transform(CardId: string): string | null {
        if (!CardId || CardId.length < 16) return null;
        // Assuming 16-digit credit card number, mask all but last 4 digits
        if (CardId.length === 16) {
            return CardId.match(/.{1,4}/g)?.join('-') ?? CardId;
        }
        return null;
    }

}
