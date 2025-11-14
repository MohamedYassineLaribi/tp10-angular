import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Etudiant } from '../model/etudiant.model';
import { EtudiantService } from '../services/etudiant';
import { Departement } from '../model/departement';

@Component({
  selector: 'app-add-etudiants',
  templateUrl: './add-etudiants.html',
  styleUrls: ['./add-etudiants.css'],
  standalone: true,
  imports: [
    CommonModule,       // pour *ngIf, *ngFor
    ReactiveFormsModule // pour formGroup, formControlName, ngValue
  ]
})
export class AddEtudiants implements OnInit {
  etudiantForm!: FormGroup;
  departements: Departement[] = [];

  constructor(
    private fb: FormBuilder,
    private etudiantService: EtudiantService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.departements = this.etudiantService.listeDepartements();
    this.etudiantForm = this.fb.group({
      idEtudiant: [''],
      nomEtudiant: ['', [Validators.required, Validators.minLength(3)]],
      prenomEtudiant: ['', [Validators.required, Validators.minLength(3)]],
      classe: ['', Validators.required],
      dateNaissance: ['', Validators.required],
      departement: [null, Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  get f() { return this.etudiantForm.controls; }

  addEtudiant() {
    if (this.etudiantForm.invalid) {
      this.etudiantForm.markAllAsTouched();
      return;
    }

    const etudiant: Etudiant = this.etudiantForm.value;

    if (!etudiant.idEtudiant) {
      const list = this.etudiantService.listeEtudiants();
      const maxId = list.length ? Math.max(...list.map(e => e.idEtudiant || 0)) : 0;
      etudiant.idEtudiant = maxId + 1;
    }

    this.etudiantService.ajouterEtudiant(etudiant);
    this.router.navigate(['/etudiants']);
  }
}
