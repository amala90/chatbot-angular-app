import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  chatbotApiUrl = "http://localhost:5088/Chatbot";

  constructor(private httpClient: HttpClient) { }

  // post question to the api
  public sendQuestion(question: string): Observable<any> {
    return this.httpClient.post<any>(this.chatbotApiUrl, { question });
  }
}
