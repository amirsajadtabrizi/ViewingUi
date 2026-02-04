import { Translator } from './translator';

export class EnumTools {
  static getEnumItemString<T>(value: any, type: T, prefix: string, translate?:boolean): string {
    let res = "";
    Object.getOwnPropertyNames(type).map(enumItem => {
      if (parseInt(enumItem) == value) { // @ts-ignore
        res = type[value];
      }
    });
    return translate? Translator.translate(prefix + res) : prefix + res;
  }

  static getEnumStringItemString<T>(value: any, type: T, prefix: string, translate?:boolean): string {
    let res = "";
    Object.getOwnPropertyNames(type).map(enumItem => {
      if (enumItem == value) { // @ts-ignore
        res = type[value];
      }
    });
    return translate? Translator.translate(prefix + res) : prefix + res;
  }

  static getEnumItemValue<T>(value: any, type: any, prefix: string, translate?:boolean): string {
    const key = Object.keys(type).find(
      key => type[key as keyof typeof type] === value
    );
    return translate? Translator.translate(prefix + key) : prefix + key;
  }

  static convertEnumToArray(enumObj: any, prefix: string, defaultItemTitle?: string, translate?:boolean): any[] {
    let arr: {id: number; name: string}[] = [];

    for(var n in enumObj) {
      if (typeof enumObj[n] === 'number') {
        if(enumObj[n]===0 && defaultItemTitle)
          arr.push({id: <any>enumObj[n], name: translate? Translator.translate(prefix + defaultItemTitle): prefix + defaultItemTitle});
        else
          arr.push({id: <any>enumObj[n], name: translate? Translator.translate(prefix + n): prefix + n});
      }
    }
    return arr;
  }

  static convertEnumStringToArray(enumObj: any, prefix: string, defaultItemTitle?: string, translate?:boolean): any[] {
    let arr: {id: string; name: string}[] = [];

    for(var n in enumObj) {
      if (typeof enumObj[n] === 'string') {
        if(enumObj[n]===0 && defaultItemTitle)
          arr.push({id: <any>enumObj[n], name: translate? Translator.translate(prefix + defaultItemTitle): prefix + defaultItemTitle});
        else
          arr.push({id: <any>enumObj[n], name: translate? Translator.translate(prefix + n): prefix + n});
      }
    }
    return arr;
  }
}
