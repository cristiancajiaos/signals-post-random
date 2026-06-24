import { Component, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { Post } from '../interfaces/post';
import { PostService } from '../services/post-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-layout',
  imports: [],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout implements OnInit, OnDestroy {

  private postService = inject(PostService);

  public postValue: WritableSignal<number> = signal(0);

  public post: WritableSignal<Post> = signal({
    id: 0,
    userId: 0,
    title: 'Default Title',
    body: 'Default Body'
  });

  private updatePostSubscription: Subscription = new Subscription();

  ngOnInit(): void {

  }

  public updateRandomPost(): void {
    const randomValue = Math.floor(Math.random() * 100);
    this.postValue.set(randomValue);
    this.updatePostSubscription = this.postService.getPost(randomValue).subscribe({
      next: (post) => {
        this.post.set(post);
      },
      error: (error) => {},
      complete: () => {}
    });
  }

  ngOnDestroy(): void {
    if (this.updatePostSubscription) {
      this.updatePostSubscription.unsubscribe();
    }
  }
}
