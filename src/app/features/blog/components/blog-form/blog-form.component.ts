import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BlogService } from '../../services/blog.service';

@Component({
  selector: 'app-blog-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './blog-form.component.html',
  styleUrl: './blog-form.component.css'
})
export class BlogFormComponent implements OnInit {

  blogForm: FormGroup;
  blogId: string | null = null;
  isEditMode: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';


  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private blogService: BlogService
  ) {
    this.blogForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
      content: ['', [Validators.required, Validators.minLength(10)]],
      published: [true]
    });
  }

  ngOnInit() {
    this.blogId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.blogId;

    if (this.isEditMode && this.blogId) {
      this.loadBlog();
    }
  }

  loadBlog() { 
    if (!this.blogId) return;

    this.isLoading = true;
    this.blogService.getBlogById(this.blogId).subscribe({
      next: (blog) => {
        this.blogForm.patchValue({
          title: blog.title,
          content: blog.content,
          published: blog.published
        })
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load blog';
        this.isLoading = false;
      }
    });
  }

  onSubmit() {
    if (this.blogForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const blogData = this.blogForm.value;

      if (this.isEditMode && this.blogId) {
        this.blogService.updateBlog(this.blogId, blogData).subscribe({
          next: () => {
            this.router.navigate(['/blogs', this.blogId]);
          },
          error: (error) => {
            this.errorMessage = error.error?.message || 'Failed to update blog';
            this.isLoading = false;
          }
        })
      } else {
        this.blogService.createBlog(blogData).subscribe({
          next: (blog) => {
            this.router.navigate(['/blogs', blog.id]);
          },
          error: (error) => {
            this.errorMessage = error.error?.message || 'Failed to create blog';
            this.isLoading = false;
          }
        });
      }
    }
  }

}
