import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Blog, BlogCreateRequest, BlogUpdateRequest } from '../../../core/models/blog.model';

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class BlogService {

  private apiUrl = `${environment.apiUrl}/blogs`

  constructor(private http: HttpClient) { }

  getAllBlogs(): Observable<Blog[]> {
    return this.http.get<ApiResponse<Blog[]>>(this.apiUrl).pipe(
      map(response => response.success ? response.data : [])
    );
  }

  getBlogById(id: string): Observable<Blog> {
    return this.http.get<ApiResponse<Blog>>(`${this.apiUrl}/${id}`).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.message);
        }
        return response.data;
      })
    );
  }

  createBlog(blogData: BlogCreateRequest): Observable<Blog> {
    return this.http.post<ApiResponse<Blog>>(this.apiUrl, blogData).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.message);
        }
        return response.data;
      })
    );
  }

  updateBlog(id: string, blogData: BlogUpdateRequest): Observable<Blog> {
    return this.http.put<ApiResponse<Blog>>(`${this.apiUrl}/${id}`, blogData).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.message);
        }
        return response.data;
      })
    );
  }

  deleteBlog(id: string): Observable<any> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}`).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.message);
        }
        return response.data || { success: true };
      })
    );
  }

  getMyBlogs(): Observable<Blog[]> {
    return this.http.get<ApiResponse<Blog[]>>(`${this.apiUrl}/my/posts`).pipe(
      map(response => response.success ? response.data : [])
    );
  }

  getMyService(): Observable<Blog[]> {
    return this.http.get<ApiResponse<Blog[]>>(`${this.apiUrl}/my/posts`).pipe(
      map(response => response.success ? response.data : [])
    );
  }

  softDeleteBlog(id: String): Observable<string> { 
    return this.http.delete<ApiResponse<string>>(`${this.apiUrl}/${id}/soft-delete`).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.message);
        }
        return response.data;
      })
    );
  }

  
}
