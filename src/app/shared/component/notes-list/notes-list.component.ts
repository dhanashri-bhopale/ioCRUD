import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Inotes } from '../../model/notes';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-notes-list',
  templateUrl: './notes-list.component.html',
  styleUrls: ['./notes-list.component.scss']
})
export class NotesListComponent implements OnInit {
  @Input() notesObj !: Array<Inotes>
  @Output() emitRemove : EventEmitter<string> = new EventEmitter<string>()
  @Output() emitEdit : EventEmitter<Inotes> = new EventEmitter<Inotes>()

  constructor(
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackById(index: number, notes: Inotes){
    return notes.id
  }

  onRemove(notes: Inotes){
      let matConfig = new MatDialogConfig()
      matConfig.disableClose = true
      matConfig.data = `Are You Sure, You Want to Remove This Notes?`
  
      let matDialogRef = this._matDialog.open(GetConfirmComponent, matConfig)
      matDialogRef.afterClosed()
      .subscribe(res => {
        if(res){
          this.emitRemove.emit(notes.id)
        }
      })
    }

  onEdit(notes: Inotes){
    this.emitEdit.emit(notes)
  }

}
