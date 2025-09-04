import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../models';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ProductService } from '../services';

@Component({
  selector: 'app-product-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.css'],
})
export class ProductDashboardComponent implements OnInit {
  @ViewChild('addDialog') addDialog!: ElementRef<HTMLDialogElement>;

  products: Product[] = [];

  trackById = (_: number, p: Product) => p.id;
  constructor(
    private productService: ProductService,
    private formBuilder: FormBuilder
  ) {}

  productForm: FormGroup = this.formBuilder.group({
    name: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(1)]],
  });

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAll().subscribe({
      next: (list) => {
        this.products = list;
      },
    });
  }

  remove(id: number): void {
    this.productService.delete(id).subscribe({
      next: () => {
        this.loadProducts();
      },
    });
  }

  openAddModal(): void {
    this.resetFormValues();
    this.addDialog?.nativeElement.showModal();
  }
  onDialogClose(): void {}

  onSubmit(event: SubmitEvent): void {
    if (this.productForm.invalid) {
      event.preventDefault();
      this.productForm.markAllAsTouched();
    } else {
      console.log('producto agregado');
    }
  }

  resetFormValues(): void {
    const resetValues: any = {};
    Object.keys(this.productForm.controls).forEach((key) => {
      resetValues[key] = null;
    });
    this.productForm.reset(resetValues);
  }
}
