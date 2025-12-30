import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'egyID'
})
export class EgyIDPipe implements PipeTransform {

   transform(id: string): Date | null {
    if (!id || id.length < 7) return null;

    const centuryCode = id[0];
    const year = id.substring(1, 3);
    const month = id.substring(3, 5);
    const day = id.substring(5, 7);

    let century = '19';
    if (centuryCode === '3') century = '20';
    if (centuryCode === '1') century = '18';

    return new Date(`${century}${year}-${month}-${day}`);
  }
}
