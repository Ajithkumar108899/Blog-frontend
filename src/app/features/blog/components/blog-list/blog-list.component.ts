import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Blog } from '../../../../core/models/blog.model';
import { BlogService } from '../../services/blog.service';
import { BlogCardComponent } from '../blog-card/blog-card.component';
import { ErrorMessageComponent } from '../../../../shared/components/error-message/error-message.component';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, RouterModule, BlogCardComponent, ErrorMessageComponent, LoadingSpinnerComponent],
  templateUrl: './blog-list.component.html',
  styleUrl: './blog-list.component.css'
})
export class BlogListComponent implements OnInit {
  blogs: Blog[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private blogService: BlogService) { }
  
  ngOnInit() {
    this.loadBlogs();
  }
  
  loadBlogs() {
    this.isLoading = true;
    this.errorMessage = '';

    this.blogService.getAllBlogs().subscribe({
      next: (blogs) => {
        this.blogs = blogs;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load blogs';
        this.isLoading = false;
      }
    });
  }

}
