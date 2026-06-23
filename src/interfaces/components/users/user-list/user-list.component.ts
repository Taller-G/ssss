import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { ListUsersUseCase } from '@application/use-cases/list-users.use-case';
import { UserListItemDto } from '@application/dtos/list-users.dto';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Users</mat-card-title>
        <mat-card-subtitle>Manage system users</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div class="actions">
          <button mat-raised-button color="primary" routerLink="/users/new">
            <mat-icon>add</mat-icon>
            Add User
          </button>
        </div>
        
        <table mat-table [dataSource]="users" class="user-table">
          <ng-container matColumnDef="id">
            <th mat-header-cell *matHeaderCellDef>ID</th>
            <td mat-cell *matCellDef="let user">{{ user.id }}</td>
          </ng-container>
          
          <ng-container matColumnDef="email">
            <th mat-header-cell *matHeaderCellDef>Email</th>
            <td mat-cell *matCellDef="let user">{{ user.email }}</td>
          </ng-container>
          
          <ng-container matColumnDef="fullName">
            <th mat-header-cell *matHeaderCellDef>Full Name</th>
            <td mat-cell *matCellDef="let user">{{ user.fullName }}</td>
          </ng-container>
          
          <ng-container matColumnDef="isActive">
            <th mat-header-cell *matHeaderCellDef>Status</th>
            <td mat-cell *matCellDef="let user">
              <span class="status" [class.active]="user.isActive">
                {{ user.isActive ? 'Active' : 'Inactive' }}
              </span>
            </td>
          </ng-container>
          
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let user">
              <button mat-icon-button [routerLink]="['/users', user.id]">
                <mat-icon>visibility</mat-icon>
              </button>
            </td>
          </ng-container>
          
          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
        
        <div *ngIf="users.length === 0" class="no-data">
          No users found. <a routerLink="/users/new">Create one</a>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .actions {
      margin-bottom: 20px;
    }
    .user-table {
      width: 100%;
    }
    .status {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
    }
    .status.active {
      background-color: #4caf50;
      color: white;
    }
    .status:not(.active) {
      background-color: #f44336;
      color: white;
    }
    .no-data {
      text-align: center;
      padding: 40px;
      color: #666;
    }
  `]
})
export class UserListComponent implements OnInit {
  private listUsersUseCase = inject(ListUsersUseCase);
  
  users: UserListItemDto[] = [];
  displayedColumns: string[] = ['id', 'email', 'fullName', 'isActive', 'actions'];

  async ngOnInit() {
    await this.loadUsers();
  }

  private async loadUsers() {
    try {
      const result = await this.listUsersUseCase.execute({ page: 1, limit: 50 });
      this.users = result.users;
    } catch (error) {
      console.error('Error loading users:', error);
    }
  }
}