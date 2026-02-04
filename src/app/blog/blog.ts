import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { Data } from '../services/data';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-blog',
  imports: [RouterLink],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
  encapsulation: ViewEncapsulation.None
})
export class Blog implements AfterViewInit {
  constructor(public readonly data: Data) {
  }
  Type: string = 'شبكة'
  
  @ViewChild('shabaka') shabaka!:ElementRef
  @ViewChild('kaema') kaema!:ElementRef
  
  
  @ViewChild('square') squareBtn!:ElementRef
  
  displayType(e: MouseEvent):void {
    const target = e.currentTarget as HTMLElement
    const title = target.title
    if(title == 'قائمة') {
      this.shabaka.nativeElement.classList.remove('active')
      this.kaema.nativeElement.classList.add('active')
    }
    else if (title == 'شبكة') {
      this.shabaka.nativeElement.classList.add('active')
      this.kaema.nativeElement.classList.remove('active')
    }
    this.Type = title
  }










  // displayPart(from: number, to: number):void {
  //   for (let i  = 0; i  < 6; i ++) {
  //     const post = this.data.posts[i];
      
  //     this.container.nativeElement.innerHTML =  `<div class="col-sm-6 col-md-4">
  //       <div class="post overflow-hidden rounded-4 bg-black22">
  //         <div class="post-img position-relative">
  //           <div class="label position-absolute py-1 px-3 rounded-pill text-white fs-12 fw-6">${post.category}</div>
  //           <img src="${post.image}" class="w-100" alt="">
  //         </div>
  //           <div class="post-text p-4">
  //             <div class="head text-white-73 mb12">
  //               <span>${post.readTime}</span>
  //               <span>${post.date}</span>
  //             </div>
  //             <h3 class="text-white mb12">${post.title}</h3>
  //             <p class="mb20 text-white-a1 fs-14 fw-4">${post.excerpt}</p>
  //             <div class="tail pt-3 d-flex justify-content-between">
  //             <div class="right d-flex gap-3 align-items-center">
  //             <div class="av rounded-circle overflow-hidden">
  //               <img src="${post.author.avatar}" class="wh36" alt="">
  //             </div>
  //             <div class="name">
  //               <p class="fs-14 fw-5 text-white">${post.author.name}</p>
  //               <p class="fs-12 fw-4 text-white-73">${post.author.role}</p>
  //             </div>
  //             </div>
  //             <div class="left d-flex justify-content-center align-items-center rounded-circle wh32">
  //               <i class="fa-solid fa-angle-left"></i>
  //             </div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>`
  //   }
  // };
  
  
  ngAfterViewInit(): void {
    // for (let i  = 0; i  < 6; i ++) {
    //   const post = this.data.posts[i];
    //   this.container.nativeElement.innerHTML +=  `<div class="col-sm-6 col-md-4">
    //     <div class="post overflow-hidden rounded-4 bg-black22">
    //       <div class="post-img position-relative">
    //         <div class="label position-absolute py-1 px-3 rounded-pill text-white fs-12 fw-6">${post.category}</div>
    //         <img src="${post.image}" class="w-100" alt="">
    //       </div>
    //         <div class="post-text p-4">
    //           <div class="head text-white-73 mb12">
    //             <span>${post.readTime}</span>
    //             <span>${post.date}</span>
    //           </div>
    //           <h3 class="text-white mb12">${post.title}</h3>
    //           <p class="mb20 text-white-a1 fs-14 fw-4">${post.excerpt}</p>
    //           <div class="tail pt-3 d-flex justify-content-between">
    //           <div class="right d-flex gap-3 align-items-center">
    //           <div class="av rounded-circle overflow-hidden">
    //             <img src="${post.author.avatar}" class="wh36" alt="">
    //           </div>
    //           <div class="name">
    //             <p class="fs-14 fw-5 text-white">${post.author.name}</p>
    //             <p class="fs-12 fw-4 text-white-73">${post.author.role}</p>
    //           </div>
    //           </div>
    //           <div class="left d-flex justify-content-center align-items-center rounded-circle wh32">
    //             <i class="fa-solid fa-angle-left"></i>
    //           </div>
    //           </div>
    //         </div>
    //       </div>
    //     </div>`
    // }
  }

  
}
