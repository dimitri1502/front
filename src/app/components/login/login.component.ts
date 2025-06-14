import { Component, inject, OnInit } from '@angular/core';
import {  FormControl, FormGroup, ReactiveFormsModule, FormsModule} from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router'; 
import { CommonModule } from '@angular/common';
import { loginRequest } from '../../models/loginRequest';



@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  constructor(private authService: AuthService) {}

  errorMessage: string = ''; 

  loginForm: FormGroup = new FormGroup({
    email: new FormControl(''),
    password: new FormControl('')
  });

  router = inject(Router);
  request: loginRequest = new loginRequest();

  login() {
    const formValues = this.loginForm.value;

    // Vérifie les champs
    if (formValues.email === '' || formValues.password === '') {
      this.errorMessage = 'Veuillez remplir tous les champs.';
      return;
    }

    this.request.email = formValues.email;
    this.request.password = formValues.password;

    this.authService.login(this.request).subscribe({
      next: (res) => {
        this.errorMessage = ''; // Clear les erreurs
        if (res.token) {
          this.authService.saveToken(res.token);
          if (res.firstLogin) {
            this.router.navigate(['/reset-password']);
          } else {
            switch (res.role) {
              case 'ADMIN':
                this.router.navigate(['/admin']);
                break;
              case 'RH':
                this.router.navigate(['/rh/dashboard']);
                break;
              case 'USER':
                this.router.navigate(['/user/home']);
                break;
              default:
                this.router.navigate(['/']);
                break;
            }
          }
        } else {
          this.errorMessage = 'Échec de connexion : token non reçu.';
        }
      },
      error: (err) => {
        console.error('Erreur durant la connexion :', err);
        this.errorMessage = 'Email ou mot de passe incorrect.';
      }
    });
  }
}

