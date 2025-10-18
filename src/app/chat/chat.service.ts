import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  collectionData,
  orderBy,
  query,
} from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';
import { Message } from '../models/message.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ChatService {
  constructor(private firestore: Firestore, private auth: Auth) {}

  // Send new message
  async sendMessage(text: string) {
    const user = this.auth.currentUser;
    if (!user) return alert('You must be logged in to chat.');

    const msg: Message = {
      senderId: user.uid,
      text,
      timestamp: new Date(),
    };

    const msgRef = collection(this.firestore, 'messages');
    await addDoc(msgRef, msg);
  }

  // Listen to messages in real-time
  getMessages(): Observable<Message[]> {
    const msgRef = collection(this.firestore, 'messages');
    const q = query(msgRef, orderBy('timestamp', 'asc'));
    return collectionData(q, { idField: 'id' }) as Observable<Message[]>;
  }
}
