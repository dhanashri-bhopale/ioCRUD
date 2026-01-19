import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from '../../model/std';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-std-list',
  templateUrl: './std-list.component.html',
  styleUrls: ['./std-list.component.scss']
})
export class StdListComponent implements OnInit {
  @Input() stdObj !: Array<Istd>
  @Output() emitRemove : EventEmitter<string> = new EventEmitter<string>()
  @Output() emitEdit : EventEmitter<Istd> = new EventEmitter<Istd>()

  constructor(
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackById(index: number, std: Istd){
    return std.id
  }

  onRemove(std: Istd){
    let matConfig = new MatDialogConfig
    matConfig.disableClose = true
    matConfig.data = `Are You Sure You Want to Remove The Student ${std.fname} ${std.lname}`

    let matDialogRef = this._matDialog.open(GetConfirmComponent, matConfig)
    matDialogRef.afterClosed()
    .subscribe(res => {
      if(res){
        this.emitRemove.emit(std.id)
      }
    })
  }

  onEdit(std: Istd){
    this.emitEdit.emit(std)
  }

}
