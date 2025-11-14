import { Component, OnInit } from '@angular/core';
import { Etudiant } from '../model/etudiant.model';
import { EtudiantService } from '../services/etudiant';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Departement } from '../model/departement';

@Component({
  selector: 'app-recherche-par-departement',
  imports: [RouterModule,CommonModule,FormsModule],
  templateUrl: './recherche-par-departement.html',
  styles: ``
})
export class RechercheParDepartement implements OnInit {
departements!:Departement[];
idDep: number=0;
onchange() {
console.log(this.idDep);
this.etudiants = this.etudiantService.rechercherParDepartement(this.idDep);
}
supprimerEtudiant(e: Etudiant) {
  this.etudiantService.supprimerEtudiant(e);
}
  etudiants!: Etudiant[];
  constructor(private etudiantService:EtudiantService) { }
  ngOnInit(): void {
    this.departements = this.etudiantService.listeDepartements();
    this.etudiants = this.etudiantService.listeEtudiants();
}

}
