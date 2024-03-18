import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ContactService } from '../services/ContactService/contact.service';
import { propertyContact } from '../models/propertyContact';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {

 
  contact: propertyContact;
  constructor(
    private route: ActivatedRoute,
    private contactService: ContactService,
  ) { }


  ngOnInit(): void {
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
  

 

}
}