import { Injectable, inject } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { GET_EMPLOYEES, GET_EMPLOYEE_BY_ID, SEARCH_EMPLOYEES } from '../graphql/queries';
import { ADD_EMPLOYEE, UPDATE_EMPLOYEE, DELETE_EMPLOYEE } from '../graphql/mutations';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private apollo = inject(Apollo);

  getEmployees(): Observable<any[]> {
    return this.apollo.query({
      query: GET_EMPLOYEES,
      fetchPolicy: 'network-only'
    }).pipe(
      map((res: any) => res.data?.getAllEmployees || [])
    );
  }

  getEmployeeById(id: string): Observable<any> {
    return this.apollo.query({
      query: GET_EMPLOYEE_BY_ID,
      variables: { id },
      fetchPolicy: 'network-only'
    }).pipe(
      map((res: any) => res.data?.getEmployeeById || null)
    );
  }

  searchEmployees(department: string, designation: string): Observable<any[]> {
    return this.apollo.query({
      query: SEARCH_EMPLOYEES,
      variables: { department, designation },
      fetchPolicy: 'network-only'
    }).pipe(
      map((res: any) => res.data?.searchEmployees || [])
    );
  }

  addEmployee(employeeData: any): Observable<any> {
    delete employeeData.employee_photo;
    const input = {
      ...employeeData,
      salary: parseFloat(employeeData.salary) || 0
    };
    return this.apollo.mutate({
      mutation: ADD_EMPLOYEE,
      variables: { input }
    }).pipe(
      map((res: any) => res.data?.addEmployee)
    );
  }

  updateEmployee(id: string, employeeData: any): Observable<any> {
    delete employeeData.employee_photo;
    const input = {
      ...employeeData,
      salary: parseFloat(employeeData.salary) || 0
    };
    return this.apollo.mutate({
      mutation: UPDATE_EMPLOYEE,
      variables: { id, input }
    }).pipe(
      map((res: any) => res.data?.updateEmployee)
    );
  }

  deleteEmployee(id: string): Observable<any> {
    return this.apollo.mutate({
      mutation: DELETE_EMPLOYEE,
      variables: { id }
    }).pipe(
      map((res: any) => res.data?.deleteEmployee)
    );
  }
}
