import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturesComponent } from './features.component';

describe('FeaturesComponent', () => {
  let component: FeaturesComponent;
  let fixture: ComponentFixture<FeaturesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have features array', () => {
    expect(component.features.length).toBe(6);
  });

  it('should have correct feature titles', () => {
    expect(component.features[0].title).toBe('High-Grade Materials');
    expect(component.features[1].title).toBe('Precision Cutting');
    expect(component.features[2].title).toBe('Coating Technology');
  });

  it('should have capabilities for each feature', () => {
    component.features.forEach((feature) => {
      expect(feature.capabilities.length).toBeGreaterThan(0);
    });
  });
});
