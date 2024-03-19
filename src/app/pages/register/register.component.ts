import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import Stepper from 'bs-stepper';
import {AuthUser} from '../models/AuthUser';
import {RegisterService} from '../services/RegisterService/register.service';
import {ToastrService} from 'ngx-toastr';
import {ReCaptcha2Component} from 'ngx-captcha';
import {environment} from '../../../environments/environment';
import {VerificationCode} from '../models/VerificationCode';

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.scss'],
})
export class RegisterComponent implements OnInit {

  private stepper: Stepper;

  displayStyle = 'none';
  displayStyleEmailModal = 'none';
  displayStyleTermsModal = 'none';
  opacity = '0.8';
  token = '';
  _email = '';
  roles;
  matriculate = '';
  isValid = true;
  authUser: AuthUser = new AuthUser();
  formRegister: UntypedFormGroup;
  showPassword = false;
  showcfPassword = false;
  showValidationErrors = false;
  @ViewChild('captchaElem') captchaElem: ReCaptcha2Component;
  public captchaIsLoaded = false;
  public captchaReset = false;
  public captchaSucess = false;
  public captchaIsExpired = false;
  public captchaResponse? : string;
  public captchaTheme: 'light' | 'dark' = 'light';
  public captchaSize: 'compact' | 'normal' = 'normal';
  public captchaLang =  'en';
  public captchaType : 'image' | 'audio';
  recaptchaSecret: string = environment.captchaKey;
  @ViewChild('input0') input0: ElementRef;
  @ViewChild('input1') input1: ElementRef;
  @ViewChild('input2') input2: ElementRef;
  @ViewChild('input3') input3: ElementRef;
  @ViewChild('input4') input4: ElementRef;
  @ViewChild('input5') input5: ElementRef;
  @ViewChild('input6') input6: ElementRef;

  constructor(
      private formBuilder: UntypedFormBuilder,
      private router: Router,
      private route: ActivatedRoute,
      private us: RegisterService,
      private toastr: ToastrService
  ) {}

  get email() {
    return this.formRegister.get('email');
  }
  get password() {
    return this.formRegister.get('password');
  }
  get cfPassword() {
    return this.formRegister.get('cfPassword');
  }
  get answer1() {
    return this.formRegister.get('answer1');
  }
  get answer2() {
    return this.formRegister.get('answer2');
  }
  get answer3() {
    return this.formRegister.get('answer3');
  }
  get acceptTerms() {
    return this.formRegister.get('acceptTerms');
  }
  get recaptcha(){
    return this.formRegister.get('recaptcha');
  }
  openPopup() {
    this.displayStyle = 'block';
  }
  openEmailPopup(){
    this.displayStyleEmailModal = 'block';
  }
  openTermsPopup(){
    this.displayStyleTermsModal = 'block';
  }
  closeTermsPopup(){
    this.displayStyleTermsModal = 'none';
  }
  stepPasswordIsInvalid() : boolean{
    return this.password.invalid;
  }
  stepcfPasswordIsInvalid() : boolean{
    return this.cfPassword.invalid;
  }
  stepSecurityIsInvalid() : boolean{
    return this.answer1.invalid || this.answer2.invalid || this.answer3.invalid || this.acceptTerms.invalid || this.recaptcha.invalid
  }
  ngOnInit(): void {
    this.route.queryParamMap
    .subscribe((params) => {
      this.token = params.get('token');
      this._email = params.get('email');
      this.matriculate = params.get('mat');
      this.roles = params.get('role');
    }
  );
    this.callToken(this.token);

    this.stepper = new Stepper(document.querySelector('#stepper1'), {
      linear: false,
      animation: true,
    });

    this.formRegister = this.formBuilder.group(
        {
          email: new UntypedFormControl(this?._email, [Validators.required, Validators.email]),
          password: new UntypedFormControl('', [
              Validators.required,
              Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?\d)(?=.*?[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/)]),
          cfPassword: new UntypedFormControl('', [Validators.required]),
          answer1: new UntypedFormControl('', [Validators.required]),
          answer2: new UntypedFormControl('', [Validators.required]),
          answer3: new UntypedFormControl('', [Validators.required]),
          recaptcha: new UntypedFormControl('', [Validators.required]),
          acceptTerms: [false, Validators.requiredTrue]
        },
        {
      validator: this.ConfirmedValidator('password', 'cfPassword'),
        }
    )
  }

  callToken(token: string) {
    if(token == null){
      this.openEmailPopup();
      this.isValid = false
    }
    this.us.validateToken(token).subscribe(
        (res) => {
          if (!res) {
            console.log(res)
            this.openPopup();
            this.isValid = false;
          }
        },
        (err) => {
          // this.openPopup();
          // this.isValid = false;
        }
    );
  }

