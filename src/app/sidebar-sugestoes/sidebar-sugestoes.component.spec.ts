import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarSugestoesComponent } from './sidebar-sugestoes.component';

describe('SidebarSugestoesComponent', () => {
  let component: SidebarSugestoesComponent;
  let fixture: ComponentFixture<SidebarSugestoesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarSugestoesComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarSugestoesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render title', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h3')?.textContent).toContain('Sugestões para seguir');
  });

  it('should render one list item per suggestion', () => {
    const items = fixture.nativeElement.querySelectorAll('ul li');
    expect(items.length).toBe(component.sugestoes.length);
  });

  it('each suggestion should have an image, a name and a button', () => {
    const items = fixture.nativeElement.querySelectorAll('ul li');
    items.forEach((li: HTMLElement) => {
      expect(li.querySelector('img')).toBeTruthy();
      expect(li.querySelector('span')?.textContent?.trim().length).toBeGreaterThan(0);
      expect(li.querySelector('button')?.textContent?.trim()).toBe('Seguir');
    });
  });
});
