import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router'; 
import { Roles } from '../../models/roles';
import { FormGroup, FormControl, FormsModule, ReactiveFormsModule, Validators, ValidatorFn, AbstractControl } from '@angular/forms'; 
import { CommonModule } from '@angular/common';
import { registerRequest } from '../../models/registerRequest';
import { AuthService } from '../../services/auth.service';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [HeaderComponent, FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'] 
})
export class RegisterComponent implements OnInit {

  roles: Roles[] = [];
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private router: Router
  ) {}

  static passwordsMatchValidator: ValidatorFn = (control: AbstractControl) => {
  const group = control as FormGroup;
  const password = group.get('password')?.value;
  const confirmPassword = group.get('confirmPassword')?.value;
  return password === confirmPassword ? null : { passwordMismatch: true };
  };

  registerForm: FormGroup = new FormGroup({
    lastname: new FormControl('', Validators.required),
    firstname: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    telephone: new FormControl('', [Validators.required, Validators.pattern('^\\+?[0-9 ]{7,15}$')]),
    localisation: new FormControl('', Validators.required),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', [Validators.required, Validators.minLength(6)]),
    roles: new FormControl<string[]>([])

  }, { validators: RegisterComponent.passwordsMatchValidator });

  

  onRoleChange(event: any) {
  const selectedRoles = this.registerForm.get('roles')?.value as string[];

  if (event.target.checked) {
    selectedRoles.push(event.target.value);
  } else {
    const index = selectedRoles.indexOf(event.target.value);
    if (index > -1) {
      selectedRoles.splice(index, 1);
    }
  }

  this.registerForm.get('roles')?.setValue(selectedRoles);
}

  request: registerRequest = new registerRequest();

  registerUser() {
    const formValues = this.registerForm.value;

    if (this.registerForm.invalid) {
      this.errorMessage = 'Veuillez remplir tous les champs.';
      return;
    }

    this.request.lastname = formValues.lastname;
    this.request.firstname = formValues.firstname;
    this.request.email = formValues.email;
    this.request.telephone = formValues.telephone;
    this.request.localisation = formValues.localisation;
    this.request.password = formValues.password;
    this.request.confirmPassword = formValues.confirmPassword;
    this.request.roles = formValues.roles;

    this.authService.register(this.request).subscribe({
      next: (res) => {
        const message = res.message || 'Utilisateur enregistré avec succès.';
        this.router.navigate(['/management'], { state: { successMessage: message } }); 
      },
      error: (error) => {
        this.errorMessage = error.error?.error || 'Erreur lors de l\'enregistrement.';
      }
    });
  }

  ngOnInit(): void {
    this.userService.getUserRoles().subscribe({
      next: (roles) => {
        this.roles = roles;
      },
      error: (err) => {
        console.error('Erreur chargement des rôles:', err);
      }
    });
  }
}
