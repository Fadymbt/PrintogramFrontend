import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { PrinterService } from '../../service/printer.service';

@Component({
  standalone: false,
  // Angular 22 makes OnPush the default; this app was written for eager change detection
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-view-printers-add',
  templateUrl: './view-printers-add.component.html',
  styleUrls: ['./view-printers-add.component.css']
})
export class ViewPrintersAddComponent implements OnInit {
  valueName: string;
  valueAddress: string;
  valuePort: string;
  valueAPI: string;
  valueCamera: string;

  constructor(private selfRef: MatDialogRef<ViewPrintersAddComponent>, private printerService: PrinterService) { }

  ngOnInit(): void {
  }

  addPrinter() {
    this.printerService.addPrinter(this.valueName).subscribe(
      (res) => {
        this.selfRef.close();
      },
      (error) => {
        console.log(error);
        this.selfRef.close();
      },
    );
  }
}
