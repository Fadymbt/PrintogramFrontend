import { Component, Inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  standalone: false,
  // Angular 22 makes OnPush the default; this app was written for eager change detection
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-gcode-previewer-dialog',
  templateUrl: './gcode-previewer-dialog.component.html',
  styleUrls: ['./gcode-previewer-dialog.component.css'],
})
export class GcodePreviewerDialogComponent implements OnInit {
  gcode: string;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string,
    private dialogRef: MatDialogRef<GcodePreviewerDialogComponent>
  ) {}

  ngOnInit(): void {
    this.gcode = this.data;
  }
}
