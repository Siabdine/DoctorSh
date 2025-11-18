import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router} from '@angular/router'

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  constructor(public router: Router) {}


}
