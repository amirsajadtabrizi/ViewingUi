import { AbstractControl, FormGroup, ValidationErrors, ValidatorFn } from '@angular/forms';
import {Commas, DateTime} from "@shared/utilities";

export function minDateValidator(minDate: any): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const date = DateTime.dateWithoutTime(minDate);
    const currentDate = DateTime.dateWithoutTime(control.value);


    if (<Date>currentDate < <Date>date) {
      return {
        minDateError: true,
      };
    }
    return null;
  };
}

export function maxDateValidator(maxDate: any): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const date = DateTime.dateWithoutTime(maxDate);
    const currentDate = DateTime.dateWithoutTime(control.value);
    if (<Date>currentDate > <Date>date) {
      return {
        maxDateError: true
      };
    }
    return null;
  };
}

export function maxLengthDropdownValidator(maxLength: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const count = maxLength;
    if(Array.isArray(control.value)) {
      const currentLength = control.value.length;
      if (currentLength > count) {
        return {
          maxLengthDropdownError: true
        };
      }
    }
    return null;
  };
}

export function MustMatch(formGroup: FormGroup, _element: string, _matchingElement: string): ValidatorFn {
  return (): ValidationErrors | null => {
    const element = formGroup.get(_element);
    const matchingElement = formGroup.get(_matchingElement);
    if (!element || !matchingElement) {
      return null;
    }
    return (element.value && matchingElement.value && element.value !== matchingElement.value) ? { mustMatch: true } : (formGroup.errors ? formGroup.errors : null);
  };
}

export function NotMustMatch(formGroup: FormGroup, _element: string, _matchingElement: string): ValidatorFn {
  return (): ValidationErrors | null => {
    const element = formGroup.get(_element);
    const matchingElement = formGroup.get(_matchingElement);
    if (!element || !matchingElement) {
      return null;
    }
    if(Array.isArray(matchingElement.value) && Array.isArray(element.value)) {
      if(isEqualTwoArray(matchingElement.value, element.value)) {
        return { notMustMatch: true };
      } else {
        return (formGroup.errors ? formGroup.errors : null);
      }
    } else {
      return (element.value && matchingElement.value && element.value == matchingElement.value) ? { notMustMatch: true } : (formGroup.errors ? formGroup.errors : null);
    }
  };
}

export function isEqualTwoArray(a: any[], b: any[]) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

export function AtleastOne(formGroup: FormGroup, _elementOne: string, _elementTwo: string): ValidatorFn {
  return (): ValidationErrors | null => {
    const elementOne = formGroup.get(_elementOne);
    const elementTwo = formGroup.get(_elementTwo);
    if (elementOne && elementTwo) {
      return ((elementOne.value && elementTwo.value) || (!elementOne.value && !elementTwo.value)) ? { atleastOne: true } : (formGroup.errors ? formGroup.errors : null);
    } else {
      return null;
    }
  };
}

export function greaterThan(otherControlName: string, compareKey?: string, compareLabel?: string) {
  return (control: AbstractControl): { [key: string]: any } | null => {

    if (!control.parent || !control.value) {
      return null;
    }

    const compareControl = control.parent.get(otherControlName);
    const thisValue = control.value && compareKey ? control.value[control.value && compareKey] : control.value;
    if (compareControl) {
      const otherValue = compareControl.value && compareKey ? compareControl.value[compareKey] : compareControl.value;
      if (+thisValue >= +otherValue) {
        return null;
      }
    }

    return {
      greaterThan: compareLabel
    }
  };
}

export function lessThan(otherControlName: string, compareKey?: string, compareLabel?: string) {
  return (control: AbstractControl): { [key: string]: any } | null => {

    if (!control.parent || !control.value) {
      return null;
    }

    const compareControl = control.parent.get(otherControlName);
    const thisValue = control.value && compareKey ? control.value[control.value && compareKey] : control.value;
    if (compareControl) {
      const otherValue = compareControl.value && compareKey ? compareControl.value[compareKey] : compareControl.value;
      if (+thisValue <= +otherValue || !otherValue) {
        return null;
      }
    }

    return {
      lessThan: compareLabel
    }
  };
}

