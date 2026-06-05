import { Component , OnInit , ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-cards',
  standalone: true ,
  imports: [CommonModule],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})
export class Cards  implements OnInit {

  cards: any[] = [] ;

  constructor (private cd: ChangeDetectorRef) {}

  ngOnInit(): void {

    this.obtenerCards();

  }

  async obtenerCards(){

    try{

      const response =
      await fetch("https://randomuser.me/api/?results=6");

      const data = 
      await response.json()

      console.log(data);

      this.cards = data.results;

      this.cd.detectChanges()

    } catch (error){
      console.log("Error de cards" , error);
    }
  }
}
