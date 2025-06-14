import { Component, OnInit  } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { UserInfo } from '../../models/userInfo';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {

  userInfo: UserInfo | null = null;

  constructor(private userService: UserService, private authService: AuthService,private router: Router) {}

  ngOnInit(): void {
    this.userService.getUserInfo().subscribe({
      next: (userInfo) => {
        this.userInfo = userInfo;
      },
      error: (err) => {
        console.error('Erreur chargement utilisateur:', err);
      }
    });
  }

    logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
    }


}
