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
    sortColumn = signal<keyof Employee | ''>('');
    sortDirection = signal<'asc' | 'desc'>('asc');
    currPage = signal(1);
    pageSize = signal(5);

    filteredEmployees = computed(() => {
        const query = this.searchText().toLowerCase().trim();
        const dept = this.selectedDepartment();
        const status = this.selectedStatus();
        const col = this.sortColumn();
        const dir = this.sortDirection();

        const filtered = this.employees().filter(emp => {
            const matchesName = emp.name.toLowerCase().includes(query);
            const matchesDept = !dept || emp.department === dept;
            const matchesStatus = !status || emp.status === status;
            return matchesName && matchesDept && matchesStatus;
        });

        if (!col) return filtered;

        return filtered.sort((a, b) => {
            const comparison = String(a[col] ?? '').localeCompare(String(b[col] ?? ''));
            return dir === 'asc' ? comparison : -comparison;
        });
    });

    totalPages = computed(() =>
        Math.max(1, Math.ceil(this.filteredEmployees().length / this.pageSize()))
    );

    paginatedEmployees = computed(() => {
        const start = (this.currPage() - 1) * this.pageSize();
        return this.filteredEmployees().slice(start, start + this.pageSize());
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
                if (this.currPage() > this.totalPages()) {
                    this.currPage.set(this.totalPages());
                }
            },
            error: (err: Error) => {
                this.errorMessage.set(err.message);
            }
        });
    }

    toggleSort(column: keyof Employee) {
        if (this.sortColumn() === column) {
            if (this.sortDirection() === 'asc') {
                this.sortDirection.set('desc');
            } else {
                this.sortColumn.set('');
                this.sortDirection.set('asc');
            }
        } else {
            this.sortColumn.set(column);
            this.sortDirection.set('asc');
        }
    }

    goToPage(page: number) {
        if (page >= 1 && page <= this.totalPages()) {
            this.currPage.set(page);
        }
    }
}