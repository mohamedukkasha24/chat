import { Component, ElementRef, ViewChild } from '@angular/core';
import { Message } from '../../models/message.model';
import { Auth } from '@angular/fire/auth';
import { AuthService } from '../../auth/auth.service';
import { ChatService } from '../chat.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-room',
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-room.html',
  styleUrl: './chat-room.css',
})
export class ChatRoom {
  messages: Message[] = [];
  newMessage = '';
  userId = '';

  @ViewChild('chatContainer') private chatContainer!: ElementRef;

  constructor(
    private chatService: ChatService,
    private authService: AuthService,
    private auth: Auth
  ) {}

  ngOnInit() {
    const user = this.auth.currentUser;
    if (user) this.userId = user.uid;

    this.chatService.getMessages().subscribe((msgs) => {
      this.messages = msgs;
      setTimeout(() => this.scrollToBottom(), 100);
    });
  }

  async sendMessage() {
    if (!this.newMessage.trim()) return;
    await this.chatService.sendMessage(this.newMessage);
    this.newMessage = '';
  }

  scrollToBottom() {
    if (this.chatContainer) {
      this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
    }
  }

  logout() {
    this.authService.logout();
  }
}
