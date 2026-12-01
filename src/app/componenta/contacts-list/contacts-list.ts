import { Component, OnInit, signal } from '@angular/core';
import { ContactService } from '../../contact.service';
import { Contact } from '../../../contact';
import { Contant } from '../home/contant/contant';

@Component({
  selector: 'app-contacts-list',
  imports: [Contant],
  templateUrl: './contacts-list.html',
  styleUrl: './contacts-list.css',
})
export class ContactsList implements OnInit {
  contacts = signal<Contact[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');

  constructor(private contactService: ContactService) {}

  ngOnInit() {
    this.getAllContacts();
  }

  getAllContacts():void{

    this.contactService.getAll().subscribe({
      next: contacts => {
        this.contacts.set(contacts);
        this.isLoading.set(false);
      },
      error: error => {
        console.error('שגיאה בטעינת אנשי הקשר:', error);
        this.errorMessage.set('לא הצלחנו לטעון את אנשי הקשר.');
        this.isLoading.set(false);
      },
    });
  }
}