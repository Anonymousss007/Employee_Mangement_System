import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface FilterCriteria {
    search: string;
    department: string;
    status: string;
}

@Component({
    selector: 'app-search-filter',
    standalone: true,
    imports: [FormsModule],
    templateUrl: './search-filter.component.html',
    styleUrl: './search-filter.component.css'
})
export class SearchFilterComponent {
    search = '';
    department = '';
    status = '';

    departments = ['Engineering', 'HR', 'Marketing', 'Finance', 'Sales'];

    @Output() filterChange = new EventEmitter<FilterCriteria>();

    onFilterChange() {
        this.filterChange.emit({
            search: this.search,
            department: this.department,
            status: this.status
        });
    }

    resetFilters() {
        this.search = '';
        this.department = '';
        this.status = '';
        this.onFilterChange();
    }
}