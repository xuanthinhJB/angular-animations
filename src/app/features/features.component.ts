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
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.component.html',
  styleUrl: './features.component.scss',
})
export class FeaturesComponent implements OnInit, AfterViewInit {
  @ViewChild('featuresSection', { static: false }) featuresSection!: ElementRef;
  @ViewChild('sectionTitle', { static: false }) sectionTitle!: ElementRef;
  @ViewChild('featuresGrid', { static: false }) featuresGrid!: ElementRef;

  gsapInitialized = false; // Added for fallback

  features = [
    {
      icon: '🔬',
      title: 'High-Grade Materials',
      description:
        'Premium optical glass and advanced composites sourced from leading manufacturers worldwide.',
      capabilities: [
        'Optical Grade Glass',
        'Aerospace Composites',
        'Precision Ceramics',
      ],
    },
    {
      icon: '⚡',
      title: 'Precision Cutting',
      description:
        'State-of-the-art diamond cutting technology achieving tolerances within 0.001mm accuracy.',
      capabilities: ['Diamond Cutting', 'Laser Precision', 'Micro-Machining'],
    },
    {
      icon: '✨',
      title: 'Coating Technology',
      description:
        'Advanced anti-reflective and protective coatings for optimal performance in extreme conditions.',
      capabilities: [
        'Anti-Reflective',
        'UV Protection',
        'Durability Enhancement',
      ],
    },
    {
      icon: '🎯',
      title: 'Quality Assurance',
      description:
        'Rigorous testing protocols ensuring every component meets aerospace industry standards.',
      capabilities: [
        'ISO Certification',
        'Stress Testing',
        'Environmental Validation',
      ],
    },
    {
      icon: '🔧',
      title: 'Custom Engineering',
      description:
        'Tailored solutions designed to meet specific aerospace application requirements.',
      capabilities: [
        'Custom Design',
        'Prototype Development',
        'Technical Consultation',
      ],
    },
    {
      icon: '🚀',
      title: 'Innovation Hub',
      description:
        'Cutting-edge R&D facilities driving next-generation glass technology breakthroughs.',
      capabilities: [
        'Advanced Research',
        'Technology Development',
        'Patent Innovation',
      ],
    },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      gsap.registerPlugin(ScrollTrigger);
    }
  }

  ngOnInit() {}

  ngAfterViewInit() {
    console.log('Features component initialized');
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        console.log('Initializing GSAP animations for features...');
        this.initGSAPAnimations();
      }, 100); // Small delay to ensure DOM is ready
    }
  }

  initGSAPAnimations() {
    try {
      if (!this.sectionTitle?.nativeElement) {
        console.warn('Features section title element not found');
        this.gsapInitialized = false;
        return;
      }
      this.gsapInitialized = true; // GSAP is attempting to initialize

      // Section title animation
      gsap.fromTo(
        this.sectionTitle.nativeElement,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: this.sectionTitle.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Title line etching animation
      const titleLine =
        this.sectionTitle.nativeElement.querySelector('.title-line');
      if (titleLine) {
        gsap.fromTo(
          titleLine,
          {
            width: 0,
          },
          {
            width: '200px',
            duration: 1.5,
            ease: 'power2.out',
            delay: 0.5,
            scrollTrigger: {
              trigger: this.sectionTitle.nativeElement,
              start: 'top 80%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Features grid animation
      if (!this.featuresGrid?.nativeElement) {
        console.warn('Features grid element not found');
        this.gsapInitialized = false;
        return;
      }

      // Individual feature cards animation
      const featureCards =
        this.featuresGrid.nativeElement.querySelectorAll('.feature-card');
      gsap.fromTo(
        featureCards,
        {
          opacity: 0,
          y: 100,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: 'power2.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: this.featuresGrid.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Feature icons light diffraction animation
      const featureIcons =
        this.featuresGrid.nativeElement.querySelectorAll('.feature-icon');
      gsap.fromTo(
        featureIcons,
        {
          scale: 0,
          rotation: -180,
          opacity: 0,
        },
        {
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'back.out(1.7)',
          stagger: 0.3,
          scrollTrigger: {
            trigger: this.featuresGrid.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Capabilities list animation
      const capabilityLists = this.featuresGrid.nativeElement.querySelectorAll(
        '.capabilities-list li'
      );
      gsap.fromTo(
        capabilityLists,
        {
          opacity: 0,
          x: -30,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: this.featuresGrid.nativeElement,
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Add hover animations for feature cards
      featureCards.forEach((card: HTMLElement) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            rotationY: 5,
            rotationX: 2,
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out',
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            duration: 0.3,
            ease: 'power2.out',
          });
        });
      });

      // Add shimmer effect to feature cards
      featureCards.forEach((card: HTMLElement) => {
        const shimmer = document.createElement('div');
        shimmer.className = 'shimmer-effect';
        card.appendChild(shimmer);

        // Trigger shimmer on scroll
        gsap.to(shimmer, {
          x: '100%',
          duration: 1.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            end: 'bottom 10%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    } catch (error) {
      console.error('GSAP animation error:', error);
    }
  }
}
