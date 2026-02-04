import {
  ChangeDetectorRef,
  Component,
  ComponentRef,
  EventEmitter, HostBinding,
  Input,
  Output,
  ViewChild,
  ViewContainerRef
} from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";
import {CommonModule} from "@angular/common";

export interface ITabToggle {
  label: string;
  id?: number;
  isActive?: boolean;
  component?: any;
  tabData$?: Observable<any>;
}

@Component({
  selector: 'app-tab-form',
  templateUrl: './tab-form.component.html',
  styleUrls: ['./tab-form.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class TabFormComponent {

  @Input() tabs!: ITabToggle[];
  @Input() position: 'center' | 'start' | 'end' = 'start';
  @Input() tabClass!: string;
  @Input() hostClass!: string;
  @Input() activeTabNormal!: Observable<string>;
  @Output() activeTab = new EventEmitter<ITabToggle>();
  @Output() receivedDataEmmit = new EventEmitter<any>();
  @ViewChild('view', { read: ViewContainerRef }) view!: ViewContainerRef;

  constructor(private cdRef: ChangeDetectorRef,) {}

  @HostBinding('class') get class() {
    if(this.hostClass && this.hostClass.includes('h-100')) {
      return 'h-100'
    }
    return
  }

  ngOnInit() {
    this.tabs.map((tab, index) => {
      tab.id = Math.random();
      if (!tab.hasOwnProperty('isActive')) {
        tab.isActive = false;
      }
      return tab;
    });

    if(this.activeTabNormal) {
      this.activeTabNormal.subscribe((res) => {
        if (this.tabs && this.tabs.length > 0) {
          const selectedTab = this.tabs.find((tab) => tab.label == res)
          if(selectedTab) {
            this.setIsActiveTab(selectedTab, false)
          }
        }
      })
    }

  }

  ngAfterViewInit() {
    const activeTab = this.tabs.find((tab) => tab.isActive);
    if (activeTab) {
      this.setIsActiveTab(activeTab, false)
    } else {
      this.setIsActiveTab(this.tabs[0])
    }
    this.cdRef.detectChanges();
  }

  setIsActiveTab(activeTab: any, isEmit: boolean = true) {
    this.tabs.forEach(tab => tab.isActive = false)
    activeTab.isActive = true;
    if(isEmit) this.activeTab.emit(activeTab);
    if (activeTab.hasOwnProperty('component') && activeTab.hasOwnProperty('tabData$')) {
      this.loadTabs(activeTab?.component, activeTab.tabData$)
    } else if(activeTab.hasOwnProperty('component') && !activeTab.hasOwnProperty('tabData$')) {
      this.loadTabs(activeTab?.component)
    }
  }

  loadTabs(tabComponent: any, tabData$?: Observable<any>, tabIndex?: number) {
    if(this.view) {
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

}
