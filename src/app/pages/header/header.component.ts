import { Component, OnInit } from '@angular/core';
import {Country} from 'country-state-city';
import {TranslationService} from '../services/TranslationService/translation.service';
import { countryCodeEmoji, emojiCountryCode } from 'country-code-emoji';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
countries = [];
  constructor(public translationService : TranslationService) {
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
  getFlagByCountry(countryCode: string) {
    return countryCodeEmoji(countryCode);
  }
}
