import {Abonnement} from './Abonnement';
import {RentalRequest} from './RentalRequest';

export class Payment {
    id?: string; // Optionnel car généré par la base de données
    amount: string;
    currency: string;
    paymentMethodId?: string; // Optionnel, car certaines offres n'ont peut-être pas cette propriété
    owner: string;
    status: string;
    abonnement: Abonnement;
    rentalRequest: RentalRequest;

}
