import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
<<<<<<< HEAD
  year: number;
 
=======
  year;
>>>>>>> 2024/sprint1/Security+Monitoring
  displayStyleTermsModal = 'none';

  constructor() { }

  ngOnInit(): void {
    this.year = new Date().getFullYear();
  }
<<<<<<< HEAD

  openTermsPopup() {
    this.displayStyleTermsModal = 'block';
  }

  closeTermsPopup() {
=======
  openTermsPopup(){
    this.displayStyleTermsModal = 'block';
  }
  closeTermsPopup(){
>>>>>>> 2024/sprint1/Security+Monitoring
    this.displayStyleTermsModal = 'none';
  }
}
