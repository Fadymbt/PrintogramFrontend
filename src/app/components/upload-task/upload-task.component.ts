import { Component, Input, OnDestroy, OnInit, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { HttpEventType } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { FileService } from '../../service/file.service';

@Component({
  standalone: false,
  // Angular 22 makes OnPush the default; this app was written for eager change detection
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-upload-task',
  templateUrl: './upload-task.component.html',
  styleUrls: ['./upload-task.component.css'],
})
export class UploadTaskComponent implements OnInit, OnDestroy {
  @Input() file: File;
  @Input() index: number;
  @Output() fileToRemove: EventEmitter<File> = new EventEmitter<File>();

  percentage = 0;
  bytesTransferred = 0;
  totalBytes = 0;
  error = '';
  private upload?: Subscription;

  constructor(private fileService: FileService) {}

  ngOnInit(): void {
    this.uploadFile();
  }

  ngOnDestroy(): void {
    this.upload?.unsubscribe();
  }

  uploadFile() {
    this.totalBytes = this.file.size;
    this.upload = this.fileService.uploadFile(this.file).subscribe({
      next: (event) => {
        if (event.type === HttpEventType.UploadProgress) {
          this.bytesTransferred = event.loaded;
          this.totalBytes = event.total ?? this.file.size;
          this.percentage = (event.loaded / this.totalBytes) * 100;
        } else if (event.type === HttpEventType.Response) {
          this.fileToRemove.emit(this.file);
        }
      },
      error: (error) => {
        this.error = error;
      },
    });
  }

  // Unsubscribing aborts the HTTP request
  cancel() {
    this.upload?.unsubscribe();
    this.fileToRemove.emit(this.file);
  }
}
