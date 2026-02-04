import { Component } from '@angular/core';
import { Data } from '../services/data';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  constructor(public readonly data: Data) {}
}
