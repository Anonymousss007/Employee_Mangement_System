export interface Employee {
    id?: string;
    name: string;
    email: string;
    department: 'Engineering' | 'HR' | 'Marketing' | 'Finance' | 'Sales';
    designation: string;
    status: 'Active' | 'Inactive';
}