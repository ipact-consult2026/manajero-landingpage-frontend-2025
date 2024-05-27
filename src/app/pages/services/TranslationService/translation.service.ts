import { Injectable } from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {

  constructor(private translate: TranslateService) {
    translate.setDefaultLang('en');
    translate.addLangs(['en', 'fr' , 'ar', 'es', 'pt']);
    translate.use('en');
  }
  getFlagByLanguage(lang: string): string {
    const flags = {
      'en': '🇬🇧',
      'fr': '🇫🇷',
      'es': '🇪🇸',
      'pt': '🇵🇹',
      'ar': '🇸🇦'
    };
    return flags[lang] || '';
  }
  getLanguageName(lang: string): string {
    const names = {
      'en': 'English',
      'fr': 'French',
      'es': 'Spanish',
      'pt': 'Portuguese',
      'ar': 'Arabic'
    };
    return names[lang] || '';
  }
  switchLang(lang: string): void {
    this.translationService.switchLang(lang);
  }
  //switchLang(lang: string) {
  //  this.translate.use(lang);
  //}
  getLangs(){
    return this.translate.getLangs();
  }
  getCurrentLang(){
    return this.translate.currentLang;
  }
}
