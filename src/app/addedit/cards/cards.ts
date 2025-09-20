import { Component, inject, input, output, Output, signal } from '@angular/core';
import { CardService } from './cardService';
import { SearchPipe } from '../search-pipe';
import { toSignal } from '@angular/core/rxjs-interop';
import { cardType } from './cardTypes';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-cards',
  imports: [SearchPipe],
  templateUrl: './cards.html',
  styleUrl: './cards.css'
})
export class Cards {
  private cardService: CardService = inject(CardService);

  cardData:cardType[] = [];

  ngOnInit():void {
    this.cardService.getNotes().subscribe((data) => {
      this.cardData = data;
    })
  }

  editStatus = input<boolean>();
  editOut = output<string>();
  searchTerm = input<string>();

  get allCards() {
    return this.cardService.getNotes();
  }

  switchEdit(id:string) {
    this.editOut.emit(id);
  }



  deleteNote(id:string) {
    this.cardService.deleteNote(id).subscribe(() => {
      this.cardData = this.cardData.filter(note => note.id !== id);
    });
  }


}
