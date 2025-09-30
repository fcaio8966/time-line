import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeedComponent } from './feed.component';

describe('FeedComponent', () => {
  let component: FeedComponent;
  let fixture: ComponentFixture<FeedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(FeedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render composer input and publish button', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.composer input')).toBeTruthy();
    expect(el.querySelector('.composer button')?.textContent?.trim()).toBe('Publicar');
  });

  it('should render the same number of posts as component.posts', () => {
    const posts = fixture.nativeElement.querySelectorAll('.post');
    expect(posts.length).toBe(component.posts.length);
  });

  it('first post should display author and content', () => {
    const first = fixture.nativeElement.querySelector('.post');
    expect(first.querySelector('header span')?.textContent).toContain(component.posts[0].autor);
    expect(first.querySelector('.post-content')?.textContent).toContain(component.posts[0].conteudo);
  });
});
