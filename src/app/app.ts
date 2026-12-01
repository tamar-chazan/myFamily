import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {  Service1 } from './service1';
import { ContactService } from './contact.service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
    // protected readonly title = signal('myFamily0');


constructor(private httpService: Service1,
    private contactService: ContactService

) { }

 ngOnInit() {
    //  this.httpService.getSomething().subscribe();
    //  this.contactService.getAll().subscribe({
    //   next: contacts => {
    //     console.log(contacts);
    //     console.log('מספר אנשי הקשר:', contacts.length);
    //   },
    // error: error => console.error('שגיאה:', error)
    // });
  }




}
