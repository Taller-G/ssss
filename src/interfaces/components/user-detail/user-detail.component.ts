import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserFacadeService } from '../../services/user-facade.service';
import { GetUserOutputDto } from '@application/dtos/get-user.dto';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css'],
})
export class UserDetailComponent implements OnInit {
  user: GetUserOutputDto | null = null;
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userFacadeService: UserFacadeService,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    const userId = this.route.snapshot.paramMap.get('id');
    if (userId) {
      this.loadUser(userId);
    } else {
      this.router.navigate(['/users']);
    }
  }

  private loadUser(userId: string): void {
    this.isLoading = true;
    this.userFacadeService.getUser({ id: userId }).subscribe({
      next: (user) => {
        this.user = user;
        this.isLoading = false;
      },
      error: (error) => {
        this.snackBar.open(error.message || 'User not found', 'Close', { duration: 3000 });
        this.router.navigate(['/users']);
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }
}