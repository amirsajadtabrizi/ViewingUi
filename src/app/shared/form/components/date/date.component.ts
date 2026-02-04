import {
  ChangeDetectionStrategy,
  Component,
  ElementRef, HostBinding,
  HostListener,
  ViewChild
} from '@angular/core';
import {FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {DateAdapter} from "@angular/material/core";
import {MatCalendar, MatDatepicker, MatDatepickerModule} from "@angular/material/datepicker";
import {Observable, of, Subject, takeUntil} from "rxjs";
import  moment from "jalali-moment";
import {FormBase} from "@shared/form/form-base";
import {EventsService} from "@shared/services";
import {DateTime} from "@shared/utilities";
import {PERSIAN_DATE_FORMATS, PersianDateAdapter} from "@shared/form/persian-date-adapter";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {AsyncPipe, CommonModule} from "@angular/common";
import {
  CustomCalendarHeaderComponent
} from "@shared/components/custom-calendar-header/custom-calendar-header.component";

interface IObjectKeys {
  [key: number]: string;
}


@Component({
  selector: 'app-date',
  templateUrl: './date.component.html',
  styleUrls: ['./date.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatDatepickerModule,
    AsyncPipe,
    CommonModule,ReactiveFormsModule
  ],
  providers: [
    {provide: DateAdapter , useClass: PersianDateAdapter }
  ],
})

export class DateComponent {
  field!: FormBase;
  form!: FormGroup;
  defaultValue!: any;

  jalaliWeekdayName: IObjectKeys = {
    6: 'شنبه',
    0: 'یکشنبه',
    1: 'دوشنبه',
    2: 'سه شنبه',
    3: 'چهارشنبه',
    4: 'پنجشنبه',
    5: 'جمعه',
  };

  jalaliMonthName: IObjectKeys = {
    1: 'فروردین',
    2: 'اردیبهشت',
    3: 'خرداد',
    4: 'تیر',
    5: 'مرداد',
    6: 'شهریور' ,
    7: 'مهر',
    8: 'آبان',
    9: 'آذر',
    10: 'دی',
    11: 'بهمن',
    12: 'اسفند',
  };

  customCalendarHeader = CustomCalendarHeaderComponent;

  @ViewChild('datepickerSideBar', {static: false}) datepickerSideBar!: ElementRef;
  @ViewChild('datePicker', {static: true}) datePicker!: MatDatepicker<any>;

  private _destroyed = new Subject<void>();

  constructor(private _dateAdapter: DateAdapter<any>,
              private eventsService: EventsService) {}

  ngOnInit() {
    if(this.field.defaultValue) {

      this.field.defaultValue.subscribe((val: any) => {
        this.defaultValue = val;
      })

    } else {
      this.defaultValue = this.field.value;
    }

    this.eventsService.getData('selectedDate').data
      .pipe(takeUntil(this._destroyed))
      .subscribe((selectedDate) => {
        if (this.calendar) {
          this.field.value = selectedDate;
          // this.form.controls[this.field.key].setValue(selectedDate)
        }
      });

    this.clickOn();
  }

  @HostListener("document:click") clickOn() {
    if(this.calendar && this.calendar.currentView === 'month') {
      this.clickOnDay();
    }
  }

  @HostBinding('class') get class() {
    if(this.field.gridCssClass == 'd-none') {
      return this.field.gridCssClass
    }
    return
  }

  get calendar(): MatCalendar<Date> | undefined {
    // @ts-ignore
    return this.datePicker._componentRef?.instance._calendar;
  }

  get date() {
    if (this.calendar) {
      return this._dateAdapter.getDate(this.calendar?.activeDate);
    } else {
      return
    }
  }

  get dayOfWeek() {
    if (this.calendar) {
      const dayOfWeekNumber = this._dateAdapter.getDayOfWeek(this.calendar?.activeDate);
      return this.jalaliWeekdayName[dayOfWeekNumber]
    } else {
      return
    }
  }

  get month() {
    if (this.calendar) {
      const monthName = this._dateAdapter
        .format(this.calendar?.activeDate, PERSIAN_DATE_FORMATS.display.monthLabel)
        .toLocaleUpperCase();
      // @ts-ignore
      return Object.keys(this.jalaliMonthName).find(key => this.jalaliMonthName[key] === monthName)
    } else {
      return
    }
  }

  get monthName() {
    if (this.calendar) {
      return this._dateAdapter
        .format(this.calendar?.activeDate, PERSIAN_DATE_FORMATS.display.monthLabel)
        .toLocaleUpperCase();
    } else {
      return
    }

  }

  get year() {
    if (this.calendar) {
      return this._dateAdapter.getYear(this.calendar?.activeDate);
    } else {
      return
    }
  }

  setValueActionButton(action: 'today' | 'month' | 'year') {
    if (this.calendar) {
      const today = String(new Date());
      const objectToday = DateTime.gregorianObject(today);
      const activeDate = String(DateTime.momentToDate(this.calendar.activeDate));
      const objectActiveDate = DateTime.gregorianObject(activeDate);
      let date;

      if (action === 'today') {
        date = this._dateAdapter.today();
        this.datePicker.close();
      }

      if (action === 'month' && objectToday && objectActiveDate) {
        date = moment(`${objectActiveDate.year}/${objectToday.month}/${objectActiveDate.day}`);
        this.datePicker.close();
      }

      if (action === 'year' && objectToday && objectActiveDate) {
        date = moment(`${objectToday.year}/${objectActiveDate.month}/${objectActiveDate.day}`);
        this.calendar.currentView = 'year';
      }

      if (date) {
        this.calendar.activeDate = date;
      }
      this.calendar.selected = this.calendar.activeDate;
      this.field.value = this.calendar.selected;

      if (action === 'today' || (action === 'month' && objectToday && objectActiveDate)) {
        this.form.controls[this.field.key].setValue(this.calendar.selected);
      }
    }
  }

  setDate() {
    if (this.calendar) {
      this.calendar.selected = this.calendar.activeDate;
      this.field.value = this.calendar.selected;

      if (this.field.dateStartView === 'multi-year' && this.calendar.currentView == 'year') {
        this.form.controls[this.field.key].setValue(this.calendar.selected);
        this.datePicker.close();
        return
      }

      if (this.calendar.currentView == 'month') {
        this.form.controls[this.field.key].setValue(this.calendar.selected);
        return;
      }
    }
  }

  private clickOnDay() {
    let dateCells = document.getElementsByClassName("mat-calendar-body-cell-container") as HTMLCollection;
    Array.prototype.slice.call(dateCells).forEach((element) => {
      element.addEventListener('click', () => {
        if (this.calendar) {
          if(this.calendar.currentView == 'month') {
            this.setDate();
            this.datePicker.close();
          }
        }
      })
    })
  }

  setDay(e: any) {
    if (e === 'month') {
      this.clickOnDay()
    }
  }

  appendSideBar() {
    if (!this.field.hasOwnProperty('dateSidebar') || this.field.dateSidebar == 'show') {
      const matCalendar = document.getElementsByClassName('mat-datepicker-content')[0] as HTMLElement;
      matCalendar.prepend(this.datepickerSideBar.nativeElement);
    }
    setTimeout(() => {
      this.clickOnDay()
    },0)
  }

  resetDatePicker(e: any, datePicker: any) {
    e.stopPropagation();
    datePicker.open()
    /*if (this.form.controls[this.field.key].value) {
      this.form.controls[this.field.key].setValue(moment(this.defaultValue))
    } else {
      datePicker.open()
    }*/
  }

  setMaxAndMin(val: any | Observable<any>) {
    if (val && (val.constructor === Date || val.constructor === String)) {
      return of(val)
    } else {
      return val
    }

  }

  ngOnDestroy() {
    this._destroyed.next();
    this._destroyed.complete();
  }
}
