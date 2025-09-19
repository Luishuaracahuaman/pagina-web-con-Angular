import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  
  constructor(private meta: Meta, private title: Title) {}

  ngOnInit() {
    // Título de la página
    this.title.setTitle('El Rincón del Café - Inicio | Café Artesanal Premium en Lima');

    // Meta tags básicos
    this.meta.updateTag({ name: 'description', content: 'Disfruta del mejor café artesanal en un ambiente acogedor. Ven a visitarnos y descubre nuestra variedad de cafés premium, deliciosos postres y ambiente perfecto para trabajar o relajarte.' });
    this.meta.updateTag({ name: 'keywords', content: 'café, cafeteria Lima, café artesanal, postres, desayunos, meriendas, café premium, ambiente acogedor' });
    this.meta.updateTag({ name: 'author', content: 'El Rincón del Café' });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });

    // Open Graph (Facebook, LinkedIn)
    this.meta.updateTag({ property: 'og:title', content: 'El Rincón del Café - Los mejores cafés artesanales de Lima' });
    this.meta.updateTag({ property: 'og:description', content: 'Disfruta del mejor café artesanal en un ambiente acogedor. Ven a visitarnos en Miraflores, Lima.' });
    this.meta.updateTag({ property: 'og:image', content: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' });
    this.meta.updateTag({ property: 'og:url', content: 'https://elrincondelcafe.com' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: 'El Rincón del Café' });

    // Twitter Cards
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: 'El Rincón del Café - Café Artesanal Premium' });
    this.meta.updateTag({ name: 'twitter:description', content: 'Descubre el mejor café artesanal de Lima en un ambiente único y acogedor.' });
    this.meta.updateTag({ name: 'twitter:image', content: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' });
  }
}