export function DuplicatedItem(formGroup: FormGroup, _element: string, _elementList?: string[]) {
  return (): ValidationErrors | null => {
    const element = formGroup.get(_element);
    if (!element || !_elementList) {
      return null;
    }
    let mainValue;
    if (element.value?.endsWith(' ')) {
      mainValue = element.value?.trim();
    } else {
      mainValue = element.value
    }
    return (element.value && _elementList && _elementList.includes(mainValue)) ? { duplicated: true } : (formGroup.errors ? formGroup.errors : null);
  };
}

export function DpsRatioJustZero(formGroup: FormGroup, otherControlNameList: string[]): ValidatorFn {
  return (): ValidationErrors | null => {
    let profitType;
    let profit;
    let firstSeason;
    let secondSeason;
    let thirdSeason;
    let fourthSeason;

    if(!formGroup) {
      return null;
    }

    profitType = formGroup.get(otherControlNameList[0]);
    profit = formGroup.get(otherControlNameList[1]);
    firstSeason = formGroup.get(otherControlNameList[2]);
    secondSeason = formGroup.get(otherControlNameList[3]);
    thirdSeason = formGroup.get(otherControlNameList[4]);
    fourthSeason = formGroup.get(otherControlNameList[5]);

    if(Number(formGroup.get('dpsRatio')?.value) == 0) {
      return null
    }

    return ((profitType && profitType.value && profit && Number(profit.value) < 0) || (profitType && !profitType.value && firstSeason && secondSeason && thirdSeason && fourthSeason &&
      (Number(firstSeason.value) + Number(secondSeason.value) + Number(thirdSeason.value) + Number(fourthSeason.value)) < 0)) ? { dpsRatioJustZero: true } : (formGroup.errors ? formGroup.errors : null);
  };
}

export function minMaxValidator(min: number, max: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = +Commas.removeCommas(control.value);
    if (value !== null && (value < min || value > max)) {
      return { minMax: { value, min, max } }; // Return error if the value is out of range
    }
    return null; // No error, validation passed
  };
}

export function greater(otherControl: AbstractControl) {
  return (control: AbstractControl): { [key: string]: any } | null => {
    const value = +Commas.removeCommas(control.value);
    const otherValue = +Commas.removeCommas(otherControl.value);
    if(otherControl.hasError('lesser') && value && otherValue && value >= otherValue) {
      const errors = otherControl.errors ? otherControl.errors : null;
      if(errors && errors.hasOwnProperty('lesser')) {
        delete errors['lesser'];
      }
      if (errors && Object.keys(errors) && Object.keys(errors).length > 0 ) {
        otherControl.setErrors(errors);
      } else {
        otherControl.setErrors(null);
      }
    }
    if (value !== null && ((value < otherValue) || isNaN(value))) {
      return { greater: { value, otherValue} }; // Return error if the value is out of range
    }
    return null; // No error, validation passed
  };
}

export function lesser(otherControl: AbstractControl) {
  return (control: AbstractControl): { [key: string]: any } | null => {
    const value = +Commas.removeCommas(control.value);
    const otherValue = +Commas.removeCommas(otherControl.value);
    if(otherControl.hasError('greater') && value && otherValue && value <= otherValue) {
      const errors = otherControl.errors ? otherControl.errors : null;
      if(errors && errors.hasOwnProperty('greater')) {
        delete errors['greater'];
      }
      if (errors && Object.keys(errors) && Object.keys(errors).length > 0 ) {
        otherControl.setErrors(errors);
      } else {
        otherControl.setErrors(null);
      }

    }
    if (value !== null && (value > otherValue || isNaN(value))) {
      return { lesser: { value, otherValue } }; // Return error if the value is out of range
    }
    return null; // No error, validation passed
  };
}
