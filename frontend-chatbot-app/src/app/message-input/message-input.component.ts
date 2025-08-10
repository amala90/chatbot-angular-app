import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-message-input',
  templateUrl: './message-input.component.html',
  styleUrls: ['./message-input.component.css']
})
export class MessageInputComponent {
  @Output() onMessageSend: EventEmitter<string> = new EventEmitter<string>();

  message = '';

  sendMessage(): void{
    this.onMessageSend.emit(this.message);
    this.message = '';
  }
}
