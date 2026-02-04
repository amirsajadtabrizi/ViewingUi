import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component
} from '@angular/core';
import {Subject, takeUntil} from "rxjs";
import {MatCalendar} from "@angular/material/datepicker";
import {DateAdapter, MAT_DATE_FORMATS} from "@angular/material/core";
import {PERSIAN_DATE_FORMATS} from "@shared/form/persian-date-adapter";
import {EventsService} from "@shared/services";
import {MatButtonModule} from "@angular/material/button";

@Component({
  selector: 'app-custom-calendar-header',
  templateUrl: './custom-calendar-header.component.html',
  styleUrls: ['./custom-calendar-header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: MAT_DATE_FORMATS, useValue: PERSIAN_DATE_FORMATS }
  ],
  standalone: true,
  imports: [MatButtonModule]
})
export class CustomCalendarHeaderComponent {

  private _destroyed = new Subject<void>();
  currentView: 'multi-year' | 'year' | 'month' = 'month';

  constructor(
    private _calendar: MatCalendar<any>,
    private _dateAdapter: DateAdapter<any>,
    private cdr: ChangeDetectorRef,
    private eventsService: EventsService
  ) {
     _calendar.stateChanges.pipe(takeUntil(this._destroyed)).subscribe(() => cdr.markForCheck());
  }

  ngOnDestroy() {
    this._destroyed.next();
    this._destroyed.complete();
  }

  get monthLabel() {
    return this._dateAdapter
      .format(this._calendar.activeDate, PERSIAN_DATE_FORMATS.display.monthLabel)
      .toLocaleUpperCase();

  }

  get yearLabel() {
    return this._dateAdapter
      .format(this._calendar.activeDate, PERSIAN_DATE_FORMATS.display.yearLabel)
      .toLocaleUpperCase();
  }

  previousClicked(mode: 'month' | 'year') {
    this._calendar.activeDate =
      mode === 'month'
        ? this._dateAdapter.addCalendarMonths(this._calendar.activeDate, -1)
        : this._dateAdapter.addCalendarYears(this._calendar.activeDate, -1);
    this._calendar.selected = this._calendar.activeDate;
    this.eventsService.setData('selectedDate', this._calendar.selected);
  }

  nextClicked(mode: 'month' | 'year') {
    this._calendar.activeDate =
      mode === 'month'
        ? this._dateAdapter.addCalendarMonths(this._calendar.activeDate, 1)
        : this._dateAdapter.addCalendarYears(this._calendar.activeDate, 1);

    this._calendar.selected = this._calendar.activeDate;
    this.eventsService.setData('selectedDate', this._calendar.selected);
  }

  showYear() {
    this._calendar.currentView = 'year';
    this.cdr.reattach();
  }

  showMultiYear() {
    this._calendar.currentView = 'multi-year';
    this.cdr.reattach();
  }

}
