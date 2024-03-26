import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ContactService } from '../services/ContactService/contact.service';
import { Contact } from '../models/Contact';
import { FAQService } from '../services/faq/faq.service';
import { TermsAndConditionsService } from '../services/terms-and-conditions.service';
import { PrivacyPolicyService } from '../services/privacy-policy/privacy-policy.service';
import { DocumentationService } from '../services/documentation/documentation.service';
import { FAQ } from '../models/FAQ';
import { PrivacyPolicy } from '../models/PrivacyPolicy';
import { TermsAndConditions } from '../models/TermsAndConditionst';
import { Documentation } from '../models/Documentation';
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

  contact: Contact;
  faq: FAQ;
  privacypolicy: PrivacyPolicy;
  termsandcondtions: TermsAndConditions;
  documentation: Documentation;

  constructor(
    private route: ActivatedRoute,
    private contactService: ContactService,
    private faqService: FAQService,
   private termsAndConditionsService: TermsAndConditionsService,
    private privacyPolicyService: PrivacyPolicyService,
    private documentationService: DocumentationService,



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
    this. getFAQ()
    this.getDocumentation()
    this.getPrivacyPolicy()
    this.getTermsAndCondtions()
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
          console.log('coords not found');

        }
      });
  }


  getFAQ(): void {
    const id = '88f3c8d9d0eaff1f842b358b';
    this.faqService.getFAQById(id)
      .subscribe(faq => {
        if (faq) {
          this.faq = faq;
          console.log('this is faq'+faq)
         
        } else {
          console.log("data not found")

        }
      });
  }
  getTermsAndCondtions(): void {
    const id = "61f3c8d9d0eaff1f842b358b";
    this.termsAndConditionsService.getTermsAndConditionsById(id)
      .subscribe(termsandcondtions => {
        if (termsandcondtions) {
          this.termsandcondtions = termsandcondtions;
        
        } else {
          console.log("terms And Conditions data not found")

        }
      });
  }

  getPrivacyPolicy(): void {
    const id = "33f3c8d9d0eaff1f842b358b";
    this.privacyPolicyService.getPrivacyPolicyById(id)
      .subscribe(privacypolicy => {
        if (privacypolicy) {
          this.privacypolicy = privacypolicy;
        
        } else {
          console.log("privacy policy data not found")

        }
      });
  }
  getDocumentation(): void {
    const id = "87f3c8d9d0eaff1f842b358b";
    this.documentationService.getDocumentationById(id)
      .subscribe(documentation => {
        if (documentation) {
          this.documentation = documentation;
  
        } else {
          console.log("documentation data not found")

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

  openTermsPopup() {
    this.displayStyleTermsModal = 'block';
  }

  closeTermsPopup() {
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