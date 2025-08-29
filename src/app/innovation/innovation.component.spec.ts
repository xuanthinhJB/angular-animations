import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InnovationComponent } from './innovation.component';

describe('InnovationComponent', () => {
  let component: InnovationComponent;
  let fixture: ComponentFixture<InnovationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InnovationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InnovationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have keywords array', () => {
    expect(component.keywords.length).toBe(6);
  });

  it('should have research areas array', () => {
    expect(component.researchAreas.length).toBe(4);
  });

  it('should have correct research area titles', () => {
    expect(component.researchAreas[0].title).toBe('Advanced Optics');
    expect(component.researchAreas[1].title).toBe('Smart Materials');
    expect(component.researchAreas[2].title).toBe('AI Integration');
    expect(component.researchAreas[3].title).toBe('Quantum Computing');
  });

  it('should have metrics for each research area', () => {
    component.researchAreas.forEach((area) => {
      expect(area.metrics).toBeDefined();
      expect(Object.keys(area.metrics).length).toBeGreaterThan(0);
    });
  });

  it('should have achievements for each research area', () => {
    component.researchAreas.forEach((area) => {
      expect(area.achievements.length).toBeGreaterThan(0);
    });
  });

  it('should have correct keyword texts', () => {
    const expectedKeywords = [
      'Precision',
      'Innovation',
      'Durability',
      'Excellence',
      'Leadership',
      'Technology',
    ];
    component.keywords.forEach((keyword, index) => {
      expect(keyword.text).toBe(expectedKeywords[index]);
    });
  });
});
