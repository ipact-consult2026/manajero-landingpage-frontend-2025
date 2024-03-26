import { Component, OnInit } from '@angular/core';
import {Country} from 'country-state-city';
import {TranslationService} from '../services/TranslationService/translation.service';
import { Contact } from '../models/Contact';
import { ActivatedRoute } from '@angular/router';
import { ContactService } from '../services/ContactService/contact.service';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
 contact: Contact;

countries = [];
  constructor(
    public translationService : TranslationService,
    public route: ActivatedRoute,
    public contactService: ContactService) {
  }

  ngOnInit(): void {
    this.countries.push(Country.getCountryByCode('GB'))
    this.countries.push(Country.getCountryByCode('FR'))
    this.countries.push(Country.getCountryByCode('ES'))
    this.countries.push(Country.getCountryByCode('PT'))
    this.countries.push(Country.getCountryByCode('SA'))
    this.getContact();

  }
  switchLang(lang: string) {
    this.translationService.switchLang(lang);
  }
  getFlagByCountry(countryCode: string) {
    const country = this.countries.filter(c => c.isoCode === countryCode).pop();
    return country.flag;
  }
  getContact(): void {
    const id = '612d7667e6df9f001f64735e';
    this.contactService.getContactById(id)
      .subscribe(contact => {
        if (contact) {
          this.contact = contact;
          console.log('Contact:', contact); // Ajouter ce console.log pour vérifier les données du contact
        } else {
          console.log('coords not found')

        }
      });
  }

 // Méthode pour convertir les données binaires en une URL valide
getImageUrlFromBinaryData(binaryData: string): string {
  if (!binaryData) {
    console.log('Binary data is empty');
    return '';
  }

  // Convertir les données binaires en une URL avec le préfixe approprié
  const imageUrl = 'data:image/jpeg;base64,' + binaryData;
  return imageUrl;
}
  scrollToJoinForm() {
    const element = document.getElementById('join-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

}
