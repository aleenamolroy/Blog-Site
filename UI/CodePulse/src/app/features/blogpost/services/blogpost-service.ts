import { inject, Injectable, InputSignal, signal } from '@angular/core';
import { AddBlogPostRequest, BlogPost, UpdateBlogPostRequest } from '../models/blogpost.model';
import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BlogpostService {
  http = inject(HttpClient)
  apiBaseurl = environment.apiBaseUrl
  createBlogPost(data: AddBlogPostRequest): Observable<BlogPost> {
    return this.http.post<BlogPost>(`${this.apiBaseurl}/api/blogpost`, data);
  }
  getAllBlogPosts(): HttpResourceRef<BlogPost[] | undefined> {
    return httpResource<BlogPost[]>(() => `${this.apiBaseurl}/api/blogpost`);
  }
  getBlogPostById(id: InputSignal<string | undefined>): HttpResourceRef<BlogPost | undefined> {
    return httpResource<BlogPost>(() => `${this.apiBaseurl}/api/blogpost/${id()}`);
  }

  getBlogPostUrlHandle(urlHandle: InputSignal<string | undefined>): HttpResourceRef<BlogPost | undefined> {
    return httpResource<BlogPost>(() => `${this.apiBaseurl}/api/blogpost/${urlHandle()}`);
  }

  editBlogPost(id: string, UpdateBlogPostDto: UpdateBlogPostRequest): Observable<BlogPost> {
    return this.http.put<BlogPost>(`${this.apiBaseurl}/api/BlogPost/${id}`, UpdateBlogPostDto);
  }
  deleteBlogPost(id: string): Observable<BlogPost> {
    return this.http.delete<BlogPost>(`${this.apiBaseurl}/api/blogpost/${id}`);
  }
}
