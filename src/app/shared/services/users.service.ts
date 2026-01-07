import { Injectable } from '@angular/core';
import { Iusers } from '../model/users';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  constructor() { }


  usersArr: Array<Iusers> = [
    {
      id: '101',
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      role: 'Admin',
      profileImg: 'https://i.pravatar.cc/300?img=12',
      isActive: true,
    },
    {
      id: '102',
      name: 'Anita Verma',
      email: 'anita@gmail.com',
      role: 'User',
      profileImg: 'https://i.pravatar.cc/300?img=47',
      isActive: true,
    },
    {
      id: '103',
      name: 'Amit Patil',
      email: 'amit@gmail.com',
      role: 'Manager',
      profileImg: 'https://i.pravatar.cc/300?img=15',
      isActive: false,
    },
    {
      id: '104',
      name: 'Sneha Kulkarni',
      email: 'sneha@gmail.com',
      role: 'User',
      profileImg: 'https://i.pravatar.cc/300?img=48',
      isActive: true,
    },
    {
      id: '105',
      name: 'Vikas Deshmukh',
      email: 'vikas@gmail.com',
      role: 'Manager',
      profileImg: 'https://i.pravatar.cc/300?img=18',
      isActive: true,
    },
    {
      id: '106',
      name: 'Pooja Mehta',
      email: 'pooja@gmail.com',
      role: 'User',
      profileImg: 'https://i.pravatar.cc/300?img=49',
      isActive: false,
    },
    {
      id: '107',
      name: 'Rohit Singh',
      email: 'rohit@gmail.com',
      role: 'Admin',
      profileImg: 'https://i.pravatar.cc/300?img=20',
      isActive: true,
    },
    {
      id: '108',
      name: 'Neha Joshi',
      email: 'neha@gmail.com',
      role: 'User',
      profileImg: 'https://i.pravatar.cc/300?img=50',
      isActive: true,
    },
    {
      id: '109',
      name: 'Sandeep Pawar',
      email: 'sandeep@gmail.com',
      role: 'Manager',
      profileImg: 'https://i.pravatar.cc/300?img=22',
      isActive: false,
    },
    {
      id: '110',
      name: 'Kavita Nair',
      email: 'kavita@gmail.com',
      role: 'User',
      profileImg: 'https://i.pravatar.cc/300?img=51',
      isActive: true,
    },
  ];

  fetchUser(id: string): Observable<Iusers> {
    const user = this.usersArr.find(u => u.id == id) as Iusers
    return of(user)
  }

  fetchUsers(): Observable<Iusers[]> {
    return of(this.usersArr);
  }

  createUser(user: Iusers): Observable<Iusers> {
    this.usersArr.unshift(user)
    return of(user)
  }

  updateUser(obj:Iusers) {
    let getIndex = this.usersArr.findIndex(t=> t.id==obj.id)
    this.usersArr[getIndex]=obj
    return of(obj)
  }

  removeUser(id: string): Observable<string> {
  // this.usersArr = this.usersArr.filter(user => user.id !== id);
  // return of(id);
  let getIndex = this.usersArr.findIndex(f=>f.id === id)
  this.usersArr.splice(getIndex, 1)
  return of(id)
}

}
