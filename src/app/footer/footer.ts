import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Data } from '../services/data';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  constructor(public readonly data: Data) {}
}
