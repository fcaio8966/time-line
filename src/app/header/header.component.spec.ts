import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render logo text', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.logo')?.textContent).toContain('Market');
  });

  it('should have search input with correct placeholder', () => {
    const input = fixture.nativeElement.querySelector('.search input') as HTMLInputElement;
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('Pesquisar produtos, marcas...');
  });

  it('should render profile image', () => {
    const img = fixture.nativeElement.querySelector('.profile img') as HTMLImageElement;
    expect(img).toBeTruthy();
    expect(img.src).toBeTruthy();
  });
});
