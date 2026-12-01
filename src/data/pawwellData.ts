export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: 'stethoscope' | 'syringe' | 'cross' | 'tooth' | 'flask' | 'scissors';
  details: string;
  duration: string;
  prepNote: string;
}

export interface WhyChooseItem {
  title: string;
  subtitle: string;
  icon: 'paw' | 'clinic' | 'heart' | 'shield' | 'users';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  avatar: string;
  rating: number;
}

export interface PetCareTipItem {
  id: string;
  title: string;
  summary: string;
  readTime: string;
}

export const PAWWELL_DATA = {
  brand: {
    name: 'PawWell',
    subtitle: 'VETERINARY CARE',
    tagline: 'Caring Pets. Stronger Bonds.',
    phoneDisplay: '+91 98765 43210',
    phoneHref: 'tel:+919876543210',
    email: 'hello@pawwell.in',
    emailHref: 'mailto:hello@pawwell.in',
    addressLine1: '123 Pet Care Lane,',
    addressLine2: 'Zirakpur, Punjab 140603, India',
    hoursLine1: 'Mon – Sat: 9 AM – 7 PM',
    hoursLine2: 'Sun: 10 AM – 4 PM',
    copyright: '© 2024 PawWell Veterinary Care. All rights reserved.',
  },

  promoBar: {
    text: 'For modern website design contact us',
    ctaLabel: 'Get a Free Quote',
  },

  navLinks: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'team', label: 'Our Team', href: '#about' },
    { id: 'tips', label: 'Pet Care Tips', href: '#tips' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],

  hero: {
    eyebrow: 'HEALTHY PETS. HAPPIER LIVES.',
    titleLine1: 'Compassionate',
    titleHighlight: 'Veterinary Care',
    titleLine3: 'for Every Pet',
    description:
      'Expert medical care, modern facilities and a caring team — because your pets deserve the very best.',
    primaryCta: 'Book an Appointment',
    secondaryCta: 'Watch Our Video',
    image: '/src/assets/images/hero_pawwell_vet_1796134846445.jpg',
    imageAlt:
      'Smiling PawWell veterinarian in green scrubs hugging a happy Golden Retriever dog and a calm grey tabby cat',
    scriptCalloutLine1: 'Healthy Pets',
    scriptCalloutLine2: 'Happier',
    scriptCalloutLine3: 'Families',
    benefits: [
      { label: 'Experienced\nVeterinarians', icon: 'paw' as const },
      { label: 'Advanced\nDiagnostics', icon: 'heart' as const },
      { label: 'Vaccinations\n& Preventive Care', icon: 'syringe' as const },
      { label: 'Safe & Friendly\nEnvironment', icon: 'home' as const },
    ],
  },

  services: {
    eyebrow: 'OUR SERVICES',
    title: 'Complete Care for Your Furry Family',
    viewAllLabel: 'View All Services',
    items: [
      {
        id: 'general-checkups',
        title: 'General Check-ups',
        description: 'Routine wellness exams to keep your pets healthy.',
        image: '/src/assets/images/service_checkups_1796134847434.jpg',
        imageAlt: 'Veterinarian examining a Golden Retriever dog during a routine wellness check-up',
        icon: 'stethoscope',
        duration: '30 – 45 mins',
        prepNote: 'Bring prior vaccination cards or any current supplements your pet takes.',
        details:
          'Comprehensive nose-to-tail physical exams covering heart, lungs, skin, ears, eyes, weight tracking, and personalized nutrition guidance for puppies, adults, and senior pets.',
      },
      {
        id: 'vaccinations',
        title: 'Vaccinations',
        description: 'Essential vaccines for a longer, healthier life.',
        image: '/src/assets/images/service_vaccinations_1796134846773.jpg',
        imageAlt: 'Calm grey tabby cat receiving a gentle routine vaccination from a veterinarian',
        icon: 'syringe',
        duration: '20 – 30 mins',
        prepNote: 'Ensure your pet is calm and has eaten lightly prior to their visit.',
        details:
          'Core and lifestyle immunization schedules tailored to your dog or cat’s age, indoor/outdoor habits, and regional risk profile, with automated booster reminders.',
      },
      {
        id: 'surgery-procedures',
        title: 'Surgery & Procedures',
        description: 'Safe and advanced surgical care for complex conditions.',
        image: '/src/assets/images/service_surgery_1796134847922.jpg',
        imageAlt: 'Two veterinary surgeons performing a sterile procedure in a modern surgical suite',
        icon: 'cross',
        duration: 'Scheduled half-day',
        prepNote: 'Pre-anesthetic blood work and fasting guidance are shared 48 hours prior.',
        details:
          'Sterile soft-tissue, orthopedic, and minimally invasive procedures supported by continuous multiparameter anesthesia monitoring and dedicated post-op recovery care.',
      },
      {
        id: 'dental-care',
        title: 'Dental Care',
        description: 'Keep their smiles healthy and bright.',
        image: '/src/assets/images/service_dental_1796134847917.jpg',
        imageAlt: 'Golden Retriever receiving a gentle dental examination',
        icon: 'tooth',
        duration: '45 – 90 mins',
        prepNote: 'Includes pre-dental oral assessment and gentle ultrasonic scaling options.',
        details:
          'Preventive oral cleanings, digital dental X-rays, periodontal therapy, and safe extractions designed to eliminate pain and protect long-term heart and kidney health.',
      },
      {
        id: 'diagnostics-lab',
        title: 'Diagnostics & Lab Tests',
        description: 'Accurate testing for faster treatment.',
        image: '/src/assets/images/service_diagnostics_1796134848587.jpg',
        imageAlt: 'Veterinarian examining a brown dog beside a lab microscope and cytology screen',
        icon: 'flask',
        duration: 'Same-day results',
        prepNote: 'In-house hematology, biochemistry, digital X-ray, and ultrasound available.',
        details:
          'Rapid in-house blood panels, cytology, urinalysis, digital radiography, and abdominal ultrasound so our doctors can diagnose accurately without stressful delays.',
      },
      {
        id: 'grooming-hygiene',
        title: 'Grooming & Hygiene',
        description: 'Professional grooming for a clean and happy pet.',
        image: '/src/assets/images/service_grooming_1796134848962.jpg',
        imageAlt: 'Happy fluffy puppy receiving gentle grooming and coat care',
        icon: 'scissors',
        duration: '60 – 90 mins',
        prepNote: 'Hypoallergenic, vet-approved shampoos used for sensitive skin.',
        details:
          'Stress-free bathing, breed-appropriate styling, ear cleaning, nail trimming, and medicated coat treatments overseen by our veterinary care team.',
      },
    ] as ServiceItem[],
  },

  whyChoose: {
    eyebrow: 'WHY CHOOSE PAWWELL',
    titleLine1: 'More Than Just',
    titleLine2: 'a Veterinary Clinic',
    description:
      'At PawWell, we combine medical expertise, advanced facilities and a compassionate approach to give your pets the best care possible. Your pet’s health, happiness and well-being are always our priority.',
    ctaLabel: 'Our Story',
    image: '/src/assets/images/clinic_reception_dog_1796134849814.jpg',
    imageAlt:
      'Warm modern PawWell veterinary clinic reception area with curved desk, indoor plants, and a calm Golden Retriever lying on the floor',
    scriptQuoteLine1: 'More',
    scriptQuoteLine2: 'Wagging',
    scriptQuoteLine3: 'Tails',
    scriptQuoteLine4: 'Brighter',
    scriptQuoteLine5: 'Days',
    highlights: [
      {
        title: 'Compassionate & Experienced Team',
        subtitle: 'Pet lovers who truly care',
        icon: 'paw' as const,
      },
      {
        title: 'Modern Facilities',
        subtitle: 'Equipped with advanced technology',
        icon: 'clinic' as const,
      },
      {
        title: 'Personalized Care',
        subtitle: 'Tailored treatment plans for every pet',
        icon: 'heart' as const,
      },
      {
        title: 'Preventive Focus',
        subtitle: 'Keeping pets healthy for a brighter tomorrow',
        icon: 'shield' as const,
      },
      {
        title: 'Trusted by Pet Parents',
        subtitle: 'A community that counts on us',
        icon: 'users' as const,
      },
    ] as WhyChooseItem[],
  },

  testimonials: {
    eyebrow: 'WHAT PET PARENTS SAY',
    titleLines: ['Real Pets.', 'Real Happy', 'Families.'],
    items: [
      {
        id: 'sneha',
        quote:
          '“The team at PawWell is amazing! They took such good care of my Golden during his surgery. Highly professional and so kind!”',
        name: 'Sneha Kapoor',
        avatar: '/src/assets/images/avatar_sneha_kapoor_1796134850120.jpg',
        rating: 5,
      },
      {
        id: 'rohit',
        quote:
          '“Very caring and knowledgeable vets. My cat feels comfortable every time we visit. Highly recommended!”',
        name: 'Rohit Sharma',
        avatar: '/src/assets/images/avatar_rohit_sharma_1796134850843.jpg',
        rating: 5,
      },
      {
        id: 'neha',
        quote:
          '“Clean clinic, friendly staff and excellent care. My puppy actually gets excited to go here!”',
        name: 'Neha Verma',
        avatar: '/src/assets/images/avatar_neha_verma_1796134850379.jpg',
        rating: 5,
      },
    ] as TestimonialItem[],
  },

  ctaBanner: {
    eyebrow: 'A HEALTHIER TOMORROW FOR YOUR PET',
    title: 'Book Your Appointment Today',
    description:
      'Give your furry friend the care they deserve. Easy booking, flexible timings and a friendly team always ready to help.',
    buttonLabel: 'Book Appointment',
    image: '/src/assets/images/cta_happy_corgi_1796134850116.jpg',
    imageAlt: 'Happy smiling Corgi lying on a sunlit green lawn',
    scriptLine1: 'Happy',
    scriptLine2: 'Pets',
    scriptLine3: 'Brighter',
    scriptLine4: 'Days',
  },

  petCareTips: [
    {
      id: 'tip-hydration',
      title: 'Seasonal Hydration & Coat Care Checklist',
      summary:
        'Simple daily routines to keep dogs and cats hydrated, cool, and free from seasonal skin irritation.',
      readTime: '3 min read',
    },
    {
      id: 'tip-dental',
      title: '5 Signs Your Pet Needs a Dental Check-up',
      summary:
        'Early indicators of tartar buildup or gum sensitivity and how gentle preventive cleanings help.',
      readTime: '4 min read',
    },
    {
      id: 'tip-vaccine',
      title: 'Puppy & Kitten First-Year Vaccine Guide',
      summary:
        'A clear timeline from 6 weeks to 16 weeks so your newest family member builds strong immunity safely.',
      readTime: '5 min read',
    },
  ] as PetCareTipItem[],

  teamMembers: [
    {
      name: 'Dr. Ananya Mehta, BVSc & AH',
      role: 'Chief Veterinary Physician & Preventive Care',
      experience: '11+ years clinical experience',
    },
    {
      name: 'Dr. Kabir Gill, MVSc Surgery',
      role: 'Lead Soft-Tissue & Orthopedic Surgeon',
      experience: '9+ years surgical care',
    },
    {
      name: 'Dr. Priya Nair, BVSc',
      role: 'Feline Medicine & Diagnostic Imaging',
      experience: '7+ years feline & lab diagnostics',
    },
  ],
};
