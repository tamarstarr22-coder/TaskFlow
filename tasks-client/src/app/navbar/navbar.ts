import { Component } from '@angular/core';

import { RouterOutlet, RouterLink, RouterLinkActive,RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,

  imports: [RouterOutlet, RouterLink, RouterLinkActive,RouterModule], 
  templateUrl: './navbar.html', 
  styleUrls: ['./navbar.css']
})
export class Navbar {}