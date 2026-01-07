import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iusers } from 'src/app/shared/model/users';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';
import { UsersService } from 'src/app/shared/services/users.service';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  EditId!: string
  isInEditMode: boolean = false
  @ViewChild('userForm') userFormRef!: NgForm
  constructor(private _route: Router,
    private _activated: ActivatedRoute,
    private _userService: UsersService,
    private _uuidService: UuidService,
    private _snackBar:SnackbarService

  ) { }

  ngOnInit(): void {
    this.userEdit()
  }

  addUser() {
    if (this.userFormRef.valid) {

      let obj: Iusers = { ...this.userFormRef.value, id: this._uuidService.uuid() }
      this._userService.createUser(obj).subscribe({
        next: res => {
          this._snackBar.openSnackBar(`user added successfully!!!!`)
          this._route.navigate(['/users'])

        },
        error: err => {
          console.log(err);

        }
      })
    }

  }


  userEdit() {
    this._activated.paramMap.subscribe((param) => {
      this.EditId  = param.get('id')!
      if (this.EditId) {
        this.isInEditMode = true
        //API CALL
        this._userService.fetchUser(this.EditId).subscribe({
          next: data => {
            console.log(data);
            setTimeout(() => {
              this.userFormRef.form.patchValue(data)
            }, 0);
          }
        })
      }
    })

  }


  userUpdate() {
    let updated_Obj: Iusers = {
      ...this.userFormRef.value, id: this.EditId
    }
    this._userService.updateUser(updated_Obj).subscribe({
      next:res=>{
        this._snackBar.openSnackBar(`user updated successfully!!! `)
        this.isInEditMode= false
        this._route.navigate(['/users'])
      },
      error:err=>{
        console.log(err);
        
      }
    })
  }


}
