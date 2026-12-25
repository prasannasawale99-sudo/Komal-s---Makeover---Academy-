/**
 * Komal's Makeover Academy - LocalStorage Data & State Layer
 * Manages all persistent academy, course, service, student, booking,
 * gallery, review, enquiry, settings, theme, and admin session data.
 * Note: Uses browser LocalStorage (client-side only; no MySQL backend).
 */

(function (global) {
  'use strict';

  const STORAGE_KEYS = {
    COURSES: 'kma_courses',
    SERVICES: 'kma_services',
    STUDENTS: 'kma_students',
    BOOKINGS: 'kma_bookings',
    GALLERY: 'kma_gallery',
    REVIEWS: 'kma_reviews',
    ENQUIRIES: 'kma_enquiries',
    SETTINGS: 'kma_settings',
    ADMIN_AUTH: 'kma_admin_auth',
    ADMIN_SESSION: 'kma_admin_session',
    THEME: 'kma_theme',
    LANG: 'kma_lang',
    SCHEMA_VERSION: 'kma_schema_version'
  };

  const CURRENT_SCHEMA_VERSION = '2026.6';

  /**
   * Lightweight synchronous hash for demo client-side password storage.
   * Uses deterministic 64-bit mixing so it works seamlessly on both HTTPS and file://.
   */
  function hashPassword(text) {
    const str = String(text || '');
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (
      'kma$' +
      (h2 >>> 0).toString(16).padStart(8, '0') +
      (h1 >>> 0).toString(16).padStart(8, '0')
    );
  }

  const DEFAULT_SETTINGS = {
    academyName: "Komal's Makeover Academy",
    shortName: 'KMA',
    tagline: 'Where Artistry Meets Royal Elegance',
    founderName: 'Vaishail Dhokane',
    founderTitle: 'Celebrity Makeup Artist & Certified Educator',
    phone: '+91 97661 35372',
    whatsappNumber: '919766135372',
    email: 'admissions@komalsmakeover.in',
    address: 'Jamner Road, Bodwad',
    city: 'Bodwad',
    workingHours: 'Tue – Sun: 10:00 AM – 8:00 PM (Mon: Bridal Bookings Only)',
    instagramHandle: '@komals_makeover_academy',
    instagramUrl: 'https://www.instagram.com/komals_makeover_academy?avpt=MXdvZXBzemN1NHZ5Ng==',
    googleMapsEmbed: 'https://www.google.com/maps?q=Jamner+Road,+Bodwad,+Maharashtra&output=embed',
    googleMapsLink: 'https://maps.app.goo.gl/ioey4RbwW9pegQnv7',
    announcementText: 'Admissions Open for 2026 Bridal & Pro Artistry Batches • Complimentary Vanity Brush Kit on Early Registration',
    heroTitle: 'Master the Art of Bridal Luxury & Professional Makeup',
    heroSubtitle: 'An ISO-certified makeup academy & luxury bridal studio founded by Vaishail Dhokane. Train with international techniques or book your timeless bridal glow.',
    certificateTitle: 'ISO 9001:2015 Certified Academy Diploma',
    certificateNote: 'Every graduate earns an authenticated Academy Certificate, professional portfolio shoot, and lifetime career placement support.'
  };

  const DEFAULT_COURSES = [
    {
      id: 'crs-pro-makeup',
      name: 'Professional Makeup Course',
      category: 'Pro Artistry',
      level: 'Beginner to Pro',
      duration: '12 Weeks',
      batch: 'Morning & Afternoon',
      seats: 12,
      featured: true,
      certificate: 'International Pro Makeup Diploma',
      kitIncluded: 'Pro 24-Piece Brush & Palette Kit Included',
      image: 'images/courses/professional-makeup.jpg',
      description: 'Our flagship career-launching program covering color theory, skin prep, editorial, red-carpet, HD, airbrush, and luxury bridal techniques with live portfolio shoots.',
      highlights: [
        'Color theory, undertones & advanced corrective concealing',
        '15+ signature eye looks: halo, cut-crease, smokey & glitter',
        'Editorial, runway, HD & airbrush base mastery',
        'Client consultation, hygiene & freelance brand building',
        'Professional studio portfolio photoshoot included'
      ]
    },
    {
      id: 'crs-bridal-makeup',
      name: 'Bridal Makeup Course',
      category: 'Bridal',
      level: 'Intermediate to Pro',
      duration: '8 Weeks',
      batch: 'Weekday & Weekend',
      seats: 10,
      featured: true,
      certificate: 'Royal Bridal Artistry Certificate',
      kitIncluded: 'Luxury Bridal Lash & Prep Kit Included',
      image: 'images/courses/bridal-makeup.jpg',
      description: 'Specialize in high-ticket Indian & contemporary bridal transformations across Haldi, Mehndi, Sangeet, Wedding, and Reception looks built to last 16+ hours.',
      highlights: [
        'North Indian, South Indian, Maharashtrian & Muslim bridal looks',
        'Sweat-proof, flash-proof & tear-resistant base engineering',
        'Real bride draping, jewelry setting & floral hair styling',
        'Bridal package pricing & client trial management'
      ]
    },
    {
      id: 'crs-hd-makeup',
      name: 'HD Makeup Course',
      category: 'Technical',
      level: 'Intermediate',
      duration: '4 Weeks',
      batch: 'Flexible Slots',
      seats: 10,
      featured: true,
      certificate: 'Certified HD & Glass-Skin Specialist',
      kitIncluded: 'HD Primer & Micro-Finish Sponge Set',
      image: 'images/courses/hd-makeup.jpg',
      description: 'Master camera-ready 4K HD and luminous glass-skin techniques tailored for wedding cinematography, high-resolution photography, and humid Indian climates.',
      highlights: [
        'Micro-layering for zero-texture invisible base',
        'Cream-to-powder sculpting for 4K cinema cameras',
        'Soft-focus under-eye brightening without creasing',
        'Flashback testing & studio lighting balance'
      ]
    },
    {
      id: 'crs-self-makeup',
      name: 'Self Makeup Course',
      category: 'Personal',
      level: 'Beginner',
      duration: '1 Week',
      batch: 'Weekend & Express',
      seats: 15,
      featured: false,
      certificate: 'Self-Grooming Completion Certificate',
      kitIncluded: 'Personalized Product Guide & Checklist',
      image: 'images/courses/self-makeup.jpg',
      description: 'A hands-on personal grooming workshop designed for brides-to-be, working professionals, and students to create effortless everyday and festive glam in 15 minutes.',
      highlights: [
        'Skin type analysis & daily skincare prep routine',
        '5-minute office glam & 15-minute festive party look',
        'Curating a smart budget-friendly personal vanity',
        'One-on-one brush handling & winged liner mastery'
      ]
    },
    {
      id: 'crs-hair-styling',
      name: 'Hair Styling Course',
      category: 'Hair',
      level: 'All Levels',
      duration: '4 Weeks',
      batch: 'Morning Batch',
      seats: 12,
      featured: true,
      certificate: 'Bridal & Editorial Hair Certificate',
      kitIncluded: 'Thermal Tool Handling & Pinning Kit',
      image: 'images/courses/hair-styling.jpg',
      description: 'Learn structural buns, Bollywood waves, messy textured braids, international updos, and fresh floral & passa placement for effortless bridal elegance.',
      highlights: [
        'Sectioning, backcombing & long-hold volume prep',
        'Mermaid braids, Hollywood waves & sleek glass buns',
        'Real-hair extensions, padding & gajra styling',
        'Heat protection & frizz-control finishing rituals'
      ]
    },
    {
      id: 'crs-skin-care',
      name: 'Skin Care Course',
      category: 'Skincare',
      level: 'Beginner to Intermediate',
      duration: '4 Weeks',
      batch: 'Afternoon Batch',
      seats: 10,
      featured: false,
      certificate: 'Aesthetic Skin Science Certificate',
      kitIncluded: 'Facial Assessment & Tool Workbook',
      image: 'images/courses/skin-care.jpg',
      description: 'Understand skin anatomy, ingredient science, luxury facial rituals, pre-bridal glow therapies, and lymphatic sculpting massage for radiant makeup prep.',
      highlights: [
        'Skin barrier science, actives & sensitivity protocols',
        'Pre-bridal brightening, hydra-glow & detox rituals',
        'Gua sha, jade rolling & lymphatic drainage techniques',
        'Salon hygiene, sterilization & client skin consultation'
      ]
    },
    {
      id: 'crs-saree-draping',
      name: 'Saree Draping Course',
      category: 'Draping',
      level: 'All Levels',
      duration: '1 Week',
      batch: 'Weekend Workshop',
      seats: 16,
      featured: false,
      certificate: 'Master Draping & Styling Certificate',
      kitIncluded: 'Box-Folding & Pinning Guide',
      image: 'images/courses/saree-draping.jpg',
      description: 'Perfect crisp pleating, silhouette-flattering pins, and 10+ regional saree and double-dupatta lehenga draping styles for brides and celebrities.',
      highlights: [
        'Kanjeevaram, Banarasi, Nauvari & Bengali bridal drapes',
        'Modern lehenga double-dupatta & veil pinning',
        'Body-proportion box folding & invisible safety-pin tricks',
        'Speed draping for tight wedding timelines'
      ]
    },
    {
      id: 'crs-basic-beauty',
      name: 'Basic Beauty Course',
      category: 'Foundation',
      level: 'Beginner',
      duration: '6 Weeks',
      batch: 'Morning & Evening',
      seats: 14,
      featured: false,
      certificate: 'Foundational Cosmetology Certificate',
      kitIncluded: 'Starter Grooming & Practice Kit',
      image: 'images/courses/basic-beauty.jpg',
      description: 'Complete foundational beauty and salon readiness training covering skincare essentials, brow mapping, manicure/pedicure rituals, basic hair, and natural makeup.',
      highlights: [
        'Client hospitality & salon safety standards',
        'Brow shaping, waxing, threading & facial care',
        'Basic blow-dry, ironing & classic hair wellness',
        'Clean natural day makeup & festival ready looks'
      ]
    }
  ];

  const DEFAULT_SERVICES = [
    {
      id: 'srv-bridal',
      name: 'Bridal Makeup',
      category: 'Bridal',
      duration: '3.5 Hours',
      featured: true,
      image: 'images/services/bridal-service.jpg',
      description: 'Bespoke luxury bridal transformation crafted with international Dior, Charlotte Tilbury, NARS & MAC pro formulations, including hairstyling, lashes & saree/lehenga draping.',
      inclusions: ['Skin prep & 24K gold hydration ritual', 'Airbrush/HD long-wear bridal base', 'Custom bridal hairstyling & floral pinning', 'Dupatta & jewelry setting']
    },
    {
      id: 'srv-engagement',
      name: 'Engagement Makeup',
      category: 'Pre-Wedding',
      duration: '2.5 Hours',
      featured: true,
      image: 'images/services/engagement-service.jpg',
      description: 'Soft rose-gold romantic glam tailored for ring ceremonies and cocktail evenings, featuring luminous cheek radiance, fluttering lashes, and sculpted waves.',
      inclusions: ['Dewy glass-skin base', 'Rose-gold shimmer or soft halo eyes', 'Signature textured waves or low bun', 'Outfit draping assistance']
    },
    {
      id: 'srv-reception',
      name: 'Reception Makeup',
      category: 'Bridal',
      duration: '2.5 Hours',
      featured: true,
      image: 'images/services/reception-service.jpg',
      description: 'Red-carpet evening sophistication with sculpted radiance, statement smokey or metallic eyes, and sleek modern hairstyling designed for evening flash photography.',
      inclusions: ['Flash-tested HD base', 'Smokey rose or champagne metallic eyes', 'Sleek bun or glamorous Hollywood waves', 'Touch-up lip kit']
    },
    {
      id: 'srv-party',
      name: 'Party Makeup',
      category: 'Occasion',
      duration: '1.5 Hours',
      featured: false,
      image: 'images/services/party-service.jpg',
      description: 'Effortlessly chic glam for sangeet guests, bridesmaids, anniversaries, and festive celebrations with lightweight comfort and 12-hour hold.',
      inclusions: ['Luminous breathable base', 'Soft winged liner & flutter lashes', 'Blow-dry or curled hair styling', 'Quick pin-up finishing']
    },
    {
      id: 'srv-hd',
      name: 'HD Makeup',
      category: 'Glam',
      duration: '2 Hours',
      featured: true,
      image: 'images/services/hd-service.jpg',
      description: 'Ultra-refined high-definition finish that blurs pores and fine texture naturally without heaviness—ideal for close-up ceremonies and daylight events.',
      inclusions: ['Micro-mist hydration prep', '4K HD seamless blending', 'Soft matte or satin cheek sculpt', 'Classic hairstyling']
    },
    {
      id: 'srv-hairstyling',
      name: 'Hairstyling',
      category: 'Hair',
      duration: '1 Hour',
      featured: false,
      image: 'images/services/hair-service.jpg',
      description: 'Bespoke bridal buns, mermaid braids, vintage waves, and fresh floral or matha-patti styling engineered for all-night hold without stiffness.',
      inclusions: ['Heat protectant & volume prep', 'Customized updo or open waves', 'Gajra / accessory pinning', 'Anti-frizz humidity shield']
    },
    {
      id: 'srv-pre-bridal',
      name: 'Pre-Bridal Packages',
      category: 'Skincare',
      duration: '3 Sessions',
      featured: false,
      image: 'images/services/pre-bridal.jpg',
      description: 'Curated 3-session countdown ritual featuring rose-petal brightening facials, lymphatic sculpting, body polishing, and brow/lash conditioning before the wedding week.',
      inclusions: ['3 customized skin brightening facials', 'Lymphatic drainage & glow mask', 'Full body de-tan & rose polish', 'Complimentary bridal skin consultation']
    },
    {
      id: 'srv-photoshoot',
      name: 'Photoshoot Makeup',
      category: 'Editorial',
      duration: '2 Hours',
      featured: false,
      image: 'images/services/photoshoot-service.jpg',
      description: 'Studio-calibrated editorial beauty for pre-wedding shoots, maternity portraits, fashion lookbooks, and influencer campaigns.',
      inclusions: ['Studio light-balanced base', 'Editorial eye & lip precision', 'Camera-ready hairstyling', '1 quick look refresh option']
    }
  ];

  const DEFAULT_GALLERY = [
    {
      id: 'gal-ba-1',
      title: 'Royal Pastel Bridal Transformation',
      category: 'Before & After',
      artist: 'Vaishail Dhokane',
      caption: 'Luminous glass-skin base, rose-gold halo eyes & soft velvet lips for a Bodwad day wedding.',
      image: 'images/gallery/after-1.jpg',
      beforeImage: 'images/gallery/before-1.jpg',
      afterImage: 'images/gallery/after-1.jpg',
      createdAt: '2026-10-14'
    },
    {
      id: 'gal-ba-2',
      title: 'Sangeet Rose-Gold Glam Makeover',
      category: 'Before & After',
      artist: 'Vaishail Dhokane',
      caption: 'Natural skin enhancement with sculpted glow, winged shimmer liner & romantic waves.',
      image: 'images/gallery/after-2.jpg',
      beforeImage: 'images/gallery/before-2.jpg',
      afterImage: 'images/gallery/after-2.jpg',
      createdAt: '2026-10-22'
    },
    {
      id: 'gal-bridal-1',
      title: 'Blush Zardozi Royal Bride',
      category: 'Bridal Portfolio',
      artist: 'Vaishail Dhokane',
      caption: 'Signature soft-glam dewy bride in pastel pink lehenga and kundan polki.',
      image: 'images/hero-bridal.jpg',
      createdAt: '2026-11-02'
    },
    {
      id: 'gal-bridal-2',
      title: 'Crimson Heritage Maharani Look',
      category: 'Bridal Portfolio',
      artist: 'Vaishail Dhokane',
      caption: 'Classic heritage bridal artistry with golden lid shimmer and defined rose-crimson lip.',
      image: 'images/gallery/bridal-1.jpg',
      createdAt: '2026-11-08'
    },
    {
      id: 'gal-bridal-3',
      title: 'Ivory Pearl Reception Bride',
      category: 'Bridal Portfolio',
      artist: 'Vaishail Dhokane',
      caption: 'Pearl-toned glow, smokey bronze crease and sleek floral low bun.',
      image: 'images/gallery/bridal-2.jpg',
      createdAt: '2026-11-15'
    },
    {
      id: 'gal-bridal-4',
      title: 'Signature Pastel Engagement Look',
      category: 'Bridal Portfolio',
      artist: 'Vaishail Dhokane',
      caption: 'Dreamy diamond-dust eye makeup crafted for an outdoor sunset engagement.',
      image: 'images/services/engagement-service.jpg',
      createdAt: '2026-11-19'
    },
    {
      id: 'gal-stu-1',
      title: 'Pro Batch Live Studio Practical',
      category: 'Student Work',
      artist: 'Batch 18 — Ananya Verma',
      caption: 'Guided eye blending and undertone matching during Week 6 studio assessment.',
      image: 'images/gallery/student-work-1.jpg',
      createdAt: '2026-11-24'
    },
    {
      id: 'gal-stu-2',
      title: 'Final Diploma Portfolio Showcase',
      category: 'Student Work',
      artist: 'Batch 18 — Riya Deshmukh',
      caption: 'Graduating student final bridal lookbook photographed at our Bodwad studio.',
      image: 'images/gallery/student-work-2.jpg',
      createdAt: '2026-11-29'
    },
    {
      id: 'gal-stu-3',
      title: 'Editorial Hair & Floral Pinning',
      category: 'Student Work',
      artist: 'Batch 19 — Meera Joshi',
      caption: 'Textured bridal bun assessment with fresh mogra and pearl hair pins.',
      image: 'images/courses/hair-styling.jpg',
      createdAt: '2026-12-01'
    }
  ];

  const DEFAULT_STUDENTS = [
    {
      id: 'KMA-2026-1001',
      fullName: 'Ananya Verma',
      phone: '9876543210',
      email: 'ananya.verma@example.com',
      city: 'Pune',
      dob: '2001-05-14',
      courseId: 'crs-pro-makeup',
      courseName: 'Professional Makeup Course',
      courseDuration: '12 Weeks',
      batchPreference: 'Morning Batch (10 AM – 1 PM)',
      experience: 'Beginner',
      paymentMethod: 'UPI (Google Pay / PhonePe / Paytm)',
      paymentRef: 'UPI-634918204',
      status: 'Confirmed',
      certificateStatus: 'Enrolled — Eligible on Completion',
      notes: 'Interested in bridal & fashion editorial placement.',
      createdAt: '2026-11-12T09:30:00Z'
    },
    {
      id: 'KMA-2026-1002',
      fullName: 'Riya Deshmukh',
      phone: '9823112233',
      email: 'riya.d@example.com',
      city: 'Mumbai',
      dob: '1999-11-03',
      courseId: 'crs-bridal-makeup',
      courseName: 'Bridal Makeup Course',
      courseDuration: '8 Weeks',
      batchPreference: 'Weekday Afternoon (2 PM – 5 PM)',
      experience: 'Salon Assistant (1 yr)',
      paymentMethod: 'Cash at Academy Desk',
      paymentRef: '',
      status: 'Confirmed',
      certificateStatus: 'Certificate Issued',
      notes: 'Completed portfolio shoot with distinction.',
      createdAt: '2026-11-20T11:15:00Z'
    },
    {
      id: 'KMA-2026-1003',
      fullName: 'Sneha Kulkarni',
      phone: '9765098765',
      email: 'sneha.k@example.com',
      city: 'Thane',
      dob: '2002-02-19',
      courseId: 'crs-hair-styling',
      courseName: 'Hair Styling Course',
      courseDuration: '4 Weeks',
      batchPreference: 'Morning Batch (10 AM – 1 PM)',
      experience: 'Freelance Makeup Artist',
      paymentMethod: 'Bank Transfer (NEFT / IMPS)',
      paymentRef: 'NEFT-904412',
      status: 'Pending Verification',
      certificateStatus: 'Pending Enrollment',
      notes: 'Adding bridal hair styling to existing makeup career.',
      createdAt: '2026-12-03T14:20:00Z'
    }
  ];

  const DEFAULT_BOOKINGS = [
    {
      id: 'BK-2026-501',
      customerName: 'Aishwarya Nair',
      mobile: '9819223344',
      email: 'aishwarya.n@example.com',
      serviceId: 'srv-bridal',
      serviceName: 'Bridal Makeup',
      date: '2026-12-22',
      time: '09:00 AM',
      venueType: 'At Studio (Jamner Road, Bodwad)',
      notes: 'Pastel pink lehenga, morning muhurat at 12:30 PM.',
      status: 'Approved',
      cancellationReason: '',
      createdAt: '2026-11-28T10:00:00Z'
    },
    {
      id: 'BK-2026-502',
      customerName: 'Tanvi Malhotra',
      mobile: '9920445566',
      email: 'tanvi.m@example.com',
      serviceId: 'srv-engagement',
      serviceName: 'Engagement Makeup',
      date: '2026-12-27',
      time: '03:00 PM',
      venueType: 'At Studio (Jamner Road, Bodwad)',
      notes: 'Looking for soft glass-skin glam with loose curls.',
      status: 'Pending',
      cancellationReason: '',
      createdAt: '2026-12-04T15:40:00Z'
    },
    {
      id: 'BK-2026-503',
      customerName: 'Pooja Kapoor',
      mobile: '9833667788',
      email: 'pooja.k@example.com',
      serviceId: 'srv-party',
      serviceName: 'Party Makeup',
      date: '2026-12-19',
      time: '05:00 PM',
      venueType: 'At Studio (Jamner Road, Bodwad)',
      notes: 'Sangeet guest look.',
      status: 'Cancellation Requested',
      cancellationReason: 'Wedding schedule postponed to January 2027.',
      createdAt: '2026-12-01T12:10:00Z'
    }
  ];

  const DEFAULT_REVIEWS = [
    {
      id: 'rev-1',
      name: 'Neha Singhania',
      role: 'Bridal Client • Bodwad',
      rating: 5,
      category: 'Service',
      comment: 'Vaishail made me feel like royalty on my wedding day! My skin looked effortlessly radiant even after 14 hours of pheras and dancing. Zero cakeyness!',
      featured: true,
      date: '2026-11-18'
    },
    {
      id: 'rev-2',
      name: 'Ananya Verma',
      role: 'Pro Course Alumni • Batch 18',
      rating: 5,
      category: 'Academy',
      comment: 'Joining the 12-week Professional Makeup Course transformed my passion into a thriving career. Vaishail ma’am personally corrects every brush stroke until we master it.',
      featured: true,
      date: '2026-11-25'
    },
    {
      id: 'rev-3',
      name: 'Dr. Kavya Rao',
      role: 'Engagement & Reception Bride',
      rating: 5,
      category: 'Service',
      comment: 'I booked both my Engagement and Reception looks at Vaishail’s studio. Everyone asked who did my glass-skin makeup and floral bun. Absolute luxury experience.',
      featured: true,
      date: '2026-11-30'
    },
    {
      id: 'rev-4',
      name: 'Simran Bedi',
      role: 'Bridal Course Graduate • Batch 17',
      rating: 5,
      category: 'Academy',
      comment: 'The live model practice, studio lighting training, and ISO certificate helped me book 6 bridal clients within two months of graduating.',
      featured: true,
      date: '2026-12-02'
    }
  ];

  const DEFAULT_ENQUIRIES = [
    {
      id: 'ENQ-2026-201',
      name: 'Divya Sharma',
      phone: '9820114455',
      email: 'divya.s@example.com',
      interest: 'Professional Makeup Course',
      message: 'Hi! Could you share the upcoming January batch dates and installment breakdown for the 12-week Pro course?',
      status: 'New',
      createdAt: '2026-12-05T09:10:00Z'
    },
    {
      id: 'ENQ-2026-202',
      name: 'Roshni Mehta',
      phone: '9892334455',
      email: 'roshni.m@example.com',
      interest: 'Bridal & Pre-Bridal Package',
      message: 'Enquiring about bridal makeup availability for February 14th destination wedding in Lonavala.',
      status: 'Contacted',
      createdAt: '2026-12-04T16:45:00Z'
    }
  ];

  function getDefaultAdminAuth() {
    return {
      username: 'admin',
      passwordHash: hashPassword('Komal@2026'),
      updatedAt: '2026-12-01T00:00:00Z'
    };
  }

  function safeParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function readKey(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return clone(fallback);
      return safeParse(raw, clone(fallback));
    } catch (e) {
      return clone(fallback);
    }
  }

  function writeKey(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err && err.name === 'QuotaExceededError'
          ? 'Browser LocalStorage limit reached. Try uploading a smaller image or using an image URL.'
          : (err && err.message) || 'Failed to save to LocalStorage.'
      };
    }
  }

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function ensureInitialized() {
    if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
      writeKey(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.COURSES)) {
      writeKey(STORAGE_KEYS.COURSES, DEFAULT_COURSES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.SERVICES)) {
      writeKey(STORAGE_KEYS.SERVICES, DEFAULT_SERVICES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.GALLERY)) {
      writeKey(STORAGE_KEYS.GALLERY, DEFAULT_GALLERY);
    }
    if (!localStorage.getItem(STORAGE_KEYS.STUDENTS)) {
      writeKey(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
      writeKey(STORAGE_KEYS.BOOKINGS, DEFAULT_BOOKINGS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.REVIEWS)) {
      writeKey(STORAGE_KEYS.REVIEWS, DEFAULT_REVIEWS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ENQUIRIES)) {
      writeKey(STORAGE_KEYS.ENQUIRIES, DEFAULT_ENQUIRIES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH)) {
      writeKey(STORAGE_KEYS.ADMIN_AUTH, getDefaultAdminAuth());
    }

    const storedVersion = localStorage.getItem(STORAGE_KEYS.SCHEMA_VERSION);
    if (storedVersion !== CURRENT_SCHEMA_VERSION) {
      // Migrate previously cached 2026.1 default records to updated founder, contact & Bodwad studio info
      const curSettings = readKey(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
      const nextSettings = Object.assign({}, curSettings, {
        founderName: (!curSettings.founderName || curSettings.founderName === 'Komal Sharma') ? DEFAULT_SETTINGS.founderName : curSettings.founderName,
        phone: (!curSettings.phone || curSettings.phone === '+91 98204 56789') ? DEFAULT_SETTINGS.phone : curSettings.phone,
        whatsappNumber: (!curSettings.whatsappNumber || curSettings.whatsappNumber === '919820456789') ? DEFAULT_SETTINGS.whatsappNumber : curSettings.whatsappNumber,
        address: (!curSettings.address || curSettings.address.includes('Bandra West')) ? DEFAULT_SETTINGS.address : curSettings.address,
        city: (!curSettings.city || curSettings.city === 'Mumbai') ? DEFAULT_SETTINGS.city : curSettings.city,
        instagramHandle: (!curSettings.instagramHandle || curSettings.instagramHandle === '@komalsmakeoveracademy') ? DEFAULT_SETTINGS.instagramHandle : curSettings.instagramHandle,
        instagramUrl: (!curSettings.instagramUrl || curSettings.instagramUrl === 'https://www.instagram.com/') ? DEFAULT_SETTINGS.instagramUrl : curSettings.instagramUrl,
        googleMapsEmbed: (!curSettings.googleMapsEmbed || curSettings.googleMapsEmbed.includes('Bandra+West')) ? DEFAULT_SETTINGS.googleMapsEmbed : curSettings.googleMapsEmbed,
        googleMapsLink: (!curSettings.googleMapsLink || curSettings.googleMapsLink.includes('Bandra+West')) ? DEFAULT_SETTINGS.googleMapsLink : curSettings.googleMapsLink,
        heroSubtitle: (curSettings.heroSubtitle || '').replace(/Komal Sharma/g, 'Vaishail Dhokane')
      });
      writeKey(STORAGE_KEYS.SETTINGS, nextSettings);

      const curGallery = readKey(STORAGE_KEYS.GALLERY, DEFAULT_GALLERY).map(item =>
        Object.assign({}, item, {
          artist: item.artist === 'Komal Sharma' ? 'Vaishail Dhokane' : item.artist,
          caption: (item.caption || '').replace('Bandra day wedding', 'Bodwad day wedding').replace('Mumbai studio', 'Bodwad studio')
        })
      );
      writeKey(STORAGE_KEYS.GALLERY, curGallery);

      const curBookings = readKey(STORAGE_KEYS.BOOKINGS, DEFAULT_BOOKINGS).map(b => {
        const copy = Object.assign({}, b, {
          venueType: b.venueType === 'At Studio (Bandra West)' ? 'At Studio (Jamner Road, Bodwad)' : b.venueType
        });
        delete copy.servicePrice;
        return copy;
      });
      writeKey(STORAGE_KEYS.BOOKINGS, curBookings);

      const curServices = readKey(STORAGE_KEYS.SERVICES, DEFAULT_SERVICES).map(s => {
        const copy = Object.assign({}, s);
        delete copy.price;
        return copy;
      });
      writeKey(STORAGE_KEYS.SERVICES, curServices);

      const curReviews = readKey(STORAGE_KEYS.REVIEWS, DEFAULT_REVIEWS).map(r =>
        Object.assign({}, r, {
          role: r.role === 'Bridal Client • Mumbai' ? 'Bridal Client • Bodwad' : r.role,
          comment: (r.comment || '')
            .replace(/Komal made me feel/g, 'Vaishail made me feel')
            .replace(/Komal ma’am/g, 'Vaishail ma’am')
            .replace(/Komal’s studio/g, 'Vaishail’s studio')
        })
      );
      writeKey(STORAGE_KEYS.REVIEWS, curReviews);

      // Remove course price/fee fields from previously cached courses & students
      const curCourses = readKey(STORAGE_KEYS.COURSES, DEFAULT_COURSES).map(c => {
        const copy = Object.assign({}, c);
        delete copy.fees;
        return copy;
      });
      writeKey(STORAGE_KEYS.COURSES, curCourses);

      const curStudents = readKey(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS).map((s, idx) => {
        const copy = Object.assign({}, s);
        delete copy.courseFees;
        delete copy.paymentMode;
        if (!copy.paymentMethod) {
          const fallbackMethods = [
            'UPI (Google Pay / PhonePe / Paytm)',
            'Cash at Academy Desk',
            'Bank Transfer (NEFT / IMPS)'
          ];
          copy.paymentMethod = fallbackMethods[idx % fallbackMethods.length];
        }
        return copy;
      });
      writeKey(STORAGE_KEYS.STUDENTS, curStudents);

      localStorage.setItem(STORAGE_KEYS.SCHEMA_VERSION, CURRENT_SCHEMA_VERSION);
    }
  }

  function isInSubdir() {
    return /\/admin(\/|$)/i.test(window.location.pathname.replace(/\\/g, '/'));
  }

  function resolveAssetPath(path) {
    if (!path) return isInSubdir() ? '../images/logo.png' : 'images/logo.png';
    if (/^(https?:|data:|blob:|\/)/i.test(path)) return path;
    const cleaned = path.replace(/^\.\//, '').replace(/^\.\.\//, '');
    return isInSubdir() ? '../' + cleaned : cleaned;
  }

  function formatINR(amount) {
    const num = Number(amount) || 0;
    return '₹' + num.toLocaleString('en-IN');
  }

  function generateId(prefix, existingList) {
    const year = new Date().getFullYear();
    const num = Math.floor(1000 + Math.random() * 9000);
    const candidate = `${prefix}-${year}-${num}`;
    if (Array.isArray(existingList) && existingList.some(item => item.id === candidate)) {
      return `${prefix}-${year}-${Date.now().toString().slice(-4)}`;
    }
    return candidate;
  }

  // Initialize immediately
  ensureInitialized();

  const KMAStorage = {
    KEYS: STORAGE_KEYS,

    init: ensureInitialized,
    resolveAssetPath,
    formatINR,
    hashPassword,

    // Settings
    getSettings: () => Object.assign({}, DEFAULT_SETTINGS, readKey(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)),
    saveSettings: (settings) => writeKey(STORAGE_KEYS.SETTINGS, Object.assign({}, DEFAULT_SETTINGS, settings)),

    // Courses
    getCourses: () => readKey(STORAGE_KEYS.COURSES, DEFAULT_COURSES),
    saveCourses: (list) => writeKey(STORAGE_KEYS.COURSES, list),
    getCourseById: (id) => KMAStorage.getCourses().find(c => c.id === id) || null,
    upsertCourse: (course) => {
      const list = KMAStorage.getCourses();
      const idx = list.findIndex(c => c.id === course.id);
      if (idx >= 0) {
        list[idx] = Object.assign({}, list[idx], course);
      } else {
        const newCourse = Object.assign({
          id: 'crs-' + Date.now().toString(36),
          featured: false,
          seats: 12,
          image: 'images/courses/professional-makeup.jpg',
          highlights: []
        }, course);
        list.unshift(newCourse);
      }
      return writeKey(STORAGE_KEYS.COURSES, list);
    },
    deleteCourse: (id) => {
      const list = KMAStorage.getCourses().filter(c => c.id !== id);
      return writeKey(STORAGE_KEYS.COURSES, list);
    },

    // Services
    getServices: () => readKey(STORAGE_KEYS.SERVICES, DEFAULT_SERVICES),
    saveServices: (list) => writeKey(STORAGE_KEYS.SERVICES, list),
    getServiceById: (id) => KMAStorage.getServices().find(s => s.id === id) || null,
    upsertService: (service) => {
      const list = KMAStorage.getServices();
      const idx = list.findIndex(s => s.id === service.id);
      if (idx >= 0) {
        list[idx] = Object.assign({}, list[idx], service);
      } else {
        const newService = Object.assign({
          id: 'srv-' + Date.now().toString(36),
          featured: false,
          image: 'images/services/bridal-service.jpg',
          inclusions: []
        }, service);
        list.unshift(newService);
      }
      return writeKey(STORAGE_KEYS.SERVICES, list);
    },
    deleteService: (id) => {
      const list = KMAStorage.getServices().filter(s => s.id !== id);
      return writeKey(STORAGE_KEYS.SERVICES, list);
    },

    // Students
    getStudents: () => readKey(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS),
    saveStudents: (list) => writeKey(STORAGE_KEYS.STUDENTS, list),
    addStudent: (student) => {
      const list = KMAStorage.getStudents();
      const record = Object.assign({
        id: generateId('KMA', list),
        status: 'Confirmed',
        certificateStatus: 'Enrolled — Eligible on Completion',
        createdAt: new Date().toISOString()
      }, student);
      list.unshift(record);
      const res = writeKey(STORAGE_KEYS.STUDENTS, list);
      return res.ok ? { ok: true, record } : res;
    },
    updateStudentStatus: (id, status, certificateStatus) => {
      const list = KMAStorage.getStudents();
      const idx = list.findIndex(s => s.id === id);
      if (idx < 0) return { ok: false, error: 'Student record not found.' };
      list[idx].status = status;
      if (certificateStatus) list[idx].certificateStatus = certificateStatus;
      return writeKey(STORAGE_KEYS.STUDENTS, list);
    },
    deleteStudent: (id) => {
      const list = KMAStorage.getStudents().filter(s => s.id !== id);
      return writeKey(STORAGE_KEYS.STUDENTS, list);
    },

    // Bookings
    getBookings: () => readKey(STORAGE_KEYS.BOOKINGS, DEFAULT_BOOKINGS),
    saveBookings: (list) => writeKey(STORAGE_KEYS.BOOKINGS, list),
    addBooking: (booking) => {
      const list = KMAStorage.getBookings();
      const record = Object.assign({
        id: generateId('BK', list),
        status: 'Pending',
        cancellationReason: '',
        createdAt: new Date().toISOString()
      }, booking);
      list.unshift(record);
      const res = writeKey(STORAGE_KEYS.BOOKINGS, list);
      return res.ok ? { ok: true, record } : res;
    },
    updateBookingStatus: (id, status, reason) => {
      const list = KMAStorage.getBookings();
      const idx = list.findIndex(b => b.id === id);
      if (idx < 0) return { ok: false, error: 'Booking not found.' };
      list[idx].status = status;
      if (typeof reason === 'string') {
        list[idx].cancellationReason = reason;
      }
      return writeKey(STORAGE_KEYS.BOOKINGS, list);
    },
    deleteBooking: (id) => {
      const list = KMAStorage.getBookings().filter(b => b.id !== id);
      return writeKey(STORAGE_KEYS.BOOKINGS, list);
    },

    // Gallery
    getGallery: () => readKey(STORAGE_KEYS.GALLERY, DEFAULT_GALLERY),
    saveGallery: (list) => writeKey(STORAGE_KEYS.GALLERY, list),
    addGalleryItem: (item) => {
      const list = KMAStorage.getGallery();
      const record = Object.assign({
        id: 'gal-' + Date.now().toString(36),
        createdAt: new Date().toISOString().slice(0, 10)
      }, item);
      list.unshift(record);
      const res = writeKey(STORAGE_KEYS.GALLERY, list);
      return res.ok ? { ok: true, record } : res;
    },
    deleteGalleryItem: (id) => {
      const list = KMAStorage.getGallery().filter(g => g.id !== id);
      return writeKey(STORAGE_KEYS.GALLERY, list);
    },

    // Reviews
    getReviews: () => readKey(STORAGE_KEYS.REVIEWS, DEFAULT_REVIEWS),
    saveReviews: (list) => writeKey(STORAGE_KEYS.REVIEWS, list),
    addReview: (review) => {
      const list = KMAStorage.getReviews();
      const record = Object.assign({
        id: 'rev-' + Date.now().toString(36),
        featured: true,
        rating: 5,
        date: new Date().toISOString().slice(0, 10)
      }, review);
      list.unshift(record);
      const res = writeKey(STORAGE_KEYS.REVIEWS, list);
      return res.ok ? { ok: true, record } : res;
    },
    toggleReviewFeatured: (id) => {
      const list = KMAStorage.getReviews();
      const idx = list.findIndex(r => r.id === id);
      if (idx >= 0) {
        list[idx].featured = !list[idx].featured;
        return writeKey(STORAGE_KEYS.REVIEWS, list);
      }
      return { ok: false, error: 'Review not found.' };
    },
    deleteReview: (id) => {
      const list = KMAStorage.getReviews().filter(r => r.id !== id);
      return writeKey(STORAGE_KEYS.REVIEWS, list);
    },

    // Enquiries
    getEnquiries: () => readKey(STORAGE_KEYS.ENQUIRIES, DEFAULT_ENQUIRIES),
    saveEnquiries: (list) => writeKey(STORAGE_KEYS.ENQUIRIES, list),
    addEnquiry: (enquiry) => {
      const list = KMAStorage.getEnquiries();
      const record = Object.assign({
        id: generateId('ENQ', list),
        status: 'New',
        createdAt: new Date().toISOString()
      }, enquiry);
      list.unshift(record);
      const res = writeKey(STORAGE_KEYS.ENQUIRIES, list);
      return res.ok ? { ok: true, record } : res;
    },
    updateEnquiryStatus: (id, status) => {
      const list = KMAStorage.getEnquiries();
      const idx = list.findIndex(e => e.id === id);
      if (idx < 0) return { ok: false, error: 'Enquiry not found.' };
      list[idx].status = status;
      return writeKey(STORAGE_KEYS.ENQUIRIES, list);
    },
    deleteEnquiry: (id) => {
      const list = KMAStorage.getEnquiries().filter(e => e.id !== id);
      return writeKey(STORAGE_KEYS.ENQUIRIES, list);
    },

    // Admin Auth & Session
    getAdminAuth: () => readKey(STORAGE_KEYS.ADMIN_AUTH, getDefaultAdminAuth()),
    loginAdmin: (username, password) => {
      const auth = KMAStorage.getAdminAuth();
      const valid =
        String(username || '').trim().toLowerCase() === String(auth.username).toLowerCase() &&
        hashPassword(password) === auth.passwordHash;
      if (!valid) {
        return { ok: false, error: 'Invalid admin username or password.' };
      }
      const session = {
        loggedIn: true,
        username: auth.username,
        loginAt: new Date().toISOString(),
        token: Math.random().toString(36).slice(2) + Date.now().toString(36)
      };
      writeKey(STORAGE_KEYS.ADMIN_SESSION, session);
      return { ok: true, session };
    },
    getAdminSession: () => {
      const session = readKey(STORAGE_KEYS.ADMIN_SESSION, null);
      return session && session.loggedIn ? session : null;
    },
    logoutAdmin: () => {
      localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
    },
    changeAdminPassword: (currentPassword, newPassword) => {
      const auth = KMAStorage.getAdminAuth();
      if (hashPassword(currentPassword) !== auth.passwordHash) {
        return { ok: false, error: 'Current password is incorrect.' };
      }
      if (!newPassword || String(newPassword).length < 6) {
        return { ok: false, error: 'New password must be at least 6 characters.' };
      }
      auth.passwordHash = hashPassword(newPassword);
      auth.updatedAt = new Date().toISOString();
      return writeKey(STORAGE_KEYS.ADMIN_AUTH, auth);
    },

    // Theme (light / dark)
    getTheme: () => localStorage.getItem(STORAGE_KEYS.THEME) || 'light',
    setTheme: (theme) => {
      localStorage.setItem(STORAGE_KEYS.THEME, theme === 'dark' ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
    },

    // Language (en / mr)
    getLang: () => {
      try {
        return localStorage.getItem(STORAGE_KEYS.LANG) === 'mr' ? 'mr' : 'en';
      } catch (e) {
        return 'en';
      }
    },
    setLang: (lang) => {
      const normalized = lang === 'mr' ? 'mr' : 'en';
      try {
        localStorage.setItem(STORAGE_KEYS.LANG, normalized);
      } catch (e) {
        // Ignore storage write errors in restricted contexts
      }
      document.documentElement.setAttribute('lang', normalized);
      document.documentElement.setAttribute('data-lang', normalized);
      return normalized;
    },

    DEFAULTS: {
      settings: DEFAULT_SETTINGS,
      courses: DEFAULT_COURSES,
      services: DEFAULT_SERVICES,
      gallery: DEFAULT_GALLERY,
      reviews: DEFAULT_REVIEWS
    },

    // Image compression helper for safe LocalStorage upload
    compressImageFile: (file, maxWidth, quality) => {
      const targetMax = maxWidth || 900;
      const targetQuality = quality || 0.78;
      return new Promise((resolve, reject) => {
        if (!file || !file.type.startsWith('image/')) {
          reject(new Error('Please select a valid image file (JPG, PNG, WebP).'));
          return;
        }
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Could not read the selected image file.'));
        reader.onload = () => {
          const img = new Image();
          img.onerror = () => reject(new Error('Invalid image format.'));
          img.onload = () => {
            const canvas = document.createElement('canvas');
            let width = img.width;
            let height = img.height;
            if (width > targetMax) {
              height = Math.round((height * targetMax) / width);
              width = targetMax;
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            const dataUrl = canvas.toDataURL('image/jpeg', targetQuality);
            resolve(dataUrl);
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    },

    // CSV & Backup Export Helpers
    exportToCSV: (filename, rows) => {
      if (!rows || !rows.length) {
        return { ok: false, error: 'No records available to export.' };
      }
      const headers = Object.keys(rows[0]);
      const escapeCell = (val) => {
        const str = Array.isArray(val) ? val.join('; ') : (val === null || val === undefined ? '' : String(val));
        if (/[",\n\r]/.test(str)) {
          return '"' + str.replace(/"/g, '""') + '"';
        }
        return str;
      };
      const csvLines = [
        headers.map(escapeCell).join(','),
        ...rows.map(row => headers.map(h => escapeCell(row[h])).join(','))
      ];
      // Add UTF-8 BOM so Excel opens INR symbol and Unicode characters cleanly
      const blob = new Blob(['\uFEFF' + csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return { ok: true };
    },

    exportAllBackupJSON: () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        schemaVersion: CURRENT_SCHEMA_VERSION,
        settings: KMAStorage.getSettings(),
        courses: KMAStorage.getCourses(),
        services: KMAStorage.getServices(),
        students: KMAStorage.getStudents(),
        bookings: KMAStorage.getBookings(),
        gallery: KMAStorage.getGallery(),
        reviews: KMAStorage.getReviews(),
        enquiries: KMAStorage.getEnquiries()
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `komals-makeover-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return { ok: true };
    },

    resetDemoData: () => {
      writeKey(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
      writeKey(STORAGE_KEYS.COURSES, DEFAULT_COURSES);
      writeKey(STORAGE_KEYS.SERVICES, DEFAULT_SERVICES);
      writeKey(STORAGE_KEYS.GALLERY, DEFAULT_GALLERY);
      writeKey(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
      writeKey(STORAGE_KEYS.BOOKINGS, DEFAULT_BOOKINGS);
      writeKey(STORAGE_KEYS.REVIEWS, DEFAULT_REVIEWS);
      writeKey(STORAGE_KEYS.ENQUIRIES, DEFAULT_ENQUIRIES);
      return { ok: true };
    }
  };

  global.KMAStorage = KMAStorage;
})(window);
