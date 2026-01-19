import { Component, OnInit } from '@angular/core';
import { Inotes } from '../../model/notes';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-notes-dashboard',
  templateUrl: './notes-dashboard.component.html',
  styleUrls: ['./notes-dashboard.component.scss']
})
export class NotesDashboardComponent implements OnInit {
  getEditObj !: Inotes
  constructor(
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
  }

  notesArr : Array<Inotes> = [
    {
      id: '123',
      title: 'Meeting Notes',
      description: 'Discuss project timeline and assign tasks to the team members.'
    },
    {
      id: '124',
      title: 'Shopping List',
      description: 'Milk, Bread, Eggs, Fruits, Vegetables.'
    }
  ]

  getNewNotes(notes: Inotes){
    this.notesArr.unshift(notes)

    this._snackBar.openSnackBar(`Your Notes Added Successfully!!!`)
  }

  getRemove(id: string){
    let getIndex = this.notesArr.findIndex(n => n.id === id)
    this.notesArr.splice(getIndex, 1)

    this._snackBar.openSnackBar(`Your Notes Removed Successfully!!!`)
  }

  getEditNotes(notes: Inotes){
    this.getEditObj = notes
  }

  getUpdate(notes: Inotes){
    let getIndex = this.notesArr.findIndex(n => n.id === notes.id)
    this.notesArr[getIndex] = notes

    this._snackBar.openSnackBar(`Your Notes Updated Successfully!!!`)
  }

}
