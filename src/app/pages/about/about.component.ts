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
    const id = "612d7667e6df9f001f64735e";
    this.contactService.getContactById(id)
      .subscribe(contact => {
        if (contact) {
          this.contact = contact;
         
        } else {
          console.log("coords not found")

        }
      });
  }}
