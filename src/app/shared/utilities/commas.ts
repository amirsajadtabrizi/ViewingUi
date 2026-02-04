export class Commas {
  public static addCommas(value: string | number) {
    if (!value) return '0';

    value = this.removeCommas(value);
    var sRegExp = new RegExp('(-?[0-9]+)([0-9]{3})');
    var commExp = new RegExp('٫');
    while (commExp.test(value)) {
      value = value.replace(commExp, '');
    }
    let parts = value.split('.');
    while (sRegExp.test(parts[0])) {
      parts[0] = parts[0].replace(sRegExp, '$1,$2');
    }
    value = parts.join('.');
    return value;
  }

  public static removeCommas(value: string | number) {
    if (!value) return '0';

    value = value.toString();
    let valueSplit = value.split(',');
    value = valueSplit.join('');
    return value;
  }
}
