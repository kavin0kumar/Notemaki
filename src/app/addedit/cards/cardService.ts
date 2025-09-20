import { inject, Injectable, signal } from "@angular/core";
import { cardType } from "./cardTypes";
import { DUMMY_NOTES } from "./data";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({providedIn: 'root'})
export class CardService {
  private apiUrl = 'http://localhost:8080/api/note';
  private client = inject(HttpClient);


  getNotes():Observable<cardType[]> {
    return this.client.get<cardType[]>(this.apiUrl);
  }

  getSingleNote(id:string): Observable<cardType> {
    return this.client.get<cardType>(`${this.apiUrl}/${id}`);
  }


  createNote(note:cardType): Observable<cardType>  {
    return this.client.post<cardType>(this.apiUrl, note);
  }
  deleteNote(id:string){
    return this.client.delete<cardType>(`${this.apiUrl}/${id}`);
  }

  editNote(note:cardType) {
    return this.client.put<cardType>(`${this.apiUrl}`, note);
  }
}
