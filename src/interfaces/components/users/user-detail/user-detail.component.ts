import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { GetUserUseCase } from '@application/use-cases/get-user.use-case';
import { GetUserOutputDto } from '@application/dtos/get-user.dto';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  template: `
    <mat-card *ngIf="user">
      <mat-card-header>
        <mat-card-title>User Details</mat-card-title>
        <mat-card-subtitle>{{ user.fullName }}</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div class="user-info">
          <div class="info-row">
            <span class="label">ID:</span>
            <span class="value">{{ user.id }}</span>
          </div>
          <div class="info-row">
            <span class="label">Email:</span>
            <span class="value">{{ user.email }}</span>
          </div>
          <div class="info-row">
            <span class="label">First Name:</span>
            <span class="value">{{ user.firstName }}</span>
          </div>
          <div class="info-row">
            <span class="label">Last Name:</span>
            <span class="value">{{ user.lastName }}</span>
          </div>
          <div class="info-row">
            <span class="label">Status:</span>
            <mat-chip-listbox>
              <mat-chip-option [selected]="true" [color]="user.isActive ? 'primary' : 'warn'">
                {{ user.isActive ? 'Active' : 'Inactive' }}
              </mat-chip-option>
            </mat-chip-listbox>
          </div>
          <div class="info-row">
            <span class="label">Created At:</span>
            <span class="value">{{ formatDate(user.createdAt) }}</span>
          </div>
          <div class="info-row">
            <span class="label">Updated At:</span>
            <span class="value">{{ formatDate(user.updatedAt) }}</span>
          </div>
        </div>
      </mat-card-content>
      <mat-card-actions>
        <button mat-button routerLink="/users">
          <mat-icon>arrow_back</mat-icon>
          Back to List
        </button>
      </mat-card-actions>
    </mat-card>
    
    <mat-card *ngIf="error" class="error-card">
      <mat-card-content>
        <div class="error-message">
          <mat-icon>error</mat-icon>
          {{ error }}
        </div>
        <button mat-raised-button routerLink="/users">
          <mat-icon>arrow_back</mat-icon>
          Back to List
        </button>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    mat-card {
      max-width: 600px;
      margin: 0 auto;
    }
    .user-info {
      margin-top: 20px;
    }
    .info-row {
      display: flex;
      align-items: center;
      margin-bottom: 16px;
      padding-bottom: 16px;
      border-bottom: 1px solid #e0e0e0;
    }
    .info-row:last-child {
      border-bottom: none;
    }
    .label {
      font-weight: 500;
      color: #666;
      min-width: 120px;
      margin-right: 16px;
    }
    .value {
      color: #333;
    }
    .error-card {
      text-align: center;
    }
    .error-message {
      color: #f44336;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-bottom: 20px;
    }
  `]
})
export class UserDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private getUserUseCase = inject(GetUserUseCase);

  user: GetUserOutputDto | null = null;
  error: string = '';

  async ngOnInit() {
    const userId = this.route.snapshot.paramMap.get('id');
    if (userId) {
      await this.loadUser(userId);
    }
  }

  private async loadUser(userId: string) {
    try {
      this.user = await this.getUserUseCase.execute({ userId });
    } catch (error: any) {
      this.error = error.message || 'Failed to load user';
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleString();
  }
}