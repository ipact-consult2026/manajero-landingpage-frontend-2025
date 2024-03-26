import { Component, OnInit } from '@angular/core';
import { TranslationService } from '../services/TranslationService/translation.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  constructor(public translationService: TranslationService) { }

  ngOnInit(): void {
   }
   scrollToJoinForm() {
    const element = document.getElementById('join-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  switchLang(lang: string) {
    this.translationService.switchLang(lang);
  }

 

  getLanguageName(languageCode: string): string {
    switch (languageCode) {
      case 'en':
        return 'English';
      case 'fr':
        return 'French';
      case 'es':
        return 'Spanish';
      case 'pt':
        return 'Portuguese';
      case 'ar':
        return 'Arabic';
      case 'de':
        return 'German';
      default:
        return '';
    }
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
    console.log("flagMapping[countryCode]"+    flagMapping[countryCode])

    return flagMapping[countryCode] || '';
}

}