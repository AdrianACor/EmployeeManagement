import { Component, OnInit } from '@angular/core';
import { Employee } from '../../Models/employee';
import { EmployeeService } from '../services/employee.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'employee-table',
  imports: [CommonModule],
  templateUrl: './employee-table.html',
  styleUrl: './employee-table.css'
})
export class EmployeeTable {
  employees: Employee[] = [];

  constructor (private employeeService: EmployeeService, private router: Router){
    
  }
  ngOnInit(){
    this.employeeService.getEmployees().subscribe((data: Employee[]) =>{
      this.employees = data;
      console.log(data);
    })
  }

  deleteEmployee(id: number): void{
    this.employeeService.deleteEmployee(id).subscribe((data) =>{
      this.employees = this.employees.filter(e=> e.id !== id)
    })
  }

  editEmployee(id: number): void {
    this.router.navigate(['/edit',id])
  }

}
