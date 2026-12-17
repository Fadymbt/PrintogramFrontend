import { Pipe, PipeTransform } from '@angular/core';
import { environment } from '../../environments/environment';

// The backend returns uploaded files as paths like /uploads/profile-pictures/x.png.
// Those live on the backend, so prefix them with its address. Anything else
// (the app's own /assets images, full URLs) is returned unchanged.
@Pipe({ name: 'fileUrl', standalone: false })
export class FileUrlPipe implements PipeTransform {
  transform(path: string | null | undefined): string {
    if (path?.startsWith('/uploads/')) return environment.base_url + path;
    return path ?? '';
  }
}
