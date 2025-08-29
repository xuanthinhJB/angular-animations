import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestimonialsComponent } from './testimonials.component';

describe('TestimonialsComponent', () => {
  let component: TestimonialsComponent;
  let fixture: ComponentFixture<TestimonialsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestimonialsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestimonialsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have partners array', () => {
    expect(component.partners.length).toBe(6);
  });

  it('should have testimonials array', () => {
    expect(component.testimonials.length).toBe(4);
  });

  it('should have correct partner names', () => {
    expect(component.partners[0].name).toBe('NASA');
    expect(component.partners[1].name).toBe('Boeing');
    expect(component.partners[2].name).toBe('Airbus');
  });

  it('should have correct testimonial authors', () => {
    expect(component.testimonials[0].name).toBe('Dr. Sarah Chen');
    expect(component.testimonials[1].name).toBe('Michael Rodriguez');
    expect(component.testimonials[2].name).toBe('Dr. Elena Petrov');
  });

  it('should have metrics for each testimonial', () => {
    component.testimonials.forEach((testimonial) => {
      expect(testimonial.metrics).toBeDefined();
      expect(Object.keys(testimonial.metrics).length).toBeGreaterThan(0);
    });
  });

  it('should have 5-star ratings for all testimonials', () => {
    component.testimonials.forEach((testimonial) => {
      expect(testimonial.rating).toBe(5);
    });
  });

  it('should have partner stats', () => {
    component.partners.forEach((partner) => {
      expect(partner.years).toBeDefined();
      expect(partner.projects).toBeDefined();
    });
  });
});
