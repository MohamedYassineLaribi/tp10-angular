import { Component, OnInit } from '@angular/core';
import { Etudiant } from '../model/etudiant.model';
import { CommonModule } from '@angular/common';
import * as etudiant from '../services/etudiant';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';
@Component({
  selector: 'app-etudiants',
  imports: [CommonModule,RouterLink],
  templateUrl: './etudiants.html',
  styleUrl: './etudiants.css'
})
export class Etudiants implements OnInit {
  etudiants : Etudiant[];
Etudiant!:Etudiant;
constructor(private etudiantService: etudiant.EtudiantService,public authService: AuthService ) {
this.etudiants = etudiantService.listeEtudiants();
}
  ngOnInit(): void {
  }
supprimerEtudiant(etud: Etudiant){
  console.log(etud);
  let conf = confirm("Etes-vous sûr ?");
  if (conf)
    this.etudiantService.supprimerEtudiant(etud);
}
 }



