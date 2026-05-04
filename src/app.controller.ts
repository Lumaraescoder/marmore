import { Controller, Get, Render } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  @Render('index.hbs')
  root() {
    return {};
  }

  @Get('about-us')
  @Render('about-us.hbs')
  about() {
    return {};
  }

  @Get('contact-us')
  @Render('contact-us.hbs')
  contact() {
    return {};
  }

  @Get('services-1')
  @Render('services-1.hbs')
  services1() {
    return {};
  }

  @Get('services-2')
  @Render('services-2.hbs')
  services2() {
    return {};
  }

  @Get('faq')
  @Render('faq.hbs')
  faq() {
    return {};
  }

  @Get('testimonials')
  @Render('testimonials.hbs')
  testimonials() {
    return {};
  }

  @Get('404')
  @Render('404.hbs')
  notfound() {
    return {};
  }

  // Adicione outras rotas conforme necessário para as demais views
}
