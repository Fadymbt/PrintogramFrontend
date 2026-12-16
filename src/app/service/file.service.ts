import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FileService {
  constructor(private http: HttpClient) {}

  // Sends a G-code file to the backend, which stores it and records it for the logged-in user.
  // `observe: 'events'` lets the caller show upload progress.
  uploadFile(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${environment.base_url}/file/upload`, formData, {
      reportProgress: true,
      observe: 'events',
    });
  }

  deleteFile(file: any) {
    return this.http.post(`${environment.base_url}/file/deleteFile`, {
      file,
    });
  }

  getFiles() {
    return this.http.get(`${environment.base_url}/file/getFiles`);
  }

  getFileAsString(_id: String) {
    return this.http.post<any>(`${environment.base_url}/file/getFileAsString`, {
      _id,
    });
  }
}
