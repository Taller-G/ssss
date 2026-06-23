import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserFacadeService } from '../../services/user-facade.service';
import { UserListItemDto } from '@application/dtos/list-users.dto';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css'],
})
export class UserListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns: string[] = ['id', 'email', 'fullName', 'isActive', 'createdAt', 'actions'];
  dataSource = new MatTableDataSource<UserListItemDto>([]);
  totalUsers = 0;
  pageSize = 10;
  currentPage = 0;
  isLoading = false;

  constructor(
    private userFacadeService: UserFacadeService,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.userFacadeService.listUsers({
      page: this.currentPage + 1,
      limit: this.pageSize,
    }).subscribe({
      next: (result) => {
        this.dataSource.data = result.users;
        this.totalUsers = result.total;
        this.isLoading = false;
      },
      error: (error) => {
        this.snackBar.open('Error loading users', 'Close', { duration: 3000 });
        this.isLoading = false;
        console.error('Error loading users:', error);
      },
    });
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadUsers();
  }

  createUser(): void {
    this.router.navigate(['/users/create']);
  }

  viewUser(id: string): void {
    this.router.navigate(['/users', id]);
  }
}