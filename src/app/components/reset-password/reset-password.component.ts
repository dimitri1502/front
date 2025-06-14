import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ResetPasswordService } from '../../services/reset-password.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ResetPasswordRequest } from '../../models/ResetPasswordRequest';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent {
  resetForm: FormGroup;
  successMsg = '';
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private resetPasswordService: ResetPasswordService,
    private router: Router
  ) {
    this.resetForm = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordsMatchValidator });
  }

  // Validation personnalisée : les deux champs doivent correspondre
  private passwordsMatchValidator(group: FormGroup) {
    const newPassword = group.get('newPassword')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return newPassword === confirmPassword ? null : { passwordMismatch: true };
  }

  onSubmit() {
    this.successMsg = '';
    this.errorMsg = '';

    if (this.resetForm.invalid) {
      this.errorMsg = 'Veuillez corriger les erreurs du formulaire.';
      return;
    }

    const { newPassword, confirmPassword } = this.resetForm.value as ResetPasswordRequest;

    this.resetPasswordService.resetPassword({ newPassword, confirmPassword }).subscribe({
      next: () => {
        this.successMsg = 'Mot de passe mis à jour. Redirection...';
        localStorage.removeItem('token');
        setTimeout(() => this.router.navigate(['/']), 2000);
      },
      error: (error) => {
        this.errorMsg = error.error || 'Erreur lors de la réinitialisation.';
      }
    });
  }
}