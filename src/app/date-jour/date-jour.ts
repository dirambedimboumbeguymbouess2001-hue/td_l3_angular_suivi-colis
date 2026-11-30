import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-date-jour',
  imports: [DatePipe],
  templateUrl: './date-jour.html',
  styleUrl: './date-jour.scss',
})
export class DateJour {
  dateDuJour = new Date();
}