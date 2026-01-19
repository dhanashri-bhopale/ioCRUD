import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../model/posts';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-posts-dashboard',
  templateUrl: './posts-dashboard.component.html',
  styleUrls: ['./posts-dashboard.component.scss']
})
export class PostsDashboardComponent implements OnInit {

  getEdit !: Ipost
  constructor(
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
  }

   postArr: Array<Ipost> = [
  {
    id: '1',
    title: "Getting Started with JavaScript",
    body: "JavaScript is a powerful scripting language used to create dynamic and interactive web applications. It runs in the browser as well as on the server."
  },
  {
    id: '2',
    title: "Understanding HTML Semantics",
    body: "Semantic HTML helps structure web pages in a meaningful way, improving accessibility, SEO, and overall readability of the code."
  },
  {
    id: '3',
    title: "CSS Flexbox Made Easy",
    body: "Flexbox is a layout module that allows you to design flexible and responsive layouts without using floats or positioning tricks."
  },
  {
    id: '4',
    title: "Introduction to Angular",
    body: "Angular is a TypeScript-based framework used to build scalable single-page applications with features like components, services, and dependency injection."
  },
  {
    id: '5',
    title: "Why TypeScript Matters",
    body: "TypeScript adds static typing to JavaScript, helping developers catch errors early and write more maintainable and predictable code."
  }
];

getNewPost(post: Ipost){
  this.postArr.unshift(post)

  this._snackBar.openSnackBar(`Your Post Added Successfully!!!`)
}

getRemove(id: string){
  let getIndex = this.postArr.findIndex(post => post.id === id)
  this.postArr.splice(getIndex, 1)

  this._snackBar.openSnackBar(`Your Post Removed Successfully!!!`)
}

getEditPost(post: Ipost){
  this.getEdit = post
}

getUpdatePost(post: Ipost){
  let getIndex = this.postArr.findIndex(p => p.id === post.id)
  this.postArr[getIndex] = post

  this._snackBar.openSnackBar(`Your Post Updated Successfully!!!`)
}

}
