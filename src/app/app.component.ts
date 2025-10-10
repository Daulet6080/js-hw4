import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { PokemonListComponent } from './pokemon-list/pokemon-list.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, PokemonListComponent],
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // --- Интерполяция ---
  title = 'About Our Team';
  mission = 'We are passionate about building innovative web applications.';
  photoUrl = 'https://via.placeholder.com/300';
  isButtonDisabled = true;

  likes = 0;
  showMessage = false;
  name = '';
  email = '';
  subscribed = false;

  likeTeam() {
    this.likes++;
  }

  toggleMessage() {
    this.showMessage = !this.showMessage;
  }

  subscribe() {
    if (this.email) {
      this.subscribed = true;
    }
  }
}
