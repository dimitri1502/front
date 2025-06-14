import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { Roles } from '../../models/roles';
import { UserWithRoles } from '../../models/userWithRoles';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.scss'
})
export class UserManagementComponent implements OnInit {

  roles: string[] = [];
  users: UserWithRoles[] = [];
  successMessage = '';
  errorMsg = '';
  
  constructor(private userService: UserService, private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    this.successMessage = navigation?.extras.state?.['successMessage'] || '';
    if (this.successMessage) {
    setTimeout(() => {
      this.successMessage = '';
    }, 2000); // 2000 ms = 2 secondes
    }
  }


  
  ngOnInit(): void {
    
    this.userService.getAllUsersWithRoles().subscribe({
    next: (users) => this.users = users,
    error: (err) => console.error('Erreur chargement utilisateurs:', err)
    });
  }

  navigateToUserRegister(): void {
    this.router.navigate(['/register']);
  }

  navigateToDetailsUser(id : number): void {
    this.router.navigate(['/details-user', id]);
  }

  
}
