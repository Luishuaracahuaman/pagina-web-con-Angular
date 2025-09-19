import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class AboutComponent implements OnInit {
  
  constructor(private meta: Meta, private title: Title) {}

  ngOnInit() {
    this.title.setTitle('Nosotros - El Rincón del Café | Nuestra historia y pasión por el café');
    
    this.meta.updateTag({ name: 'description', content: 'Conoce la historia de El Rincón del Café desde 2010. Nuestra pasión por el café de calidad, sustentabilidad y compromiso con la comunidad limeña.' });
    this.meta.updateTag({ name: 'keywords', content: 'historia cafetería Lima, sobre nosotros, misión, visión, valores, café sustentable' });
    
    this.meta.updateTag({ property: 'og:title', content: 'Nosotros - El Rincón del Café | Historia y Pasión' });
    this.meta.updateTag({ property: 'og:description', content: 'Descubre nuestra historia y compromiso con el café de calidad desde 2010 en Lima.' });
    this.meta.updateTag({ property: 'og:image', content: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' });
  }
}