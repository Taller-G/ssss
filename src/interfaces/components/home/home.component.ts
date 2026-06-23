import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterLink],
  template: `
    <div class="home-container">
      <mat-card class="welcome-card">
        <mat-card-header>
          <mat-card-title>Welcome to NuevasOSS</mat-card-title>
          <mat-card-subtitle>Clean Architecture Angular Application</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>
            This is a production-ready Angular application following Clean Architecture principles.
            The application demonstrates proper separation of concerns with distinct layers for
            domain logic, application services, infrastructure, and user interfaces.
          </p>
          <h3>Architecture Layers:</h3>
          <ul>
            <li><strong>Domain:</strong> Core business logic and entities</li>
            <li><strong>Application:</strong> Use cases and application services</li>
            <li><strong>Infrastructure:</strong> External dependencies and implementations</li>
            <li><strong>Interfaces:</strong> User interface components and controllers</li>
          </ul>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" routerLink="/users">
            View Users
          </button>
          <button mat-raised-button color="accent" routerLink="/users/new">
            Create User
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .home-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 64px);
    }
    .welcome-card {
      max-width: 600px;
      margin: 20px;
    }
    mat-card-actions {
      display: flex;
      gap: 10px;
    }
    ul {
      margin-top: 10px;
    }
    li {
      margin-bottom: 5px;
    }
  `]
})
export class HomeComponent {}