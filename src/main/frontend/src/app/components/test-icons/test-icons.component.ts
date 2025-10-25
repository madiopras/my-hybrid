import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-test-icons',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule
  ],
  templateUrl: './test-icons.component.html',
  styleUrls: ['./test-icons.component.css']
})
export class TestIconsComponent {
}
