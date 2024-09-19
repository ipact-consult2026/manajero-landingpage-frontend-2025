import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {       FormsModule, ReactiveFormsModule
} from '@angular/forms';
import { RouterModule } from '@angular/router';

import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { ProgressbarModule } from 'ngx-bootstrap/progressbar';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { TabsModule } from 'ngx-bootstrap/tabs';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { AlertModule } from 'ngx-bootstrap/alert';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { CarouselModule } from 'ngx-bootstrap/carousel';
import { ModalModule } from 'ngx-bootstrap/modal';
import { JwBootstrapSwitchNg2Module } from 'jw-bootstrap-switch-ng2';
import { PopoverModule } from 'ngx-bootstrap/popover';

import { JoinUsComponent } from './joinus/join-us.component';
import {HttpClient, HttpClientModule} from '@angular/common/http';
import {  ToastNoAnimationModule } from 'ngx-toastr';
import { RegisterComponent } from './register/register.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { HomeComponent } from './home/home.component';
import { HeaderComponent } from './header/header.component';
import { HeroComponent } from './hero/hero.component';
import { AboutComponent } from './about/about.component';
import { OurServicesComponent } from './our-services/our-services.component';
import { SdgComponent } from './sdg/sdg.component';
import { ContactComponent } from './contact/contact.component';
import { FooterComponent } from './footer/footer.component';
import { NgxCaptchaModule } from 'ngx-captcha';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {NgxIntlTelInputModule} from 'ngx-intl-tel-input';
import {TranslateLoader, TranslateModule} from '@ngx-translate/core';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import { PlansComponent } from './plans/plans.component';
import { CartComponent } from './cart/cart/cart.component';
import { PaymentComponent } from './payment/payment.component';
import { PaymentHeroComponent } from './payment-hero/payment-hero.component';
// @ts-ignore
// import {PlansComponent} from './plans/plans/plans.component';
// import { DividerModule } from 'primeng/divider';
// import {PasswordModule} from 'primeng/password';
@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        ToastNoAnimationModule.forRoot(),
        FormsModule,
        ReactiveFormsModule,
        HttpClientModule,
        RouterModule,
        BsDropdownModule.forRoot(),
        ProgressbarModule.forRoot(),
        TooltipModule.forRoot(),
        PopoverModule.forRoot(),
        CollapseModule.forRoot(),
        JwBootstrapSwitchNg2Module,
        TabsModule.forRoot(),
        PaginationModule.forRoot(),
        AlertModule.forRoot(),
        BsDatepickerModule.forRoot(),
        CarouselModule.forRoot(),
        ModalModule.forRoot(),
        NgxCaptchaModule,
        BrowserAnimationsModule,
        NgxIntlTelInputModule,
        // ngx-translate and the loader module
        HttpClientModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: HttpLoaderFactory,
                deps: [HttpClient]
            }
        })
    ],
    declarations: [
        JoinUsComponent,
        RegisterComponent,

        PageNotFoundComponent,
        HomeComponent,
        HeaderComponent,
        HeroComponent,
        AboutComponent,
        OurServicesComponent,
        SdgComponent,
        ContactComponent,
        FooterComponent,
        PlansComponent,
        CartComponent,
        PaymentComponent,
        PaymentHeroComponent
    ],
  exports: [
    JoinUsComponent,
    HomeComponent,
  ],
  providers: []
})
export class PagesModule {}
export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
    return new TranslateHttpLoader(http);
}