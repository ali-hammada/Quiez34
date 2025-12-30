import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { IUser } from '../Models/iuser';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private users: IUser[] = [
        { id: 1, name: 'Admin', email: 'admin@example.com', password: 'admin123' },
        { id: 2, name: 'User', email: 'user@example.com', password: 'user123' }
    ];

    private currentUserSubject = new BehaviorSubject<IUser | null>(this.getUserFromStorage());
    public currentUser$ = this.currentUserSubject.asObservable();

    constructor() { }

    login(email: string, password: string): Observable<boolean> {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.currentUserSubject.next(user);
            return of(true);
        }
        return of(false);
    }

    signup(user: IUser): Observable<boolean> {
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

    logout(): void {
        localStorage.removeItem('currentUser');
        this.currentUserSubject.next(null);
    }

    isLoggedIn(): boolean {
        return this.currentUserSubject.value !== null;
    }

    getCurrentUser(): IUser | null {
        return this.currentUserSubject.value;
    }

    private getUserFromStorage(): IUser | null {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }
}
