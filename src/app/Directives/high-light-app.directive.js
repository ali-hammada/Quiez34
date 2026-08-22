

@Directive({
    selector: '[appHighLightCard]'
})
export class HighLightCardDirective  {

    Input() __init() {this.externalColor = 'lightblue'}
    Input('appHighLightCard') __init2() {this.defaultColoir = 'white'}

    constructor( ele) {;this.ele = ele;HighLightCardDirective.prototype.__init.call(this);HighLightCardDirective.prototype.__init2.call(this);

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
