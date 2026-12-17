import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { User } from '../../models/user';
import { Observable, Subscription } from 'rxjs';
import { AuthenticationService } from '../../service/authentication-service.service';
import { MatDialog } from '@angular/material/dialog';
import { ChangePasswordComponent } from '../authentication/change-password/change-password.component';
import { HttpEventType } from '@angular/common/http';
import { UserService } from '../../service/user.service';

@Component({
  standalone: false,
  // Angular 22 makes OnPush the default; this app was written for eager change detection
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css'],
})
export class UserProfileComponent implements OnInit {
  user: User;
  cannotUpload = '';
  profilePicFile: File;
  isShown: boolean = false;
  rejex = /(?:\.([^.]+))?$/;
  AdminStatus$: Observable<boolean>;
  changePasswordString: string = 'Change Password';
  userProfilePicSrc: string = '/assets/images/default.jpeg';

  percentage: number | null = null;
  private upload?: Subscription;

  constructor(
    private authentication: AuthenticationService,
    private changeDialog: MatDialog,
    private authenticationService: AuthenticationService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    let currentUser = JSON.parse(localStorage.getItem('currentUser')).user;
    this.AdminStatus$ = this.authentication.isAdminAsObservable();
    this.user = new User();
    this.user.setter(
      currentUser.first_name,
      currentUser.last_name,
      currentUser.user_name,
      currentUser.email,
      '',
      this.AdminStatus$ ? 'Admin' : 'User',
      currentUser.profile_picture
    );
    console.log(this.user);
    this.userProfilePicSrc = this.user.profile_picture;
    if (this.user.profile_picture === undefined) {
      this.userProfilePicSrc = '/assets/images/default.jpeg';
    }
    console.log(this.userProfilePicSrc);
  }

  /* maybe this function is not needed anymore for the dialog pop up, as the button can always display "change password" */
  showChangePassword() {
    this.isShown = !this.isShown;
    this.isShown
      ? (this.changePasswordString = 'Cancel')
      : (this.changePasswordString = 'Change Password');
  }

  openChangeDialog() {
    this.changeDialog.open(ChangePasswordComponent);
  }

  openProfilePicDialog() {
    this.changeDialog.open(ChangePasswordComponent);
    /* yet to be implemented */
  }

  onDrop(files: FileList) {
    const file = files.item(0);
    const extension = file ? this.rejex.exec(file.name)[1]?.toLowerCase() : '';
    if (!file || !['png', 'jpeg', 'jpg'].includes(extension)) {
      this.cannotUpload =
        'File format not supported... Please use .png, .jpeg, or .jpg';
      return;
    }

    this.cannotUpload = '';
    this.profilePicFile = file;
    this.percentage = 0;
    this.upload = this.userService.updateUserProfilePicture(file).subscribe({
      next: (event) => {
        if (event.type === HttpEventType.UploadProgress && event.total) {
          this.percentage = (event.loaded / event.total) * 100;
        } else if (event.type === HttpEventType.Response && event.body) {
          this.userProfilePicSrc = event.body.profile_picture;
          this.authenticationService.setUserProfilePicture(
            event.body.profile_picture
          );
          this.percentage = null;
        }
      },
      error: (error) => {
        this.cannotUpload = error;
        this.percentage = null;
      },
    });
  }

  cancel() {
    this.upload?.unsubscribe();
    this.percentage = null;
  }
}
