import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BlogService } from '../../services/blog.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Blog } from '../../../../core/models/blog.model';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog-detail.component.html',
  styleUrl: './blog-detail.component.css' 
})
export class BlogDetailComponent implements OnInit{
  blog: Blog | null = null;
  isLoading: boolean = false;
  errorMessage: string = '';
  blogId: string = '';
  isAuthor: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private blogService: BlogService,
    private authService: AuthService
  ) { }
  
  ngOnInit() { 
    this.blogId = this.route.snapshot.paramMap.get('id') || '';
    if (this.blogId) {
      this.loadBlog();
    }
  }

  loadBlog() {
    this.isLoading = true;
    this.errorMessage = '';

    this.blogService.getBlogById(this.blogId).subscribe({
      next: (blog) => {
        this.blog = blog;
        this.checkIfAuthor();
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load blog';
        this.isLoading = false;
      }
    })
  }

  checkIfAuthor() {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser && this.blog) {
      this.isAuthor = currentUser.id === this.blog.author.id;
    }
  }

  deleteBlog() {
    if (confirm('Are you sure you want to delete this blog?')) {
      this.blogService.deleteBlog(this.blogId).subscribe({
        next: () => {
          this.router.navigate(['/blogs']);
        },
        error: (error) => {
          this.errorMessage = 'Failed to delete blog';
        }
      });
    }
  }
}
