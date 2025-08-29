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
  selector: 'app-innovation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './innovation.component.html',
  styleUrl: './innovation.component.scss',
})
export class InnovationComponent implements OnInit, AfterViewInit {
  @ViewChild('innovationSection', { static: false })
  innovationSection!: ElementRef;
  @ViewChild('sectionTitle', { static: false }) sectionTitle!: ElementRef;
  @ViewChild('innovationGrid', { static: false }) innovationGrid!: ElementRef;
  @ViewChild('dataVisuals', { static: false }) dataVisuals!: ElementRef;

  gsapInitialized = false;

  keywords = [
    { text: 'Precision', delay: 0.2 },
    { text: 'Innovation', delay: 0.4 },
    { text: 'Durability', delay: 0.6 },
    { text: 'Excellence', delay: 0.8 },
    { text: 'Leadership', delay: 1.0 },
    { text: 'Technology', delay: 1.2 },
  ];

  researchAreas = [
    {
      title: 'Advanced Optics',
      description:
        'Breakthrough developments in precision optical systems for next-generation aerospace applications.',
      icon: '🔬',
      metrics: {
        accuracy: '99.99%',
        efficiency: '95%',
        innovation: '50+',
      },
      achievements: [
        'Nanometer Precision',
        'Quantum Optics',
        'Adaptive Systems',
      ],
    },
    {
      title: 'Smart Materials',
      description:
        'Revolutionary glass composites with embedded sensors and adaptive properties.',
      icon: '⚡',
      metrics: {
        strength: '800 MPa',
        weight: '-40%',
        sensors: '1000+',
      },
      achievements: ['Self-Healing', 'Energy Harvesting', 'Bio-Compatible'],
    },
    {
      title: 'AI Integration',
      description:
        'Machine learning algorithms optimizing manufacturing processes and quality control.',
      icon: '🤖',
      metrics: {
        accuracy: '99.9%',
        speed: '10x',
        learning: '24/7',
      },
      achievements: [
        'Predictive Analytics',
        'Real-time Optimization',
        'Autonomous Systems',
      ],
    },
    {
      title: 'Quantum Computing',
      description:
        'Quantum algorithms for complex material simulations and design optimization.',
      icon: '⚛️',
      metrics: {
        qubits: '1000+',
        speed: '1000x',
        precision: '∞',
      },
      achievements: ['Quantum Simulation', 'Entanglement', 'Superposition'],
    },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      gsap.registerPlugin(ScrollTrigger);
    }
  }

  ngOnInit() {}

  ngAfterViewInit() {
    console.log('Innovation component initialized');
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        console.log('Initializing GSAP animations for innovation...');
        this.initGSAPAnimations();
      }, 100);
    }
  }

  initGSAPAnimations() {
    try {
      if (!this.sectionTitle?.nativeElement) {
        console.warn('Innovation section title element not found');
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

      // Innovation grid animation
      if (!this.innovationGrid?.nativeElement) {
        console.warn('Innovation grid element not found');
        this.gsapInitialized = false;
        return;
      }

      // Research area cards animation
      const researchCards =
        this.innovationGrid.nativeElement.querySelectorAll('.research-card');
      gsap.fromTo(
        researchCards,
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
          stagger: 0.3,
          scrollTrigger: {
            trigger: this.innovationGrid.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Data visuals laser engraving animation
      if (this.dataVisuals?.nativeElement) {
        const chartLines =
          this.dataVisuals.nativeElement.querySelectorAll('.chart-line');
        gsap.fromTo(
          chartLines,
          {
            scaleX: 0,
          },
          {
            scaleX: 1,
            duration: 2,
            ease: 'power2.out',
            stagger: 0.2,
            scrollTrigger: {
              trigger: this.dataVisuals.nativeElement,
              start: 'top 80%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        const dataPoints =
          this.dataVisuals.nativeElement.querySelectorAll('.data-point');
        gsap.fromTo(
          dataPoints,
          {
            scale: 0,
            opacity: 0,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'back.out(1.7)',
            stagger: 0.1,
            scrollTrigger: {
              trigger: this.dataVisuals.nativeElement,
              start: 'top 80%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Keywords flash animation
      const keywordElements = document.querySelectorAll('.keyword');
      gsap.fromTo(
        keywordElements,
        {
          opacity: 0,
          scale: 0.5,
          filter: 'blur(10px)',
        },
        {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: this.innovationGrid.nativeElement,
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Moving light beams animation
      this.animateLightBeams();
    } catch (error) {
      console.error('GSAP animation error:', error);
    }
  }

  animateLightBeams() {
    if (!isPlatformBrowser(this.platformId)) return;

    const lightBeams = document.querySelectorAll('.light-beam');
    lightBeams.forEach((beam, index) => {
      gsap.to(beam, {
        x: '100vw',
        duration: 8 + index * 2,
        ease: 'none',
        repeat: -1,
        delay: index * 1.5,
      });
    });

    // Grid lines animation
    const gridLines = document.querySelectorAll('.grid-line');
    gridLines.forEach((line, index) => {
      gsap.to(line, {
        opacity: 0.8,
        duration: 2,
        ease: 'power2.inOut',
        repeat: -1,
        yoyo: true,
        delay: index * 0.3,
      });
    });
  }
}
