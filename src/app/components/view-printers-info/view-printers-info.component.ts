import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  standalone: false,
  // Angular 22 makes OnPush the default; this app was written for eager change detection
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-view-printers-info',
  templateUrl: './view-printers-info.component.html',
  styleUrls: ['./view-printers-info.component.css']
})
export class ViewPrintersInfoComponent implements OnInit {
  editingName: boolean = false;
  valueName: string = "";

  @Input() selectedPrinter;

  constructor() { }

  ngOnInit(): void {
  }

  CloseEditingMode() {
    this.editingName = false;
  }

  OnEditName() {
    this.CloseEditingMode();
    this.valueName = this.selectedPrinter.name;
    this.editingName = true;
  }

  OnEditNameSave() {
    this.CloseEditingMode();
  }
}
