import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ContactDto, ContactStatisticsDto } from '../models/data-types.model';

@Injectable({
  providedIn: 'root'
})

export class ContactsService {
  private apiUrl = 'https://localhost:7171';

  constructor(private http: HttpClient) {}

  createContact(contact: ContactDto): Observable<ContactDto> {
    return this.http.post<ContactDto>(`${this.apiUrl}/contacts`, contact);
  }

  getContactsStatistics(month: number, year: number, department = 0): Observable<ContactStatisticsDto[]> {
    return this.http.get<ContactStatisticsDto[]>(`${this.apiUrl}/contacts/statistics?month=${month}&year=${year}&department=${department}`);
  }
}
