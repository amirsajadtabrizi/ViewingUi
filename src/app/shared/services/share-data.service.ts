import { Injectable } from '@angular/core';
import {BehaviorSubject, Subject} from "rxjs";
import {HttpClient} from "@angular/common/http";

export interface IEvent {
  name: string;
  data: BehaviorSubject<any>;
  time: number | null;
}

@Injectable({providedIn: 'root'})
export class ShareDataService {

  constructor(private httpClient: HttpClient) { }

  private events: IEvent[] = [];
  selectedFinancialReportValue$ = new Subject<any>();
  selectedInstrumentValue$ = new Subject<any>();


  /**
   *
   * @param eventName event name.
   * @description get data with special name if exist. return `null` if not exist.
   */
  getData(eventName: string): IEvent {
    const findEvent = this.events.find(event => event.name.toLocaleLowerCase() === eventName.toLocaleLowerCase());
    if (findEvent) {
      return findEvent;
    }
    const newNullData: IEvent = { name: eventName, data: new BehaviorSubject(null), time: null };
    this.events.push(newNullData);
    return newNullData;
  }

  /**
   *
   * @param eventName event name.
   * @param data event data.
   * @description set data to events, if exist override new data.
   */
  setData(eventName: string, data: any) {
    const findEvent = this.events.find(event => event.name === eventName);
    if (findEvent) {
      findEvent.data.next(data);
    } else {
      const newData = { name: eventName, data: new BehaviorSubject(data), time: Date.now() };
      this.events.push(newData);
    }
  }

  /**
   *
   * @param eventName event name.
   * @returns `true` if exist event, `false` if not exist.
   */
  hasData(eventName: string): boolean {
    const findEvent = this.events.find(event => event.name === eventName);
    if (findEvent) {
      return true;
    }
    return false;
  }

  /**
   * @returns list of current events name `string[]`
   */
  getEventsName(): string[] {
    return this.events.map(event => event.name);
  }

  clearEvents() {
    this.events.forEach(event => {
      event.data.complete();
      event.data.unsubscribe();
    });
    this.events = [];
  }

  ngOnDestroy() {
    this.clearEvents();
  }
}
