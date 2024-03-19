import { Component, OnInit } from '@angular/core';
import {Country} from 'country-state-city';
import {TranslationService} from '../services/TranslationService/translation.service';
import { RegisterService } from '../services/RegisterService/register.service';
import { BehaviorSubject } from 'rxjs';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
countries = [];
//showJoinUsFormSubject: BehaviorSubject<boolean>;
  constructor(public translationService : TranslationService) {
   // this.showJoinUsFormSubject = this.RegisterService.showJoinUsFormSubject;
  }
  

  ngOnInit(): void {
    this.countries.push(Country.getCountryByCode('GB'))
    this.countries.push(Country.getCountryByCode('FR'))
    this.countries.push(Country.getCountryByCode('ES'))
    this.countries.push(Country.getCountryByCode('PT'))
    this.countries.push(Country.getCountryByCode('SA'))
  }
  switchLang(lang: string) {
    this.translationService.switchLang(lang);
  }
 // toggleJoinUsForm() {
 //   this.showJoinUsFormSubject.next(!this.showJoinUsFormSubject.value);
  //}
  getFlagByCountry1(countryCode: string) {
    const country = this.countries.filter(c => c.isoCode === countryCode).pop();
    return country.flag;
  }




  getFlagByCountry(countryCode: string): string {
    const flagMapping: { [key: string]: string } = {
      'en': 'en',
      'fr': 'fr',
      'es': 'es',
      'pt': 'pt',
      'ar': 'ar',
      'de': 'de'
        
    };
  

    return flagMapping[countryCode] || '';
}


}
