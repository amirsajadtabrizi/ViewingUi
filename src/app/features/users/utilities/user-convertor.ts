export class UserConvertor {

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


}
