import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { BlogService } from '../../../blog/services/blog.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Blog } from '../../../../core/models/blog.model';

@Component({
  selector: 'app-my-blogs',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-blogs.component.html',
  styleUrl: './my-blogs.component.css'
})
export class MyBlogsComponent implements OnInit {

  blogs: Blog[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';
  currentUser: any = null;

  constructor(
    private blogService: BlogService,
    private authService: AuthService,
    private router: Router
  ) { }
  
  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/auth/login'])
      return;
    }
    this.loadMyBlogs();
  }

  loadMyBlogs() {
    this.isLoading = true;
    this.errorMessage = '';

    this.blogService.getMyBlogs().subscribe({
      next: (blogs) => { 
        this.blogs = blogs;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load your blogs';
        this.isLoading = false;
      }
    })
  }

  deleteBlog(id: string) {
    if (confirm('Are you sure you want to delete this blog?')) { 
      this.blogService.deleteBlog(id).subscribe({
        next: () => {
          this.loadMyBlogs();
        },
        error: (error) => {
          this.errorMessage = 'Failed to delete blog';
        }
      });
    }
  }
}
