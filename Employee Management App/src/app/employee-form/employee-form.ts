import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../Models/employee';
import { EmployeeService } from '../services/employee.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm implements OnInit{

  employee: Employee = {
    id: 0,
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    position: ''
  }

  isEditing: boolean = false;

  constructor (private employeeService: EmployeeService, private router: Router, private route: ActivatedRoute){}

  ngOnInit(): void {
    this.route.paramMap.subscribe((result) => {
      const id = result.get('id');
      if(id != null){
        this.isEditing = true;
        this.employeeService.getEmployeeById(Number(id)).subscribe((result)=>{
          this.employee = result;
        })
      }
    })
  }

  onSubmit() : void{
    if(this.isEditing){
        this.employeeService.editEmployee(this.employee).subscribe((result)=>{
        
        this.router.navigate(['/']);
      })
    }else{
      this.employeeService.createEmployee(this.employee).subscribe((result)=>{
        
        this.router.navigate(['/']);
      })
    }
    // console.log(this.employee);
    
  }

}
