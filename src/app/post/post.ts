import { Component, OnInit } from '@angular/core';
import { iPost } from '../interfaces/post';
import { Data } from '../services/data';
import { ActivatedRoute, RouterLink } from "@angular/router";

@Component({
  selector: 'app-post',
  imports: [RouterLink],
  templateUrl: './post.html',
  styleUrl: './post.css',
})
export class Post implements OnInit {
  constructor(
    public readonly data: Data,
    private readonly activatedRoute: ActivatedRoute
  ) {}
  
  
  post: iPost|undefined = undefined
  postDetails: string[] = []
  finalPostDetails: {text: string, id?: number}[] = []
  slug: string|null = ''
  ngOnInit(): void {
    this.slug = this.activatedRoute.snapshot.paramMap.get('slug')
    this.post = this.data.posts.find(post => post.slug == this.slug)
    this.postDetails = this.post!.content.split('\n\n')
    let i: number = 0
    this.finalPostDetails = this.postDetails.map(post => {
      if(post.includes('##'))
      {
        return {text: post, id: i++}
      }
      return {text: post}
    })
    
    // console.log(this.finalPostDetails);
    
    
    // console.log(test);
    // console.log(this.postDetails);
    // console.log(post);
  }



}
