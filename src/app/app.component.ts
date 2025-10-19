import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common'; // Add CommonModule for basic Angular directives
import { NavigationComponent } from './navigation/navigation.component';
import { NavbarComponent } from "./navbar/navbar.component";
import { HeroComponent } from "./hero/hero.component";
import { FooterComponent } from "./footer/footer.component";
declare var AOS: any;


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, NavigationComponent, NavbarComponent, HeroComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'] // Corrected from styleUrl to styleUrls
})
export class AppComponent implements OnInit{
  title = 'NOVATECH';
  ngOnInit() {
    AOS.init();
  }
  navbar = ['MENU','Home','Project','Contact'];
  model: any;
  menuActive = false;

toggleMenu() {
  this.menuActive = !this.menuActive;
}

}