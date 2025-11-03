import { Component } from '@angular/core';
import { Macchina } from '../macchina/macchina';

@Component({
  selector: 'app-container',
  imports: [Macchina],
  templateUrl: './container.html',
  styleUrl: './container.css'
})
export class Container {
 names: string[];  
  constructor() { 
     this.names = ['Escavatore', 'Pala Meccanica', 'Bulldozer', 'Betoniera',"Gru a Torre", "Autocarro Ribaltabile", "Miniescavatore","ruspa","carretto","scintilla"]; 
  }
  ngOnInit() {
  }
}
