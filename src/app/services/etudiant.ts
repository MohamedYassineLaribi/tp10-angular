import { Injectable } from '@angular/core';
import { Etudiant } from '../model/etudiant.model';
import { Departement } from '../model/departement';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EtudiantService {
  etudiants: Etudiant[];
  etudiant!: Etudiant;
  departements: Departement[];

  constructor() {
    this.departements = [
      { idDep: 1, nomDep: "TI" },
      { idDep: 2, nomDep: "GE" },
      { idDep: 3, nomDep: "GM" },
      { idDep: 4, nomDep: "GC" },
      { idDep: 5, nomDep: "SEG" }
    ];

    this.etudiants = [
      { idEtudiant: 1, nomEtudiant: "Doe", prenomEtudiant: "John", classe: "DSI23", dateNaissance: new Date("2000-05-15"), departement: this.departements[0], email: "john.doe@univ.com" },
      { idEtudiant: 2, nomEtudiant: "Smith", prenomEtudiant: "Jane", classe: "DSI31", dateNaissance: new Date("1999-08-22"), departement: this.departements[1], email: "jane.smith@univ.com" },
      { idEtudiant: 3, nomEtudiant: "Brown", prenomEtudiant: "Charlie", classe: "DSI21", dateNaissance: new Date("2001-11-30"), departement: this.departements[2], email: "charlie.brown@univ.com" },
      { idEtudiant: 4, nomEtudiant: "Johnson", prenomEtudiant: "Emily", classe: "DSI23", dateNaissance: new Date("2000-02-10"), departement: this.departements[3], email: "emily.johnson@univ.com" },
      { idEtudiant: 5, nomEtudiant: "Davis", prenomEtudiant: "Michael", classe: "DSI31", dateNaissance: new Date("1998-07-05"), departement: this.departements[4], email: "michael.davis@univ.com" }
    ];
  }

  listeEtudiants(): Etudiant[] {
    return this.etudiants;
  }

  ajouterEtudiant(etud: Etudiant) {
    this.etudiants.push(etud);
  }

  supprimerEtudiant(etud: Etudiant) {
    const index = this.etudiants.indexOf(etud, 0);
    if (index > -1) {
      this.etudiants.splice(index, 1);
    }
  }

  consulterEtudiant(id: number): Etudiant {
    this.etudiant = this.etudiants.find(e => e.idEtudiant == id)!;
    return this.etudiant;
  }

  trierEtudiants() {
    this.etudiants = this.etudiants.sort((n1, n2) => {
      if (n1.idEtudiant! > n2.idEtudiant!) {
        return 1;
      }
      if (n1.idEtudiant! < n2.idEtudiant!) {
        return -1;
      }
      return 0;
    });
  }

  // ✅ méthode corrigée : mise à jour sans duplication
  updateEtudiant(etud: Etudiant) {
    const index = this.etudiants.findIndex(e => e.idEtudiant === etud.idEtudiant);
    if (index !== -1) {
      this.etudiants[index] = etud; // mise à jour sur place
      this.trierEtudiants(); // optionnel pour garder le tri
    }
  }

  listeDepartements(): Departement[] {
    return this.departements;
  }

  consulterDepartements(id: number): Departement {
    return this.listeDepartements().find(c => c.idDep == id)!;
  }

  rechercherParDepartement(idDep: number): Etudiant[] {
    return this.etudiants.filter(etud => etud.departement?.idDep == idDep);
  }
  aajouterDepartement(dep: Departement): Observable<Departement> {
    this.departements.push(dep);
    return of(dep);
  }

}
