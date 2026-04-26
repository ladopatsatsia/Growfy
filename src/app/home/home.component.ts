import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

type NavItem = {
  label: string;
  href: string;
};

type Stat = {
  value: string;
  label: string;
};

type Problem = {
  title: string;
  description: string;
};

type Service = {
  icon: string;
  title: string;
  description: string;
  accent: string;
  isNew?: boolean;
  ctaLabel?: string;
  ctaUrl?: string;
};

type PackageFeature = {
  text: string;
  included: boolean;
};

type PackagePlan = {
  name: string;
  price: string;
  summary: string;
  badge?: string;
  cta: string;
  accent: string;
  features: PackageFeature[];
};

type PortfolioItem = {
  category: string;
  title: string;
  description: string;
  accent: string;
  metrics: string[];
};

type ProcessStep = {
  title: string;
  description: string;
};

type Advantage = {
  title: string;
  description: string;
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  private typingTimer: ReturnType<typeof setInterval> | null = null;
  readonly heroMessage = 'ვქმნით AR-ით ციფრულ სისტემებს, რომლებიც პროდუქტს აქცევს რეალურ გამოცდილებად';

  typedHeroText = '';
  isMobileMenuOpen = false;

  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

  readonly navItems: NavItem[] = [
    { label: 'სერვისები', href: '#services' },
    { label: 'კონტაქტი', href: '#contact' }
  ];

  readonly stats: Stat[] = [
    { value: '14 დღე', label: 'AR ინტეგრირებული მაღაზია ლაივში' },
    { value: '3x', label: 'ვიზუალური გამოცდილებით გაზრდილი გაყიდვები' },
    { value: 'ვიზუალიზაცია', label: 'არა უბრალოდ ფოტო, არამედ რეალური აღქმა' }
  ];

  readonly problems: Problem[] = [
    {
      title: 'პროდუქტი კარგია, მაგრამ ეკრანზე ვერ იგრძნობა',
      description: 'როდესაც მომხმარებელი ვერ წარმოიდგენს პროდუქტს საკუთარ სივრცეში, ყიდვას აჭიანურებს ან საერთოდ ტოვებს საიტს. ვიზუალური გაურკვევლობა კლავს ინტერესს.'
    },
    {
      title: 'სტატიკური ფოტოები აღარ მუშაობს ისე, როგორც ადრე',
      description: 'მომხმარებელს სჭირდება გამოცდილება — შესაძლებლობა, ნახოს პროდუქტი რეალურად, სანამ გადაწყვეტს შეძენას.'
    },
    {
      title: 'ონლაინ მაღაზია არსებობს, მაგრამ არ გამოირჩევა',
      description: 'როდესაც ყველა საიტი ჰგავს ერთმანეთს, არჩევანი ფასზე გადადის. განსხვავება ჩნდება მაშინ, როცა მომხმარებელს აძლევ რეალურ ინტერაქციას პროდუქტთან.'
    }
  ];

  readonly services: Service[] = [
    {
      icon: '01',
      title: 'AR მენიუები',
      description: `ეს აღარ არის უბრალოდ მენიუ — ეს არის AR გამოცდილება.

სტუმარი ასკანერებს QR-ს და უბრალოდ მენიუს კი არ “ხედავს” — ის კერძებს რეალურად ათვალიერებს 3D-ში, თავის მაგიდაზე, რეალურ ზომაში. სანამ შეკვეთას გააკეთებს, უკვე იცის რას იღებს. ეს ამცირებს გაურკვევლობას და ზრდის კერძის შეკვეთის სურვილს.
შეკვეთა კეთდება პირდაპირ სისტემიდან, მიმტანის ლოდინის გარეშე. როცა საჭიროა — ერთი ღილაკით იძახებს პერსონალს.

✨ AR 3D კერძები რეალურ გარემოში
✨ სწრაფი შეკვეთა ლოდინის გარეშე
✨ მინიმალური შეცდომები
✨ ვიზუალური პრეზენტაცია, რომელიც ყიდის კერძს

ეს არის ინოვაციური AR სისტემა, რომელიც პრაქტიკულად არ გვხვდება ბაზარზე — და ვინც პირველი დანერგავს, პირდაპირ გამოირჩევა კონკურენტებისგან.`,
      accent: 'mint',
      isNew: true,
      ctaLabel: 'ნახე დემო',
      ctaUrl: 'https://growfy-001-site1.rtempurl.com/object/2f183ecb-a678-41ff-a82c-aaaa37257f3e'
    },
    {
      icon: '02',
      title: 'AR ინტეგრაცია ონლაინ მაღაზიებისთვის',
      description: `ეს არის ინტერაქტიული გაყიდვის სისტემა.

მომხმარებელი აღარ უყურებს მხოლოდ ფოტოებს — ის პროდუქტს ხედავს საკუთარ სივრცეში, რეალურ ზომაში, პირდაპირ კამერით. ავეჯი, დეკორი თუ სხვა პროდუქტი ჩნდება მის ოთახში მანამ, სანამ რეალურად შეიძენს. შედეგად მცირდება ეჭვი და იზრდება ყიდვის ალბათობა.

ვქმნით სრულ ონლაინ მაღაზიას AR მხარდაჭერით ან ვაინტეგრირებთ AR სისტემას უკვე არსებულ საიტში — ისე, რომ მომხმარებლის გამოცდილება გახდეს მაქსიმალურად რეალური და მარტივი.

✨ AR ვიზუალიზაცია რეალურ გარემოში
✨ ვიზუალური გამოცდილება, რომელიც ზრდის გაყიდვას
✨ გადაწყვეტილება რეალურ წარმოდგენაზე დაყრდნობით
✨ თანამედროვე და გამორჩეული პლატფორმა

ეს არ არის უბრალოდ eCommerce საიტი.
ეს არის გაყიდვების ინსტრუმენტი, რომელიც მომხმარებელს აძლევს საშუალებას “ნახოს და დარწმუნდეს” — ყიდვამდე.`,
      accent: 'rose',
      ctaLabel: 'ნახე დემო',
      ctaUrl: '/ar-viewer'
    }
  ];

  readonly stats_grid = [
      { value: '14 დღე', label: 'AR ინტეგრირებული მაღაზია ლაივში' },
      { value: '3x', label: 'ვიზუალური გამოცდილებით გაზრდილი გაყიდვები' },
      { value: 'ვიზუალიზაცია', label: 'არა უბრალოდ ფოტო, არამედ რეალური აღქმა' }
  ];

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -48px 0px'
      }
    );

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
      observer.observe(element);
    });

    this.startHeroTyping();
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }

  async onSubmit(event: Event, name: string, business: string, message: string): Promise<void> {
    event.preventDefault();
    if (!name || !message) return;

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = false;

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: 'b4c73e60-79eb-4aa9-8171-e990a5672c3c',
          name,
          business,
          message
        })
      });

      if (response.ok) {
        this.submitSuccess = true;
        (event.target as HTMLFormElement).reset();
      } else {
        this.submitError = true;
      }
    } catch (error) {
      console.error(error);
      this.submitError = true;
    } finally {
      this.isSubmitting = false;
      setTimeout(() => {
        this.submitSuccess = false;
        this.submitError = false;
      }, 5000);
    }
  }

  ngOnDestroy(): void {
    if (this.typingTimer) {
      clearInterval(this.typingTimer);
    }
  }

  private startHeroTyping(): void {
    let index = 0;
    this.typedHeroText = '';

    if (this.typingTimer) {
      clearInterval(this.typingTimer);
    }

    this.typingTimer = setInterval(() => {
      this.typedHeroText = this.heroMessage.slice(0, index + 1);
      index += 1;

      if (index >= this.heroMessage.length && this.typingTimer) {
        clearInterval(this.typingTimer);
        this.typingTimer = null;
      }
    }, 45);
  }
}
