import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ContactService } from '../services/ContactService/contact.service';
import { propertyContact } from '../models/propertyContact';
declare const L: any;


@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {

  

  year: number;
  title = 'location';

  displayStyleFAQModal = 'none';
  displayStylePrivacyPolicyModal = 'none';

  displayStyleTermsModal = 'none';
  displayStylePricingModal = 'none';
  displayStyleSupportModal = 'none';

  contact: propertyContact;
  constructor(
    private route: ActivatedRoute,
    private contactService: ContactService,
  ) { }


 /* ngOnInit(): void {
    this.year = new Date().getFullYear();

  //Add map 
  
    const fixedCoords = [36.84370269265105, 10.278647409498156];
    const mymap = L.map('map').setView(fixedCoords, 13);


    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
     // attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
     lang: 'en' // Specify the language here

  }).addTo(mymap);

    const marker = L.marker(fixedCoords).addTo(mymap);
   // marker.bindPopup('<b>Ipact</b>').openPopup();

////
   this.getContact();

   
  }

  getContact(): void {
    const id = "612d7667e6df9f001f64735e";
    this.contactService.getContactById(id)
      .subscribe(contact => {
        if (contact) {
          this.contact = contact;
        } else {
        }
      });
  }*/

  ngOnInit(): void {
    this.year = new Date().getFullYear();
    this.getContact();
  }

  getContact(): void {
    const id = "612d7667e6df9f001f64735e";
    this.contactService.getContactById(id)
      .subscribe(contact => {
        if (contact) {
          this.contact = contact;
          if (this.contact.adresseLatitude && this.contact.adresseLongitude) {
            const coords: [number, number] = [parseFloat(this.contact.adresseLatitude), parseFloat(this.contact.adresseLongitude)];
            this.initializeMap(coords);
          }
        } else {
          console.log("coords not found")

        }
      });
  }
  
  initializeMap(coords: [number, number]): void {
    const mymap = L.map('map').setView(coords, 13);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      lang: 'en'
    }).addTo(mymap);

    const marker = L.marker(coords).addTo(mymap);
  }
  openTermsPopup(){
    this.displayStyleTermsModal = 'block';
  }
  closeTermsPopup(){
    this.displayStyleTermsModal = 'none';
  }

  openFAQPopup() {

    this.displayStyleFAQModal = 'block';
    console.log(" this.displayStyleFAQModal"+ this.displayStyleFAQModal)
  }

  openPrivacyPolicyPopup() {
    this.displayStylePrivacyPolicyModal = 'block';
  }

  

  openPricingPopup() {
    this.displayStylePricingModal = 'block';
  }

  openSupportPopup() {
    this.displayStyleSupportModal = 'block';
  }



  closeFAQPopup() {
    this.displayStyleFAQModal = 'none';
  }

  closePrivacyPolicyPopup() {
    this.displayStylePrivacyPolicyModal = 'none';
  }



  closePricingPopup() {
    this.displayStylePricingModal = 'none';
  }

  closeSupportPopup() {
    this.displayStyleSupportModal = 'none';
  }
}
