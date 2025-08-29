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
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements OnInit, AfterViewInit {
  @ViewChild('aboutSection', { static: false }) aboutSection!: ElementRef;
  @ViewChild('sectionTitle', { static: false }) sectionTitle!: ElementRef;
  @ViewChild('missionSection', { static: false }) missionSection!: ElementRef;
  @ViewChild('timelineSection', { static: false }) timelineSection!: ElementRef;
  @ViewChild('heritageSection', { static: false }) heritageSection!: ElementRef;

  gsapInitialized = false;

  timelineItems = [
    {
      year: '1989',
      title: 'Company Founded',
      description:
        'CrystalClear Aerospace was established with a vision to revolutionize precision glass manufacturing for aerospace applications.',
      achievement: 'Pioneered first optical glass breakthrough',
    },
    {
      year: '1995',
      title: 'First Satellite Contract',
      description:
        'Secured our first major contract for satellite optical components, marking the beginning of our space industry presence.',
      achievement: 'Delivered 100% defect-free components',
    },
    {
      year: '2003',
      title: 'ISO Certification',
      description:
        'Achieved ISO 9001 certification, establishing our commitment to international quality standards.',
      achievement: 'Industry-leading quality standards',
    },
    {
      year: '2010',
      title: 'Advanced R&D Center',
      description:
        'Opened our state-of-the-art research and development center, expanding our innovation capabilities.',
      achievement: '50+ patents filed',
    },
    {
      year: '2018',
      title: 'Global Expansion',
      description:
        'Expanded operations to serve clients across Europe, Asia, and North America.',
      achievement: '500+ global partners',
    },
    {
      year: '2024',
      title: 'Next-Gen Technology',
      description:
        'Launched cutting-edge smart glass solutions and micro-optics arrays for future aerospace applications.',
      achievement: 'Revolutionary smart glass tech',
    },
  ];

  hoveredIndex: number = -1;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      gsap.registerPlugin(ScrollTrigger);
    }
  }

  ngOnInit() {}

  ngAfterViewInit() {
    console.log('About component initialized');
    if (isPlatformBrowser(this.platformId)) {
      // Add a small delay to ensure DOM is ready
      setTimeout(() => {
        console.log('Initializing GSAP animations...');
        this.initGSAPAnimations();
      }, 100);
    }
  }

  initGSAPAnimations() {
    try {
      // Check if elements exist before animating
      if (!this.sectionTitle?.nativeElement) {
        console.warn('Section title element not found');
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

      // Mission section animation
      if (!this.missionSection?.nativeElement) {
        console.warn('Mission section element not found');
        return;
      }

      gsap.fromTo(
        this.missionSection.nativeElement,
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
            trigger: this.missionSection.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Mission stats animation
      const statItems =
        this.missionSection.nativeElement.querySelectorAll('.stat-item');
      gsap.fromTo(
        statItems,
        {
          opacity: 0,
          y: 30,
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'back.out(1.7)',
          stagger: 0.2,
          scrollTrigger: {
            trigger: this.missionSection.nativeElement,
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Mission image animation
      const labImage =
        this.missionSection.nativeElement.querySelector('.lab-image');
      gsap.fromTo(
        labImage,
        {
          scale: 1.2,
          filter: 'blur(10px)',
        },
        {
          scale: 1,
          filter: 'blur(0px)',
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: this.missionSection.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Timeline section animation
      gsap.fromTo(
        this.timelineSection.nativeElement,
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
            trigger: this.timelineSection.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Timeline items staggered animation
      const timelineItems =
        this.timelineSection.nativeElement.querySelectorAll('.timeline-item');
      gsap.fromTo(
        timelineItems,
        {
          opacity: 0,
          x: (i) => (i % 2 === 0 ? -50 : 50),
          y: 30,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          stagger: 0.3,
          scrollTrigger: {
            trigger: this.timelineSection.nativeElement,
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Timeline markers animation
      const timelineMarkers =
        this.timelineSection.nativeElement.querySelectorAll('.timeline-marker');
      gsap.fromTo(
        timelineMarkers,
        {
          scale: 0,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'back.out(1.7)',
          stagger: 0.3,
          scrollTrigger: {
            trigger: this.timelineSection.nativeElement,
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Heritage section animation
      gsap.fromTo(
        this.heritageSection.nativeElement,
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
            trigger: this.heritageSection.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Heritage features animation
      const featureItems =
        this.heritageSection.nativeElement.querySelectorAll('.feature-item');
      gsap.fromTo(
        featureItems,
        {
          opacity: 0,
          x: -50,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: this.heritageSection.nativeElement,
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Heritage images animation
      const heritageImages =
        this.heritageSection.nativeElement.querySelectorAll('.heritage-image');
      gsap.fromTo(
        heritageImages,
        {
          scale: 1.1,
          filter: 'blur(5px)',
        },
        {
          scale: 1,
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'power2.out',
          stagger: 0.3,
          scrollTrigger: {
            trigger: this.heritageSection.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    } catch (error) {
      console.error('GSAP animation error:', error);
      this.gsapInitialized = false;
    }
  }

  onTimelineHover(index: number, event: MouseEvent) {
    this.hoveredIndex = index;

    if (isPlatformBrowser(this.platformId)) {
      const timelineItem = event.currentTarget as HTMLElement;
      const marker = timelineItem.querySelector(
        '.timeline-marker'
      ) as HTMLElement;

      if (marker) {
        gsap.to(marker, {
          scale: 1.3,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    }
  }

  onTimelineLeave() {
    this.hoveredIndex = -1;

    if (isPlatformBrowser(this.platformId)) {
      const markers = document.querySelectorAll('.timeline-marker');
      markers.forEach((marker) => {
        gsap.to(marker, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.out',
        });
      });
    }
  }
}
