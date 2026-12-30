import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { HighlightRowDirective } from '../../directives/highlight-row.directive';
import { FilterCriteria, SearchFilterComponent } from '../search-filter/search-filter.component';

@Component({
    selector: 'app-employee-list',
    standalone: true,
    imports: [CommonModule, RouterLink, SearchFilterComponent, HighlightRowDirective],
    templateUrl: './employee-list.component.html',
    styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {
    private employeeService = inject(EmployeeService);

    employees = signal<Employee[]>([]);
    searchText = signal('');
    selectedDepartment = signal('');
    selectedStatus = signal('');
    isLoading = signal(false);
    errorMessage = signal('');

    filteredEmployees = computed(() => {
        const query = this.searchText().toLowerCase().trim();
        const dept = this.selectedDepartment();
        const status = this.selectedStatus();

        return this.employees().filter(emp => {
            const matchesName = emp.name.toLowerCase().includes(query);
            const matchesDept = !dept || emp.department === dept;
            const matchesStatus = !status || emp.status === status;
            return matchesName && matchesDept && matchesStatus;
        });
    });

    ngOnInit() {
        this.loadEmployees();
    }

    loadEmployees() {
        this.isLoading.set(true);
        this.errorMessage.set('');

        this.employeeService.getAll().subscribe({
            next: (data) => {
                this.employees.set(data);
                this.isLoading.set(false);
            },
            error: (err: Error) => {
                this.errorMessage.set(err.message);
                this.isLoading.set(false);
            }
        });
    }

    onFilterChange(criteria: FilterCriteria) {
        this.searchText.set(criteria.search);
        this.selectedDepartment.set(criteria.department);
        this.selectedStatus.set(criteria.status);
    }

    deleteEmployee(emp: Employee) {
        if (!emp.id) return;
        const confirmed = confirm(`Are you sure you want to delete ${emp.name}?`);
        if (!confirmed) return;

        this.employeeService.delete(emp.id).subscribe({
            next: () => {
                this.employees.update(list => list.filter(item => item.id !== emp.id));
            },
            error: (err: Error) => {
                this.errorMessage.set(err.message);
            }
        });
    }
}