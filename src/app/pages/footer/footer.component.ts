import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  year: number;
 
  displayStyleTermsModal = 'none';

  constructor() { }

  ngOnInit(): void {
    this.year = new Date().getFullYear();
  }

  openTermsPopup() {
    this.displayStyleTermsModal = 'block';
  }

  closeTermsPopup() {
    this.displayStyleTermsModal = 'none';
  }
}
