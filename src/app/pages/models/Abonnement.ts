export class Abonnement {
    id?: string; // Optionnel car généré par la base de données
    nomPlan: string;
    prix: string;
    offreSpeciale?: string; // Optionnel, car certaines offres n'ont peut-être pas cette propriété
    inclusions: string[];
    exclusions: string[];
}