import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { UserWithRoles } from '../../models/userWithRoles';
import { UserUpdateRequest } from '../../models/UserUpdateRequest';
import { FormGroup, Validators, ValidatorFn, AbstractControl, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { HeaderComponent } from '../header/header.component';
import { Roles } from '../../models/roles';

@Component({
  selector: 'app-infos-user',
  imports: [CommonModule, HeaderComponent, ReactiveFormsModule],
  templateUrl: './infos-user.component.html',
  styleUrl: './infos-user.component.scss'
})
export class InfosUserComponent implements OnInit {

  roles: Roles[] = [];
  user: UserWithRoles | null = null;
  successMsg = '';
  errorMsg = '';
  showModal = false;
  showPasswordModal = false;
  updateUserForm!: FormGroup;
  resetPasswordForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  static passwordsMatchValidator: ValidatorFn = (control: AbstractControl) => {
    const group = control as FormGroup;
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  };

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.userService.getUserDetails(id).subscribe({
        next: (user) => {
          this.user = user;
          // Initialiser le formulaire de modification
          this.updateUserForm = this.fb.group({
            lastname: [user.lastname, Validators.required],
            firstname: [user.firstname, Validators.required],
            email: [user.email, [Validators.required, Validators.email]],
            telephone: [user.telephone, [Validators.required, Validators.pattern('^\\+?[0-9 ]{7,15}$')]],
            localisation: [user.localisation, Validators.required],
            roles: [user.roles?.map(r => r.name) || []]
          });
        },
        error: (err) => console.error('Erreur chargement utilisateur:', err)
      });
    }

    // Initialiser le formulaire de réinitialisation du mot de passe
    this.resetPasswordForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: InfosUserComponent.passwordsMatchValidator });

    // Charger les rôles
    this.userService.getUserRoles().subscribe({
      next: (roles) => {
        this.roles = roles;
      },
      error: (err) => {
        console.error('Erreur chargement des rôles:', err);
      }
    });
  }

  onEditUser(): void {
    this.showModal = true;
    this.successMsg = '';
    this.errorMsg = '';
  }

  closeModal(): void {
    this.showModal = false;
    this.successMsg = '';
    this.errorMsg = '';
  }

  onResetPassword(): void {
    this.resetPasswordForm.reset();
    this.showPasswordModal = true;
    this.successMsg = '';
    this.errorMsg = '';
  }

  closePasswordModal(): void {
    this.showPasswordModal = false;
    this.successMsg = '';
    this.errorMsg = '';
  }

  submitPasswordReset(): void {
    if (this.resetPasswordForm.invalid || !this.user?.id) {
      this.errorMsg = 'Veuillez remplir correctement le formulaire.';
      return;
    }
    const newPassword = this.resetPasswordForm.get('password')?.value;
    this.userService.changeUserPassword(this.user.id, newPassword).subscribe({
      next: (res) => {
        this.successMsg = res.message || 'Mot de passe réinitialisé avec succès.';
        setTimeout(() => this.successMsg = '', 3000);
        this.errorMsg = '';
        setTimeout(() => this.errorMsg = '', 3000);
        this.showPasswordModal = false;
      },
      error: (err) => {
        this.errorMsg = err.error?.error || 'Erreur lors de la réinitialisation du mot de passe.';
      }
    });
  }

  updateUser(): void {
    if (!this.updateUserForm.valid || !this.user) {
      this.errorMsg = 'Veuillez remplir tous les champs correctement.';
      return;
    }
    const formValues = this.updateUserForm.value;
    const request: UserUpdateRequest = {
      lastname: formValues.lastname,
      firstname: formValues.firstname,
      email: formValues.email,
      telephone: formValues.telephone,
      localisation: formValues.localisation,
      roles: formValues.roles
    };
    this.userService.updateUser(this.user.id!, request).subscribe({
      next: (res) => {
        this.successMsg = 'Utilisateur mis à jour avec succès';
        setTimeout(() => this.successMsg = '', 2000);
        this.user = res;
        this.closeModal();
      },
      error: (err) => {
        this.errorMsg = err.error?.error || 'Erreur lors de la mise à jour.';
        setTimeout(() => this.errorMsg = '', 2000);
      }
    });
  }

  onRoleChange(event: any): void {
    const selectedRoles = this.updateUserForm.get('roles')?.value || [];
    const value = event.target.value;
    if (event.target.checked) {
      selectedRoles.push(value);
    } else {
      const index = selectedRoles.indexOf(value);
      if (index > -1) selectedRoles.splice(index, 1);
    }
    this.updateUserForm.get('roles')?.setValue(selectedRoles);
  }

  deleteUser(): void {
    if (!this.user?.id) return;
    this.userService.deleteUser(this.user.id).subscribe({
      next: () => {
        this.successMsg = 'Utilisateur supprimé avec succès';
        this.router.navigate(['/management']);
      },
      error: (err) => {
        this.errorMsg = err.error?.error || 'Erreur lors de la suppression.';
      }
    });
  }

  onDeleteUser(): void {
    this.deleteUser();
  }
}