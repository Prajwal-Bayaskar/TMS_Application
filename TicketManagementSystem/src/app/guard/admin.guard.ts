// import { Injectable } from '@angular/core';
// import { CanActivate, Router } from '@angular/router';
// import { AuthService } from '../services/auth.service';

// @Injectable({
//   providedIn: 'root'
// })
// export class HROrAdminGuard implements CanActivate {

//   constructor(private authService: AuthService, private router: Router) {}

//   canActivate(): boolean {
    
    
//     const isLoggedIn = this.authService.isLoggedIn();
//     const userRole = this.authService.getUserRole(); // Getting the user role
//     const isAllowed = userRole === 'hr' || userRole === 'admin' || userRole === 'systemadmin';


//     if (isLoggedIn && isAllowed) {
//       return true;
//     }

//     // If user is not allowed, redirect to login page
//     this.router.navigate(['/login']);
//     return false;
//   }
// }
