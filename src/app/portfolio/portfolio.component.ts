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
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss',
})
export class PortfolioComponent implements OnInit, AfterViewInit {
  @ViewChild('portfolioSection', { static: false }) portfolioSection!: ElementRef;
  @ViewChild('sectionTitle', { static: false }) sectionTitle!: ElementRef;
  @ViewChild('portfolioGrid', { static: false }) portfolioGrid!: ElementRef;
  @ViewChild('overlay', { static: false }) overlay!: ElementRef;

  gsapInitialized = false;
  selectedProduct: any = null;
  isOverlayOpen = false;

  products = [
    {
      id: 1,
      title: 'Aerospace Optical Windows',
      category: 'Precision Glass',
      description: 'High-performance optical windows designed for extreme aerospace environments with superior clarity and durability.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
      specs: ['99.9% Light Transmission', 'Temperature Range: -200°C to +500°C', 'Impact Resistance: 50G', 'UV Protection Coating'],
      applications: ['Satellite Optics', 'Aircraft Windows', 'Spacecraft Viewports']
    },
    {
      id: 2,
      title: 'Precision Lens Systems',
      category: 'Optical Components',
      description: 'Ultra-precise lens assemblies for critical imaging applications with nanometer-level surface accuracy.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      specs: ['Surface Accuracy: λ/20', 'Coating Efficiency: >99.5%', 'Thermal Stability: ±0.001mm/°C', 'Anti-Reflection Coating'],
      applications: ['Telescope Optics', 'Microscopy Systems', 'Laser Applications']
    },
    {
      id: 3,
      title: 'Composite Glass Panels',
      category: 'Structural Glass',
      description: 'Advanced composite glass panels combining strength, transparency, and thermal performance for modern aerospace applications.',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      specs: ['Tensile Strength: 800 MPa', 'Weight Reduction: 40%', 'Thermal Conductivity: 0.8 W/mK', 'Impact Resistance'],
      applications: ['Aircraft Interiors', 'Space Station Modules', 'High-Speed Vehicles']
    },
    {
      id: 4,
      title: 'Smart Glass Solutions',
      category: 'Advanced Technology',
      description: 'Electrochromic and photochromic glass systems providing adaptive transparency and energy efficiency.',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      specs: ['Response Time: <30 seconds', 'Transparency Range: 5-80%', 'Energy Savings: 25%', 'Smart Control Integration'],
      applications: ['Aircraft Windows', 'Space Habitats', 'Advanced Cockpits']
    },
    {
      id: 5,
      title: 'Micro-Optics Arrays',
      category: 'Precision Engineering',
      description: 'Microscopic optical arrays for advanced sensing and communication systems with sub-micron precision.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
      specs: ['Feature Size: <1μm', 'Array Density: 10,000/cm²', 'Alignment Accuracy: ±0.1μm', 'Custom Patterns'],
      applications: ['Optical Sensors', 'Communication Systems', 'Medical Imaging']
    },
    {
      id: 6,
      title: 'Thermal Management Glass',
      category: 'Specialized Solutions',
      description: 'Advanced glass systems designed for thermal management and heat dissipation in extreme environments.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      specs: ['Thermal Conductivity: 2.5 W/mK', 'Heat Dissipation: 500W/m²', 'Temperature Range: -273°C to +1000°C', 'Thermal Cycling'],
      applications: ['Heat Exchangers', 'Thermal Shields', 'Cooling Systems']
    }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      gsap.registerPlugin(ScrollTrigger);
    }
  }

  ngOnInit() {}

  ngAfterViewInit() {
    console.log('Portfolio component initialized');
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        console.log('Initializing GSAP animations for portfolio...');
        this.initGSAPAnimations();
      }, 100);
    }
  }

  initGSAPAnimations() {
    try {
      if (!this.sectionTitle?.nativeElement) {
        console.warn('Portfolio section title element not found');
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
      const titleLine = this.sectionTitle.nativeElement.querySelector('.title-line');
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

      // Portfolio grid animation
      if (!this.portfolioGrid?.nativeElement) {
        console.warn('Portfolio grid element not found');
        this.gsapInitialized = false;
        return;
      }

      // Product cards animation with zoom effect
      const productCards = this.portfolioGrid.nativeElement.querySelectorAll('.product-card');
      gsap.fromTo(
        productCards,
        {
          opacity: 0,
          scale: 0.8,
          y: 100,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.5,
          ease: 'power2.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: this.portfolioGrid.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Product images zoom-in effect
      const productImages = this.portfolioGrid.nativeElement.querySelectorAll('.product-image');
      gsap.fromTo(
        productImages,
        {
          scale: 1.2,
        },
        {
          scale: 1,
          duration: 2,
          ease: 'power2.out',
          stagger: 0.3,
          scrollTrigger: {
            trigger: this.portfolioGrid.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Category badges animation
      const categoryBadges = this.portfolioGrid.nativeElement.querySelectorAll('.category-badge');
      gsap.fromTo(
        categoryBadges,
        {
          opacity: 0,
          scale: 0,
          rotation: -180,
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
          stagger: 0.2,
          scrollTrigger: {
            trigger: this.portfolioGrid.nativeElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

    } catch (error) {
      console.error('GSAP animation error:', error);
    }
  }

  openProductDetail(product: any) {
    this.selectedProduct = product;
    this.isOverlayOpen = true;
    
    if (isPlatformBrowser(this.platformId) && this.overlay?.nativeElement) {
      // Animate overlay opening
      gsap.fromTo(
        this.overlay.nativeElement,
        {
          opacity: 0,
          scale: 0.8,
          backdropFilter: 'blur(0px)',
        },
        {
          opacity: 1,
          scale: 1,
          backdropFilter: 'blur(20px)',
          duration: 0.6,
          ease: 'power2.out',
        }
      );

      // Animate content inside overlay
      const overlayContent = this.overlay.nativeElement.querySelector('.overlay-content');
      if (overlayContent) {
        gsap.fromTo(
          overlayContent,
          {
            opacity: 0,
            y: 50,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: 'power2.out',
            delay: 0.2,
          }
        );
      }
    }
  }

  closeProductDetail() {
    if (isPlatformBrowser(this.platformId) && this.overlay?.nativeElement) {
      // Animate overlay closing
      gsap.to(this.overlay.nativeElement, {
        opacity: 0,
        scale: 0.8,
        backdropFilter: 'blur(0px)',
        duration: 0.4,
        ease: 'power2.in',
        onComplete: () => {
          this.isOverlayOpen = false;
          this.selectedProduct = null;
        },
      });
    } else {
      this.isOverlayOpen = false;
      this.selectedProduct = null;
    }
  }
}
