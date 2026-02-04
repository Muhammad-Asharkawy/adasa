import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./home/home";
import { Navbar } from "./navbar/navbar";
import { Footer } from "./footer/footer";
import { Post } from "./post/post";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Navbar, Footer, Post],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('adasa');
}
