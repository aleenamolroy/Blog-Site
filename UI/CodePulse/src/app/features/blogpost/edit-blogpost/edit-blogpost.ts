import { Component, effect, inject, input } from '@angular/core';
import { BlogpostService } from '../services/blogpost-service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MarkdownComponent } from 'ngx-markdown';
import { CategoryService } from '../../category/services/category-service';
import { UpdateBlogPostRequest } from '../models/blogpost.model';
import { ImageSelector } from '../../../shared/components/image-selector/image-selector';
import { ImageSelectorService } from '../../../shared/services/image-selector-service';

@Component({
  selector: 'app-edit-blogpost',
  imports: [ReactiveFormsModule, MarkdownComponent,ImageSelector],
  templateUrl: './edit-blogpost.html',
  styleUrl: './edit-blogpost.css',
})
export class EditBlogpost {
  id = input<string>();
  blogPostService = inject(BlogpostService)
  categoryService = inject(CategoryService)
  imageSelectorService=inject(ImageSelectorService)
  router = inject(Router)
  private blgPostRef = this.blogPostService.getBlogPostById(this.id);
  blogPostResponse = this.blgPostRef.value;

  private categoryRef = this.categoryService.getAllCategories();
  categoriesResponse = this.categoryRef.value;

  editBlogPostForm = new FormGroup({
    title: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10), Validators.maxLength(100)]
    }),
    shortDescription: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10), Validators.maxLength(500)]
    }),
    content: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10)]
    }),
    featuredUrl: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(200)]
    }),

    urlHandle: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(200)]
    }),
    publishedDate: new FormControl<string>(new Date().toISOString().split('T')[0], {
      nonNullable: true,
      validators: [Validators.required]
    }),
    author: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)]
    }),
    isVisible: new FormControl<boolean>(false, {
      nonNullable: true,
    }),
    categories: new FormControl<string[]>([])
  })
  effectRefForm = effect(() => {
    if (this.blogPostResponse()) {
      this.editBlogPostForm.patchValue({
        title: this.blogPostResponse()?.title,
        shortDescription: this.blogPostResponse()?.shortDescription,
        content: this.blogPostResponse()?.content,
        author: this.blogPostResponse()?.author,
        featuredUrl: this.blogPostResponse()?.featuredUrl,
        isVisible: this.blogPostResponse()?.isvisible,
        publishedDate: new Date(
          this.blogPostResponse()!.publisheDate!
        ).toISOString().split('T')[0],
        urlHandle: this.blogPostResponse()?.urlHandle,
        categories: this.blogPostResponse()?.categories.map(x => x.id),
      })
    }

  })

selectedImageEffectRef = effect(()=>{
  const selectedImageUrl = this.imageSelectorService.selectedImage()
  if(selectedImageUrl){
    this.editBlogPostForm.patchValue({
      featuredUrl:selectedImageUrl,
    })
  }
})

  OnSubmit() {
    const id = this.id();

    // if (!id) {
    //   console.error('BlogPost id is missing');
    //   return;
    // }
    if (id && this.editBlogPostForm.valid) {
      const formValue = this.editBlogPostForm.getRawValue();

      const updateBlogPostRequestDto: UpdateBlogPostRequest = {
        title: formValue.title,
        shortDescription: formValue.title,
        content: formValue.content,
        author: formValue.author,
        featuredUrl: formValue.featuredUrl,
        isVisible: formValue.isVisible,
        publisheDate: new Date(formValue.publishedDate),
        urlHandle: formValue.urlHandle,
        categories: formValue.categories ?? [],
      };
      this.blogPostService.editBlogPost(id, updateBlogPostRequestDto)
      .subscribe({
        next:(response)=>{
          this.router.navigate(['admin/blogposts'])
        },
        error:()=>{
          console.log("Something went wrong!");
          
        }
      });
    }
  }
  onDelete(){
    const id=this.id()
    if(id){
      this.blogPostService.deleteBlogPost(id)
      .subscribe({
        next: (response)=>{
          this.router.navigate(['/admin/blogposts'])
        },
        error:()=>{
          console.log('Something went wrong!');
        }
      })
    }
  }
  openImageSelector(){
    this.imageSelectorService.displayImageSelector();
  }
}
