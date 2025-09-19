import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent implements OnInit {
  
  constructor(private meta: Meta, private title: Title) {}

  ngOnInit() {
    this.title.setTitle('Contacto - El Rincón del Café | Visítanos en Miraflores, Lima');
    
    this.meta.updateTag({ name: 'description', content: 'Visítanos en Av. Café 123, Miraflores. Horario: Lunes a Viernes 7AM-9PM, Fin de semana 8AM-10PM. Teléfono: (01) 456-7890' });
    this.meta.updateTag({ name: 'keywords', content: 'contacto cafetería, dirección, teléfono, horario atención, ubicación, Miraflores Lima' });
    
    this.meta.updateTag({ property: 'og:title', content: 'Contacto - Visítanos en El Rincón del Café' });
    this.meta.updateTag({ property: 'og:description', content: 'Encuéntranos en Miraflores, Lima. Horario extendido y ambiente acogedor.' });
    this.meta.updateTag({ property: 'og:image', content: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' });
  }
}