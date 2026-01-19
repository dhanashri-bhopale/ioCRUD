import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatDialogModule} from '@angular/material/dialog';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { TodoDashboardComponent } from './shared/component/todo-dashboard/todo-dashboard.component';
import { TodoFormComponent } from './shared/component/todo-form/todo-form.component';
import { TodoListComponent } from './shared/component/todo-list/todo-list.component';
import { StdDashboardComponent } from './shared/component/std-dashboard/std-dashboard.component';
import { StdFormComponent } from './shared/component/std-form/std-form.component';
import { StdListComponent } from './shared/component/std-list/std-list.component';
import { PostsDashboardComponent } from './shared/component/posts-dashboard/posts-dashboard.component';
import { PostsFormComponent } from './shared/component/posts-form/posts-form.component';
import { PostsCardsComponent } from './shared/component/posts-cards/posts-cards.component';
import { NotesDashboardComponent } from './shared/component/notes-dashboard/notes-dashboard.component';
import { NotesFormComponent } from './shared/component/notes-form/notes-form.component';
import { NotesListComponent } from './shared/component/notes-list/notes-list.component';
import { GetConfirmComponent } from './shared/component/get-confirm/get-confirm.component';

@NgModule({
  declarations: [
    AppComponent,
    TodoDashboardComponent,
    TodoFormComponent,
    TodoListComponent,
    StdDashboardComponent,
    StdFormComponent,
    StdListComponent,
    PostsDashboardComponent,
    PostsFormComponent,
    PostsCardsComponent,
    NotesDashboardComponent,
    NotesFormComponent,
    NotesListComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
