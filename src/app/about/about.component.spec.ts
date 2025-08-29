import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have timeline items', () => {
    expect(component.timelineItems.length).toBe(5);
  });

  it('should have correct timeline data', () => {
    expect(component.timelineItems[0].year).toBe('1985');
    expect(component.timelineItems[0].title).toBe('Foundation');
    expect(component.timelineItems[4].year).toBe('2023');
    expect(component.timelineItems[4].title).toBe('Innovation Leader');
  });

  it('should start with isVisible as false', () => {
    expect(component.isVisible).toBeFalse();
  });
});
