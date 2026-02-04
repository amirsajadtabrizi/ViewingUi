import {
  ChangeDetectorRef,
  Component,
  ComponentRef,
  EventEmitter, HostBinding,
  Input,
  Output, SimpleChanges,
  ViewChild,
  ViewContainerRef
} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {BehaviorSubject, Observable} from "rxjs";

import {ITabToggle} from "@shared/models";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-tab-toggle',
  templateUrl: './tab-toggle.component.html',
  styleUrls: ['./tab-toggle.component.scss'],
  standalone: true,
  imports:[
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class TabToggleComponent {

  @Input() tabs!: ITabToggle[];
  @Input() position!: 'center' | 'start' | 'end';
  @Input() tabClass!: string;
  @Input() hostClass!: string;
  @Input() activeTabToggle!: BehaviorSubject<any>;
  @Input() changeActiveTabToggle!: boolean;
  @Input() createTabToggle!: boolean;
  @Output() activeTab = new EventEmitter<ITabToggle>();
  @Output() receivedDataEmmit = new EventEmitter<any>();
  @ViewChild('view', { read: ViewContainerRef }) view!: ViewContainerRef;

  tabFormControl = new FormControl();
  maxWidth$ = new BehaviorSubject<any>(null);
  tabToggle!: any;

  constructor(private cdRef: ChangeDetectorRef,) {
  }

  @HostBinding('class') get class() {
    if(this.hostClass) {
      if(this.hostClass.includes('h-100') && this.hostClass.includes('d-flex-column')) {
        return 'd-flex-column h-100'
      } else if(!this.hostClass.includes('h-100') && this.hostClass.includes('d-flex-column')) {
        return 'd-flex-column'
      } else if(this.hostClass.includes('h-100') && !this.hostClass.includes('d-flex-column')) {
        return 'h-100'
      }
    }
    return
  }

  ngOnInit() {
    if (this.activeTabToggle) {
      this.activeTabToggle.subscribe((active) => {
        this.tabToggle = active;
        const tab = this.tabs.find((tab) => tab.label == active.label);
        if(tab) {
          this.setIsActiveTab(tab)
        }
      })
    }


    this.tabs.map((tab, index) => {
      tab.id = Math.random();
      if (!tab.hasOwnProperty('isActive')) {
        tab.isActive = false;
      }
      return tab;
    });


    this.createTab();


    this.tabFormControl.valueChanges.subscribe((val) => {
      let main = document.getElementsByClassName(this.tabClass)[0] as HTMLElement;
      const glider = main?.getElementsByClassName('glider')[0] as HTMLElement;

      const activeTab = this.tabs.find((tab) => tab.id == val);
      if(activeTab) {
        this.setIsActiveTab(activeTab);
        this.activeTab.emit(activeTab);
        if (activeTab.hasOwnProperty('component') && activeTab.hasOwnProperty('tabData$')) {
          this.loadTabs(activeTab?.component, activeTab.tabData$)
        } else if(activeTab.hasOwnProperty('component') && !activeTab.hasOwnProperty('tabData$')) {
          this.loadTabs(activeTab?.component)
        }
      }

      const activeTabIndex = this.tabs.findIndex((tab) => tab.id == val);
      if(glider && this.maxWidth$.getValue()) {
        glider.style.display = 'inline-flex';
        glider.style.right = `${activeTabIndex*Number(this.maxWidth$.getValue()) + (activeTabIndex + 1)*5}px`;
      }
    })
  }

  createTab() {
    setTimeout(() => {
      let main = document.getElementsByClassName(this.tabClass)[0] as HTMLElement;
      if(main) {
        let tabWidths: number[] = [];
        const tabs = main.getElementsByClassName('tab--toggle') as HTMLCollection;
        Array.prototype.slice.call(tabs).forEach((tab, index) => {
          tabWidths.push(Math.ceil(Number(tab.offsetWidth)))
        })

        if(Math.max(...tabWidths)%2 == 0) {
          this.maxWidth$.next(Math.max(...tabWidths) + 20)
        } else {
          this.maxWidth$.next(Math.max(...tabWidths) + 21)
        }


        let radioButtons = document.getElementsByName(this.tabClass);
        Array.prototype.slice.call(radioButtons).forEach((radio, index) => {
          if (radio.checked) {
            const glider = main.getElementsByClassName('glider')[0] as HTMLElement;
            glider.style.right = `${index*this.maxWidth$.getValue() + (index+1)*5}px`;
          }
        })

        const glider = main.getElementsByClassName('glider')[0] as HTMLElement;
        if(this.createTabToggle) {
          glider.style.display = 'none';
          this.createTabToggle = false
        }
      }

    }, 0)
  }

  ngOnChanges(changes: SimpleChanges) {
    if(this.changeActiveTabToggle) {
      const tab = this.tabs.find((tab) => tab?.label == this.tabToggle?.label);
      if(tab && tab.id && this.changeActiveTabToggle) {
        this.tabFormControl.setValue(tab.id)
      }
    }
    if(this.createTabToggle) {
      setTimeout(() => {
        this.createTab();
      }, 100)

    }
  }

  ngAfterViewInit() {
    const activeTab = this.tabs.find((tab) => tab.isActive);
    if (activeTab) {
      this.setIsActiveTab(activeTab)
      this.tabFormControl.setValue(activeTab.id);
    } else {
      this.setIsActiveTab(this.tabs[0])
      //this.tabs[0].isActive = true;
      this.tabFormControl.setValue(this.tabs[0].id);
    }
    this.cdRef.detectChanges();
  }

  setIsActiveTab(activeTab: any) {
    this.tabs.forEach(tab => tab.isActive = false)
    activeTab.isActive = true;
  }

  loadTabs(tabComponent: any, tabData$?: Observable<any>, tabIndex?: number) {
    this.view.clear();
    let componentRef: ComponentRef<typeof tabComponent> = this.view.createComponent(tabComponent);
    componentRef.instance.data = tabData$;
    if(componentRef.instance.output) {
      componentRef.instance.output.subscribe((results: any) => {
        this.receivedDataEmmit.emit(results);
      });
    }
  }
}
