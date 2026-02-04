import  moment from 'jalali-moment';
import {FarsiMonthsShamsi, FarsiSeason} from "@shared/enums/base-app";
import {Moment} from "jalali-moment";

export class DateTime {

  private static _delimeter = '/';

  static gregorianToPersianObject(value: string | Date, hasDay: boolean = true): { year: number, month: number, day?: number } | null | undefined {
    if (!value) {
      return;
    }
    let date = this.gregorianToPersian(value);
    if (!date) { return null; }

    date = date.split(this._delimeter);
    if(hasDay) {
      return {
        year: parseInt(date[0], 10),
        month: parseInt(date[1], 10),
        day: parseInt(date[2], 10)
      };
    } else {
      return {
        year: parseInt(date[0], 10),
        month: parseInt(date[1], 10)
      };
    }


  }

  static gregorianToPersian(value: any | Date, format: string = 'jYYYY/jMM/jDD'): any {

    try {
      if (value) {
        return moment(new Date(value)).locale('fa').format(format);
      }
    } catch (err) {

    }
    return null;
  }


  static gregorianToTimestamp(value: any | Date, format: string = 'jYYYY/jMM/jDD'): any {
    if (!value) {
      return;
    }
    return moment(new Date(value)).isValid() ? Math.trunc(new Date(value).getTime()/1000) : null;
  }

  static persianToGregorianObject(value: string): { year: number, month: number, day: number } | null | void {
    if (!value) {
      return;
    }
    let date: any = this.persianToGregorian(value);
    if (date) {
      date = date.split(this._delimeter);
      return {
        year: parseInt(date[0], 10),
        month: parseInt(date[1], 10),
        day: parseInt(date[2], 10)
      };
    }
    return null;
  }

  static gregorianObject(value: string, isNumber = true): { year: number, month: number, day: number } | null | void {
    if (!value) {
      return;
    }
    let date: any = moment(value).format('YYYY/MM/DD');
    if (date) {
      date = date.split(this._delimeter);
      if(isNumber) {
        return {
          year: parseInt(date[0], 10),
          month: parseInt(date[1], 10),
          day: parseInt(date[2], 10)
        };
      } else {
        return {
          year: date[0],
          month: date[1],
          day: date[2]
        };
      }

    }
    return null;
  }

  static persianToGregorian(value: string | { year: number, month: number, day: number }, format?: string): string | null | void {
    if (!format) {
      format= 'YYYY/MM/DD';
    }

    if (!value) {
      return;
    }
    if (typeof value == 'string') {
      return moment(value as string).isValid() ? moment.from(value.toString(), 'fa').format(format) : null;
    }

    if ( typeof value == 'object') {
      const date = `${value.year}-${value.month}-${value.day}`;
      return moment(date as string).isValid() ? moment.from(date, 'fa').format(format) : null;
    }

    return null;
  }

  static persianToTimestamp(value: string | { year: number, month: number, day: number }, format: string = 'YYYY/MM/DD'): any {
    if (!value) {
      return;
    }

    return moment(this.persianToGregorian(value) as string).isValid() ? Math.trunc(new Date(String(this.persianToGregorian(value))).getTime()/1000) : null;

    return null;
  }

  static now(format: string = "YYYY/MM/DD", gregorian = false) {

    if (gregorian) {
      return moment().format(format);
    }

    //persian date
    return moment().locale('fa').format(format);
  }

  static dateWithoutTime(value: any) {
    if (!value) {
      return;
    }

    if(typeof value == 'string') {
      value = new Date(value);
    }

    return moment(value).isValid() ? new Date(new Date(value).setHours(0,0,0,0)) : null;
  }

  static momentToDate(value: any) {
    if (!value) {
      return;
    }
    return moment(value).isValid() ? new Date(moment.from(moment(value).format('jYYYY,jMM,jDD'), 'fa', 'YYYY/M/D').format('YYYY-M-D')) : null;

  }

