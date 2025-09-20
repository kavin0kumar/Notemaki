import { Pipe, PipeTransform } from '@angular/core';
import { cardType } from './cards/cardTypes';

@Pipe({
  name: 'searchpipe',

})
export class SearchPipe implements PipeTransform {

  transform(notes: cardType[], searchTerm: string, field: keyof cardType): cardType[] {
    if(!notes || !searchTerm) {
      return notes;
    }
   searchTerm = searchTerm.toLowerCase();

   return notes.filter(note => note[field].toLowerCase().includes(searchTerm));
  }

}
