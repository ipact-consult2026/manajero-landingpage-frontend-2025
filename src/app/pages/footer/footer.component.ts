import { Component, OnInit } from '@angular/core';
declare const L: any;

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  year: number;
  displayStyleTermsModal = 'none';
  title = 'location';

  constructor() { }

  ngOnInit(): void {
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

   
  }

  openTermsPopup() {
    this.displayStyleTermsModal = 'block';
  }

  closeTermsPopup() {
    this.displayStyleTermsModal = 'none';
  }
}
