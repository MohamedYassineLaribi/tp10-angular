import { Routes } from '@angular/router';
import { Etudiants } from './etudiants/etudiants';
import { AddEtudiants } from './add-etudiants/add-etudiants';
import { UpdateEtudiant } from './update-etudiant/update-etudiant';
import { RechercheParDepartement } from './recherche-par-departement/recherche-par-departement';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';
import { Login } from './login/login';
import { Forbidden } from './forbidden/forbidden';
import { etudiantGuard } from './etudiant-guard';
import { ListeDepartements } from './liste-departements/liste-departements';
export const routes: Routes = [
    {path : "etudiants", component: Etudiants},
    {path :"add-etudiants", component : AddEtudiants,canActivate: [etudiantGuard]},
    {path : "updateEtudiant/:id", component : UpdateEtudiant},
    {path: "rechercheParDepartement", component : RechercheParDepartement},
    {path: "rechercheParNom", component : RechercheParNom},
    {path: 'login', component: Login},
    {path: 'app-forbidden', component: Forbidden},
    {path: "listeDepartements", component : ListeDepartements},
    {path : "", redirectTo: "etudiants", pathMatch: "full"}
    
];