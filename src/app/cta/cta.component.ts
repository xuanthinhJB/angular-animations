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
  selector: 'app-cta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cta.component.html',
  styleUrl: './cta.component.scss',
})
export class CtaComponent implements OnInit, AfterViewInit {
  @ViewChild('ctaSection', { static: false }) ctaSection!: ElementRef;
  @ViewChild('ctaButton', { static: false }) ctaButton!: ElementRef;
  @ViewChild('glassShards', { static: false }) glassShards!: ElementRef;

  gsapInitialized = false;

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
      if (!this.ctaSection?.nativeElement) {
        console.warn('CTA section element not found');
        this.gsapInitialized = false;
        return;
      }

      console.log('Initializing CTA GSAP animations...');

      // Background gradient shift animation
      gsap.fromTo(
        this.ctaSection.nativeElement,
        {
          background:
            'linear-gradient(135deg, #0a0f1c 0%, #1a1f2c 50%, #0a0f1c 100%)',
        },
        {
          background:
            'linear-gradient(135deg, #000428 0%, #004e92 50%, #000428 100%)',
          duration: 2,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: this.ctaSection.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Glass shards floating animation
      if (this.glassShards?.nativeElement) {
        const shards =
          this.glassShards.nativeElement.querySelectorAll('.glass-shard');
        gsap.fromTo(
          shards,
          {
            opacity: 0,
            y: 50,
            rotation: 0,
          },
          {
            opacity: 0.3,
            y: -20,
            rotation: 360,
            duration: 3,
            ease: 'power2.out',
            stagger: 0.2,
            scrollTrigger: {
              trigger: this.ctaSection.nativeElement,
              start: 'top 80%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Continuous floating animation
        gsap.to(shards, {
          y: -30,
          rotation: 720,
          duration: 8,
          ease: 'none',
          repeat: -1,
          yoyo: true,
        });
      }

      // CTA button pulse animation
      if (this.ctaButton?.nativeElement) {
        // Initial appearance
        gsap.fromTo(
          this.ctaButton.nativeElement,
          {
            opacity: 0,
            scale: 0.8,
            y: 30,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: this.ctaSection.nativeElement,
              start: 'top 80%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Continuous pulse animation
        gsap.to(this.ctaButton.nativeElement, {
          boxShadow: '0 0 30px rgba(0, 198, 255, 0.6)',
          duration: 2,
          ease: 'power2.inOut',
          repeat: -1,
          yoyo: true,
        });
      }

      this.gsapInitialized = true;
      console.log('CTA GSAP animations initialized successfully');
    } catch (error) {
      console.error('GSAP animation error:', error);
    }
  }

  onCtaClick(): void {
    // Handle CTA button click
    console.log('CTA button clicked - driving inquiries from B2B buyers');
    // Add your inquiry handling logic here
  }
}
