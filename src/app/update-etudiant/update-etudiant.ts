import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Etudiant } from '../model/etudiant.model';
import { EtudiantService } from '../services/etudiant';
import { Departement } from '../model/departement';

@Component({
  standalone: true,
  selector: 'app-update-etudiant',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './update-etudiant.html',
  styles: ``
})
export class UpdateEtudiant implements OnInit {
  etudiantForm!: FormGroup;
  departements!: Departement[];
  etudiantId!: number;

  constructor(
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private etudiantService: EtudiantService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.etudiantId = this.activatedRoute.snapshot.params['id'];
    const currentEtudiant: Etudiant = this.etudiantService.consulterEtudiant(this.etudiantId);

    this.departements = this.etudiantService.listeDepartements();

    // Initialisation du formulaire avec les valeurs existantes
    this.etudiantForm = this.fb.group({
      idEtudiant: [currentEtudiant.idEtudiant], // non modifiable si besoin
      nomEtudiant: [currentEtudiant.nomEtudiant, [Validators.required, Validators.minLength(3)]],
      prenomEtudiant: [currentEtudiant.prenomEtudiant, [Validators.required, Validators.minLength(3)]],
      classe: [currentEtudiant.classe, Validators.required],
      dateNaissance: [currentEtudiant.dateNaissance, Validators.required],
      departement: [currentEtudiant.departement?.idDep || null, Validators.required],
      email: [currentEtudiant.email, [Validators.required, Validators.email]]
    });
  }

  // Getter pour accéder facilement aux contrôles dans le template
  get f() {
    return this.etudiantForm.controls;
  }

  updateEtudiant() {
    if (this.etudiantForm.invalid) {
      this.etudiantForm.markAllAsTouched();
      return;
    }

    const updatedEtudiant: Etudiant = this.etudiantForm.value;
    updatedEtudiant.departement = this.etudiantService.consulterDepartements( this.etudiantForm.value.departement);


    this.etudiantService.updateEtudiant(updatedEtudiant);

    // Retour à la liste
    this.router.navigate(['/etudiants']);
  }
}
