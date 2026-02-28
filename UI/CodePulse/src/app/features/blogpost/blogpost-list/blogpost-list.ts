import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogpostService } from '../services/blogpost-service';

@Component({
  selector: 'app-blogpost-list',
  imports: [RouterLink],
  templateUrl: './blogpost-list.html',
  styleUrl: './blogpost-list.css',
})
export class BlogpostList {
  blogPostService= inject(BlogpostService)
  private getAllBlogPostRef= this.blogPostService.getAllBlogPosts()
  isLoading= this.getAllBlogPostRef.isLoading;
  isError = this.getAllBlogPostRef.error;
  value= this.getAllBlogPostRef.value;
  // statusCode=this.getAllBlogPostRef.statusCode
}
