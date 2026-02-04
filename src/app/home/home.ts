import { Component } from '@angular/core';
import { Data } from '../services/data';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(public readonly data: Data) {
    
  }
  

}
// test() {
//     console.log(this.data.siteInfo.social);
//   }