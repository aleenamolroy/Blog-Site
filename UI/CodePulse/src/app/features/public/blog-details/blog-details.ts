import { Component, inject, input } from '@angular/core';
import { BlogpostService } from '../../blogpost/services/blogpost-service';
import { DatePipe } from '@angular/common';
import { MarkdownComponent } from 'ngx-markdown';

@Component({
  selector: 'app-blog-details',
  imports: [DatePipe,MarkdownComponent],
  templateUrl: './blog-details.html',
  styleUrl: './blog-details.css',
})
export class BlogDetails {
  url = input<string | undefined>();
  blogPostService = inject(BlogpostService)


  // Fetch the blog details using URL.

blogDetailsRef = this.blogPostService.getBlogPostUrlHandle(this.url);
isLoading = this.blogDetailsRef.isLoading;
blogDetailsResponse=this.blogDetailsRef.value

}
