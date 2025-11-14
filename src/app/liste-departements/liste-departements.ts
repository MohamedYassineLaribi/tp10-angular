import { Component, OnInit } from '@angular/core';
import { Departement } from '../model/departement';
import { EtudiantService } from '../services/etudiant';
import { UpdateDepartement } from '../update-departement/update-departement';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-liste-departements',
  standalone: true,
  imports: [UpdateDepartement, CommonModule],
  templateUrl: './liste-departements.html'
})
export class ListeDepartements implements OnInit {

  departements!: Departement[];

  // Département sélectionné pour l'édition
  updatedDep: Departement = { idDep: 0, nomDep: '' };

  // 🔥 Attribut pour savoir si on est en mode ajout ou modification
  ajout: boolean = true;

  constructor(private etudiantService: EtudiantService) {}

  ngOnInit(): void {
    this.chargerDepartements();
  }

  chargerDepartements(): void {
    this.departements = this.etudiantService.listeDepartements();
  }

  // 🔥 Passe l'application en mode MODIFICATION
  updateDep(dep: Departement) {
    this.updatedDep = { ...dep };
    this.ajout = false;
  }

  // 🔥 Fonction appelée par le composant enfant
  departementUpdated(dep: Departement) {

    if (this.ajout) {
      // ------- MODE AJOUT : AUTO-INCRÉMENT -------
      dep.idDep = this.departements.length > 0
        ? Math.max(...this.departements.map(d => d.idDep)) + 1
        : 1;

      this.departements.push(dep);

    } else {
      // ------- MODE MODIFICATION -------
      const index = this.departements.findIndex(d => d.idDep === dep.idDep);
      if (index !== -1) {
        this.departements[index] = dep;
      }
    }

    // ------- RESET FORM + RETOUR EN MODE AJOUT -------
    this.ajout = true;
    this.updatedDep = { idDep: 0, nomDep: '' };
  }
}
