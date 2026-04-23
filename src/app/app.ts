import { Component, signal } from '@angular/core';


// import {Parentcomp} from './parentcomp/parentcomp';
import {Product} from './product/product';
import {Home} from './home/home';
import {Search} from './search/search';
import {About} from './about/about'
import {  RouterLink } from '@angular/router';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Product,Home,Search,About,RouterLink,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone:true
})
export class App {
  protected readonly title = signal('myAngular');
}
