
import { BehaviorSubject, of } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class AuthService {
     __init() {this.users = [
        { id: 1, name: 'Admin', email: 'admin@example.com', password: 'admin123' },
        { id: 2, name: 'User', email: 'user@example.com', password: 'user123' }
    ]}

     __init2() {this.currentUserSubject = new BehaviorSubject(this.getUserFromStorage())}
     __init3() {this.currentUser$ = this.currentUserSubject.asObservable()}

    constructor() {;AuthService.prototype.__init.call(this);AuthService.prototype.__init2.call(this);AuthService.prototype.__init3.call(this); }

    login(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.currentUserSubject.next(user);
            return of(true);
        }
        return of(false);
    }

    signup(user) {
        const existingUser = this.users.find(u => u.email === user.email);
        if (!existingUser) {
            user.id = this.users.length + 1;
            this.users.push(user);
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.currentUserSubject.next(user);
            return of(true);
        }
        return of(false);
    }

    logout() {
        localStorage.removeItem('currentUser');
        this.currentUserSubject.next(null);
    }

    isLoggedIn() {
        return this.currentUserSubject.value !== null;
    }

    getCurrentUser() {
        return this.currentUserSubject.value;
    }

     getUserFromStorage() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }
}
