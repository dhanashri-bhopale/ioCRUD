import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Inotes } from '../../model/notes';

@Component({
  selector: 'app-notes-form',
  templateUrl: './notes-form.component.html',
  styleUrls: ['./notes-form.component.scss']
})
export class NotesFormComponent implements OnInit, OnChanges {
  @ViewChild('notesForm') notesForm !: NgForm
  @Output() emitNewNotes : EventEmitter<Inotes> = new EventEmitter<Inotes>()
  @Output() emitUpdateNotes : EventEmitter<Inotes> = new EventEmitter<Inotes>()
  @Input() editObj !: Inotes
  isInEditMode : boolean = false

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['editObj']['currentValue']){
      this.notesForm.form.patchValue(changes['editObj']['currentValue'])
      this.isInEditMode = true
    }
  }

  onAdd(){
    if(this.notesForm.valid){
      let notesObj : Inotes = {...this.notesForm.value, id: Date.now().toString()}
      this.emitNewNotes.emit(notesObj)
    }
  }

  onUpdate(){
    if(this.notesForm.valid){
      let updatedObj : Inotes ={...this.notesForm.value, id: this.editObj.id}
      this.emitUpdateNotes.emit(updatedObj)
      this.isInEditMode = false
      this.notesForm.reset()
    }
  }

}
