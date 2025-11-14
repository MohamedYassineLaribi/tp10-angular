import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Etudiant } from '../model/etudiant.model';
import { EtudiantService } from '../services/etudiant';
import { SearchFilterPipe } from "../search-filter-pipe";

@Component({
  selector: 'app-recherche-par-nom',
  imports: [CommonModule, FormsModule, SearchFilterPipe],
  templateUrl: './recherche-par-nom.html',
  styles: ``,
  standalone: true
})
export class RechercheParNom implements OnInit  {
  allEtudiants: Etudiant[] = [];
  searchTerm: string = "";

  constructor(private etudiantService: EtudiantService) {}

  ngOnInit(): void {
    this.allEtudiants = this.etudiantService.listeEtudiants();
  }
}
