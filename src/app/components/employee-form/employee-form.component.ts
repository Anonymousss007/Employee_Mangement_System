import { ChangeDetectorRef, Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';

@Component({
    selector: 'app-employee-form',
    standalone: true,
    imports: [FormsModule, RouterLink],
    templateUrl: './employee-form.component.html',
    styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent implements OnInit {
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private employeeService = inject(EmployeeService);
    private cdr = inject(ChangeDetectorRef);

    employee: Employee = {
        name: '',
        email: '',
        department: 'Engineering',
        designation: '',
        status: 'Active'
    };

    departments = ['Engineering', 'HR', 'Marketing', 'Finance', 'Sales'];
    isEditMode = signal(false);
    employeeId = signal<string | null>(null);
    isSubmitting = signal(false);
    errorMessage = signal('');

    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode.set(true);
            this.employeeId.set(id);
            this.loadEmployee(id);
        }
    }

    private loadEmployee(id: string) {
        this.employeeService.getById(id).subscribe({
            next: (data) => {
                this.employee = { ...data };
                this.cdr.markForCheck();
            },
            error: (err: Error) => {
                this.errorMessage.set(err.message);
                this.cdr.markForCheck();
            }
        });
    }

    onSubmit(form: NgForm) {
        if (form.invalid) return;

        this.isSubmitting.set(true);
        this.errorMessage.set('');

        const request$ = this.isEditMode() && this.employeeId()
            ? this.employeeService.update(this.employeeId()!, this.employee)
            : this.employeeService.create(this.employee);

        request$.subscribe({
            next: () => {
                this.router.navigate(['/employees']);
            },
            error: (err: Error) => {
                this.errorMessage.set(err.message);
                this.isSubmitting.set(false);
                this.cdr.markForCheck();
            }
        });
    }
}