  callRegister() {
    this.authUser=  new AuthUser();
    const data = this.formRegister.value;
    this.authUser.password = data.password;
    this.authUser.email = data.email;
    this.authUser.answer1 = data.answer1;
    this.authUser.answer2 = data.answer2;
    this.authUser.answer3 = data.answer3;
    this.authUser.roles = this.roles=== null
        ? [{
          id : null,
          name : 'ROLE_ADMIN'
        }]
        : [this.roles];
    this.authUser.matriculate = this.matriculate;

    this.us.register(this.authUser).subscribe(
      (res) => {
        this.toastr.success('Your account has been created successfully!', 'Success');
        // link to admin web app
        window.location.href = 'http://localhost:4200/#/';
      },
      (err) => {
        if (err.status === 302) {
          this.toastr.warning('An account with this email address already exists', 'Account Registration Failed');
        } else {
          this.toastr.error('An error occurred while adding your account. Try again later ', 'Account Registration Failed');
        }
      }
    );
  }

  callEmailRefresh() {

    this.us.refreshToken(this._email).subscribe(
        (res: any) => {
          console.log(res.token)
          window.location.href = 'http://localhost:4201/#/register?email='+this._email+'&token='+res.token+'&mat='+this.matriculate;
          window.location.reload()
        },
        (err) => {
          this.toastr.error('Unable to regenerate Session', 'Service Unavailable');
        }
    );
  }

  ConfirmedValidator(controlName: string, matchingControlName: string) {
    return (formGroup: UntypedFormGroup) => {
      const control = formGroup.controls[controlName];
      const matchingControl = formGroup.controls[matchingControlName];
      if (
          matchingControl.errors &&
          !matchingControl.errors.confirmedValidator
      ) {
        return;
      }
      if (control.value !== matchingControl.value) {
        matchingControl.setErrors({ confirmedValidator: true });
      } else {
        matchingControl.setErrors(null);
      }
    };
  }
  handleCaptchaSuccess(result){
    this.captchaSucess = !!result;
    this.captchaResponse = this.captchaSucess ? result : null;
  }
  handleCaptchaReset(){
    this.captchaReset = true;
  }
  handleCaptchaExpire(){
    this.captchaIsExpired = true;
  }
  handleCaptchaLoad(){
    this.captchaIsLoaded = true;
  }
  onClick(){
    if(this.formRegister.valid){
      this.callRegister();
    }
  }
  goToRental() {
    this.router.navigate(['/joinus']);
  }
  toggleShowPassword(){
    this.showPassword = !this.showPassword;
  }
  toggleShowCfPassword(){
    this.showcfPassword = !this.showcfPassword;
  }



  onKeyup(event: KeyboardEvent, index: number) {
    const target = event.target as HTMLInputElement;
    let nextInput: HTMLInputElement | null = null;

    // Vérifier si l'utilisateur a entré un caractère et non en train d'appuyer sur 'Backspace'
    if (event.key !== 'Backspace' && target.value.length === 1) {
      nextInput = document.getElementById(`input${index + 1}`) as HTMLInputElement | null;

      target.readOnly = true; // Rendre le champ actuel en lecture seule

      // Passer au champ suivant s'il existe
      if (nextInput) {
        nextInput.readOnly = false; // Rendre le champ suivant modifiable
        nextInput.focus();
      }
    } else if (event.key === 'Backspace') {
      // Si 'Backspace' est pressé, passer au champ précédent si possible
      if (index > 0) {
        const prevInput = document.getElementById(`input${index - 1}`) as HTMLInputElement;
        prevInput.readOnly = false; // Rendre le champ précédent modifiable
        prevInput.focus();
      }
      target.readOnly = false; // Assurer que le champ actuel est modifiable si 'Backspace' est utilisé
    }
  }


  onInputClick(index: number) {
    for (let i = 0; i < index; i++) {
      const input = document.getElementById(`input${i}`) as HTMLInputElement;
      if (!input.value) {
        input.focus();
        break;
      }
    }
  }
  verifyCode() {
    const code = `${this.input0.nativeElement.value}${this.input1.nativeElement.value}${this.input2.nativeElement.value}${this.input3.nativeElement.value}${this.input4.nativeElement.value}${this.input5.nativeElement.value}`;
    const verificationCode: VerificationCode = {
      email: this._email,
      code };
    this.us.verifyCode(verificationCode).subscribe({
      next: () => {
        this.toastr.success('Verification successful!', 'Success');
        // Gérez ici la réussite de la vérification
      },
      error: (error) => {
        this.toastr.error('Verification failed: Incorrect code.', 'Error');
        // Réinitialisez les champs de saisie pour permettre une nouvelle tentative
        this.resetInputs();
      }
    });
  }

  resetInputs() {
    // Réinitialise les champs de saisie et les réactive pour une nouvelle saisie
    this.input0.nativeElement.value = '';
    this.input1.nativeElement.value = '';
    this.input2.nativeElement.value = '';
    this.input3.nativeElement.value = '';
    this.input4.nativeElement.value = '';
    this.input5.nativeElement.value = '';

    this.input0.nativeElement.disabled = false;
    this.input1.nativeElement.disabled = true;
    this.input2.nativeElement.disabled = true;
    this.input3.nativeElement.disabled = true;
    this.input4.nativeElement.disabled = true;
    this.input5.nativeElement.disabled = true;

    this.input0.nativeElement.focus(); // Met le focus sur le premier champ de saisie
  }
}
