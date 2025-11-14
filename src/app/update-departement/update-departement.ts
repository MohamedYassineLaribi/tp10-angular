import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Departement } from '../model/departement';

@Component({
  selector: 'app-update-departement',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-departement.html'
})
export class UpdateDepartement implements OnInit {

  @Input() departement!: Departement;

  // 🔥 nouvel attribut demandé dans l’énoncé
  @Input() ajout!: boolean;

  @Output() departementUpdated = new EventEmitter<Departement>();

  ngOnInit(): void {
    console.log("Mode ajout ?", this.ajout);
  }

  saveDepartement() {
    this.departementUpdated.emit(this.departement);
  }
}
