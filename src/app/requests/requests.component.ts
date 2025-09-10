import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContractTagComponent } from '../common/contract-tag/contract-tag.component';
import { NameTagComponent } from '../common/name-tag/name-tag.component';
import { IconTagComponent } from '../common/icon-tag/icon-tag.component';
import { StatusTagComponent } from '../common/status-tag/status-tag.component';

interface Demande {
  projet: string;
  utilisateur: string;
  contrat: string;
}

@Component({
  selector: 'app-requests',
  standalone: true, 
  imports: [FormsModule, CommonModule, ContractTagComponent, NameTagComponent, IconTagComponent, StatusTagComponent],
  templateUrl: './requests.component.html'
})
export class RequestsComponent {
  demandes: Demande[] = [
    { projet: 'Projet A', utilisateur: 'Alice', contrat: 'Contrat 1' },
    { projet: 'Projet B', utilisateur: 'Bob', contrat: 'Contrat 2' },
  ];

  showModal = false;

  newDemande: Demande = {
    projet: '',
    utilisateur: '',
    contrat: '',
  };

  ouvrirPopup() {
    this.newDemande = { projet: '', utilisateur: '', contrat: '' };
    this.showModal = true;
  }

  fermerPopup() {
    this.showModal = false;
  }

  creerDemande() {
    if (
      this.newDemande.projet &&
      this.newDemande.utilisateur &&
      this.newDemande.contrat
    ) {
      this.demandes.push({ ...this.newDemande });
      this.fermerPopup();
    } else {
      alert('Merci de remplir tous les champs');
    }
  }
}
