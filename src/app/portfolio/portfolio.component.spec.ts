import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortfolioComponent } from './portfolio.component';

describe('PortfolioComponent', () => {
  let component: PortfolioComponent;
  let fixture: ComponentFixture<PortfolioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PortfolioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have products array', () => {
    expect(component.products.length).toBe(6);
  });

  it('should have correct product titles', () => {
    expect(component.products[0].title).toBe('Aerospace Optical Windows');
    expect(component.products[1].title).toBe('Precision Lens Systems');
    expect(component.products[2].title).toBe('Composite Glass Panels');
  });

  it('should have specs for each product', () => {
    component.products.forEach(product => {
      expect(product.specs.length).toBeGreaterThan(0);
    });
  });

  it('should have applications for each product', () => {
    component.products.forEach(product => {
      expect(product.applications.length).toBeGreaterThan(0);
    });
  });

  it('should open product detail when called', () => {
    const product = component.products[0];
    component.openProductDetail(product);
    expect(component.selectedProduct).toBe(product);
    expect(component.isOverlayOpen).toBe(true);
  });

  it('should close product detail when called', () => {
    component.selectedProduct = component.products[0];
    component.isOverlayOpen = true;
    component.closeProductDetail();
    expect(component.selectedProduct).toBeNull();
    expect(component.isOverlayOpen).toBe(false);
  });
});
