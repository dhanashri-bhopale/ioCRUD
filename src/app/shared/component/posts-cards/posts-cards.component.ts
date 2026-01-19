import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ipost } from '../../model/posts';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-posts-cards',
  templateUrl: './posts-cards.component.html',
  styleUrls: ['./posts-cards.component.scss']
})
export class PostsCardsComponent implements OnInit {
  @Input() postObj !: Array<Ipost>
  @Output() emitRemove : EventEmitter<string> = new EventEmitter<string>()
  @Output() emitEdit : EventEmitter<Ipost> = new EventEmitter<Ipost>()

  constructor(
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackByid(index: number, post: Ipost){
    return post.id
  }

  onRemove(post: Ipost){
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true
    matConfig.data = `Are You Sure, You Want to Remove This Post?`

    let matDialogRef = this._matDialog.open(GetConfirmComponent, matConfig)
    matDialogRef.afterClosed()
    .subscribe(res => {
      if(res){
        this.emitRemove.emit(post.id)
      }
    })
  }

  onEdit(post: Ipost){
    this.emitEdit.emit(post)
  }

}
