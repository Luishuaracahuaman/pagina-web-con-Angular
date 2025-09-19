import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent implements OnInit {
  
  constructor(private meta: Meta, private title: Title) {}

  ngOnInit() {
    this.title.setTitle('Menú - El Rincón del Café | Cafés Especiales y Postres Artesanales');
    
    this.meta.updateTag({ name: 'description', content: 'Explora nuestro menú de cafés especiales, espresso, cappuccino, latte art, y deliciosos postres artesanales. Precios y descripciones detalladas.' });
    this.meta.updateTag({ name: 'keywords', content: 'menú cafetería, precios café, carta, espresso, cappuccino, postres, cheesecake, brownie' });
    
    this.meta.updateTag({ property: 'og:title', content: 'Menú Completo - El Rincón del Café' });
    this.meta.updateTag({ property: 'og:description', content: 'Descubre nuestra variedad de cafés premium y postres caseros. Menú con precios actualizados.' });
    this.meta.updateTag({ property: 'og:image', content: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' });
  }
}