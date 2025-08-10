import { Component, inject } from '@angular/core';
import { ChatbotService } from '../services/chatbot.service';
import { ChatbotMessage } from '../models/chatbot-message.model';

@Component({
  selector: 'app-chatbot-conversation',
  templateUrl: './chatbot-conversation.component.html',
  styleUrls: ['./chatbot-conversation.component.css']
})
export class ChatbotConversationComponent {
  chatbotService = inject(ChatbotService);

  // list of messages
  conversationMessages: ChatbotMessage[] = [];

  sendQuestion(receivedMessage: string): void{
    console.log('message envoye par comp fille:', receivedMessage);
    // add the message to the list of message: used by the child component (message-list)
    this.conversationMessages.push({
      sentBy: "Utilisateur",
      message:receivedMessage,
      date: new Date()
    });

    if(receivedMessage != null){
      this.chatbotService.sendQuestion(receivedMessage).subscribe(
        responseData =>{
          console.log('reponse:', responseData);
          if(responseData && responseData.length > 0){
            let answer = responseData[0].answer;
            this.conversationMessages.push(
              {
                sentBy: "Bot",
                message: answer,
                date: new Date()
              }
            );
          }else{
            this.conversationMessages.push(
              {
                sentBy: "Bot",
                message: "Pas de reponse",
                date: new Date()
              });
          }
        },
        error => {
          console.error("Error during sending question", error);
        });
    }
  }
} 
