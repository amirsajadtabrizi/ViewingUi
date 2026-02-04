import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'percentPersian',
  standalone: true
})
export class PercentPersianPipe implements PipeTransform {
  transform(value: number, ...args: any[]): string {
    if (value !== undefined && value != null) {
      if (value == 0) {
        return '%0/0';
      } else if ( value < 0) {
        const dataStr = Math.abs(Number((value).toFixed(1))).toString();
        const re = /\./gi;
        const result = dataStr.replace(re, '/');
        return `%${result}` + '-';
      } else {
        const dataStr = Math.abs(Number((value).toFixed(1))).toString();
        const re = /\./gi;
        const result = dataStr.replace(re, '/');
        return `%${result}`;
      }
    }
    return '';
  }
}
