import { Component, Input } from '@angular/core';
import { Contact } from '../../../../contact';

@Component({
  selector: 'app-contant',
  templateUrl: './contant.html',
  styleUrl: './contant.css',
})
export class Contant {
  @Input() contact!: Contact;
}