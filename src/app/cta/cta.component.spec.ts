import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CtaComponent } from './cta.component';

describe('CtaComponent', () => {
  let component: CtaComponent;
  let fixture: ComponentFixture<CtaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CtaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CtaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have correct title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.cta-title')?.textContent).toContain("Let's Build With Precision");
  });

  it('should have primary CTA button', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const primaryButton = compiled.querySelector('.cta-button.primary');
    expect(primaryButton).toBeTruthy();
    expect(primaryButton?.textContent).toContain('Start Your Project');
  });

  it('should have secondary CTA button', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const secondaryButton = compiled.querySelector('.cta-button.secondary');
    expect(secondaryButton).toBeTruthy();
    expect(secondaryButton?.textContent).toContain('Request Quote');
  });

  it('should have feature items', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const featureItems = compiled.querySelectorAll('.feature-item');
    expect(featureItems.length).toBe(3);
  });

  it('should have correct feature texts', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const featureTexts = compiled.querySelectorAll('.feature-text');
    expect(featureTexts[0]?.textContent).toContain('Rapid Prototyping');
    expect(featureTexts[1]?.textContent).toContain('Precision Engineering');
    expect(featureTexts[2]?.textContent).toContain('Quality Assurance');
  });

  it('should have stats section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const statItems = compiled.querySelectorAll('.stat-item');
    expect(statItems.length).toBe(3);
  });

  it('should have correct stat numbers', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const statNumbers = compiled.querySelectorAll('.stat-number');
    expect(statNumbers[0]?.textContent).toContain('500+');
    expect(statNumbers[1]?.textContent).toContain('99.9%');
    expect(statNumbers[2]?.textContent).toContain('24/7');
  });

  it('should have glass shards', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const glassShards = compiled.querySelectorAll('.glass-shard');
    expect(glassShards.length).toBe(8);
  });

  it('should call onCtaClick when primary button is clicked', () => {
    spyOn(component, 'onCtaClick');
    const compiled = fixture.nativeElement as HTMLElement;
    const primaryButton = compiled.querySelector('.cta-button.primary') as HTMLElement;
    primaryButton.click();
    expect(component.onCtaClick).toHaveBeenCalled();
  });
});
