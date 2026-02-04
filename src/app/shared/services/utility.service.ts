import {Injectable} from "@angular/core";
import  moment from 'jalali-moment';
import {commaSeparate, DateTime} from "@shared/utilities";

export interface DensityPoints {
  maxValue: number;
  minValue: number;
  closestQ1: number;
  closestQ3: number;
  indexOfQ1: number;
  indexOfQ3: number;
  stepsArray: { value: number }[];
}

@Injectable()
export class UtilityService {

  public static descendingPivotComparator(a: string, b: string) {
    return Number(b) - Number(a);
  }

  public static ascendingPivotComparator(a: string, b: string) {
    if (new Date(a).getTime() == new Date(b).getTime()) {
      return 0;
    }
    return (new Date(a).getTime() > new Date(b).getTime()) ? 1 : -1;
  }
  public static currencyFormatter(params: any) {
    if (params.value !== null && params.value !== undefined) {
      const num = params.value;
      return num.toLocaleString('fa-IR');
    }
    return params.value;
  }

  public static millionFormatter(params: any): string {
    if (params.value >= 1000000) {
      const num = Math.floor(Number(params.value) / 1000000);
      return num.toLocaleString('fa-IR');
    }
    return params.value;
  }

  public static percentFormatter(params: any): string {
    const data = params.value;
    if (data !== undefined && data != null) {
      if (data == 0) {
        return '0';
      }
      return ` ${data} %`;
    }
    return '';
  }

  public static nullStringFormatter(params: any): any {
    if (params.value == null || params.value == '') {
      return '-';
    }
    return params.value;
  }

  public static toPersianDate(params: any): any {
    if (params.value != undefined && params.value != '0001-01-01T00:00:00') {
      const date = moment(new Date(params.value));
      return date.locale('fa').format('YYYY/M/D');
    }
    return '----/--/--';
  }

  public static toPersianDateTime(params: any): any {
    if (params.value != undefined && params.value != '0001-01-01T00:00:00') {
      const date = moment(new Date(params.value));
      return date.locale('fa').format('YYYY/M/D HH:mm');
    }
    return '----/--/--';
  }

  public static negativeFormatter(params: any): any {
    if (params.value !== null && params.value !== undefined) {
      const value = Number(params.value);
      if (value < 0) {
        const num = Math.abs(value);
        return '(' + num.toLocaleString('fa-IR') + ')';
      } else {
        return params.value.toLocaleString('fa-IR');
      }
    }
    return '-';
  }

  public static negativeFormatterForCurrency(params: any): any {
    if (params.value !== null && params.value !== undefined) {
      const value = Number(params.value);
      if (value < 0) {
        const num = Math.abs(Number(value.toFixed(1))).toLocaleString();
        const re = /\./gi;
        const result = num.replace(re, '/');
        return '(' + `${result}` + ')';
      } else {
        const num = Math.abs(Number(value.toFixed(1))).toLocaleString();
        const re = /\./gi;
        const result = num.replace(re, '/');
        return `${result}`;
      }
    }
    return '-';
  }

  public static negativeFormatterMillionDivided(params: any): any {
    if (params.value !== null && params.value !== undefined) {
      const value = Math.trunc(Number(params.value) / 1000000);
      if (value < 0) {
        const num = Math.abs(value);
        return '(' + num.toLocaleString('fa-IR') + ')';
      } else {
        return value.toLocaleString('fa-IR');
      }
    }
    return '-';
  }
  public static negativeTruncFormatter(params: any): any {
    if (params.value !== null && params.value !== undefined) {
      const value = Number(params.value);
      if (value < 0) {
        const num = Math.abs(value);
        return '(' + Math.trunc(num).toLocaleString('fa-IR') + ')';
      } else {
        return Math.trunc(params.value).toLocaleString('fa-IR');
      }
    }
    return '-';
  }

  public static persianDecimalPointFormatter(data: any):any {
    if (data !== undefined && data != null) {
      if (data == 0) {
        return '0/00';
      } else {
        const value = data.toFixed(2).toString();
        const re = /\./gi;
        const result = value.replace(re, '/');
        return `${result}`;
      }
    }
  }

