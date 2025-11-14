import { Pipe, PipeTransform } from '@angular/core';
import { Etudiant } from './model/etudiant.model';

@Pipe({
  name: 'searchFilter',
  standalone: true
})
export class SearchFilterPipe implements PipeTransform {
  transform(etudiants: Etudiant[], searchTerm: string): Etudiant[] {
    if (!etudiants || !searchTerm) return [];
    return etudiants.filter(e =>
      e.nomEtudiant?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
}
