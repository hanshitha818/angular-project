import { CommonModule } from '@angular/common';
import { HttpClient} from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Comment } from '../../models/comment';

@Component({
  selector: 'app-comment-list',
  imports: [CommonModule,],
  templateUrl: './comment-list.html',
  styleUrl: './comment-list.css',
})
export class CommentList {
  url="https://jsonplaceholder.typicode.com/comments"
  httpClient=inject(HttpClient);

  data: Observable<Comment[]>|undefined;

  ngOnInit(){
    this.data=this.httpClient.get<Comment[]>(this.url);
  }

}
