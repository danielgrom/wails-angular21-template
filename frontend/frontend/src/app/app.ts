

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Greet } from './Greet';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name = '';
  result = 'Please enter your name below 👇';

  greet() {
    if (!this.name) return;
    Greet(this.name)
      .then((res: string) => {
        this.result = res;
        const resultDiv = document.getElementById('result');
        if (resultDiv) resultDiv.innerText = res;
      })
      .catch((err: any) => {
        this.result = 'Error: ' + err;
      });
  }
}
