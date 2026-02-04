import {DateTime} from '@shared/utilities';

export class StudyConvertor {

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
