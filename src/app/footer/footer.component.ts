import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent implements OnInit, AfterViewInit {
  @ViewChild('footerSection', { static: false }) footerSection!: ElementRef;
  @ViewChild('socialIcons', { static: false }) socialIcons!: ElementRef;

  gsapInitialized = false;

  socialLinks = [
    { name: 'LinkedIn', icon: 'linkedin', url: '#', color: '#0077B5' },
    { name: 'Twitter', icon: 'twitter', url: '#', color: '#1DA1F2' },
    { name: 'YouTube', icon: 'youtube', url: '#', color: '#FF0000' },
    { name: 'GitHub', icon: 'github', url: '#', color: '#333' },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      gsap.registerPlugin(ScrollTrigger);
    }
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.initGSAPAnimations();
      }, 100);
    }
  }

  initGSAPAnimations(): void {
    try {
      if (!this.footerSection?.nativeElement) {
        console.warn('Footer section element not found');
        this.gsapInitialized = false;
        return;
      }

      console.log('Initializing Footer GSAP animations...');

      // Footer slide up animation
      gsap.fromTo(
        this.footerSection.nativeElement,
        {
          opacity: 0,
          y: 100,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: this.footerSection.nativeElement,
            start: 'top 90%',
            end: 'bottom 10%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Footer content elements stagger animation
      const footerElements = this.footerSection.nativeElement.querySelectorAll(
        '.footer-content > *'
      );
      gsap.fromTo(
        footerElements,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: this.footerSection.nativeElement,
            start: 'top 90%',
            end: 'bottom 10%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      this.gsapInitialized = true;
      console.log('Footer GSAP animations initialized successfully');
    } catch (error) {
      console.error('GSAP animation error:', error);
    }
  }

  onSocialHover(event: MouseEvent, socialLink: any): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const icon = event.currentTarget as HTMLElement;
    const laserLine = icon.querySelector('.laser-line') as HTMLElement;

    if (laserLine) {
      gsap.to(laserLine, {
        width: '100%',
        duration: 0.3,
        ease: 'power2.out',
      });
    }

    // Add glow effect
    gsap.to(icon, {
      boxShadow: `0 0 20px ${socialLink.color}`,
      duration: 0.3,
      ease: 'power2.out',
    });
  }

  onSocialLeave(event: MouseEvent): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const icon = event.currentTarget as HTMLElement;
    const laserLine = icon.querySelector('.laser-line') as HTMLElement;

    if (laserLine) {
      gsap.to(laserLine, {
        width: '0%',
        duration: 0.3,
        ease: 'power2.out',
      });
    }

    // Remove glow effect
    gsap.to(icon, {
      boxShadow: 'none',
      duration: 0.3,
      ease: 'power2.out',
    });
  }

  getCurrentYear(): number {
    return new Date().getFullYear();
  }
}