  static createXAxisMonthYear(startDate: Date | string, endDate: Date | string, isMonthNum = false) {
    let categories = [];
    let startDatePersian = this.gregorianToPersianObject(startDate);
    let endDatePersian = this.gregorianToPersianObject(endDate);

    if(startDatePersian && endDatePersian) {
      let xLabelYear = startDatePersian.year;
      let xLabelMonth = startDatePersian.month;

      while (endDatePersian.year >= xLabelYear) {
        let monthCounter = xLabelMonth;
        while ((xLabelYear < endDatePersian.year && monthCounter <= 12) || (xLabelYear == endDatePersian.year && monthCounter <= endDatePersian.month)) {
          categories.push({year: xLabelYear, month: isMonthNum ? String(monthCounter) : FarsiMonthsShamsi[monthCounter]})
          monthCounter++;
        }
        xLabelMonth = 1;
        xLabelYear++;
      }
    }

    return categories;
  }

  static convertDateToLastDayOfMonth(value: Moment | Date) {
    let day = 0;
    const month = parseInt(moment(value).locale('fa').format('MM'),0) ;
    const year = parseInt(moment(value).locale('fa').format('YYYY'),0) ;
    const isLeap = moment.jIsLeapYear(year);
    if(month <= 6){day = 31}
    if(month > 6 && month <= 11){day = 30}
    if(month == 12) {
      if(isLeap){day = 30}else{day = 29}
    }
    const date = year + '/' + month + '/' + day;
    return new Date(moment.from(date, 'fa').format('YYYY-MM-DD'));
  }

  static isNotMinDate(date: Date) {
    let minDate = new Date('0001-01-01T00:00:00');
    return DateTime.dateWithoutTime(date)?.getTime() !== DateTime.dateWithoutTime(minDate)?.getTime();
  }

  static createSeasonalArray(value: number, toDate?: Date) {
    let date: any;
    if(toDate) {
      date = DateTime.gregorianToPersianObject(toDate);
    } else {
      date = DateTime.gregorianToPersianObject(new Date());
    }

    let lastYear = date.year;
    let lastSeason: {index: number, label: string} = DateTime.seasonForMonth(date.month);
    let result: {value: string, label: string}[] = [];
    let year = lastYear;

    while (year >= lastYear-value) {
      let season = 4;
      let firstSeason = year == lastYear-value ? lastSeason.index : 1;
      let s = year == lastYear ? lastSeason.index : 4;
      while (s >= firstSeason && s <= season) {
        result.push({value: `${year}-${s}` , label: `${FarsiSeason[s]} ${year}`});
        s--;
      }
      year--;
    }

    return result;
  }

  static seasonForMonth(month: number) {
    if (month >= 1 && month <= 3) {
      return { index: 1, label: 'بهار'};
    } else if (month >= 4 && month <= 6) {
      return { index: 2, label: 'تابستان'};
    } else if (month >= 7 && month <= 9) {
      return { index: 3, label: 'پاییز'};
    } else {
      return { index: 4, label: 'زمستان'};
    }
  }

  static convertTimezoneOffset(value: any) {
    const date = DateTime.dateWithoutTime(value);

    if(date instanceof Date) {
      let newDate = new Date(date);
      const os = newDate.getTimezoneOffset();
      newDate = new Date(newDate.getTime() - os * 60 * 1000);
      return DateTime.dateWithoutTime(newDate);
    } else {
      return null;
    }

  }

  static convertNewDate(type: 'year' | 'month' | 'day', value: number, date: Date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();

    switch (type) {
      case "day":
        return new Date(new Date(date).getTime() + (1000 * 3600 * 24 * value));
      case "month":
        let yearValue = 0;
        let monthValue;
        if(Math.abs(value) >= 12) {
          yearValue = Math.trunc(value/12);
          monthValue = value%12;
        } else {
          monthValue = value;
        }
        return new Date(year + yearValue, month + monthValue, day);
      case "year":
        return new Date(year + value, month, day);
    }
  }

}
