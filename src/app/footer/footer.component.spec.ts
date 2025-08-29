import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have company name', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.company-name')?.textContent).toContain(
      'CrystalClear'
    );
  });

  it('should have company tagline', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const tagline = compiled.querySelector('.company-tagline');
    expect(tagline).toBeTruthy();
    expect(tagline?.textContent).toContain('Precision glass solutions');
  });

  it('should have company stats', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const stats = compiled.querySelectorAll('.stat');
    expect(stats.length).toBe(2);
  });

  it('should have correct stat numbers', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const statNumbers = compiled.querySelectorAll('.stat-number');
    expect(statNumbers[0]?.textContent).toContain('25+');
    expect(statNumbers[1]?.textContent).toContain('50+');
  });

  it('should have footer sections', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const sections = compiled.querySelectorAll('.footer-section');
    expect(sections.length).toBeGreaterThan(0);
  });

  it('should have section titles', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const titles = compiled.querySelectorAll('.section-title');
    expect(titles.length).toBeGreaterThan(0);
  });

  it('should have Solutions section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const solutionsTitle = Array.from(
      compiled.querySelectorAll('.section-title')
    ).find((title) => title.textContent?.includes('Solutions'));
    expect(solutionsTitle).toBeTruthy();
  });

  it('should have Industries section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const industriesTitle = Array.from(
      compiled.querySelectorAll('.section-title')
    ).find((title) => title.textContent?.includes('Industries'));
    expect(industriesTitle).toBeTruthy();
  });

  it('should have Company section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const companyTitle = Array.from(
      compiled.querySelectorAll('.section-title')
    ).find((title) => title.textContent?.includes('Company'));
    expect(companyTitle).toBeTruthy();
  });

  it('should have Connect section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const connectTitle = Array.from(
      compiled.querySelectorAll('.section-title')
    ).find((title) => title.textContent?.includes('Connect'));
    expect(connectTitle).toBeTruthy();
  });

  it('should have footer links', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll('.footer-links a');
    expect(links.length).toBeGreaterThan(0);
  });

  it('should have contact information', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const contactItems = compiled.querySelectorAll('.contact-item');
    expect(contactItems.length).toBe(3);
  });

  it('should have social icons', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const socialIcons = compiled.querySelectorAll('.social-icon');
    expect(socialIcons.length).toBe(4);
  });

  it('should have correct social platforms', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const socialLabels = compiled.querySelectorAll('.icon-label');
    expect(socialLabels[0]?.textContent).toContain('LinkedIn');
    expect(socialLabels[1]?.textContent).toContain('Twitter');
    expect(socialLabels[2]?.textContent).toContain('YouTube');
    expect(socialLabels[3]?.textContent).toContain('GitHub');
  });

  it('should have laser lines for social icons', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const laserLines = compiled.querySelectorAll('.laser-line');
    expect(laserLines.length).toBe(4);
  });

  it('should have footer bottom', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const footerBottom = compiled.querySelector('.footer-bottom');
    expect(footerBottom).toBeTruthy();
  });

  it('should have copyright', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const copyright = compiled.querySelector('.copyright');
    expect(copyright).toBeTruthy();
    expect(copyright?.textContent).toContain('CrystalClear');
  });

  it('should have legal links', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const legalLinks = compiled.querySelectorAll('.legal-links a');
    expect(legalLinks.length).toBe(3);
  });

  it('should return current year', () => {
    const currentYear = new Date().getFullYear();
    expect(component.getCurrentYear()).toBe(currentYear);
  });

  it('should have social links data', () => {
    expect(component.socialLinks.length).toBe(4);
    expect(component.socialLinks[0].name).toBe('LinkedIn');
    expect(component.socialLinks[1].name).toBe('Twitter');
    expect(component.socialLinks[2].name).toBe('YouTube');
    expect(component.socialLinks[3].name).toBe('GitHub');
  });
});
