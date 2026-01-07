import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iusers } from 'src/app/shared/model/users';
import { UsersService } from 'src/app/shared/services/users.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.scss']
})
export class UserCardComponent implements OnInit {
  userObj!: Iusers
  constructor(private _activated: ActivatedRoute,
    private _usersService: UsersService,
    private _dialog: MatDialog,
    private _route: Router,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.getUser()
  }

  getUser() {
    this._activated.paramMap.subscribe(param => {
      let id = param.get('id')
      if (id) {
        this._usersService.fetchUser(id).subscribe({
          next: data => {
            this.userObj = data
            console.log(this.userObj);
          },
          error: err => {
            console.log(err);

          }
        })
      }
    })
  }

  onRemove(id: string) {
    console.log(id);

    let matCoFig = new MatDialogConfig()
    matCoFig.width = '400px';
    matCoFig.disableClose = true

    let dialogRef = this._dialog.open(GetConfirmComponent, matCoFig);
    dialogRef.afterClosed().subscribe({
      next: res => {

        if (res) {
          this._usersService.removeUser(id).subscribe({
            next: data => {
       this._snackBar.openSnackBar(`user removed succesfully!`)
              this._route.navigate(['/users'])

            },
            error: err => {
              console.log(err);

            }
          })
        }
      }
    })


  }



}

