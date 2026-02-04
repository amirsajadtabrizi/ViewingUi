import {DateTime} from "@shared/utilities/date-time";

export function cleanObject(object: object) {
  Object
    .entries(object)
    .forEach(([k, v]) => {
      if (v && typeof v === 'object') {
        cleanObject(v);
      }
      if (v && typeof v === 'object' && !Object.keys(v).length || v === null || v === undefined) {
        if (Array.isArray(object)) {
          object.splice(+k, 1);
        } else {
          // @ts-ignore
          delete object[k];
        }
      }
    });
  return object;
}

export function removeComma(value: any) {
  value = value.toString();
  return numberOnly(value);
}

export function commaSeparate(value: any) {
  return removeComma(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function numberOnly(value: any) {
  return value.replace(/[^۰-۹0-9.]/g, '');
}

export function isOnlyDigit(str: string) {
  return /\d/.test(str);
}

export function isEqualTwoObject(obj1: any, obj2: any) {

  // Check if both are null or undefined
  if (obj1 === obj2) {
    return true;
  }

  // If one is null and the other is not
  if (obj1 === null || obj2 === null) {
    return false;
  }

  // If both are objects, we recursively compare them
  if (typeof obj1 === 'object' && typeof obj2 === 'object') {
    // If the objects are arrays, compare their lengths and each element
    if (Array.isArray(obj1) && Array.isArray(obj2)) {
      if (obj1.length !== obj2.length) {
        return false; // Arrays have different lengths
      }
      // Compare each item in the array
      for (let i = 0; i < obj1.length; i++) {
        if (!isEqualTwoObject(obj1[i], obj2[i])) {
          return false;
        }
      }
      return true;
    }

    // If the objects are Dates, compare their time values
    //console.log(obj1 instanceof Date);
    if (obj1 instanceof Date || obj2 instanceof Date) {
      return DateTime.gregorianToTimestamp(DateTime.dateWithoutTime(obj1)) == DateTime.gregorianToTimestamp(DateTime.dateWithoutTime(obj2));
      //return obj1.getTime() === obj2.getTime();
    }

    // If it's an object (but not an array or date), recursively compare each property
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);

    // If the number of keys is different, they are not equal
    /*if (keys1.length !== keys2.length) {
      return false;
    }*/

    // Compare the values of each property
    for (let key of keys1) {
      if (!keys2.includes(key) || keys1.length !== keys2.length || !isEqualTwoObject(obj1[key], obj2[key])) {
        return false;
      }
    }

    return true;
  }

  // If they are not objects (i.e., primitive values), compare them directly
  return obj1 === obj2;

}
