import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  
  standalone: true,
  imports: [CommonModule, FormsModule],
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // --- Интерполяция ---
  title = 'About Our Team';
  mission = 'We build delightful software for everyone';

  // --- Property binding ---
  photoUrl = 'assets/team.jpg.jpg';
  isButtonDisabled = false;
  likes = 0;

  // --- Event binding ---
  showMessage = false;

  toggleMessage() {
    this.showMessage = !this.showMessage;
  }

  likeTeam() {
    this.likes++;
  }

  // --- Two-way binding ---
  name = '';
  email = '';
  subscribed = false;

  subscribe() {
    this.subscribed = true;
  }
}
