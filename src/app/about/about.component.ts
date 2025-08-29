import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  HostListener,
  Inject,
  OnInit,
  PLATFORM_ID,
} from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements OnInit {
  isVisible = false;
  timelineItems = [
    {
      year: '1985',
      title: 'Foundation',
      description:
        'CrystalClear Aerospace founded with a vision to revolutionize precision glass manufacturing for aerospace applications.',
      visible: false,
    },
    {
      year: '1995',
      title: 'First Satellite Contract',
      description:
        'Secured our first major contract for satellite optics, establishing our reputation in the aerospace industry.',
      visible: false,
    },
    {
      year: '2005',
      title: 'ISO Certification',
      description:
        'Achieved ISO 9001:2000 certification, demonstrating our commitment to quality and precision.',
      visible: false,
    },
    {
      year: '2015',
      title: 'Global Expansion',
      description:
        'Expanded operations to serve international aerospace markets with cutting-edge glass solutions.',
      visible: false,
    },
    {
      year: '2023',
      title: 'Innovation Leader',
      description:
        'Leading the industry with advanced glass technologies for next-generation aerospace applications.',
      visible: false,
    },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (isPlatformBrowser(this.platformId)) {
      this.checkVisibility();
    }
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.checkVisibility();
    }
  }

  checkVisibility() {
    if (isPlatformBrowser(this.platformId)) {
      const element = document.querySelector('.about-section');
      if (element) {
        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight * 0.8) {
          this.isVisible = true;
          this.animateTimeline();
        }
      }
    }
  }

  animateTimeline() {
    this.timelineItems.forEach((item, index) => {
      setTimeout(() => {
        item.visible = true;
      }, index * 300);
    });
  }
}
