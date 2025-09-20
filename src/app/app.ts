import { Component } from '@angular/core';

import { Addedit } from './addedit/addedit';
import { HttpClient } from '@angular/common/http';
import { AsyncPipe } from '@angular/common';



@Component({
  selector: 'app-root',
  imports: [Addedit],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
