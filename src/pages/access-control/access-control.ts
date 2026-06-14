import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-access-control',
  imports: [CommonModule, ReactiveFormsModule, MatListModule, MatFormFieldModule, MatDividerModule, MatButtonModule, MatSelectModule, MatTableModule, MatIconModule, MatSelectModule, MatInputModule],
  templateUrl: './access-control.html',
  styleUrl: './access-control.scss',
})
export class AccessControl implements OnInit {
  acessControls = [{
    category: 'NRI',
    subCategoryName: 'Address Update',
    fieldName: 'Address',
    masking: 'XXX XXXX XXXX',
    accessType: 'Corporate'
  },
  {
    category: 'NRI',
    subCategoryName: 'Address Update',
    fieldName: 'Aadhar Number',
    masking: 'XXX XXXX XXXX',
    accessType: 'Corporate'
  }]

  accessSearchForm: FormGroup;
  constructor(private fb: FormBuilder) {
  }
  ngOnInit(): void {
    this.createForm();
  }

  createForm() {
    this.accessSearchForm = this.fb.group({
      role: ['', [Validators.required]],
      accessControlType: ['', [Validators.required]],
      caseCategory: [''],
      caseSubCategory: ['']
    })
  }
}
