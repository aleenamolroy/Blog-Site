import { ChangeDetectorRef, Component, effect, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BlogpostService } from '../services/blogpost-service';
import { AddBlogPostRequest } from '../models/blogpost.model';
import { Router } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';
import { CategoryService } from '../../category/services/category-service';
import { ImageSelector } from '../../../shared/components/image-selector/image-selector';
import { ImageSelectorService } from '../../../shared/services/image-selector-service';

@Component({
  selector: 'app-add-blogpost',
  imports: [ReactiveFormsModule, MarkdownComponent,ImageSelector],
  templateUrl: './add-blogpost.html',
  styleUrl: './add-blogpost.css',
})
export class AddBlogpost {
 
  blogPostService = inject(BlogpostService)
  categoryService=inject(CategoryService)
    imageSelectorService=inject(ImageSelectorService)
  
  router = inject(Router)
  private categoriesResourceRef = this.categoryService.getAllCategories()
  categoriesResponse = this.categoriesResourceRef.value;
  addBlogPostForm = new FormGroup({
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
  });
  selectedImageEffectRef = effect(()=>{
  const selectedImageUrl = this.imageSelectorService.selectedImage()
  if(selectedImageUrl){
    this.addBlogPostForm.patchValue({
      featuredUrl:selectedImageUrl,
    })
  }
})
  openImageSelector(){
    this.imageSelectorService.displayImageSelector();
  }
  OnSubmit() {
    const formRawValue = this.addBlogPostForm.getRawValue();
 console.log(formRawValue);
 
    const requestDto: AddBlogPostRequest = {
      title: formRawValue.title,
      shortDescription: formRawValue.shortDescription,
      content: formRawValue.content,
      author: formRawValue.author,
      featuredUrl: formRawValue.featuredUrl,
      isVisible: formRawValue.isVisible,
      urlHandle: formRawValue.urlHandle,
      publisheDate: new Date(formRawValue.publishedDate),
      categories:formRawValue.categories??[],
    }

    this.blogPostService.createBlogPost(requestDto)
      .subscribe({
        next: (response) => {
          console.log(response)

          //navigate to the collection to blogpost list
          this.router.navigate(['/admin/blogposts'])
        },
        error: () => {
          console.log('Something went wrong!')

        }
      })
  }

}
