import { Component, effect, inject, input } from '@angular/core';
import { CategoryService } from '../services/category-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EditCategoryRequest } from '../models/category.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-category',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-category.html',
  styleUrl: './edit-category.css',
})
export class EditCategory {

  constructor() {
    effect(() => {
      if (this.categoryService.editCategoryStatus() === 'success') {
        this.categoryService.editCategoryStatus.set('idle')

        this.router.navigate(['/admin/Categories'])
      }
      if (this.categoryService.editCategoryStatus() === 'error') {
        console.error('Something went to wrong!');

      }
    })
  }

  id = input<string>();
  private categoryService = inject(CategoryService);
  private router = inject(Router)
  categoryResourceRef = this.categoryService.getCategoryById(this.id)
  categoryResponse = this.categoryResourceRef.value;

  editCategoryFormGroup = new FormGroup({
    name: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)]
    }),
    urlHandle: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(200)]
    }),
  });
  get nameFormControl() {
    return this.editCategoryFormGroup.controls.name;
  }
  get urlHandleFormcontrol() {
    return this.editCategoryFormGroup.controls.urlHandle;
  }
  effectRef = effect(() => {
    this.editCategoryFormGroup.controls.name.patchValue(this.categoryResponse()?.name ?? '');
    this.editCategoryFormGroup.controls.urlHandle.patchValue(this.categoryResponse()?.urlHandle ?? '')

  })
  onSubmit() {
    const id = this.id()

    if (!this.editCategoryFormGroup.valid || !id) {
      return
    }
    const formrawvalue = this.editCategoryFormGroup.getRawValue()
    const updateCategoryRequestDto: EditCategoryRequest = {
      name: formrawvalue.name,
      urlHandle: formrawvalue.urlHandle
    }
    this.categoryService.editCategory(id, updateCategoryRequestDto)
  }
  deleteCategory(){
    const id= this.id()
    if(!id){
      return
    }

    this.categoryService.deleteCategoy(id)
    .subscribe({
      next:()=>{
        this.router.navigate(['/admin/Categories'])
      },
      error:()=>{
        console.error('Something wet wrong!');
        
      }
    });
  }
}