  static negativePercentFormatter(params: any): string {
    const data = Number(params.value);
    if (data !== undefined && data != null && !isNaN(data) && params.value != null) {
      if (data == 0) {
        return '0/0%';
      } else if (data < 0) {
        const value = Math.abs(Number((data).toFixed(1))).toString();
        const re = /\./gi;
        const result = value.replace(re, '/');
        return '(' + `${result}%` + ')';
      } else {
        const value = Math.abs(Number((data).toFixed(1))).toString();
        const re = /\./gi;
        const result = value.replace(re, '/');
        return `${result}%`;
      }
    }
    return '-';
  }

  static customPercentFormatter(params: any): string {
    if (params.value !== undefined && params.value != null && !isNaN(params.value) ) {
      const number = Number(params.value) *100;
      if (number == 0) {return '0/0%';}
        const value =  Math.abs(Number(number.toFixed(1)));
        return  `${value}%` ;
    }
    return '-';
  }

  static negativePercentMultiplyHundredFormatter(params: any): string {
    const data = Number(params.value);
    if (data !== undefined && data != null && !isNaN(data) && params.value != null) {
      if (data == 0) {
        return '0/0%';
      } else if (data < 0) {
        const value = Math.abs(Number((data * 100).toFixed(1))).toString();
        const re = /\./gi;
        const result = value.replace(re, '/');
        return '(' + `${result}%` + ')';
      } else {
        const value = Math.abs(Number((data * 100).toFixed(1))).toString();
        const re = /\./gi;
        const result = value.replace(re, '/');
        return `${result}%`;
      }
    }
    return '-';
  }

  public static addToCurrentDate(type: 'year' | 'month' | 'day', value: number, date?: any): Date {
    let d = new Date();
    if (date) {
      d = new Date(date)
    }

    const year = d.getFullYear();
    const month = d.getMonth();
    const day = d.getDate();
    switch (type) {
      case "day":
        return new Date(year, month, day + value);
      case "month":
        return new Date(year, month + value, day);
      case "year":
        return new Date(year + value, month, day);
    }

  }

  public static addToDate(type: 'year' | 'month' | 'day', value: number, date: Date): Date {

    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    switch (type) {
      case "day":
        return new Date(year, month, day + value);
      case "month":
        return new Date(year, month + value, day);
      case "year":
        return new Date(year + value, month, day);
    }

  }

  public static getSeason(gregorianDate: Date) {
    if(gregorianDate) {
      const month = moment(gregorianDate).jMonth(); // Get the month (0-11)
      if (month >= 0 && month <= 2) {
        return { index: 1, label: 'بهار'};
      } else if (month >= 3 && month <= 5) {
        return { index: 2, label: 'تابستان'};
      } else if (month >= 6 && month <= 8) {
        return { index: 3, label: 'پاییز'};
      } else {
        return { index: 4, label: 'زمستان'};
      }
    } else {
      return { index: '', label: ''};
    }
  }

  public static getPersianSeasonName(index: number): string {
    const seasons = {
      1: 'بهار',
      2: 'تابستان',
      3: 'پاییز',
      4: 'زمستان'
    };
    // @ts-ignore
    return seasons[index] || 'عدم وجود فصل';
  }

  public static getDensityPoints(array: number[]): DensityPoints {
    const uniq = this.removeDuplicate(array);
    const {q1, q3, IQR} = this.setPlot(uniq);
    const {maxValue, minValue} = this.getArrayMaxMin(uniq);
    let indexOfQ1 = 0;
    let indexOfQ3 = 0;

    const shiftedQ1 = this.findShiftedNumber(q1, IQR);
    const shiftedQ3 = this.findShiftedNumber(q3, IQR);

    const closestQ1 = this.findClosestNumber(uniq, shiftedQ1);
    const closestQ3 = this.findClosestNumber(uniq, shiftedQ3);

    const stepsArray = uniq.map((value, index) => {
      if (value === closestQ1) {
        indexOfQ1 = index;
      }
      if (value === closestQ3) {
        indexOfQ3 = index;
      }
      return {value};
    });

    return {
      maxValue,
      minValue,
      closestQ1,
      closestQ3,
      indexOfQ1,
      indexOfQ3,
      stepsArray
    } as DensityPoints;
  }

