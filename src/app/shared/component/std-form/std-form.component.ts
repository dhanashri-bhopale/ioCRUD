import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from '../../model/std';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit, OnChanges {
  isInEditMode : boolean = false
  @ViewChild('stdForm') stdForm !: NgForm
  @Output() emitNewStd : EventEmitter<Istd> = new EventEmitter<Istd>()
  @Output() emitUpdateStd : EventEmitter<Istd> = new EventEmitter<Istd>()
  @Input() editObj !: Istd

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['editObj']['currentValue']){
      this.stdForm.form.patchValue(changes['editObj']['currentValue'])
      this.isInEditMode = true
    }
  }

  onAdd(){
    if(this.stdForm.valid){
      let stdObj: Istd = {...this.stdForm.value, id: Date.now().toString()}
      this.emitNewStd.emit(stdObj)
    }
  }

  onUpdate(){
    if(this.stdForm.valid){
      let updatedObj : Istd = {
        ...this.stdForm.value, id: this.editObj.id
      }
      this.emitUpdateStd.emit(updatedObj)
      this.isInEditMode = false
      this.stdForm.reset()
    }
  }

}
