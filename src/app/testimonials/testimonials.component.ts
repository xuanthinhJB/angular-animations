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
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss',
})
export class TestimonialsComponent implements OnInit, AfterViewInit {
  @ViewChild('testimonialsSection', { static: false })
  testimonialsSection!: ElementRef;
  @ViewChild('sectionTitle', { static: false }) sectionTitle!: ElementRef;
  @ViewChild('partnersGrid', { static: false }) partnersGrid!: ElementRef;
  @ViewChild('testimonialsGrid', { static: false })
  testimonialsGrid!: ElementRef;

  gsapInitialized = false;
  isHovered = false;

  partners = [
    {
      name: 'NASA',
      logo: '🚀',
      category: 'Space Agency',
      years: '15+',
      projects: '50+',
    },
    {
      name: 'Boeing',
      logo: '✈️',
      category: 'Aerospace',
      years: '12+',
      projects: '30+',
    },
    {
      name: 'Airbus',
      logo: '🛩️',
      category: 'Aviation',
      years: '10+',
      projects: '25+',
    },
    {
      name: 'Lockheed Martin',
      logo: '🛰️',
      category: 'Defense',
      years: '8+',
      projects: '20+',
    },
    {
      name: 'SpaceX',
      logo: '🚀',
      category: 'Space Technology',
      years: '6+',
      projects: '15+',
    },
    {
      name: 'ESA',
      logo: '🌍',
      category: 'European Space',
      years: '10+',
      projects: '35+',
    },
  ];

  testimonials = [
    {
      name: 'Dr. Sarah Chen',
      position: 'Chief Engineer',
      company: 'NASA Jet Propulsion Laboratory',
      rating: 5,
      text: 'CrystalClear Aerospace has consistently delivered exceptional optical components that meet our most stringent requirements. Their precision and reliability have been crucial to our mission success.',
      metrics: {
        accuracy: 99.9,
        delivery: 100,
        satisfaction: 98,
      },
    },
    {
      name: 'Michael Rodriguez',
      position: 'Director of R&D',
      company: 'Boeing Aerospace',
      rating: 5,
      text: "The quality and innovation of CrystalClear's glass solutions have exceeded our expectations. Their technical expertise and commitment to excellence make them our preferred partner.",
      metrics: {
        quality: 99.8,
        innovation: 95,
        partnership: 100,
      },
    },
    {
      name: 'Dr. Elena Petrov',
      position: 'Head of Materials Science',
      company: 'Airbus Defence & Space',
      rating: 5,
      text: 'Working with CrystalClear has been a game-changer for our advanced optics projects. Their cutting-edge technology and attention to detail are unmatched in the industry.',
      metrics: {
        technology: 99.7,
        precision: 99.9,
        reliability: 100,
      },
    },
    {
      name: 'James Thompson',
      position: 'VP of Engineering',
      company: 'Lockheed Martin',
      rating: 5,
      text: "CrystalClear's optical components have proven to be the most reliable in our satellite systems. Their consistent quality and technical support are exemplary.",
      metrics: {
        reliability: 100,
        support: 98,
        performance: 99.5,
      },
    },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      gsap.registerPlugin(ScrollTrigger);
    }
  }

  ngOnInit() {}

  ngAfterViewInit() {
    console.log('Testimonials component initialized');
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        console.log('Initializing GSAP animations for testimonials...');
        this.initGSAPAnimations();
      }, 100);
    }
  }

  initGSAPAnimations() {
    try {
      if (!this.sectionTitle?.nativeElement) {
        console.warn('Testimonials section title element not found');
        this.gsapInitialized = false;
        return;
      }
      this.gsapInitialized = true;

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

      // Partners scroll animation
      if (!this.partnersGrid?.nativeElement) {
        console.warn('Partners grid element not found');
        this.gsapInitialized = false;
        return;
      }

      // Initial fade-in animation for partner cards
      const partnerCards =
        this.partnersGrid.nativeElement.querySelectorAll('.partner-card');
      gsap.fromTo(
        partnerCards,
        {
          opacity: 0,
          scale: 0.9,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: this.partnersGrid.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Partner logos animation
      const partnerLogos =
        this.partnersGrid.nativeElement.querySelectorAll('.partner-logo');
      gsap.fromTo(
        partnerLogos,
        {
          scale: 0,
          rotation: -180,
        },
        {
          scale: 1,
          rotation: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
          stagger: 0.3,
          scrollTrigger: {
            trigger: this.partnersGrid.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Start auto-scroll animation
      this.startAutoScroll();

      // Testimonials grid animation with glass card effect
      if (!this.testimonialsGrid?.nativeElement) {
        console.warn('Testimonials grid element not found');
        this.gsapInitialized = false;
        return;
      }

      const testimonialCards =
        this.testimonialsGrid.nativeElement.querySelectorAll(
          '.testimonial-card'
        );
      gsap.fromTo(
        testimonialCards,
        {
          opacity: 0,
          y: 50,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: 'power2.out',
          stagger: 0.3,
          scrollTrigger: {
            trigger: this.testimonialsGrid.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Star ratings animation
      const starRatings =
        this.testimonialsGrid.nativeElement.querySelectorAll('.star-rating');
      gsap.fromTo(
        starRatings,
        {
          scaleX: 0,
        },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power2.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: this.testimonialsGrid.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Metrics counters animation
      this.animateCounters();
    } catch (error) {
      console.error('GSAP animation error:', error);
    }
  }

  startAutoScroll() {
    if (!isPlatformBrowser(this.platformId)) return;

    const partnersTrack =
      this.partnersGrid?.nativeElement?.querySelector('.partners-track');
    if (!partnersTrack) return;

    // Calculate the width of one set of partners
    const partnerCards = partnersTrack.querySelectorAll('.partner-card');
    const cardWidth = partnerCards[0]?.offsetWidth || 300;
    const gap = 30; // gap between cards
    const totalWidth = ((cardWidth + gap) * partnerCards.length) / 2; // half because we duplicated

    // Create infinite scroll animation
    gsap.to(partnersTrack, {
      x: -totalWidth,
      duration: totalWidth / 50, // Adjust speed (pixels per second)
      ease: 'none',
      repeat: -1,
    });
  }

  onPartnersHover() {
    this.isHovered = true;
    if (!isPlatformBrowser(this.platformId)) return;

    const partnersTrack =
      this.partnersGrid?.nativeElement?.querySelector('.partners-track');
    if (partnersTrack) {
      gsap.to(partnersTrack, {
        timeScale: 0,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  }

  onPartnersLeave() {
    this.isHovered = false;
    if (!isPlatformBrowser(this.platformId)) return;

    const partnersTrack =
      this.partnersGrid?.nativeElement?.querySelector('.partners-track');
    if (partnersTrack) {
      gsap.to(partnersTrack, {
        timeScale: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  }

  animateCounters() {
    if (!isPlatformBrowser(this.platformId)) return;

    const counterElements = document.querySelectorAll('.metric-counter');
    counterElements.forEach((element) => {
      const target = parseInt(element.getAttribute('data-target') || '0');
      const duration = 2;
      const increment = target / (duration * 60); // 60fps
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        element.textContent = current.toFixed(1) + '%';
      }, 1000 / 60); // 60fps
    });
  }
}