  private static findShiftedNumber(q: number, IQR: number): number {
    return parseFloat((q - (0.5 * IQR)).toFixed(2));
  }

  private static setPlot(array: number[]): { q1: number, median: number, q3: number, IQR: number } {
    let firstHalf: number[];
    let secondHalf: number[];
    let q1: number;
    let q3: number;
    let IQR: number;
    const median = this.calculateMedian(array);

    if (!(array.length % 2)) {
      firstHalf = array.slice(-array.length, -array.length / 2);
    } else {
      firstHalf = array.slice(-array.length, -array.length / 2 - 1);
    }
    secondHalf = array.slice(-array.length / 2);

    q1 = this.calculateMedian(firstHalf);
    q3 = this.calculateMedian(secondHalf);


    IQR = q3 - q1;

    return {
      q1,
      median,
      q3,
      IQR
    };
  }

  private static calculateMedian(array: number[]): number {
    if (array.length === 0) {
      return 0;
    }

    array.sort((a, b) => {
      return a - b;
    });
    const half = Math.floor(array.length / 2);
    return array[half];
  }

  private static findClosestNumber(array: number[], goal: number): number {
    const closest = array.reduce(function (prev, curr) {
      return (Math.abs(curr - goal) < Math.abs(prev - goal) ? curr : prev);
    });
    return closest;
  }

  private static getArrayMaxMin(array: number[]): { maxValue: number, minValue: number } {
    const maxValue = Math.ceil(array.reduce((a, b) => Math.max(a, b)));
    const minValue = Math.floor(array.reduce((a, b) => Math.min(a, b)));
    return {maxValue, minValue};
  }

  private static removeDuplicate(array: number[]): number[] {
    const uniqueArray: number[] = [];
    for (const num of array) {
      if (uniqueArray.indexOf(num) === -1 && num !== null) {
        uniqueArray.push(num);
      }
    }
    return uniqueArray;
  }

  public static merge(arr1: number[], arr2: number[]) {
    let i = 0;
    let j = 0;
    const result: number[] = [];

    while (i < arr1.length && j < arr2.length) {
      if (arr1[i] <= arr2[j]) {
        result.push(arr1[i]);
        i++;
      } else {
        result.push(arr2[j]);
        j++;
      }
    }
    while (i < arr1.length) {
      result.push(arr1[i]);
      i++;
    }
    while (j < arr2.length) {
      result.push(arr2[j]);
      j++;
    }

    return this.removeDuplicate(result);

  }

  isObjectEmpty(input: any): boolean {
    return Object.entries(input).length === 0 && input.constructor === Object;
  }

  toEnglishDigit(inputNumber: any) {
    const find = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    const replace = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    let regex; for (let i = 0; i < find.length; i++) {
      regex = new RegExp(find[i], 'g');
      inputNumber = inputNumber.replace(regex, replace[i]);
    }
    return inputNumber;
  }

  public static commaRial(params: any): string {
    const value = commaSeparate(Math.abs(params.value));
    const re = /\./gi;
    return  `${value.replace(re, '/')} ریال `;
  }

  hexToRGBA(hex: string, opacity: number): string {
    let r = parseInt(hex.slice(1, 3), 16);
    let g = parseInt(hex.slice(3, 5), 16);
    let b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }

  static emptyString(params: any): any {
    let value = params;
    if(!value) {
      return '-';
    } else if ((value && String(value).split('').length == 0)) {
      return '-';
    } else {
      return value;
    }
  }

  static dateTimeFormatter(params: any, format: string = 'YYYY/MM/DD'): any {
    let value = params;
    if(value && DateTime.isNotMinDate(value)) {
      return DateTime.gregorianToPersian(value, format)
    } else {
      return '-';
    }
  }

}
