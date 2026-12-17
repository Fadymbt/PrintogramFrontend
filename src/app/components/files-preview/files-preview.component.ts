import { Component, Input, OnInit, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../service/authentication-service.service';
import { FileService } from '../../service/file.service';
import { MatDialog } from '@angular/material/dialog';
import { GcodePreviewerDialogComponent } from '../dialogs/gcode-previewer-dialog/gcode-previewer-dialog.component';

@Component({
  standalone: false,
  // Angular 22 makes OnPush the default; this app was written for eager change detection
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-files-preview',
  templateUrl: './files-preview.component.html',
  styleUrls: ['./files-preview.component.css'],
})
export class FilesPreviewComponent implements OnInit {
  @Output() gcode: string;
  @Output() refreshFilesOut: EventEmitter<boolean> =
    new EventEmitter<boolean>();
  @Input() refreshFilesIn: boolean;
  downloadFiles: any = [];
  previewModelLoading = false;
  deleteSucess = '';
  error = '';

  constructor(
    private fileService: FileService,
    private gcodePreviewDialog: MatDialog,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit(): void {
    this.gcode = '';
    this.getFiles();
  }

  getFiles() {
    this.fileService.getFiles().subscribe(
      (res) => {
        this.downloadFiles = res;
      },
      (error: any) => {
        this.error = error;
      }
    );
    this.refreshFilesOut.emit(false);
  }

  previewModel(file: any) {
    this.deleteModelContext();
    this.previewModelLoading = true;
    this.fileService.getFileAsString(file._id).subscribe(
      (res) => {
        this.gcode = res.data;
        this.openGCodePreviewerDialog();
        this.previewModelLoading = false;
      },
      (error) => {
        console.log(error);
        this.previewModelLoading = false;
      }
    );
  }

  // The backend deletes both the stored file and its database entry
  deleteFile(file) {
    this.deleteModelContext();
    this.fileService.deleteFile(file).subscribe({
      next: (res: any) => {
        this.deleteSucess = res.message;
        this.getFiles();
      },
      error: (error: any) => {
        this.error = error;
      },
    });
  }

  deleteModelContext() {
    let canvas = <HTMLCanvasElement>(
      document.getElementById('gcode-renderer-canvas')
    );
    if (canvas !== null) {
      console.log(canvas);
      let gl = canvas.getContext('webgl');
      gl.getExtension('WEBGL_lose_context').loseContext();
    }
  }

  openGCodePreviewerDialog() {
    let gcodePreviewDialogRef = this.gcodePreviewDialog.open(
      GcodePreviewerDialogComponent,
      {
        data: this.gcode,
      }
    );

    gcodePreviewDialogRef.beforeClosed().subscribe(() => {
      this.deleteModelContext();
    });
  }

  getDate(timePosted) {
    let startTime = new Date(timePosted);
    startTime = new Date(startTime.getTime());
    const month = startTime.toLocaleString('default', { month: 'long' });
    return month + ' ' + startTime.getDate() + ', ' + startTime.getFullYear();
  }

  showPreviewButtonText() {
    if (this.previewModelLoading) {
      return '<span *ngIf="previewModelLoading" class="spinner-border spinner-border-sm me-1"></span>';
    } else {
      return '<i *ngIf="!previewModelLoading" class="fa fa-eye"></i>';
    }
  }

  FadeOutSuccessMsg() {
    setTimeout(() => {
      this.deleteSucess = '';
    }, 4000);
    return '';
  }
}
