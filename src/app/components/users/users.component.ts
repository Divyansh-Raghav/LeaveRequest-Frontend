import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html'
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  name: string = '';
  email: string = '';
  role: string = 'Employee';
  successMessage: string = '';
  errorMessage: string = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    console.log('Loading users...');
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        console.log('Users loaded:', data);
        this.users = data;
        if (this.users && this.users.length > 0) {
          this.successMessage = `Loaded ${this.users.length} user(s)`;
        } else {
          this.errorMessage = 'No users found. Create your first user below!';
        }
      },
      error: (error) => {
        this.errorMessage = `Failed to load users. Make sure your backend is running on https://localhost:7232. Error: ${error.message || error.statusText || 'Unknown error'}`;
        console.error('Error loading users:', error);
        console.error('Full error details:', JSON.stringify(error, null, 2));
      }
    });
  }

  createUser(): void {
    if (!this.name || !this.email || !this.role) {
      this.errorMessage = 'Please fill in all fields';
      this.successMessage = '';
      return;
    }

    this.userService.createUser(this.name, this.email, this.role).subscribe({
      next: (response) => {
        this.successMessage = 'User created successfully';
        this.errorMessage = '';
        this.name = '';
        this.email = '';
        this.role = 'Employee';
        this.loadUsers();
      },
      error: (error) => {
        this.errorMessage = 'Failed to create user';
        this.successMessage = '';
        console.error('Error creating user:', error);
      }
    });
  }

  navigateToHome(): void {
    this.router.navigate(['/']);
  }
}
