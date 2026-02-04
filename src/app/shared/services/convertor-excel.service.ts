import { Injectable } from '@angular/core';
import {DateTime, EnumTools, Translator} from "@shared/utilities";
import {ColumnFieldDto, ExcelAllData} from "@shared/models";

@Injectable()
export class ConvertorExcelService {
  headerWidthForExcel = 30;

  checkAndFormatData(value: any, formatType?: string, enumList?: any, booleanValues?: {isTrue: string, isFalse: string}, format?: string, dividedNo?: number) {
    let returnValue: any;
    if(value != null) {
      switch (formatType) {
        case 'string':
          returnValue = value;
          break;
        case 'divided':
          returnValue = dividedNo ? Math.trunc(Number(value) / Math.pow(10 ,dividedNo)) : value;
          break;
        case 'date':
          returnValue = DateTime.gregorianToPersian(value, format);
          break;
        case 'enum':
          returnValue = EnumTools.getEnumItemString(value, enumList, '', true);
          break;
        case 'boolean':
          returnValue = booleanValues ? ( value ? booleanValues.isTrue : booleanValues.isFalse) : '-';
          break;
        case 'array':
          returnValue = (Array.isArray(value) && value.length > 0) ? value.join(', ') : '-';
          break;
        case 'bigInteger':
          const stringValue = value.toString();
          returnValue = stringValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          break;
        case 'yearMonth':
          let persianDate = DateTime.gregorianToPersianObject(value);
          returnValue =  (persianDate) ? persianDate.year + ' '+ (persianDate.month ? FarsiMonthsShamsi[persianDate.month] : '') : '-';
          break;
        default:
          returnValue = value;
          break;
      }
    } else {
      returnValue = '-';
    }

    return returnValue;
  }

  getHeaderWidth(field: string) {
    let width = this.headerWidthForExcel;
    if(field) {
      const val = String(field).split('');
      if( val.length > this.headerWidthForExcel) {
        width = val.length + 1;
      }
    }
    return width
  }

  makeExcelData(rowData: any[], columnFields: ColumnFieldDto[], fileName: string, titleName: string, sheetName: string) {
    let data = rowData.map( item => {
      let result: { [key: string]: any } = {};
      columnFields.forEach(field => {
        result[field.name] = this.checkAndFormatData(item[field.name], field.type);
      });
      return result;
    });
    const excelData: ExcelAllData = {
      dataImage: '',
      fileName: fileName,
      sheetData: [
        {
          sheetName: sheetName,
          title: titleName,
          columns: columnFields.map(field => {
            return {header: field.headerName ? Translator.translate(field.headerName) : Translator.translate(field.name), key: field.name, width: field.size, type: ''};
          }),
          tableData:[ data]
        }
      ]
    };
    return excelData;
  }
}

export enum FarsiMonthsShamsi {
  'فروردین'=1,
  'اردیبهشت'=2,
  'خرداد'=3,
  'تیر'=4,
  'مرداد'=5,
  'شهریور'=6,
  'مهر'=7,
  'آبان'=8,
  'آذر'=9,
  'دی'=10,
  'بهمن'=11,
  'اسفند'=12,
}
