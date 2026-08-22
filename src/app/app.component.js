
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./Components/header/header.component";



import { FooterComponent } from "./Components/footer/footer.component";

@Component({
    selector: 'app-root',
    imports: [HeaderComponent, FooterComponent, RouterOutlet],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {constructor() { AppComponent.prototype.__init.call(this); }
    __init() {this.title = 'Quiez3'}
}
