export type ContactStatus = number;

export interface Contact {
  phone: string;
  email: string;
  firstName: string;
  lastName: string;
  id: string;
  status: ContactStatus;
}