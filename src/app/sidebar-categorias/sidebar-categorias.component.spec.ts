import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarCategoriasComponent } from './sidebar-categorias.component';

describe('SidebarCategoriasComponent', () => {
  let component: SidebarCategoriasComponent;
  let fixture: ComponentFixture<SidebarCategoriasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarCategoriasComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarCategoriasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render title', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h3')?.textContent).toContain('Categorias Populares');
  });

  it('should render as many list items as categorias length', () => {
    const items = fixture.nativeElement.querySelectorAll('ul li');
    expect(items.length).toBe(component.categorias.length);
  });

  it('each list item should contain text', () => {
    const items = fixture.nativeElement.querySelectorAll('ul li');
    items.forEach((li: Element) => {
      expect((li.textContent || '').trim().length).toBeGreaterThan(0);
    });
  });
});
