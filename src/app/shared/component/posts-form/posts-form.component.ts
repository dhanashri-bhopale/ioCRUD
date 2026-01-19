import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from '../../model/posts';

@Component({
  selector: 'app-posts-form',
  templateUrl: './posts-form.component.html',
  styleUrls: ['./posts-form.component.scss']
})

export class PostsFormComponent implements OnInit, OnChanges {
  isInEditMode : boolean = false
  @ViewChild('postForm') postForm !: NgForm
  @Output() emitNewPost : EventEmitter<Ipost> = new EventEmitter<Ipost>()
  @Input() editObj !: Ipost
  @Output() emitUpdatePost : EventEmitter<Ipost> = new EventEmitter<Ipost>()


  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['editObj']['currentValue']){
      this.postForm.form.patchValue(changes['editObj']['currentValue'])
      this.isInEditMode = true
    }
  }

  onAdd(){
    if(this.postForm.valid){
      let postObj: Ipost = {...this.postForm.value, id: Date.now().toString()}
      this.emitNewPost.emit(postObj)
    }
  }

  onUpdate(){
    if(this.postForm.valid){
      let updatedObj : Ipost = {...this.postForm.value, id: this.editObj.id}
      this.emitUpdatePost.emit(updatedObj)
      this.isInEditMode = false
      this.postForm.reset()
    }
  }

}
