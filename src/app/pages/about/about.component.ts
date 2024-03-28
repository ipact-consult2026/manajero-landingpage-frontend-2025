import { Component, OnInit } from '@angular/core';
import { Contact } from '../models/Contact';
import { ActivatedRoute } from '@angular/router';
import { ContactService } from '../services/ContactService/contact.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {

  contact: Contact;
  constructor(
    public route: ActivatedRoute,
    public contactService: ContactService) {

    
  }
  ngOnInit(): void {
    this.getContact();
  }

  getContact(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.contactService.getContactByUserId(id)
        .subscribe(contact => {
          this.contact = contact;
          console.log("id is : "+id)
        });
    } else {
      console.log("No contact ID provided.");
    }
  }
}
