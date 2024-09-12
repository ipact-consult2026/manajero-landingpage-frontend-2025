import {Component, OnInit} from '@angular/core';
import {Abonnement} from '../../models/Abonnement';
import {AbonnementService} from '../../services/AbonnementService/abonnement.service';

@Component({
  selector: 'app-plans',
  templateUrl: './plans.component.html',
  styleUrls: ['./plans.component.scss']
})
export class PlansComponent implements OnInit{

  abonnements: Abonnement[] = [];  // Stockage des abonnements récupérés
  isLoading = true;

  constructor(private abonnementService: AbonnementService) { }

  ngOnInit(): void {
    // Récupération des abonnements depuis le backend
    this.abonnementService.getAbonnements().subscribe({
      next: (data: Abonnement[]) => {
        this.abonnements = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors de la récupération des abonnements:', error);
        this.isLoading = false;
      }
    });
  }
}
