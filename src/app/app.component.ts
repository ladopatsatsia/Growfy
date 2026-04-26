import { AfterViewInit, Component, OnDestroy } from '@angular/core';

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
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  private typingTimer: ReturnType<typeof setInterval> | null = null;
  readonly heroMessage = 'ვაშენებთ თანამედროვე ციფრულ ეკოსისტემას, რომელიც თქვენს ბიზნესს ზრდის.';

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
    { value: '14 დღე', label: 'პირველი ვერსიის ჩაშვება' },
    { value: '3x', label: 'უფრო მკაფიო ლიდების ნაკადი' },
    { value: '24/7', label: 'საიტი რომელიც არ ჩერდება' }
  ];

  readonly problems: Problem[] = [
    {
      title: 'ბიზნესი კარგად მუშაობს, მაგრამ ონლაინ არ ჩანს',
      description: 'როდესაც მომხმარებელი პირველად გეძებთ, თქვენი იმიჯი უნდა იყოს სანდო და თანამედროვე.'
    },
    {
      title: 'რეკლამა მოგყავთ, მაგრამ საიტი არ ყიდის',
      description: 'ლამაზი გვერდი საკმარისი არ არის. საჭიროა სტრუქტურა, მესიჯინგი და სწორად გაწყობილი CTA.'
    },
    {
      title: 'დეველოპმენტი იწელება კვირებით',
      description: 'ჩვენ ვაკეთებთ სწრაფ, მკაფიო და ბიზნესზე ორიენტირებულ ვებსაიტებს, რომ სწრაფად გამოჩნდეთ ბაზარზე.'
    }
  ];

  readonly services: Service[] = [
    {
      icon: '01',
      title: 'QR მენიუები',
      description: `ჩვენი QR მენიუ უბრალოდ მენიუ არ არის — ეს არის სრული სერვისი: სტუმარი ასკანერებს, ათვალიერებს მენიუს და უკვეთავს პირდაპირ მაგიდიდან, მიმტანის ლოდინის გარეშე. ხოლო როცა სჭირდება დახმარება, ერთი ღილაკით იძახებს მიმტანს.

✨ მეტი სიჩქარე
✨ ნაკლები შეცდომა შეკვეთებში
✨ უკეთესი გამოცდილება სტუმრისთვის

ეს არ არის ჩვეულებრივი QR მენიუ — ეს არის ჭკვიანი სისტემა, რომელიც ზრდის მომსახურების ხარისხსა და გაყიდვებს ერთდროულად.`,
      accent: 'mint',
      isNew: true
    },
    {
      icon: '02',
      title: 'დაჯავშნის სისტემები',
      description: `თანამედროვე, ავტომატიზებული booking გადაწყვეტილებები, რომლებიც იდეალურად ერგება სალონებს, კლინიკებს და სხვადასხვა სერვის ბიზნესს.

სისტემა ამარტივებს კლიენტების ჩაწერას, ამცირებს ადმინისტრაციულ დატვირთვას და გამორიცხავს ორმაგ ჯავშნებს.

მომხმარებლებს შეუძლიათ მარტივად, ონლაინ დაჯავშნა ნებისმიერ დროს, ხოლო თქვენ იღებთ ავტომატურ შეხსენებებს, კალენდრის სინქრონიზაციას და პროცესების სრულ კონტროლს.

მეტი ორგანიზებულობა, ნაკლები შეცდომა და უფრო კმაყოფილი კლიენტები.`,
      accent: 'rose'
    },
    {
      icon: '03',
      title: 'AI ავტომატიზაცია',
      description: `თანამედროვე ჩატბოტები და ჭკვიანი პროცესების ავტომატიზაცია, რომლებიც ამარტივებს ყოველდღიურ ოპერაციებს, ამცირებს ხელით სამუშაოს და ზრდის ბიზნესის ეფექტურობას.

ჩვენი გადაწყვეტილებები უზრუნველყოფს მომხმარებლებთან სწრაფ და უწყვეტ კომუნიკაციას, შეკვეთების ავტომატურ დამუშავებას და პროცესების ოპტიმიზაციას.

რაც გიზოგავთ დროს, ამცირებს ხარჯებს და გაძლევთ საშუალებას ფოკუსირდეთ ზრდასა და განვითარებაზე.`,
      accent: 'mint'
    }
  ];

  readonly packagePlans: PackagePlan[] = [
    {
      name: 'START',
      price: '700₾-დან',
      summary: 'მცირე ბიზნესებისთვის, რომლებიც იწყებენ ონლაინ ყოფნას.',
      cta: 'დაწყება',
      accent: 'start',
      features: [
        { text: 'ლენდინგ გვერდი', included: true },
        { text: 'მობილურზე ოპტიმიზაცია', included: true },
        { text: 'საკონტაქტო ფორმა', included: true },
        { text: 'სწრაფი გაშვება (2-3 დღე)', included: true }
      ]
    },
    {
      name: 'GROW',
      price: '2000₾-დან',
      summary: 'ყველაზე მოთხოვნადი პაკეტი ზრდისთვის.',
      badge: 'ყველაზე მოთხოვნადი',
      cta: 'გაგრძელება',
      accent: 'grow',
      features: [
        { text: 'მრავალგვერდიანი ვებსაიტი', included: true },
        { text: 'QR მენიუ ან booking სისტემა', included: true },
        { text: 'SEO basic', included: true },
        { text: 'UX / კონტენტის სტრუქტურა', included: true }
      ]
    },
    {
      name: 'PRO',
      price: '4000₾+',
      summary: 'სრული ციფრული სისტემა ბიზნესისთვის.',
      cta: 'დაწყება',
      accent: 'pro',
      features: [
        { text: 'ინდივიდუალური ვებსაიტი', included: true },
        { text: 'Admin panel', included: true },
        { text: 'AI ჩატბოტი', included: true },
        { text: 'რეკლამების სტრატეგია', included: true },
        { text: 'გაფართოებული SEO', included: true }
      ]
    }
  ];

  readonly oneTimeServices: PackagePlan[] = [
    {
      name: '1 დღიანი საიტი',
      price: '500₾-დან',
      summary: 'სწრაფი ლენდინგი, რომელიც მზად იქნება 24 საათში.',
      cta: 'შეკვეთა',
      accent: 'flash',
      features: [
        { text: '1 გვერდი', included: true },
        { text: 'თანამედროვე დიზაინი', included: true },
        { text: 'მობილურზე ოპტიმიზაცია', included: true }
      ]
    },
    {
      name: 'ბიზნეს საიტი',
      price: '1200₾-დან',
      summary: 'პროფესიონალური ვებსაიტი თქვენი ბიზნესისთვის.',
      cta: 'შეკვეთა',
      accent: 'business',
      features: [
        { text: 'მრავალგვერდიანი სტრუქტურა', included: true },
        { text: 'კონტაქტის ფორმა', included: true },
        { text: 'თანამედროვე დიზაინი', included: true }
      ]
    },
    {
      name: 'ონლაინ მაღაზია',
      price: '3000₾-დან',
      summary: 'სრული ecommerce სისტემა გაყიდვებისთვის.',
      cta: 'შეკვეთა',
      accent: 'store',
      features: [
        { text: 'პროდუქციის მართვა', included: true },
        { text: 'კალათა და შეკვეთა', included: true },
        { text: 'გადახდის ინტეგრაცია', included: true }
      ]
    }
  ];

  readonly portfolioItems: PortfolioItem[] = [
    {
      category: 'კლინიკა',
      title: 'მედ-ბრენდი ნდობის ფოკუსით',
      description: 'სუფთა სტრუქტურა, ექიმების წარმოჩენა და სწრაფი დაჯავშნის CTA პირველივე ეკრანიდან.',
      accent: 'clinic',
      metrics: ['+41% მეტი ზარი', '2.1 წმ ჩატვირთვა']
    },
    {
      category: 'რესტორანი',
      title: 'ემოციური ვიზუალი და სწრაფი მენიუ',
      description: 'მობილურზე იდეალურად წაკითხვადი მენიუ, ატმოსფერული ფოტოები და შეკვეთის ნათელი ღილაკები.',
      accent: 'restaurant',
      metrics: ['+32% ონლაინ შეკვეთა', '68% mobile traffic']
    },
    {
      category: 'B2B სერვისი',
      title: 'მკაფიო შეთავაზება და ლიდების გენერაცია',
      description: 'სერვისების მოდულური წარმოდგენა, სოციალური დამადასტურებლები და მარტივი საკონტაქტო გზა.',
      accent: 'business',
      metrics: ['+2.8x inquiries', '4 key CTA zones']
    }
  ];

  readonly processSteps: ProcessStep[] = [
    {
      title: '1. სტრატეგია',
      description: 'ვიგებთ თქვენს მიზანს, აუდიტორიას და მთავარ შეთავაზებას. აქედან იწყება სწორი სტრუქტურა.'
    },
    {
      title: '2. დიზაინი და აწყობა',
      description: 'ვქმნით მაღალი დონის ვიზუალს და ვაწყობთ responsive საიტს, რომელიც კარგად გამოიყურება ყველა ეკრანზე.'
    },
    {
      title: '3. გაშვება',
      description: 'ვტესტავთ, ვასწორებთ დეტალებს და გაწვდით მზა საიტს, რომელიც შეგიძლიათ მყისიერად გამოიყენოთ.'
    }
  ];

  readonly advantages: Advantage[] = [
    {
      title: 'ბიზნესზე ორიენტირებული დიზაინი',
      description: 'ყველა ბლოკს აქვს მიზანი: ყურადღება, ნდობა, მოქმედება.'
    },
    {
      title: 'სწრაფი შესრულება',
      description: 'არ ვწელავთ პროცესს უსასრულოდ. ვმუშაობთ მკაფიო რიტმით და ვაჩვენებთ პროგრესს.'
    },
    {
      title: 'პრემიუმ ვიზუალური სტანდარტი',
      description: 'თქვენი ბრენდი უნდა გამოიყურებოდეს ძვირად, სუფთად და დასამახსოვრებლად.'
    },
    {
      title: 'მარტივი კომუნიკაცია',
      description: 'ტექნიკურ ქაოსს ვანაცვლებთ გასაგები პროცესით და სწრაფი უკუკავშირით.'
    }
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
