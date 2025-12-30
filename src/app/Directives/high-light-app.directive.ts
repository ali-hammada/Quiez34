import { Directive, ElementRef, HostListener, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
    selector: '[appHighLightCard]'
})
export class HighLightCardDirective implements OnChanges {

    @Input() externalColor: string = 'lightblue';
    @Input('appHighLightCard') defaultColoir: string = 'white';

    constructor(private ele: ElementRef) {

    }
    // Lifecycle Hook التغيير بيحصل فنفس اللحظة اللي الديركتيف بيتعمله انستانس
    // بيتم استدعاء الفنكشن دي لما يحصل تغيير في القيم اللي جوا الديركتيف
    ngOnChanges() {
        this.ele.nativeElement.style.backgroundColor = this.defaultColoir;

    }

    @HostListener('mouseover') over() {
        this.ele.nativeElement.style.backgroundColor = this.externalColor;

    }


    @HostListener('mouseout') out() {
        this.ele.nativeElement.style.backgroundColor = this.defaultColoir;
        
    }

}
