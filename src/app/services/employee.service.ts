import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, tap, throwError } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
    providedIn: 'root'
})
export class EmployeeService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:3000/employees';

    private employeesSubject = new BehaviorSubject<Employee[]>([]);
    employees$ = this.employeesSubject.asObservable();

    getAll(): Observable<Employee[]> {
        return this.http.get<Employee[]>(this.apiUrl).pipe(
            tap(list => this.employeesSubject.next(list)),
            catchError(this.handleError)
        );
    }

    getById(id: string): Observable<Employee> {
        return this.http.get<Employee>(`${this.apiUrl}/${id}`).pipe(
            catchError(this.handleError)
        );
    }

    create(employee: Employee): Observable<Employee> {
        const current = this.employeesSubject.value;
        const maxId = current.reduce((max, emp) => {
            const num = Number(emp.id);
            return !isNaN(num) && num > max ? num : max;
        }, 0);

        const newEmployee: Employee = {
            ...employee,
            id: String(maxId + 1)
        };

        return this.http.post<Employee>(this.apiUrl, newEmployee).pipe(
            tap(created => {
                this.employeesSubject.next([...current, created]);
            }),
            catchError(this.handleError)
        );
    }

    update(id: string, employee: Employee): Observable<Employee> {
        return this.http.put<Employee>(`${this.apiUrl}/${id}`, employee).pipe(
            tap(updated => {
                const current = this.employeesSubject.value.map(emp =>
                    emp.id === id ? updated : emp
                );
                this.employeesSubject.next(current);
            }),
            catchError(this.handleError)
        );
    }

    delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
            tap(() => {
                const remaining = this.employeesSubject.value.filter(emp => emp.id !== id);
                this.employeesSubject.next(remaining);
            }),
            catchError(this.handleError)
        );
    }

    private handleError(error: HttpErrorResponse) {
        let message = 'Something went wrong. Please try again.';
        if (error.status === 0) {
            message = 'Unable to connect to the server. Make sure JSON Server is running on port 3000.';
        } else if (error.status === 404) {
            message = 'The requested employee record was not found.';
        }
        return throwError(() => new Error(message));
    }
}