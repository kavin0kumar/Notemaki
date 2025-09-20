import { Component, effect, inject, input, OnInit, output, signal } from '@angular/core';
import { CardService } from './cards/cardService';
import { FormsModule } from '@angular/forms';
import { cardType } from './cards/cardTypes';
import { Cards } from './cards/cards';
import { toSignal } from '@angular/core/rxjs-interop';


@Component({
  selector: 'app-addedit',
  imports: [FormsModule, Cards],
  templateUrl: './addedit.html',
  styleUrl: './addedit.css'
})
export class Addedit implements OnInit {
  private cardService: CardService = inject(CardService);

  cardData:cardType[] = [];
  newAr:cardType = {id: '', title: '', content: ''};

  ngOnInit():void {
    this.cardService.getNotes().subscribe((data) => {
      this.cardData = data;
      console.log(this.cardData);
    })


  }

  newTitle = signal<string>("");
  newContent = signal<string>("");

  searchValue = signal<string>("");

  editStatus = signal<boolean>(false);
  selectedValue = signal<cardType | null>(null);

  emptyTitle = signal<boolean>(false);
  emptyContent = signal<boolean>(false);

  switchEdit(id:string) {
    this.editStatus.set(true);
    this.selectedValue.set(this.cardData.find(note => note.id === id) || null);
    this.newTitle.set(this.selectedValue()?.title ?? "");
    this.newContent.set(this.selectedValue()?.content ?? "");
  }

  cancelEditFn() {
    this.editStatus.set(false);
    this.newTitle.set("");
    this.newContent.set("");
  }

  changeEditState(event:boolean) {
    this.editStatus.set(event);
  }

  setSelectedValue(id:string) {
    this.selectedValue.set(this.cardData.find(note => note.id === id) || null);
  }
  createNote() {
    if(this.newTitle() === "" || this.newContent() === "") {
      this.emptyTitle.set(this.newTitle() === "");
      this.emptyContent.set(this.newContent() === "");
      return
    };

    this.newAr.id = (parseInt(this.cardData[this.cardData.length - 1].id) + 1).toString();
    console.log(this.newAr.id);
    this.emptyTitle.set(this.newTitle() === "");
    this.emptyContent.set(this.newContent() === "");

    this.newAr.title = this.newTitle();
    this.newAr.content = this.newContent();

    this.cardService.createNote(this.newAr).subscribe(
      (data) => {
        this.cardData.push(data);
      },
    );

    this.cardService.getNotes().subscribe((data) => {
      this.cardData = data;
    })

    this.newAr = {id: '', title: '', content: ''};
    this.newTitle.set("");
    this.newContent.set("");


  }

  editNote() {
    console.log(this.selectedValue()?.id+" io");
    this.newAr.id = this.selectedValue()!.id;
    this.newAr.title = this.newTitle();
    this.newAr.content = this.newContent();

    this.cardService.editNote(this.newAr).subscribe((data) => {
      const index = this.cardData.findIndex(note => note.id === data.id);
      if (index !== -1) {
        this.cardData[index] = data;  // update instantly
      }
    });

    this.cardService.getNotes().subscribe((data) => {
      this.cardData = data;
    })
    this.newAr = {id: '', title: '', content: ''};
    this.newTitle.set("");
    this.newContent.set("");
    this.editStatus.set(false);
  }
}
