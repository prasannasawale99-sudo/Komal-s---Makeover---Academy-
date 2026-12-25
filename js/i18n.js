/**
 * Komal's Makeover Academy - Bilingual Internationalization (English / Marathi)
 * Provides UI dictionary translations, localized default dataset overlays,
 * DOM translation binding, and live language switching without page reload.
 */

(function (global) {
  'use strict';

  const KMAI18n = {};

  const UI_STRINGS = {
    en: {
      // Page Titles
      'title.home': "Komal's Makeover Academy | Luxury Bridal Makeup & Beauty Institute",
      'title.about': "About Vaishail Dhokane & Academy | Komal's Makeover Academy",
      'title.courses': "Makeup Courses & Syllabus | Komal's Makeover Academy",
      'title.services': "Makeup Services & Online Booking | Komal's Makeover Academy",
      'title.gallery': "Bridal Portfolio, Before & After & Student Work | Komal's Makeover Academy",
      'title.admission': "Online Student Admission | Komal's Makeover Academy",
      'title.contact': "Contact & Enquiries | Komal's Makeover Academy",
      'title.adminLogin': "Admin Login | Komal's Makeover Academy",
      'title.adminDashboard': "Admin Dashboard | Komal's Makeover Academy",

      // Shared Chrome / Navigation
      'nav.home': 'Home',
      'nav.about': 'About Vaishail',
      'nav.courses': 'Courses',
      'nav.services': 'Services',
      'nav.gallery': 'Gallery',
      'nav.admission': 'Admission',
      'nav.contact': 'Contact',
      'nav.bookNow': 'Book Now',
      'nav.menu': 'Menu',
      'nav.language': 'Language',
      'nav.adminDashboard': 'Admin Dashboard',
      'nav.bookAppointment': 'Book Appointment',
      'nav.whatsappEnquiry': 'WhatsApp Enquiry',
      'nav.themeToggle': 'Toggle Dark/Light Theme',
      'nav.langSwitchAria': 'Switch website language',

      // Footer
      'footer.taglineDesc': 'Premier Bridal Makeover Studio & ISO-Certified Beauty Academy led by {founder}.',
      'footer.instagramBtn': 'Instagram {handle}',
      'footer.academyHeading': 'Academy',
      'footer.linkAbout': 'About Vaishail',
      'footer.linkCourses': 'Makeup Courses',
      'footer.linkAdmission': 'Online Admission',
      'footer.linkPortfolio': 'Student Portfolio',
      'footer.linkAdmin': 'Admin Portal',
      'footer.servicesHeading': 'Services',
      'footer.linkBridal': 'Bridal Makeup',
      'footer.linkEngagement': 'Engagement & Reception',
      'footer.linkPreBridal': 'Pre-Bridal Packages',
      'footer.linkBook': 'Book Appointment',
      'footer.linkTrack': 'Track / Cancel Booking',
      'footer.visitHeading': 'Visit Studio',
      'footer.phoneLabel': 'Phone:',
      'footer.emailLabel': 'Email:',
      'footer.rights': 'All rights reserved.',
      'footer.editionNote': 'Luxury Pink, White & Gold Edition • Data saved locally in Browser LocalStorage',

      // Common
      'common.all': 'All',
      'common.before': 'Before',
      'common.after': 'After',
      'common.show': 'Show',
      'common.hide': 'Hide',
      'common.cancel': 'Cancel',
      'common.delete': 'Delete',
      'common.edit': 'Edit',
      'common.remove': 'Remove',
      'common.download': 'Download',
      'common.details': 'Details',
      'common.none': 'None',
      'common.notProvided': 'Not provided',
      'common.notSpecified': 'Not Specified',
      'common.flexible': 'Flexible',
      'common.artistLabel': 'Artist',
      'common.darkMode': '☾ Dark',
      'common.lightMode': '☀ Light',
      'common.toastLangSwitched': 'Language switched to English.',
      'cine.badge': 'ISO 9001:2015 Certified Studio',
      'cine.skip': 'Skip Intro →',

      // Homepage
      'home.heroEyebrow': '✦ ISO 9001:2015 Certified Academy & Bridal Studio',
      'home.ctaExploreCourses': 'Explore Makeup Courses',
      'home.ctaBookBridal': 'Book Bridal Appointment',
      'home.ctaOnlineAdmission': 'Online Admission',
      'home.stat1Value': '2,400+',
      'home.stat1Label': 'Certified Graduates',
      'home.stat2Value': '1,800+',
      'home.stat2Label': 'Royal Brides Styled',
      'home.stat3Value': '10+ Yrs',
      'home.stat3Label': 'Artistry Legacy',
      'home.heroBadge': '✦ 2026 Bridal Bookings Open',
      'home.heroRatingTitle': '4.9 / 5 Studio Rating',
      'home.heroRatingSub': 'International Vanity • Portfolio Shoot',
      'home.introEyebrow': 'Welcome to the Academy',
      'home.introTitle': 'Crafting Confident Artists & <em>Luminous Brides</em>',
      'home.introSubtitle': 'Every brush stroke blends timeless Indian bridal elegance with modern international HD and glass-skin artistry.',
      'home.pillar1Badge': '01 • Live Practice',
      'home.pillar1Title': 'Hands-On Studio Mastery',
      'home.pillar1Desc': 'Daily live demonstrations and supervised practice on real models under professional studio lighting.',
      'home.pillar2Badge': '02 • Luxury Kit',
      'home.pillar2Title': 'International Pro Vanity',
      'home.pillar2Desc': 'Train and get styled using authentic Dior, Charlotte Tilbury, NARS, MAC & Huda Beauty formulations.',
      'home.pillar3Badge': '03 • Certification',
      'home.pillar3Title': 'ISO Certified Diploma',
      'home.pillar3Desc': 'Graduate with a verified Academy Certificate, editorial portfolio shoot, and freelance launch mentorship.',
      'home.pillar4Badge': '04 • Bridal Studio',
      'home.pillar4Title': 'Bespoke Bridal Glam',
      'home.pillar4Desc': 'Sweat-proof, camera-ready bridal, engagement, and reception transformations customized to your skin tone.',
      'home.founderSigRole': 'Founder & Master Educator',
      'home.founderEyebrow': 'Meet The Founder',
      'home.founderTitle': 'Ten Years of Transforming Passions into <em>Signature Careers</em>',
      'home.founderBio': 'Trained in Mumbai and London, <strong data-setting="founderName">Vaishail Dhokane</strong> founded Komal\'s Makeover Academy with one clear mission: to teach luxury bridal and editorial makeup with complete transparency, technique mastery, and personal mentorship.',
      'home.founderPoint1': 'Small batch sizes (10–15 students max) with one-on-one feedback',
      'home.founderPoint2': 'Complete Indian & Western bridal, HD, airbrush & draping curriculum',
      'home.founderPoint3': 'Dedicated salon placement & bridal business pricing guidance',
      'home.founderStoryBtn': "Read Vaishail's Full Story",
      'home.founderApplyBtn': 'Apply for Next Batch',
      'home.coursesEyebrow': 'Career & Hobby Programs',
      'home.coursesTitle': 'Signature <em>Makeup Courses</em>',
      'home.coursesSubtitle': 'From foundational self-grooming to 12-week Professional & Bridal Diplomas with live model shoots.',
      'home.coursesViewAllBtn': 'Explore All 8 Courses & Syllabus →',
      'home.servicesEyebrow': 'Bridal & Luxury Salon',
      'home.servicesTitle': 'Bespoke <em>Makeover Services</em>',
      'home.servicesSubtitle': 'Tailored bridal, engagement, reception, HD & photoshoot packages with instant online appointment booking.',
      'home.servicesViewAllBtn': 'View All Services & Book Appointment →',
      'home.baEyebrow': 'Real Transformations',
      'home.baTitle': 'Before & After <em>Artistry</em>',
      'home.baSubtitle': 'Drag the gold handle across our studio portraits to inspect seamless skin prep, undertone correction, and bridal radiance.',
      'home.galleryHighlightsTitle': 'Bridal & Student Work Highlights',
      'home.openFullGalleryBtn': 'Open Full Gallery →',
      'home.reviewsEyebrow': 'Client & Student Love',
      'home.reviewsTitle': 'Verified <em>Testimonials</em>',
      'home.reviewsSubtitle': 'Hear from our radiant brides and graduated artists thriving across India.',
      'home.instaEyebrow': 'Daily Behind-the-Scenes',
      'home.instaTitle': 'Follow Us on <em>Instagram</em>',
      'home.instaSubtitle': 'Daily bridal reels, product breakdowns & batch graduations at <strong data-setting="instagramHandle">@komals_makeover_academy</strong>',
      'home.visitEyebrow': 'Visit Our Bodwad Studio',
      'home.visitTitle': 'Book a Free Studio Tour or <em>Bridal Consultation</em>',
      'home.visitDesc': 'Walk into our sunlit academy floor on Jamner Road, Bodwad to explore our vanity stations, meet Vaishail ma’am, and preview upcoming batch schedules.',
      'home.visitSendEnquiry': 'Send Enquiry',
      'home.visitApplyOnline': 'Apply Online Now',
      'home.visitGoogleMaps': 'Open in Google Maps',

      // About Page
      'about.pageTitle': 'About <em class="gold-text">Vaishail Dhokane</em> &amp; Academy',
      'about.pageSubtitle': 'Where luxury Indian bridal artistry meets disciplined international education, modern studio infrastructure, and genuine mentorship.',
      'about.sigRole': 'Celebrity MUA & Educator',
      'about.journeyEyebrow': "Founder's Journey",
      'about.journeyTitle': 'Redefining Skin-First Bridal &amp; <em>Editorial Glamour</em>',
      'about.journeyP1': 'With over a decade of bridal, fashion week, and celebrity artistry across Mumbai, Udaipur, and London, <strong>Vaishail Dhokane</strong> noticed a vital gap in beauty education: aspiring artists were often taught heavy, one-size-fits-all layers rather than true skin science and undertone mastery.',
      'about.journeyP2': "She founded <strong>Komal's Makeover Academy</strong> to build confident, independent artists who understand luxury hygiene, camera-ready HD formulation, delicate Indian bridal styling, and the business skills needed to thrive from Day One.",
      'about.stat1Label': 'Alumni Working Globally',
      'about.stat2Value': '18+',
      'about.stat2Label': 'Beauty & Bridal Awards',
      'about.mentorshipBtn': 'Apply for Mentorship Batch',
      'about.studioEyebrow': 'Luxury Campus & Salon',
      'about.studioTitle': 'Our Sunlit Bodwad <em>Academy Studio</em>',
      'about.studioDesc': 'Designed in pristine white marble, champagne gold Hollywood mirrors, and plush blush-pink stations, our campus gives every student an individual lit vanity, dedicated ring-light photography booth, and sterilized international kit access.',
      'about.studioPt1': 'Individual Hollywood-lit vanity stations for every student',
      'about.studioPt2': 'Dedicated 4K studio portrait zone for before-and-after shoots',
      'about.studioPt3': 'Hospital-grade brush & tool sanitization stations',
      'about.studioPt4': 'Private luxury bridal suite for VIP wedding bookings',
      'about.studioBtn': 'Explore Studio Services',
      'about.certEyebrow': 'Accredited Credentials',
      'about.certPt1': 'Official embossed certificate signed by Founder Vaishail Dhokane',
      'about.certPt2': 'Recognized for salon careers, freelance bridal brands & international placements',
      'about.certPt3': 'High-resolution digital & print portfolio lookbook included in Pro & Bridal courses',
      'about.certCoursesBtn': 'View Certified Courses',
      'about.certStudentWorkBtn': 'See Student Work',
      'about.certCardTop': 'Certificate of Mastery',
      'about.certCardTitle': "Komal's Makeover Academy",
      'about.certCardBody': 'This certifies successful completion of rigorous practical assessment in Luxury Bridal, HD & Editorial Makeup Artistry.',
      'about.certCardIso': 'ISO 9001:2015 Certified',

      // Courses Page & Module
      'courses.pageTitle': 'Certified <em class="gold-text">Makeup &amp; Beauty Courses</em>',
      'courses.pageSubtitle': 'Explore course durations, detailed syllabus modules, live model practicals, and certification tracks tailored for beginners and pro artists.',
      'courses.searchPlaceholder': 'Search courses (e.g., Bridal, HD, Hair, Saree)...',
      'courses.sortDefault': 'Sort: Recommended',
      'courses.sortAsc': 'Name: A to Z',
      'courses.sortDesc': 'Name: Z to A',
      'courses.batchBanner': '✦ Small Batch Sizes • Contact Studio for Batch Counseling',
      'courses.certEyebrow': 'Every Course Includes Certification',
      'courses.fillAdmissionBtn': 'Fill Online Admission Form',
      'courses.viewStudentWorkBtn': 'View Student Work',
      'courses.durationLabel': 'Duration',
      'courses.certificationLabel': 'Certification',
      'courses.categoryLabel': 'Category',
      'courses.skillLevelLabel': 'Skill Level',
      'courses.batchScheduleLabel': 'Batch Schedule',
      'courses.kitBonusLabel': 'Kit / Bonus',
      'courses.detailsBtn': 'Course Details',
      'courses.enrollNowBtn': 'Enroll Now',
      'courses.whatYouMaster': 'What You Will Master',
      'courses.certInfoPrefix': 'Certificate Info:',
      'courses.proceedAdmission': 'Proceed to Online Admission',
      'courses.enquireWhatsapp': 'Enquire on WhatsApp',
      'courses.showingSingle': 'Showing {n} course',
      'courses.showingPlural': 'Showing {n} courses',
      'courses.noneTitle': 'No Matching Courses Found',
      'courses.noneDesc': 'Try clearing your search filter or exploring all academy programs.',
      'courses.showAllBtn': 'Show All Courses',

      // Services & Booking Page
      'services.pageTitle': 'Luxury <em class="gold-text">Makeup Services</em> &amp; Booking',
      'services.pageSubtitle': 'From timeless Indian bridal looks to pre-bridal skin rituals, reserve your studio session online or check your existing appointment status.',
      'services.trackLinkBtn': 'Track / Cancel Existing Booking →',
      'services.categoryLabel': 'Category',
      'services.sessionTimeLabel': 'Session Time',
      'services.bookAppointmentBtn': 'Book Appointment',
      'services.whatsappBtn': 'WhatsApp',
      'services.bookEyebrow': 'Instant Reservation',
      'services.bookTitle': 'Book Your <em>Makeup Appointment</em>',
      'services.bookSubtitle': 'Choose your preferred makeup service, date, and studio time slot. Our team confirms reservations promptly via WhatsApp & phone.',
      'services.previewDefault': 'Select a makeup service to view category & session duration.',
      'services.previewSelected': 'Selected: <strong>{name}</strong> • Category: {category} • Session Duration: {duration}',
      'services.labelService': 'Select Makeup Service *',
      'services.chooseServiceOption': '-- Choose a Makeup Service --',
      'services.labelDate': 'Select Appointment Date *',
      'services.labelTime': 'Select Appointment Time *',
      'services.chooseTimeOption': '-- Choose Time Slot --',
      'services.timeEarly': '09:00 AM (Early Bridal Slot)',
      'services.time1030': '10:30 AM',
      'services.time1200': '12:00 PM',
      'services.time1400': '02:00 PM',
      'services.time1530': '03:30 PM',
      'services.timeEvening': '05:00 PM (Evening Glam)',
      'services.time1830': '06:30 PM',
      'services.labelName': 'Customer Full Name *',
      'services.placeholderName': 'e.g., Priya Sharma',
      'services.labelMobile': 'Mobile Number (WhatsApp) *',
      'services.placeholderMobile': '10-digit mobile number',
      'services.labelEmail': 'Email Address (Optional)',
      'services.placeholderEmail': 'you@example.com',
      'services.labelVenue': 'Session Location',
      'services.venueStudio': 'At Studio (Jamner Road, Bodwad)',
      'services.venueClient': 'Client Venue / Destination',
      'services.labelNotes': 'Outfit Color / Skin Notes (Optional)',
      'services.placeholderNotes': 'Share your event timing, lehenga/saree shade, or skin sensitivities...',
      'services.submitBookingBtn': 'Confirm Appointment Request',
      'services.trackEyebrow': 'Booking Management',
      'services.trackTitle': 'Check Status or Request <em>Cancellation</em>',
      'services.trackSubtitle': 'Enter your Booking Reference ID (e.g. <strong>BK-2026-501</strong>) or registered Mobile Number to view live status, download your slip, or submit a cancellation request.',
      'services.trackPlaceholder': 'Enter Booking ID (BK-2026-501) or Mobile (9819223344)',
      'services.trackBtn': 'Check Booking Status',
      'services.trackEmpty': 'Enter your Booking ID (e.g. BK-2026-501) or registered Mobile Number.',
      'services.trackNotFound': 'No booking found matching "<strong>{query}</strong>". Please check your Booking ID or Mobile Number.',
      'services.errService': 'Please select a makeup service.',
      'services.errDate': 'Please choose an appointment date.',
      'services.errTime': 'Please select a preferred time slot.',
      'services.errName': 'Please enter your full name.',
      'services.errMobile': 'Enter a valid 10-digit mobile number.',
      'services.errFormToast': 'Please fix the highlighted booking fields.',
      'services.toastBooked': 'Appointment booked! Reference ID: {id}',
      'services.bookingSuccessNote': '✓ Your appointment request has been submitted! Save your Booking ID below to track or manage it anytime.',
      'services.receiptRef': 'Booking Reference',
      'services.receiptClient': 'Client Name',
      'services.receiptMobile': 'Mobile Number',
      'services.receiptService': 'Makeup Service',
      'services.receiptEmail': 'Email',
      'services.receiptDate': 'Date',
      'services.receiptTime': 'Time Slot',
      'services.receiptVenue': 'Venue',
      'services.receiptBookedOn': 'Booked On',
      'services.receiptCancelNote': 'Cancellation Note:',
      'services.downloadInfoBtn': 'Download Booking Info',
      'services.printSlipBtn': 'Print Slip',
      'services.requestCancelBtn': 'Request Cancellation',
      'services.whatsappStudioBtn': 'WhatsApp Studio',
      'services.cancelReasonLabel': 'Reason for Cancellation Request',
      'services.cancelReasonPlaceholder': 'e.g., Date rescheduled or venue changed',
      'services.submitCancelBtn': 'Submit Cancellation Request',
      'services.keepBookingBtn': 'Keep Booking',
      'services.errCancelReason': 'Please enter a brief cancellation reason.',
      'services.toastCancelSent': 'Cancellation request submitted for {id}.',
      'services.toastDownloaded': 'Booking summary ({id}) downloaded!',

      // Gallery Page
      'gallery.pageTitle': 'Bridal Portfolio &amp; <em class="gold-text">Transformations</em>',
      'gallery.pageSubtitle': 'Explore real royal brides, interactive before-and-after comparison sliders, and standout portfolio work created by our academy students.',
      'gallery.filterAll': 'All Showcase',
      'gallery.filterBA': 'Before & After',
      'gallery.filterBridal': 'Bridal Portfolio',
      'gallery.filterStudent': 'Student Work',
      'gallery.baHeading': 'Interactive Before & After Gallery',
      'gallery.headingAll': 'Bridal & Student Portfolio',
      'gallery.headingStudent': 'Student Work & Academy Portfolio',
      'gallery.headingBridal': 'Royal Bridal Portfolio',
      'gallery.emptyCategory': 'No images in this category yet.',
      'gallery.spotlightEyebrow': 'Student Portfolio Advantage',
      'gallery.spotlightTitle': 'Build Your Own <em>Luxury Lookbook</em> While Learning',
      'gallery.spotlightDesc': 'Every Pro & Bridal batch graduate completes a guided studio portfolio photoshoot so you step out with real high-resolution client-ready images on Day One.',
      'gallery.compareCoursesBtn': 'Compare Courses',

      // Admission Page
      'admission.pageTitle': 'Online <em class="gold-text">Student Admission</em>',
      'admission.pageSubtitle': 'Register online for our upcoming makeup, bridal, hair, skincare, or saree draping batches and generate your printable admission confirmation immediately.',
      'admission.formTitle': 'Student Registration Form',
      'admission.formSubtitle': 'Fields marked with * are required. Your admission confirmation ID will be generated instantly.',
      'admission.labelCourse': 'Select Course *',
      'admission.chooseCourseOption': '-- Choose Your Program --',
      'admission.labelName': 'Student Full Name *',
      'admission.placeholderName': 'e.g., Meera Patel',
      'admission.labelPhone': 'Mobile / WhatsApp Number *',
      'admission.placeholderPhone': '10-digit mobile number',
      'admission.labelEmail': 'Email Address *',
      'admission.placeholderEmail': 'student@example.com',
      'admission.labelDob': 'Date of Birth *',
      'admission.labelCity': 'City / Address *',
      'admission.placeholderCity': 'e.g., Bodwad / Jalgaon',
      'admission.labelBatch': 'Preferred Batch Timing',
      'admission.batchMorning': 'Morning Batch (10 AM – 1 PM)',
      'admission.batchAfternoon': 'Afternoon Batch (2 PM – 5 PM)',
      'admission.batchWeekend': 'Weekend Batch (Sat – Sun)',
      'admission.labelExperience': 'Prior Makeup Experience',
      'admission.expBeginner': 'Beginner (No Prior Experience)',
      'admission.expSelf': 'Self-Taught / Hobbyist',
      'admission.expSalon': 'Salon / Freelance Artist',
      'admission.labelPayment': 'Payment Method *',
      'admission.choosePayment': '-- Choose Payment Method --',
      'admission.payUpi': 'UPI (Google Pay / PhonePe / Paytm)',
      'admission.payCash': 'Cash at Academy Desk',
      'admission.payBank': 'Bank Transfer (NEFT / IMPS)',
      'admission.payCard': 'Debit / Credit Card',
      'admission.labelPaymentRef': 'Transaction / UTR Reference ID (Optional)',
      'admission.placeholderPaymentRef': 'e.g., UPI Ref / Bank UTR Number (if already paid)',
      'admission.labelNotes': 'Career Goals or Questions (Optional)',
      'admission.placeholderNotes': 'Tell us what excites you most — Bridal artistry, salon career, or starting your own studio...',
      'admission.submitBtn': 'Submit Admission & Generate Confirmation',
      'admission.previewEmpty': 'Select a course to preview duration, batch schedule, and included kit details.',
      'admission.previewDuration': 'Duration',
      'admission.previewBatch': 'Batch Schedule',
      'admission.previewLevel': 'Skill Level',
      'admission.previewCert': 'Certification',
      'admission.previewKit': 'Starter Kit',
      'admission.certBadge': 'Certificate Included',
      'admission.inspectPortfolioBtn': 'Inspect Student Portfolio →',
      'admission.errCourse': 'Please select a course.',
      'admission.errName': 'Enter student full name.',
      'admission.errPhone': 'Enter a valid mobile number.',
      'admission.errEmail': 'Enter a valid email address.',
      'admission.errDob': 'Please provide date of birth.',
      'admission.errCity': 'Please enter your city.',
      'admission.errPayment': 'Please choose a payment method.',
      'admission.errToast': 'Please review the highlighted admission fields.',
      'admission.toastSuccess': 'Admission confirmed! Student ID: {id}',
      'admission.receiptTitle': 'Admission Confirmation Slip',
      'admission.receiptId': 'ID:',
      'admission.receiptStudentName': 'Student Name',
      'admission.receiptPhone': 'Mobile / WhatsApp',
      'admission.receiptEmail': 'Email',
      'admission.receiptCity': 'City / Address',
      'admission.receiptCourse': 'Selected Course',
      'admission.receiptDuration': 'Course Duration',
      'admission.receiptBatch': 'Batch Preference',
      'admission.receiptPayment': 'Payment Method',
      'admission.receiptTxRef': 'Transaction Ref',
      'admission.payAtAcademy': 'Pay at Academy',
      'admission.receiptExp': 'Experience Level',
      'admission.receiptCertTrack': 'Certificate Track',
      'admission.receiptNote': '<strong>Academy Note:</strong> Please bring one valid photo ID when reporting to {address} on batch orientation day.',
      'admission.printBtn': 'Print Admission Details',
      'admission.sendWaBtn': 'Send Confirmation on WhatsApp',
      'admission.newBtn': 'Register Another Student',

      // Contact Page
      'contact.pageTitle': 'Connect with <em class="gold-text">Our Studio</em>',
      'contact.pageSubtitle': 'Reach out for course counseling, bridal trial dates, group bookings, or a guided tour of our Jamner Road, Bodwad academy campus.',
      'contact.card1Badge': 'Visit Campus',
      'contact.card1Title': 'Studio Address',
      'contact.card2Badge': 'Talk to Us',
      'contact.card2Title': 'Phone & WhatsApp',
      'contact.card2ChatBtn': 'Chat on WhatsApp',
      'contact.card3Badge': 'Hours & Social',
      'contact.card3Title': 'Academy Hours',
      'contact.card3InstaBtn': 'Follow on Instagram',
      'contact.formEyebrow': 'Direct Message',
      'contact.formTitle': 'Send an Enquiry',
      'contact.formSubtitle': 'Your enquiry is saved directly to our studio desk and appears instantly in the Admin Dashboard.',
      'contact.labelName': 'Your Name *',
      'contact.placeholderName': 'Full name',
      'contact.labelPhone': 'Mobile / WhatsApp *',
      'contact.placeholderPhone': '10-digit mobile number',
      'contact.labelEmail': 'Email Address',
      'contact.placeholderEmail': 'you@example.com',
      'contact.labelInterest': 'Enquiry Topic',
      'contact.topicPro': 'Professional Makeup Course',
      'contact.topicBridalCourse': 'Bridal Makeup Course',
      'contact.topicBridalBook': 'Bridal Makeup Booking',
      'contact.topicOtherCourse': 'Hair / Skincare / Draping Course',
      'contact.topicFee': 'Fee & Batch Schedule',
      'contact.labelMessage': 'Message *',
      'contact.placeholderMessage': "How can Komal's team assist you?",
      'contact.submitBtn': 'Submit Enquiry',
      'contact.errName': 'Please enter your name.',
      'contact.errPhone': 'Please enter a valid mobile number.',
      'contact.errMessage': 'Please enter a brief message.',
      'contact.errToast': 'Please complete the required enquiry fields.',
      'contact.toastSent': 'Enquiry sent! Reference ID: {id}',
      'contact.confirmTitle': '✓ Enquiry Received ({id})',
      'contact.confirmDesc': 'Thank you, {name}! Our admissions & bridal desk will contact you shortly.',
      'contact.confirmWaBtn': 'Fast-Track on WhatsApp',
      'contact.revTitle': 'Share Your Experience',
      'contact.revSubtitle': 'Brides and students can leave feedback for our studio testimonials.',
      'contact.revLabelName': 'Name *',
      'contact.revLabelRole': 'Bride / Student Batch *',
      'contact.revPlaceholderRole': 'e.g., Bridal Client',
      'contact.revLabelRating': 'Rating',
      'contact.revRating5': '★★★★★ (5 / 5)',
      'contact.revRating4': '★★★★☆ (4 / 5)',
      'contact.revRating3': '★★★☆☆ (3 / 5)',
      'contact.revLabelComment': 'Your Review *',
      'contact.revSubmitBtn': 'Publish Review',
      'contact.revErrToast': 'Please fill in your name, role, and review.',
      'contact.revToastSuccess': 'Thank you! Your testimonial is now live on the homepage.',

      // Admin Login & Dashboard
      'admin.portalTitle': 'Admin Portal',
      'admin.portalSub': "Komal's Makeover Academy & Bridal Studio",
      'admin.localNoticeLogin': '<strong>LocalStorage Mode:</strong> Admin session and website records are stored locally in your browser. Use a server-backed database for production multi-device access.',
      'admin.usernameLabel': 'Admin Username',
      'admin.passwordLabel': 'Password',
      'admin.passwordPlaceholder': 'Enter admin password',
      'admin.signInBtn': 'Sign In to Dashboard',
      'admin.defaultCreds': 'Default Credentials',
      'admin.autoFill': 'Auto-Fill',
      'admin.returnHome': '← Return to Public Website',
      'admin.dashboardSub': 'Admin Dashboard',
      'admin.navOverview': '✦ Dashboard Overview',
      'admin.navCourses': '🎓 Manage Courses',
      'admin.navStudents': '👩‍🎨 Manage Students',
      'admin.navBookings': '📅 Manage Bookings',
      'admin.navServices': '💄 Manage Services',
      'admin.navGallery': '🖼 Manage Gallery',
      'admin.navEnquiries': '💬 Manage Enquiries',
      'admin.navReviews': '★ Manage Reviews',
      'admin.navSettings': '⚙ Website Settings',
      'admin.navExport': '⬇ Export Data',
      'admin.viewLiveSite': 'View Live Website',
      'admin.logoutBtn': 'Logout Session',
      'admin.storageNotice': '<strong>Browser LocalStorage Notice:</strong> All courses, services, admissions, bookings, gallery uploads, reviews, and website settings persist inside this browser\'s LocalStorage (no MySQL required). Uploaded images are compressed automatically to preserve browser storage quota.',
      'admin.panelOverview': 'Dashboard Overview',
      'admin.panelCourses': 'Manage Courses',
      'admin.panelStudents': 'Manage Students',
      'admin.panelBookings': 'Manage Bookings',
      'admin.panelServices': 'Manage Services',
      'admin.panelGallery': 'Manage Gallery',
      'admin.panelEnquiries': 'Manage Enquiries',
      'admin.panelReviews': 'Manage Reviews',
      'admin.panelSettings': 'Website Settings & Security',
      'admin.panelExport': 'Export Data & Backups',
      'admin.recentBookings': 'Recent Appointment Bookings',
      'admin.recentStudents': 'Recent Student Admissions',
      'admin.academyCourses': 'Academy Courses',
      'admin.addCourseBtn': '+ Add New Course',
      'admin.studentAdmissions': 'Student Admissions',
      'admin.exportCsv': 'Export CSV',
      'admin.bookingsTitle': 'Appointment Bookings & Cancellations',
      'admin.allStatuses': 'All Statuses',
      'admin.makeupServicesTitle': 'Makeup Services',
      'admin.addServiceBtn': '+ Add Makeup Service',
      'admin.galleryTitle': 'Bridal, Before & After & Student Gallery',
      'admin.allCategories': 'All Categories',
      'admin.uploadGalleryBtn': '+ Upload Gallery Image',
      'admin.enquiriesTitle': 'Customer Enquiries',
      'admin.reviewsTitle': 'Customer Testimonials & Reviews',
      'admin.addReviewBtn': '+ Add Review',
      'admin.settingsTitle': 'Website Information & Branding Settings',
      'admin.saveSettingsBtn': 'Save Website Settings',
      'admin.changePassTitle': 'Change Admin Password',
      'admin.updatePassBtn': 'Update Admin Password',
      'admin.restoreDemoTitle': 'Restore Demo Dataset',
      'admin.restoreDemoDesc': "Reset all courses, services, gallery items, sample admissions, bookings, and settings back to the curated Komal's Makeover Academy demo dataset.",
      'admin.restoreDemoBtn': 'Reset to Default Demo Data',
      'admin.exportTitle': 'Export Academy & Studio Data (CSV / JSON)',
      'admin.exportDesc': 'Download Excel-compatible UTF-8 CSV spreadsheets or a complete JSON backup of all LocalStorage tables.',
      'admin.kpiCoursesServices': 'Courses & Services',
      'admin.kpiCoursesSub': '{courses} Courses • {services} Services',
      'admin.kpiStudents': 'Student Admissions',
      'admin.kpiStudentsSub': '{confirmed} Confirmed Enrollments',
      'admin.kpiBookings': 'Appointment Bookings',
      'admin.kpiBookingsSub': '{pending} Pending / Action Needed',
      'admin.kpiEnqRev': 'Enquiries & Reviews',
      'admin.kpiEnqSub': '{unread} Unread Enquiries',
      'admin.btnApprove': 'Approve',
      'admin.btnReject': 'Reject',
      'admin.btnConfirm': 'Confirm',
      'admin.btnIssueCert': 'Issue Cert',
      'admin.btnConfirmCancel': 'Confirm Cancel',
      'admin.btnComplete': 'Complete',
      'admin.btnFeature': 'Feature',
      'admin.btnContacted': 'Contacted',
      'admin.btnResolved': 'Resolved',
      'admin.badgeFeatured': 'Featured',
      'admin.badgeStandard': 'Standard',
      'admin.badgeVisible': 'Visible',
      'admin.badgeHidden': 'Hidden',
      'admin.searchCoursesPh': 'Search courses...',
      'admin.searchStudentsPh': 'Search name, ID, mobile...',
      'admin.setAcademyName': 'Academy Name',
      'admin.setTagline': 'Brand Tagline',
      'admin.setFounder': 'Founder Name',
      'admin.setPhone': 'Phone Number',
      'admin.setWhatsapp': 'WhatsApp Number (Country code + digits, e.g. 919766135372)',
      'admin.setEmail': 'Studio Email',
      'admin.setAddress': 'Studio Address',
      'admin.setHours': 'Working Hours',
      'admin.setInstaHandle': 'Instagram Handle',
      'admin.setInstaUrl': 'Instagram Profile URL',
      'admin.setMapEmbed': 'Google Maps Embed URL',
      'admin.setAnnouncement': 'Top Announcement Banner Text',
      'admin.setHeroTitle': 'Homepage Hero Headline',
      'admin.setHeroSubtitle': 'Homepage Hero Subtitle',
      'admin.pwdCurrent': 'Current Password',
      'admin.pwdNew': 'New Password (min 6 characters)',
      'admin.pwdConfirm': 'Confirm New Password',
      'admin.expStudentsTitle': 'Student Admissions',
      'admin.expStudentsDesc': 'All online student registrations, courses, batch & fee details.',
      'admin.expStudentsBtn': 'Download Students CSV',
      'admin.expBookingsTitle': 'Appointment Bookings',
      'admin.expBookingsDesc': 'All bridal & makeover appointments, statuses & cancellation notes.',
      'admin.expBookingsBtn': 'Download Bookings CSV',
      'admin.expCoursesTitle': 'Courses Catalog',
      'admin.expCoursesDesc': 'Course names, durations, batches & certificate titles.',
      'admin.expCoursesBtn': 'Download Courses CSV',
      'admin.expServicesTitle': 'Makeup Services',
      'admin.expServicesDesc': 'Service packages, categories, duration & inclusions.',
      'admin.expServicesBtn': 'Download Services CSV',
      'admin.expEnqTitle': 'Customer Enquiries',
      'admin.expEnqDesc': 'Contact page enquiries, phone numbers & follow-up status.',
      'admin.expEnqBtn': 'Download Enquiries CSV',
      'admin.expBackupTitle': 'Full System Backup',
      'admin.expBackupDesc': 'Export every LocalStorage dataset in a single JSON archive.',
      'admin.expBackupBtn': 'Download Full JSON',
      'admin.expReviewsBtn': 'Export Customer Reviews CSV'
    },

    mr: {
      // Page Titles
      'title.home': 'कोमल्स मेकओव्हर अकॅडमी | लक्झरी ब्रायडल मेकअप आणि ब्युटी इन्स्टिट्यूट',
      'title.about': 'वैशैल ढोकाणे आणि अकॅडमीविषयी | कोमल्स मेकओव्हर अकॅडमी',
      'title.courses': 'मेकअप कोर्सेस आणि अभ्यासक्रम | कोमल्स मेकओव्हर अकॅडमी',
      'title.services': 'मेकअप सेवा आणि ऑनलाइन बुकिंग | कोमल्स मेकओव्हर अकॅडमी',
      'title.gallery': 'ब्रायडल पोर्टफोलिओ, बिफोर-आफ्टर आणि विद्यार्थी कार्य | कोमल्स मेकओव्हर अकॅडमी',
      'title.admission': 'ऑनलाइन विद्यार्थी प्रवेश | कोमल्स मेकओव्हर अकॅडमी',
      'title.contact': 'संपर्क आणि चौकशी | कोमल्स मेकओव्हर अकॅडमी',
      'title.adminLogin': 'अॅडमिन लॉगिन | कोमल्स मेकओव्हर अकॅडमी',
      'title.adminDashboard': 'अॅडमिन डॅशबोर्ड | कोमल्स मेकओव्हर अकॅडमी',

      // Shared Chrome / Navigation
      'nav.home': 'मुख्यपृष्ठ',
      'nav.about': 'वैशैलविषयी',
      'nav.courses': 'कोर्सेस',
      'nav.services': 'सेवा',
      'nav.gallery': 'गॅलरी',
      'nav.admission': 'प्रवेश',
      'nav.contact': 'संपर्क',
      'nav.bookNow': 'बुक करा',
      'nav.menu': 'मेनू',
      'nav.language': 'भाषा',
      'nav.adminDashboard': 'अॅडमिन डॅशबोर्ड',
      'nav.bookAppointment': 'अपॉइंटमेंट बुक करा',
      'nav.whatsappEnquiry': 'व्हॉट्सअॅप चौकशी',
      'nav.themeToggle': 'डार्क / लाईट थीम बदला',
      'nav.langSwitchAria': 'वेबसाइटची भाषा बदला',

      // Footer
      'footer.taglineDesc': '{founder} यांच्या नेतृत्वाखालील प्रीमियर ब्रायडल मेकओव्हर स्टुडिओ आणि ISO-प्रमाणित ब्युटी अकॅडमी.',
      'footer.instagramBtn': 'इंस्टाग्राम {handle}',
      'footer.academyHeading': 'अकॅडमी',
      'footer.linkAbout': 'वैशैलविषयी',
      'footer.linkCourses': 'मेकअप कोर्सेस',
      'footer.linkAdmission': 'ऑनलाइन प्रवेश',
      'footer.linkPortfolio': 'विद्यार्थी पोर्टफोलिओ',
      'footer.linkAdmin': 'अॅडमिन पोर्टल',
      'footer.servicesHeading': 'सेवा',
      'footer.linkBridal': 'ब्रायडल मेकअप',
      'footer.linkEngagement': 'साखरपुडा आणि रिसेप्शन',
      'footer.linkPreBridal': 'प्री-ब्रायडल पॅकेजेस',
      'footer.linkBook': 'अपॉइंटमेंट बुक करा',
      'footer.linkTrack': 'बुकिंग तपासा / रद्द करा',
      'footer.visitHeading': 'स्टुडिओला भेट द्या',
      'footer.phoneLabel': 'फोन:',
      'footer.emailLabel': 'ईमेल:',
      'footer.rights': 'सर्व हक्क राखीव.',
      'footer.editionNote': 'लक्झरी पिंक, व्हाईट आणि गोल्ड आवृत्ती • डेटा ब्राउझर LocalStorage मध्ये सुरक्षित',

      // Common
      'common.all': 'सर्व',
      'common.before': 'आधी',
      'common.after': 'नंतर',
      'common.show': 'पहा',
      'common.hide': 'लपवा',
      'common.cancel': 'रद्द करा',
      'common.delete': 'हटवा',
      'common.edit': 'संपादित करा',
      'common.remove': 'काढा',
      'common.download': 'डाउनलोड',
      'common.details': 'तपशील',
      'common.none': 'काहीही नाही',
      'common.notProvided': 'दिलेले नाही',
      'common.notSpecified': 'नमूद केलेले नाही',
      'common.flexible': 'सोयीस्कर वेळ',
      'common.artistLabel': 'आर्टिस्ट',
      'common.darkMode': '☾ डार्क',
      'common.lightMode': '☀ लाईट',
      'common.toastLangSwitched': 'भाषा मराठीमध्ये बदलली आहे.',
      'cine.badge': 'ISO 9001:2015 प्रमाणित स्टुडिओ',
      'cine.skip': 'पुढे जा →',

      // Homepage
      'home.heroEyebrow': '✦ ISO 9001:2015 प्रमाणित अकॅडमी आणि ब्रायडल स्टुडिओ',
      'home.ctaExploreCourses': 'मेकअप कोर्सेस पहा',
      'home.ctaBookBridal': 'ब्रायडल अपॉइंटमेंट बुक करा',
      'home.ctaOnlineAdmission': 'ऑनलाइन प्रवेश घ्या',
      'home.stat1Value': '२,४००+',
      'home.stat1Label': 'प्रशिक्षित मेकअप आर्टिस्ट',
      'home.stat2Value': '१,८००+',
      'home.stat2Label': 'रॉयल नववधू सजवल्या',
      'home.stat3Value': '१०+ वर्षे',
      'home.stat3Label': 'कलेची समृद्ध परंपरा',
      'home.heroBadge': '✦ २०२६ ब्रायडल बुकिंग सुरू',
      'home.heroRatingTitle': '४.९ / ५ स्टुडिओ रेटिंग',
      'home.heroRatingSub': 'आंतरराष्ट्रीय व्हॅनिटी • पोर्टफोलिओ शूट',
      'home.introEyebrow': 'अकॅडमीमध्ये स्वागत आहे',
      'home.introTitle': 'आत्मविश्वासू कलाकार आणि <em>तेजस्वी नववधू</em> घडवण्याचे केंद्र',
      'home.introSubtitle': 'प्रत्येक ब्रश स्ट्रोकमध्ये पारंपरिक भारतीय वधू सौंदर्याचा आणि आधुनिक आंतरराष्ट्रीय HD व ग्लास-स्किन कलेचा संगम.',
      'home.pillar1Badge': '०१ • प्रत्यक्ष सराव',
      'home.pillar1Title': 'प्रत्यक्ष स्टुडिओ सराव व प्रावीण्य',
      'home.pillar1Desc': 'व्यावसायिक स्टुडिओ लाइटिंगखाली खऱ्या मॉडेल्सवर दररोज लाइव्ह डेमो आणि मार्गदर्शनाखाली सराव.',
      'home.pillar2Badge': '०२ • लक्झरी किट',
      'home.pillar2Title': 'आंतरराष्ट्रीय प्रो व्हॅनिटी',
      'home.pillar2Desc': 'अस्सल Dior, Charlotte Tilbury, NARS, MAC आणि Huda Beauty उत्पादनांसह प्रशिक्षण आणि मेकअप.',
      'home.pillar3Badge': '०३ • प्रमाणपत्र',
      'home.pillar3Title': 'ISO प्रमाणित डिप्लोमा',
      'home.pillar3Desc': 'अधिकृत अकॅडमी प्रमाणपत्र, पोर्टफोलिओ शूट आणि स्वतंत्र करिअर मार्गदर्शनासह परिपूर्ण प्रशिक्षण.',
      'home.pillar4Badge': '०४ • ब्रायडल स्टुडिओ',
      'home.pillar4Title': 'खास ब्रायडल मेकओव्हर',
      'home.pillar4Desc': 'तुमच्या त्वचेच्या पोतानुसार स्वेट-प्रूफ व कॅमेरा-रेडी ब्रायडल, साखरपुडा आणि रिसेप्शन मेकअप.',
      'home.founderSigRole': 'संस्थापक आणि मुख्य प्रशिक्षक',
      'home.founderEyebrow': 'संस्थापकांची ओळख',
      'home.founderTitle': 'दहा वर्षांचा प्रवास: आवडीला <em>यशस्वी करिअरची</em> दिशा',
      'home.founderBio': 'मुंबई आणि लंडन येथे प्रशिक्षण घेतलेल्या <strong data-setting="founderName">वैशैल ढोकाणे</strong> यांनी पारदर्शक शिक्षण, तांत्रिक परिपूर्णता आणि वैयक्तिक मार्गदर्शनासह लक्झरी ब्रायडल व एडिटोरियल मेकअप शिकवण्यासाठी कोमल्स मेकओव्हर अकॅडमीची स्थापना केली.',
      'home.founderPoint1': 'मर्यादित विद्यार्थी संख्या (कमाल १०–१५ विद्यार्थिनी) आणि वैयक्तिक मार्गदर्शन',
      'home.founderPoint2': 'संपूर्ण भारतीय व वेस्टर्न ब्रायडल, HD, एअरब्रश आणि साडी ड्रेपिंग अभ्यासक्रम',
      'home.founderPoint3': 'सलून प्लेसमेंट सहाय्य आणि ब्रायडल व्यवसायासाठी योग्य मार्गदर्शन',
      'home.founderStoryBtn': 'वैशैल यांचा संपूर्ण प्रवास वाचा',
      'home.founderApplyBtn': 'पुढील बॅचसाठी अर्ज करा',
      'home.coursesEyebrow': 'करिअर व कौशल्य कोर्सेस',
      'home.coursesTitle': 'खास <em>मेकअप कोर्सेस</em>',
      'home.coursesSubtitle': 'सेल्फ-ग्रूमिंगपासून १२ आठवड्यांच्या प्रोफेशनल व ब्रायडल डिप्लोमापर्यंत लाइव्ह मॉडेल शूटसह परिपूर्ण प्रशिक्षण.',
      'home.coursesViewAllBtn': 'सर्व ८ कोर्सेस आणि अभ्यासक्रम पहा →',
      'home.servicesEyebrow': 'ब्रायडल आणि लक्झरी सलून',
      'home.servicesTitle': 'खास <em>मेकओव्हर सेवा</em>',
      'home.servicesSubtitle': 'लग्न, साखरपुडा, रिसेप्शन, HD आणि फोटोशूट पॅकेजेस — झटपट ऑनलाइन अपॉइंटमेंट बुकिंगसह.',
      'home.servicesViewAllBtn': 'सर्व सेवा पहा आणि अपॉइंटमेंट बुक करा →',
      'home.baEyebrow': 'खरे बदल आणि कला',
      'home.baTitle': 'मेकओव्हर आधी आणि नंतरचे <em>सुंदर बदल</em>',
      'home.baSubtitle': 'स्किन प्रेप, अंडरटोन करेक्शन आणि वधूचे नैसर्गिक तेज पाहण्यासाठी मधला सोन्याचा स्लायडर डावीकडे-उजवीकडे सरकवा.',
      'home.galleryHighlightsTitle': 'ब्रायडल आणि विद्यार्थी कामाची झलक',
      'home.openFullGalleryBtn': 'संपूर्ण गॅलरी पहा →',
      'home.reviewsEyebrow': 'ग्राहक आणि विद्यार्थी अनुभव',
      'home.reviewsTitle': 'विश्वासार्ह <em>अभिप्राय</em>',
      'home.reviewsSubtitle': 'आमच्या तेजस्वी नववधू आणि भारतभरात यशस्वी झालेल्या विद्यार्थिनींचे अनुभव वाचा.',
      'home.instaEyebrow': 'दैनिक पडद्यामागील झलक',
      'home.instaTitle': 'आम्हाला <em>इंस्टाग्रामवर</em> फॉलो करा',
      'home.instaSubtitle': 'दररोजचे ब्रायडल रील्स, प्रॉडक्ट माहिती आणि बॅच पदवीप्रदान सोहळे <strong data-setting="instagramHandle">@komals_makeover_academy</strong> येथे पहा',
      'home.visitEyebrow': 'बोदवड स्टुडिओला भेट द्या',
      'home.visitTitle': 'मोफत स्टुडिओ भेट किंवा <em>ब्रायडल कन्सल्टेशन</em> बुक करा',
      'home.visitDesc': 'आमच्या जामनेर रोड, बोदवड येथील अकॅडमी स्टुडिओला भेट देऊन व्हॅनिटी स्टेशन्स पहा, वैशैल मॅडमना भेटा आणि आगामी बॅच वेळापत्रक जाणून घ्या.',
      'home.visitSendEnquiry': 'चौकशी पाठवा',
      'home.visitApplyOnline': 'आता ऑनलाइन अर्ज करा',
      'home.visitGoogleMaps': 'Google Maps मध्ये उघडा',

      // About Page
      'about.pageTitle': '<em class="gold-text">वैशैल ढोकाणे</em> आणि अकॅडमीविषयी',
      'about.pageSubtitle': 'भारतीय लक्झरी ब्रायडल कला आणि आंतरराष्ट्रीय दर्जाचे शिस्तबद्ध शिक्षण, आधुनिक स्टुडिओ सुविधा व वैयक्तिक मार्गदर्शनाचा संगम.',
      'about.sigRole': 'सेलिब्रिटी मेकअप आर्टिस्ट आणि प्रशिक्षक',
      'about.journeyEyebrow': 'संस्थापकांचा प्रवास',
      'about.journeyTitle': 'स्किन-फर्स्ट ब्रायडल आणि <em>एडिटोरियल सौंदर्याची</em> नवी ओळख',
      'about.journeyP1': 'मुंबई, उदयपूर आणि लंडन येथे एक दशकाहून अधिक काळ ब्रायडल, फॅशन वीक आणि सेलिब्रिटी मेकअप क्षेत्रात काम केल्यानंतर <strong>वैशैल ढोकाणे</strong> यांच्या लक्षात आले की, अनेक विद्यार्थ्यांना त्वचेच्या विज्ञानाऐवजी फक्त जड थर लावायला शिकवले जाते.',
      'about.journeyP2': 'लक्झरी हायजीन, कॅमेरा-रेडी HD तंत्रज्ञान, नाजूक भारतीय वधू सजावट आणि पहिल्या दिवसापासून स्वतःचा व्यवसाय उभारण्याची कौशल्ये शिकवणारे आत्मविश्वासू कलाकार घडवण्यासाठी त्यांनी <strong>कोमल्स मेकओव्हर अकॅडमी</strong> सुरू केली.',
      'about.stat1Label': 'जगभरात कार्यरत माजी विद्यार्थी',
      'about.stat2Value': '१८+',
      'about.stat2Label': 'ब्युटी व ब्रायडल पुरस्कार',
      'about.mentorshipBtn': 'मेंटरशिप बॅचसाठी अर्ज करा',
      'about.studioEyebrow': 'लक्झरी कॅम्पस आणि सलून',
      'about.studioTitle': 'आमचा जामनेर रोड, बोदवड येथील <em>अकॅडमी स्टुडिओ</em>',
      'about.studioDesc': 'पांढरा संगमरवर, शॅम्पेन गोल्ड हॉलिवूड मिरर्स आणि ब्लश-पिंक स्टेशन्ससह सुसज्ज आमच्या स्टुडिओमध्ये प्रत्येक विद्यार्थिनीसाठी स्वतंत्र लाइटेड व्हॅनिटी, रिंग-लाइट फोटो बूथ आणि निर्जंतुक आंतरराष्ट्रीय किट उपलब्ध आहे.',
      'about.studioPt1': 'प्रत्येक विद्यार्थिनीसाठी स्वतंत्र हॉलिवूड-लाइट व्हॅनिटी स्टेशन',
      'about.studioPt2': 'बिफोर-आफ्टर शूटसाठी स्वतंत्र 4K स्टुडिओ पोर्ट्रेट झोन',
      'about.studioPt3': 'हॉस्पिटल-दर्जाचे ब्रश आणि टूल्स सॅनिटायझेशन स्टेशन',
      'about.studioPt4': 'VIP वेडिंग बुकिंगसाठी स्वतंत्र लक्झरी ब्रायडल सूट',
      'about.studioBtn': 'स्टुडिओ सेवा पहा',
      'about.certEyebrow': 'प्रमाणित मान्यता',
      'about.certPt1': 'संस्थापक वैशैल ढोकाणे यांच्या स्वाक्षरीसह अधिकृत एम्बॉस्ड प्रमाणपत्र',
      'about.certPt2': 'सलून नोकरी, फ्रीलान्स ब्रायडल ब्रँड आणि आंतरराष्ट्रीय संधींसाठी मान्य',
      'about.certPt3': 'प्रो आणि ब्रायडल कोर्सेसमध्ये हाय-रिझोल्यूशन डिजिटल व प्रिंट पोर्टफोलिओ लूकबुक समाविष्ट',
      'about.certCoursesBtn': 'प्रमाणित कोर्सेस पहा',
      'about.certStudentWorkBtn': 'विद्यार्थ्यांचे काम पहा',
      'about.certCardTop': 'प्रावीण्य प्रमाणपत्र',
      'about.certCardTitle': 'कोमल्स मेकओव्हर अकॅडमी',
      'about.certCardBody': 'लक्झरी ब्रायडल, HD आणि एडिटोरियल मेकअप कलेतील सखोल प्रात्यक्षिक परीक्षा यशस्वीरित्या पूर्ण केल्याचे प्रमाणपत्र.',
      'about.certCardIso': 'ISO 9001:2015 प्रमाणित',

      // Courses Page & Module
      'courses.pageTitle': 'प्रमाणित <em class="gold-text">मेकअप आणि ब्युटी कोर्सेस</em>',
      'courses.pageSubtitle': 'नवशिक्यांपासून ते प्रोफेशनल कलाकारांसाठी कालावधी, सविस्तर अभ्यासक्रम, लाइव्ह मॉडेल सराव आणि प्रमाणपत्र तपशील पहा.',
      'courses.searchPlaceholder': 'कोर्स शोधा (उदा. Bridal, ब्रायडल, HD, Hair, Saree)...',
      'courses.sortDefault': 'क्रम: शिफारस केलेले',
      'courses.sortAsc': 'नाव: A ते Z',
      'courses.sortDesc': 'नाव: Z ते A',
      'courses.batchBanner': '✦ मर्यादित बॅच • बॅच समुपदेशनासाठी स्टुडिओशी संपर्क साधा',
      'courses.certEyebrow': 'प्रत्येक कोर्समध्ये प्रमाणपत्र समाविष्ट',
      'courses.fillAdmissionBtn': 'ऑनलाइन प्रवेश अर्ज भरा',
      'courses.viewStudentWorkBtn': 'विद्यार्थ्यांचे काम पहा',
      'courses.durationLabel': 'कालावधी',
      'courses.certificationLabel': 'प्रमाणपत्र',
      'courses.categoryLabel': 'प्रकार',
      'courses.skillLevelLabel': 'कौशल्य पातळी',
      'courses.batchScheduleLabel': 'बॅच वेळ',
      'courses.kitBonusLabel': 'किट / बोनस',
      'courses.detailsBtn': 'कोर्स तपशील',
      'courses.enrollNowBtn': 'आता प्रवेश घ्या',
      'courses.whatYouMaster': 'या कोर्समध्ये तुम्ही काय शिकाल',
      'courses.certInfoPrefix': 'प्रमाणपत्र माहिती:',
      'courses.proceedAdmission': 'ऑनलाइन प्रवेशाकडे जा',
      'courses.enquireWhatsapp': 'व्हॉट्सअॅपवर चौकशी करा',
      'courses.showingSingle': '{n} कोर्स उपलब्ध',
      'courses.showingPlural': '{n} कोर्सेस उपलब्ध',
      'courses.noneTitle': 'जुळणारे कोर्सेस सापडले नाहीत',
      'courses.noneDesc': 'कृपया शोध फिल्टर साफ करा किंवा सर्व अकॅडमी कोर्सेस पहा.',
      'courses.showAllBtn': 'सर्व कोर्सेस पहा',

      // Services & Booking Page
      'services.pageTitle': 'लक्झरी <em class="gold-text">मेकअप सेवा</em> आणि बुकिंग',
      'services.pageSubtitle': 'पारंपरिक भारतीय नवरी मेकअपपासून प्री-ब्रायडल स्किन उपचारांपर्यंत ऑनलाइन वेळ बुक करा किंवा तुमच्या बुकिंगची स्थिती तपासा.',
      'services.trackLinkBtn': 'बुकिंग तपासा / रद्द करा →',
      'services.categoryLabel': 'श्रेणी',
      'services.sessionTimeLabel': 'सेशन वेळ',
      'services.bookAppointmentBtn': 'अपॉइंटमेंट बुक करा',
      'services.whatsappBtn': 'व्हॉट्सअॅप',
      'services.bookEyebrow': 'झटपट आरक्षण',
      'services.bookTitle': 'तुमची <em>मेकअप अपॉइंटमेंट</em> बुक करा',
      'services.bookSubtitle': 'तुमची आवडती मेकअप सेवा, तारीख आणि स्टुडिओची वेळ निवडा. आमची टीम व्हॉट्सअॅप व फोनद्वारे त्वरित पुष्टी करेल.',
      'services.previewDefault': 'श्रेणी आणि सेशन कालावधी पाहण्यासाठी मेकअप सेवा निवडा.',
      'services.previewSelected': 'निवडलेली सेवा: <strong>{name}</strong> • श्रेणी: {category} • सेशन कालावधी: {duration}',
      'services.labelService': 'मेकअप सेवा निवडा *',
      'services.chooseServiceOption': '-- मेकअप सेवा निवडा --',
      'services.labelDate': 'अपॉइंटमेंट तारीख निवडा *',
      'services.labelTime': 'अपॉइंटमेंट वेळ निवडा *',
      'services.chooseTimeOption': '-- वेळेचा स्लॉट निवडा --',
      'services.timeEarly': 'सकाळी ०९:०० (लवकर ब्रायडल स्लॉट)',
      'services.time1030': 'सकाळी १०:३०',
      'services.time1200': 'दुपारी १२:००',
      'services.time1400': 'दुपारी ०२:००',
      'services.time1530': 'दुपारी ०३:३०',
      'services.timeEvening': 'संध्याकाळी ०५:०० (इव्हिनिंग ग्लॅम)',
      'services.time1830': 'संध्याकाळी ०६:३०',
      'services.labelName': 'ग्राहकाचे पूर्ण नाव *',
      'services.placeholderName': 'उदा. प्रिया शर्मा',
      'services.labelMobile': 'मोबाईल क्रमांक (व्हॉट्सअॅप) *',
      'services.placeholderMobile': '१०-अंकी मोबाईल क्रमांक',
      'services.labelEmail': 'ईमेल पत्ता (ऐच्छिक)',
      'services.placeholderEmail': 'you@example.com',
      'services.labelVenue': 'सेशन ठिकाण',
      'services.venueStudio': 'स्टुडिओमध्ये (जामनेर रोड, बोदवड)',
      'services.venueClient': 'ग्राहकाचे ठिकाण / डेस्टिनेशन',
      'services.labelNotes': 'पोशाखाचा रंग / त्वचेविषयी माहिती (ऐच्छिक)',
      'services.placeholderNotes': 'कार्यक्रमाची वेळ, लेहेंगा/साडीचा रंग किंवा त्वचेची संवेदनशीलता लिहा...',
      'services.submitBookingBtn': 'अपॉइंटमेंट विनंती निश्चित करा',
      'services.trackEyebrow': 'बुकिंग व्यवस्थापन',
      'services.trackTitle': 'बुकिंग स्थिती पहा किंवा <em>रद्द करण्याची</em> विनंती करा',
      'services.trackSubtitle': 'तुमचा बुकिंग आयडी (उदा. <strong>BK-2026-501</strong>) किंवा नोंदणीकृत मोबाईल क्रमांक टाकून स्थिती पहा, स्लिप डाउनलोड करा किंवा रद्द करण्याची विनंती पाठवा.',
      'services.trackPlaceholder': 'बुकिंग आयडी (BK-2026-501) किंवा मोबाईल क्रमांक (9819223344) टाका',
      'services.trackBtn': 'बुकिंग स्थिती तपासा',
      'services.trackEmpty': 'तुमचा बुकिंग आयडी (उदा. BK-2026-501) किंवा नोंदणीकृत मोबाईल क्रमांक टाका.',
      'services.trackNotFound': '"<strong>{query}</strong>" साठी कोणतीही बुकिंग आढळली नाही. कृपया बुकिंग आयडी किंवा मोबाईल क्रमांक तपासा.',
      'services.errService': 'कृपया मेकअप सेवा निवडा.',
      'services.errDate': 'कृपया अपॉइंटमेंट तारीख निवडा.',
      'services.errTime': 'कृपया पसंतीची वेळ निवडा.',
      'services.errName': 'कृपया तुमचे पूर्ण नाव लिहा.',
      'services.errMobile': 'कृपया वैध १०-अंकी मोबाईल क्रमांक लिहा.',
      'services.errFormToast': 'कृपया अर्जातील आवश्यक रकाने तपासा.',
      'services.toastBooked': 'अपॉइंटमेंट बुक झाली! संदर्भ आयडी: {id}',
      'services.bookingSuccessNote': '✓ तुमची अपॉइंटमेंट विनंती पाठवली आहे! खालील बुकिंग आयडी जतन करून ठेवा.',
      'services.receiptRef': 'बुकिंग संदर्भ आयडी',
      'services.receiptClient': 'ग्राहकाचे नाव',
      'services.receiptMobile': 'मोबाईल क्रमांक',
      'services.receiptService': 'मेकअप सेवा',
      'services.receiptEmail': 'ईमेल',
      'services.receiptDate': 'तारीख',
      'services.receiptTime': 'वेळेचा स्लॉट',
      'services.receiptVenue': 'ठिकाण',
      'services.receiptBookedOn': 'बुकिंग तारीख',
      'services.receiptCancelNote': 'रद्द करण्याचे कारण:',
      'services.downloadInfoBtn': 'बुकिंग माहिती डाउनलोड करा',
      'services.printSlipBtn': 'स्लिप प्रिंट करा',
      'services.requestCancelBtn': 'रद्द करण्याची विनंती करा',
      'services.whatsappStudioBtn': 'स्टुडिओला व्हॉट्सअॅप करा',
      'services.cancelReasonLabel': 'बुकिंग रद्द करण्याची विनंती करण्याचे कारण',
      'services.cancelReasonPlaceholder': 'उदा. तारीख बदलली किंवा ठिकाण बदलले',
      'services.submitCancelBtn': 'रद्द विनंती पाठवा',
      'services.keepBookingBtn': 'बुकिंग कायम ठेवा',
      'services.errCancelReason': 'कृपया रद्द करण्याचे थोडक्यात कारण लिहा.',
      'services.toastCancelSent': '{id} साठी रद्द करण्याची विनंती पाठवली आहे.',
      'services.toastDownloaded': 'बुकिंग सारांश ({id}) डाउनलोड झाला!',

      // Gallery Page
      'gallery.pageTitle': 'ब्रायडल पोर्टफोलिओ आणि <em class="gold-text">मेकअप ट्रान्सफॉर्मेशन</em>',
      'gallery.pageSubtitle': 'खऱ्या रॉयल नववधू, इंटरअॅक्टिव्ह बिफोर-आफ्टर स्लायडर्स आणि आमच्या अकॅडमी विद्यार्थिनींनी केलेले उत्तम पोर्टफोलिओ काम पहा.',
      'gallery.filterAll': 'सर्व गॅलरी',
      'gallery.filterBA': 'बिफोर आणि आफ्टर',
      'gallery.filterBridal': 'ब्रायडल पोर्टफोलिओ',
      'gallery.filterStudent': 'विद्यार्थ्यांचे काम',
      'gallery.baHeading': 'इंटरअॅक्टिव्ह बिफोर आणि आफ्टर गॅलरी',
      'gallery.headingAll': 'ब्रायडल आणि विद्यार्थी पोर्टफोलिओ',
      'gallery.headingStudent': 'विद्यार्थ्यांचे काम आणि अकॅडमी पोर्टफोलिओ',
      'gallery.headingBridal': 'रॉयल ब्रायडल पोर्टफोलिओ',
      'gallery.emptyCategory': 'या श्रेणीत अद्याप कोणतीही छायाचित्रे नाहीत.',
      'gallery.spotlightEyebrow': 'विद्यार्थी पोर्टफोलिओ विशेष सुविधा',
      'gallery.spotlightTitle': 'प्रशिक्षणासोबतच तुमचा स्वतःचा <em>लक्झरी पोर्टफोलिओ</em> तयार करा',
      'gallery.spotlightDesc': 'प्रत्येक प्रो आणि ब्रायडल बॅचमधील विद्यार्थिनी मार्गदर्शित स्टुडिओ फोटोशूट पूर्ण करते, जेणेकरून पहिल्या दिवसापासून तुमच्याकडे हाय-रिझोल्यूशन पोर्टफोलिओ तयार असेल.',
      'gallery.compareCoursesBtn': 'कोर्सेसची तुलना करा',

      // Admission Page
      'admission.pageTitle': 'ऑनलाइन <em class="gold-text">विद्यार्थी प्रवेश</em>',
      'admission.pageSubtitle': 'आमच्या आगामी मेकअप, ब्रायडल, हेअर, स्किनकेअर किंवा साडी ड्रेपिंग बॅचेससाठी ऑनलाइन नोंदणी करा आणि त्वरित प्रवेश पावती मिळवा.',
      'admission.formTitle': 'विद्यार्थी नोंदणी अर्ज',
      'admission.formSubtitle': '* चिन्हांकित रकाने आवश्यक आहेत. तुमचा प्रवेश पुष्टी आयडी त्वरित तयार होईल.',
      'admission.labelCourse': 'कोर्स निवडा *',
      'admission.chooseCourseOption': '-- तुमचा कोर्स निवडा --',
      'admission.labelName': 'विद्यार्थ्याचे पूर्ण नाव *',
      'admission.placeholderName': 'उदा. मीरा पाटील',
      'admission.labelPhone': 'मोबाईल / व्हॉट्सअॅप क्रमांक *',
      'admission.placeholderPhone': '१०-अंकी मोबाईल क्रमांक',
      'admission.labelEmail': 'ईमेल पत्ता *',
      'admission.placeholderEmail': 'student@example.com',
      'admission.labelDob': 'जन्मतारीख *',
      'admission.labelCity': 'शहर / पत्ता *',
      'admission.placeholderCity': 'उदा. बोदवड / जळगाव',
      'admission.labelBatch': 'पसंतीची बॅच वेळ',
      'admission.batchMorning': 'सकाळची बॅच (सकाळी १० – दुपारी १)',
      'admission.batchAfternoon': 'दुपारची बॅच (दुपारी २ – सायं. ५)',
      'admission.batchWeekend': 'वीकेंड बॅच (शनिवार – रविवार)',
      'admission.labelExperience': 'पूर्वीचा मेकअप अनुभव',
      'admission.expBeginner': 'नवशिका (पूर्वीचा अनुभव नाही)',
      'admission.expSelf': 'स्वतः शिकलेले / छंद म्हणून',
      'admission.expSalon': 'सलून / फ्रीलान्स आर्टिस्ट',
      'admission.labelPayment': 'पेमेंट पद्धत *',
      'admission.choosePayment': '-- पेमेंट पद्धत निवडा --',
      'admission.payUpi': 'UPI (Google Pay / PhonePe / Paytm)',
      'admission.payCash': 'अकॅडमी डेस्कवर रोख (Cash)',
      'admission.payBank': 'बँक ट्रान्सफर (NEFT / IMPS)',
      'admission.payCard': 'डेबिट / क्रेडिट कार्ड',
      'admission.labelPaymentRef': 'ट्रान्झॅक्शन / UTR संदर्भ क्रमांक (ऐच्छिक)',
      'admission.placeholderPaymentRef': 'उदा. UPI Ref / बँक UTR क्रमांक (पैसे भरले असल्यास)',
      'admission.labelNotes': 'करिअरची उद्दिष्टे किंवा प्रश्न (ऐच्छिक)',
      'admission.placeholderNotes': 'तुम्हाला कशात अधिक रस आहे ते सांगा — ब्रायडल मेकअप, सलून करिअर किंवा स्वतःचा स्टुडिओ...',
      'admission.submitBtn': 'प्रवेश अर्ज सबमिट करा आणि पावती मिळवा',
      'admission.previewEmpty': 'कालावधी, बॅच वेळापत्रक आणि किट तपशील पाहण्यासाठी कोर्स निवडा.',
      'admission.previewDuration': 'कालावधी',
      'admission.previewBatch': 'बॅच वेळ',
      'admission.previewLevel': 'कौशल्य पातळी',
      'admission.previewCert': 'प्रमाणपत्र',
      'admission.previewKit': 'स्टार्टर किट',
      'admission.certBadge': 'प्रमाणपत्र समाविष्ट',
      'admission.inspectPortfolioBtn': 'विद्यार्थी पोर्टफोलिओ पहा →',
      'admission.errCourse': 'कृपया कोर्स निवडा.',
      'admission.errName': 'विद्यार्थ्याचे पूर्ण नाव लिहा.',
      'admission.errPhone': 'वैध मोबाईल क्रमांक लिहा.',
      'admission.errEmail': 'वैध ईमेल पत्ता लिहा.',
      'admission.errDob': 'कृपया जन्मतारीख निवडा.',
      'admission.errCity': 'कृपया तुमचे शहर / पत्ता लिहा.',
      'admission.errPayment': 'कृपया पेमेंट पद्धत निवडा.',
      'admission.errToast': 'कृपया अर्जातील आवश्यक रकाने तपासा.',
      'admission.toastSuccess': 'प्रवेश निश्चित झाला! विद्यार्थी आयडी: {id}',
      'admission.receiptTitle': 'प्रवेश पुष्टीकरण पावती',
      'admission.receiptId': 'आयडी:',
      'admission.receiptStudentName': 'विद्यार्थ्याचे नाव',
      'admission.receiptPhone': 'मोबाईल / व्हॉट्सअॅप',
      'admission.receiptEmail': 'ईमेल',
      'admission.receiptCity': 'शहर / पत्ता',
      'admission.receiptCourse': 'निवडलेला कोर्स',
      'admission.receiptDuration': 'कोर्स कालावधी',
      'admission.receiptBatch': 'बॅच पसंती',
      'admission.receiptPayment': 'पेमेंट पद्धत',
      'admission.receiptTxRef': 'ट्रान्झॅक्शन संदर्भ',
      'admission.payAtAcademy': 'अकॅडमीमध्ये भरावे',
      'admission.receiptExp': 'अनुभव पातळी',
      'admission.receiptCertTrack': 'प्रमाणपत्र स्थिती',
      'admission.receiptNote': '<strong>अकॅडमी सूचना:</strong> बॅचच्या पहिल्या दिवशी {address} येथे येताना कृपया एक वैध फोटो ओळखपत्र सोबत आणा.',
      'admission.printBtn': 'प्रवेश तपशील प्रिंट करा',
      'admission.sendWaBtn': 'व्हॉट्सअॅपवर पुष्टीकरण पाठवा',
      'admission.newBtn': 'आणखी एक विद्यार्थी नोंदणी करा',

      // Contact Page
      'contact.pageTitle': 'आमच्या <em class="gold-text">स्टुडिओशी</em> संपर्क साधा',
      'contact.pageSubtitle': 'कोर्स मार्गदर्शन, ब्रायडल ट्रायल तारखा, ग्रुप बुकिंग किंवा आमच्या जामनेर रोड, बोदवड येथील अकॅडमीला भेट देण्यासाठी संपर्क साधा.',
      'contact.card1Badge': 'कॅम्पस भेट',
      'contact.card1Title': 'स्टुडिओ पत्ता',
      'contact.card2Badge': 'थेट संपर्क',
      'contact.card2Title': 'फोन आणि व्हॉट्सअॅप',
      'contact.card2ChatBtn': 'व्हॉट्सअॅपवर चॅट करा',
      'contact.card3Badge': 'वेळ आणि सोशल मीडिया',
      'contact.card3Title': 'अकॅडमीची वेळ',
      'contact.card3InstaBtn': 'इंस्टाग्रामवर फॉलो करा',
      'contact.formEyebrow': 'थेट संदेश',
      'contact.formTitle': 'चौकशी पाठवा',
      'contact.formSubtitle': 'तुमची चौकशी थेट आमच्या स्टुडिओ डेस्कवर जतन होते आणि अॅडमिन डॅशबोर्डवर त्वरित दिसते.',
      'contact.labelName': 'तुमचे नाव *',
      'contact.placeholderName': 'पूर्ण नाव',
      'contact.labelPhone': 'मोबाईल / व्हॉट्सअॅप *',
      'contact.placeholderPhone': '१०-अंकी मोबाईल क्रमांक',
      'contact.labelEmail': 'ईमेल पत्ता',
      'contact.placeholderEmail': 'you@example.com',
      'contact.labelInterest': 'चौकशीचा विषय',
      'contact.topicPro': 'प्रोफेशनल मेकअप कोर्स',
      'contact.topicBridalCourse': 'ब्रायडल मेकअप कोर्स',
      'contact.topicBridalBook': 'ब्रायडल मेकअप बुकिंग',
      'contact.topicOtherCourse': 'हेअर / स्किनकेअर / साडी ड्रेपिंग कोर्स',
      'contact.topicFee': 'फी आणि बॅच वेळापत्रक',
      'contact.labelMessage': 'संदेश *',
      'contact.placeholderMessage': 'कोमल्स मेकओव्हर टीम तुम्हाला कशी मदत करू शकते?',
      'contact.submitBtn': 'चौकशी पाठवा',
      'contact.errName': 'कृपया तुमचे नाव लिहा.',
      'contact.errPhone': 'कृपया वैध मोबाईल क्रमांक लिहा.',
      'contact.errMessage': 'कृपया थोडक्यात संदेश लिहा.',
      'contact.errToast': 'कृपया आवश्यक चौकशी रकाने भरा.',
      'contact.toastSent': 'चौकशी पाठवली! संदर्भ आयडी: {id}',
      'contact.confirmTitle': '✓ चौकशी प्राप्त झाली ({id})',
      'contact.confirmDesc': 'धन्यवाद, {name}! आमचे प्रवेश व ब्रायडल डेस्क लवकरच तुमच्याशी संपर्क साधेल.',
      'contact.confirmWaBtn': 'व्हॉट्सअॅपवर त्वरित संपर्क साधा',
      'contact.revTitle': 'तुमचा अनुभव शेअर करा',
      'contact.revSubtitle': 'नववधू आणि विद्यार्थिनी आमच्या स्टुडिओसाठी त्यांचा अभिप्राय देऊ शकतात.',
      'contact.revLabelName': 'नाव *',
      'contact.revLabelRole': 'नवरी / विद्यार्थी बॅच *',
      'contact.revPlaceholderRole': 'उदा. ब्रायडल ग्राहक',
      'contact.revLabelRating': 'रेटिंग',
      'contact.revRating5': '★★★★★ (५ / ५)',
      'contact.revRating4': '★★★★☆ (४ / ५)',
      'contact.revRating3': '★★★☆☆ (३ / ५)',
      'contact.revLabelComment': 'तुमचा अभिप्राय *',
      'contact.revSubmitBtn': 'अभिप्राय प्रकाशित करा',
      'contact.revErrToast': 'कृपया तुमचे नाव, भूमिका आणि अभिप्राय भरा.',
      'contact.revToastSuccess': 'धन्यवाद! तुमचा अभिप्राय आता मुख्यपृष्ठावर दिसत आहे.',

      // Admin Login & Dashboard
      'admin.portalTitle': 'अॅडमिन पोर्टल',
      'admin.portalSub': 'कोमल्स मेकओव्हर अकॅडमी आणि ब्रायडल स्टुडिओ',
      'admin.localNoticeLogin': '<strong>LocalStorage मोड:</strong> अॅडमिन सत्र आणि वेबसाइट माहिती तुमच्या ब्राउझरमध्ये स्थानिकरीत्या जतन केली जाते.',
      'admin.usernameLabel': 'अॅडमिन युजरनेम',
      'admin.passwordLabel': 'पासवर्ड',
      'admin.passwordPlaceholder': 'अॅडमिन पासवर्ड टाका',
      'admin.signInBtn': 'डॅशबोर्डमध्ये लॉगिन करा',
      'admin.defaultCreds': 'डीफॉल्ट लॉगिन माहिती',
      'admin.autoFill': 'ऑटो-फिल',
      'admin.returnHome': '← मुख्य वेबसाइटवर परत जा',
      'admin.dashboardSub': 'अॅडमिन डॅशबोर्ड',
      'admin.navOverview': '✦ डॅशबोर्ड आढावा',
      'admin.navCourses': '🎓 कोर्सेस व्यवस्थापन',
      'admin.navStudents': '👩‍🎨 विद्यार्थी व्यवस्थापन',
      'admin.navBookings': '📅 बुकिंग व्यवस्थापन',
      'admin.navServices': '💄 सेवा व्यवस्थापन',
      'admin.navGallery': '🖼 गॅलरी व्यवस्थापन',
      'admin.navEnquiries': '💬 चौकशी व्यवस्थापन',
      'admin.navReviews': '★ अभिप्राय व्यवस्थापन',
      'admin.navSettings': '⚙ वेबसाइट सेटिंग्ज',
      'admin.navExport': '⬇ डेटा एक्सपोर्ट',
      'admin.viewLiveSite': 'लाइव्ह वेबसाइट पहा',
      'admin.logoutBtn': 'लॉगआउट करा',
      'admin.storageNotice': '<strong>ब्राउझर LocalStorage सूचना:</strong> सर्व कोर्सेस, सेवा, प्रवेश, बुकिंग, गॅलरी फोटो, अभिप्राय आणि वेबसाइट सेटिंग्ज ब्राउझरच्या LocalStorage मध्ये जतन होतात.',
      'admin.panelOverview': 'डॅशबोर्ड आढावा',
      'admin.panelCourses': 'कोर्सेस व्यवस्थापन',
      'admin.panelStudents': 'विद्यार्थी व्यवस्थापन',
      'admin.panelBookings': 'बुकिंग व्यवस्थापन',
      'admin.panelServices': 'सेवा व्यवस्थापन',
      'admin.panelGallery': 'गॅलरी व्यवस्थापन',
      'admin.panelEnquiries': 'चौकशी व्यवस्थापन',
      'admin.panelReviews': 'अभिप्राय व्यवस्थापन',
      'admin.panelSettings': 'वेबसाइट सेटिंग्ज आणि सुरक्षा',
      'admin.panelExport': 'डेटा एक्सपोर्ट आणि बॅकअप',
      'admin.recentBookings': 'अलीकडील अपॉइंटमेंट बुकिंग्ज',
      'admin.recentStudents': 'अलीकडील विद्यार्थी प्रवेश',
      'admin.academyCourses': 'अकॅडमी कोर्सेस',
      'admin.addCourseBtn': '+ नवीन कोर्स जोडा',
      'admin.studentAdmissions': 'विद्यार्थी प्रवेश',
      'admin.exportCsv': 'CSV एक्सपोर्ट',
      'admin.bookingsTitle': 'अपॉइंटमेंट बुकिंग आणि रद्दीकरण',
      'admin.allStatuses': 'सर्व स्थिती',
      'admin.makeupServicesTitle': 'मेकअप सेवा',
      'admin.addServiceBtn': '+ मेकअप सेवा जोडा',
      'admin.galleryTitle': 'ब्रायडल, बिफोर-आफ्टर आणि विद्यार्थी गॅलरी',
      'admin.allCategories': 'सर्व श्रेण्या',
      'admin.uploadGalleryBtn': '+ गॅलरी इमेज अपलोड करा',
      'admin.enquiriesTitle': 'ग्राहक चौकशी',
      'admin.reviewsTitle': 'ग्राहक अभिप्राय आणि रिव्ह्यू',
      'admin.addReviewBtn': '+ अभिप्राय जोडा',
      'admin.settingsTitle': 'वेबसाइट माहिती आणि ब्रँडिंग सेटिंग्ज',
      'admin.saveSettingsBtn': 'वेबसाइट सेटिंग्ज जतन करा',
      'admin.changePassTitle': 'अॅडमिन पासवर्ड बदला',
      'admin.updatePassBtn': 'अॅडमिन पासवर्ड अपडेट करा',
      'admin.restoreDemoTitle': 'डेमो डेटा पुनर्संचयित करा',
      'admin.restoreDemoDesc': 'सर्व कोर्सेस, सेवा, गॅलरी, नमुना प्रवेश, बुकिंग आणि सेटिंग्ज मूळ कोमल्स मेकओव्हर अकॅडमी डेमो डेटावर रीसेट करा.',
      'admin.restoreDemoBtn': 'मूळ डेमो डेटा रीसेट करा',
      'admin.exportTitle': 'अकॅडमी आणि स्टुडिओ डेटा एक्सपोर्ट करा (CSV / JSON)',
      'admin.exportDesc': 'सर्व LocalStorage डेटाचे Excel-सुसंगत UTF-8 CSV स्प्रेडशीट किंवा संपूर्ण JSON बॅकअप डाउनलोड करा.',
      'admin.kpiCoursesServices': 'कोर्सेस आणि सेवा',
      'admin.kpiCoursesSub': '{courses} कोर्सेस • {services} सेवा',
      'admin.kpiStudents': 'विद्यार्थी प्रवेश',
      'admin.kpiStudentsSub': '{confirmed} निश्चित प्रवेश',
      'admin.kpiBookings': 'अपॉइंटमेंट बुकिंग',
      'admin.kpiBookingsSub': '{pending} प्रलंबित / कार्यवाही आवश्यक',
      'admin.kpiEnqRev': 'चौकशी आणि अभिप्राय',
      'admin.kpiEnqSub': '{unread} नवीन चौकशी',
      'admin.btnApprove': 'मंजूर करा',
      'admin.btnReject': 'नाकारा',
      'admin.btnConfirm': 'निश्चित करा',
      'admin.btnIssueCert': 'प्रमाणपत्र द्या',
      'admin.btnConfirmCancel': 'रद्द निश्चित करा',
      'admin.btnComplete': 'पूर्ण करा',
      'admin.btnFeature': 'दाखवा',
      'admin.btnContacted': 'संपर्क झाला',
      'admin.btnResolved': 'सोडवले',
      'admin.badgeFeatured': 'मुख्यपृष्ठावर',
      'admin.badgeStandard': 'सामान्य',
      'admin.badgeVisible': 'दृश्यमान',
      'admin.badgeHidden': 'लपवलेले',
      'admin.searchCoursesPh': 'कोर्सेस शोधा...',
      'admin.searchStudentsPh': 'नाव, आयडी, मोबाईल शोधा...',
      'admin.setAcademyName': 'अकॅडमीचे नाव',
      'admin.setTagline': 'ब्रँड टॅगलाइन',
      'admin.setFounder': 'संस्थापकाचे नाव',
      'admin.setPhone': 'फोन क्रमांक',
      'admin.setWhatsapp': 'व्हॉट्सअॅप क्रमांक (देश कोडसह, उदा. 919766135372)',
      'admin.setEmail': 'स्टुडिओ ईमेल',
      'admin.setAddress': 'स्टुडिओ पत्ता',
      'admin.setHours': 'कामाची वेळ',
      'admin.setInstaHandle': 'इंस्टाग्राम हँडल',
      'admin.setInstaUrl': 'इंस्टाग्राम प्रोफाइल URL',
      'admin.setMapEmbed': 'Google Maps एम्बेड URL',
      'admin.setAnnouncement': 'वरच्या सूचना पट्टीचा मजकूर',
      'admin.setHeroTitle': 'मुख्यपृष्ठ शीर्षक',
      'admin.setHeroSubtitle': 'मुख्यपृष्ठ उपशीर्षक',
      'admin.pwdCurrent': 'सध्याचा पासवर्ड',
      'admin.pwdNew': 'नवीन पासवर्ड (किमान ६ अक्षरे)',
      'admin.pwdConfirm': 'नवीन पासवर्डची पुष्टी करा',
      'admin.expStudentsTitle': 'विद्यार्थी प्रवेश',
      'admin.expStudentsDesc': 'सर्व ऑनलाइन विद्यार्थी नोंदणी, कोर्सेस, बॅच आणि पेमेंट तपशील.',
      'admin.expStudentsBtn': 'विद्यार्थी CSV डाउनलोड करा',
      'admin.expBookingsTitle': 'अपॉइंटमेंट बुकिंग्ज',
      'admin.expBookingsDesc': 'सर्व ब्रायडल व मेकओव्हर अपॉइंटमेंट, स्थिती आणि रद्दीकरण नोंदी.',
      'admin.expBookingsBtn': 'बुकिंग CSV डाउनलोड करा',
      'admin.expCoursesTitle': 'कोर्सेस यादी',
      'admin.expCoursesDesc': 'कोर्सची नावे, कालावधी, बॅच आणि प्रमाणपत्र नावे.',
      'admin.expCoursesBtn': 'कोर्सेस CSV डाउनलोड करा',
      'admin.expServicesTitle': 'मेकअप सेवा',
      'admin.expServicesDesc': 'सेवा पॅकेजेस, श्रेणी, कालावधी आणि समाविष्ट घटक.',
      'admin.expServicesBtn': 'सेवा CSV डाउनलोड करा',
      'admin.expEnqTitle': 'ग्राहक चौकशी',
      'admin.expEnqDesc': 'संपर्क पृष्ठावरील चौकशी, फोन क्रमांक आणि स्थिती.',
      'admin.expEnqBtn': 'चौकशी CSV डाउनलोड करा',
      'admin.expBackupTitle': 'संपूर्ण सिस्टीम बॅकअप',
      'admin.expBackupDesc': 'सर्व LocalStorage डेटा एकाच JSON फाइलमध्ये एक्सपोर्ट करा.',
      'admin.expBackupBtn': 'संपूर्ण JSON डाउनलोड करा',
      'admin.expReviewsBtn': 'ग्राहक अभिप्राय CSV एक्सपोर्ट करा'
    }
  };

  // Marathi overlay for default settings when unmodified by admin
  const SETTINGS_MR = {
    academyName: 'कोमल्स मेकओव्हर अकॅडमी',
    tagline: 'जिथे कला आणि राजेशाही सौंदर्य एकत्र येतात',
    founderName: 'वैशैल ढोकाणे',
    founderTitle: 'सेलिब्रिटी मेकअप आर्टिस्ट आणि प्रमाणित प्रशिक्षक',
    address: 'जामनेर रोड, बोदवड',
    city: 'बोदवड',
    workingHours: 'मंगळ – रवि: सकाळी १०:०० – रात्री ८:०० (सोम: फक्त ब्रायडल बुकिंग)',
    announcementText: '२०२६ ब्रायडल आणि प्रो मेकअप बॅचेससाठी प्रवेश सुरू • लवकर नोंदणीवर मोफत ब्रश किट',
    heroTitle: 'लक्झरी ब्रायडल आणि प्रोफेशनल मेकअप कलेत प्रावीण्य मिळवा',
    heroSubtitle: 'वैशैल ढोकाणे यांनी स्थापन केलेली ISO-प्रमाणित मेकअप अकॅडमी आणि लक्झरी ब्रायडल स्टुडिओ. आंतरराष्ट्रीय तंत्रांचे प्रशिक्षण घ्या किंवा तुमच्या खास दिवसासाठी रॉयल ब्रायडल मेकअप बुक करा.',
    certificateTitle: 'ISO 9001:2015 प्रमाणित अकॅडमी डिप्लोमा',
    certificateNote: 'प्रत्येक पदवीधर विद्यार्थिनीला प्रमाणित अकॅडमी सर्टिफिकेट, प्रोफेशनल पोर्टफोलिओ शूट आणि आयुष्यभर करिअर सहाय्य मिळते.'
  };

  // Marathi overlay for default courses by ID
  const COURSES_MR = {
    'crs-pro-makeup': {
      name: 'प्रोफेशनल मेकअप कोर्स',
      category: 'प्रो आर्टिस्ट्री',
      level: 'नवशिका ते प्रो',
      duration: '१२ आठवडे',
      batch: 'सकाळ आणि दुपार बॅच',
      certificate: 'इंटरनॅशनल प्रो मेकअप डिप्लोमा',
      kitIncluded: 'प्रो २४-पीस ब्रश आणि पॅलेट किट समाविष्ट',
      description: 'कलर थिअरी, स्किन प्रेप, एडिटोरियल, रेड-कार्पेट, HD, एअरब्रश आणि लक्झरी ब्रायडल तंत्रांचा लाइव्ह पोर्टफोलिओ शूटसह आमचा प्रमुख करिअर कोर्स.',
      highlights: [
        'कलर थिअरी, अंडरटोन्स आणि प्रगत करेक्टिव्ह कन्सिलिंग',
        '१५+ सिग्नेचर आय लूक्स: हॅलो, कट-क्रीज, स्मोकी आणि ग्लिटर',
        'एडिटोरियल, रनवे, HD आणि एअरब्रश बेस प्रावीण्य',
        'क्लायंट सल्लामसलत, स्वच्छता आणि फ्रीलान्स ब्रँड उभारणी',
        'प्रोफेशनल स्टुडिओ पोर्टफोलिओ फोटोशूट समाविष्ट'
      ]
    },
    'crs-bridal-makeup': {
      name: 'ब्रायडल मेकअप कोर्स',
      category: 'ब्रायडल',
      level: 'मध्यम ते प्रो',
      duration: '८ आठवडे',
      batch: 'आठवड्याचे दिवस आणि वीकेंड',
      certificate: 'रॉयल ब्रायडल आर्टिस्ट्री प्रमाणपत्र',
      kitIncluded: 'लक्झरी ब्रायडल लॅश आणि प्रेप किट समाविष्ट',
      description: 'हळदी, मेहंदी, संगीत, लग्न आणि रिसेप्शनसाठी १६+ तास टिकणाऱ्या भारतीय व आधुनिक ब्रायडल मेकअपमध्ये प्रावीण्य मिळवा.',
      highlights: [
        'उत्तर भारतीय, दक्षिण भारतीय, महाराष्ट्रीयन आणि मुस्लिम ब्रायडल लूक्स',
        'स्वेट-प्रूफ, फ्लॅश-प्रूफ आणि दीर्घकाळ टिकणारे बेस तंत्र',
        'खऱ्या नवरीचे ड्रेपिंग, दागिने सेटिंग आणि फ्लोरल हेअरस्टायलिंग',
        'ब्रायडल पॅकेजेस आणि क्लायंट ट्रायल व्यवस्थापन'
      ]
    },
    'crs-hd-makeup': {
      name: 'HD मेकअप कोर्स',
      category: 'तांत्रिक',
      level: 'मध्यम',
      duration: '४ आठवडे',
      batch: 'सोयीस्कर वेळ',
      certificate: 'प्रमाणित HD आणि ग्लास-स्किन तज्ज्ञ',
      kitIncluded: 'HD प्रायमर आणि मायक्रो-फिनिश स्पंज सेट',
      description: 'वेडिंग सिनेमॅटोग्राफी, हाय-रिझोल्यूशन फोटोग्राफी आणि भारतीय हवामानासाठी कॅमेरा-रेडी 4K HD व ग्लास-स्किन तंत्र शिका.',
      highlights: [
        'झिरो-टेक्सचर नैसर्गिक बेससाठी मायक्रो-लेयरिंग',
        '4K सिनेमा कॅमेऱ्यांसाठी क्रीम-टू-पावडर स्कल्प्टिंग',
        'क्रीज न पडता डोळ्यांखालील सॉफ्ट-फोकस ब्राइटनिंग',
        'फ्लॅशबॅक टेस्टिंग आणि स्टुडिओ लाइटिंग समतोल'
      ]
    },
    'crs-self-makeup': {
      name: 'सेल्फ मेकअप कोर्स',
      category: 'वैयक्तिक',
      level: 'नवशिका',
      duration: '१ आठवडा',
      batch: 'वीकेंड आणि एक्सप्रेस',
      certificate: 'सेल्फ-ग्रूमिंग पूर्णत्व प्रमाणपत्र',
      kitIncluded: 'वैयक्तिक प्रॉडक्ट गाईड आणि चेकलिस्ट',
      description: 'होणाऱ्या नववधू, नोकरदार महिला आणि विद्यार्थिनींसाठी दररोजचा व सणासुदीचा मेकअप १५ मिनिटांत करण्यासाठी प्रत्यक्ष कार्यशाळा.',
      highlights: [
        'त्वचेचा प्रकार ओळखणे आणि दैनंदिन स्किनकेअर तयारी',
        '५-मिनिट ऑफिस ग्लॅम आणि १५-मिनिट फेस्टिव्ह पार्टी लूक',
        'बजेटमध्ये स्मार्ट वैयक्तिक व्हॅनिटी तयार करणे',
        'ब्रशचा योग्य वापर आणि विंग्ड आयलायनर सराव'
      ]
    },
    'crs-hair-styling': {
      name: 'हेअर स्टायलिंग कोर्स',
      category: 'हेअर',
      level: 'सर्व स्तर',
      duration: '४ आठवडे',
      batch: 'सकाळची बॅच',
      certificate: 'ब्रायडल आणि एडिटोरियल हेअर प्रमाणपत्र',
      kitIncluded: 'थर्मल टूल हाताळणी आणि पिनिंग किट',
      description: 'रॉयल ब्रायडल अंबाडे, बॉलीवूड वेव्ह्ज, मेसी टेक्सचर्ड वेण्या, इंटरनॅशनल अपडोज आणि ताज्या फुलांची सजावट शिका.',
      highlights: [
        'सेक्शनिंग, बॅककॉम्बिंग आणि व्हॉल्यूम तयारी',
        'मरमेड वेण्या, हॉलिवूड वेव्ह्ज आणि स्लीक ग्लास बन',
        'रिअल-हेअर एक्स्टेन्शन्स, पॅडिंग आणि गजरा स्टाइलिंग',
        'हीट प्रोटेक्शन आणि फ्रिझ-कंट्रोल फिनिशिंग'
      ]
    },
    'crs-skin-care': {
      name: 'स्किन केअर कोर्स',
      category: 'स्किनकेअर',
      level: 'नवशिका ते मध्यम',
      duration: '४ आठवडे',
      batch: 'दुपारची बॅच',
      certificate: 'अॅस्थेटिक स्किन सायन्स प्रमाणपत्र',
      kitIncluded: 'फेशियल मूल्यांकन आणि टूल वर्कबुक',
      description: 'त्वचेची रचना, घटक विज्ञान, लक्झरी फेशियल उपचार, प्री-ब्रायडल ग्लो थेरपी आणि लिम्फॅटिक मसाज शिका.',
      highlights: [
        'स्किन बॅरियर सायन्स, अॅक्टिव्ह्ज आणि संवेदनशीलता काळजी',
        'प्री-ब्रायडल ब्राइटनिंग, हायड्रा-ग्लो आणि डिटॉक्स उपचार',
        'ग्वा शा, जेड रोलिंग आणि लिम्फॅटिक ड्रेनेज तंत्र',
        'सलून स्वच्छता, निर्जंतुकीकरण आणि स्किन कन्सल्टेशन'
      ]
    },
    'crs-saree-draping': {
      name: 'साडी ड्रेपिंग कोर्स',
      category: 'ड्रेपिंग',
      level: 'सर्व स्तर',
      duration: '१ आठवडा',
      batch: 'वीकेंड कार्यशाळा',
      certificate: 'मास्टर ड्रेपिंग आणि स्टायलिंग प्रमाणपत्र',
      kitIncluded: 'बॉक्स-फोल्डिंग आणि पिनिंग गाईड',
      description: 'नववधूंसाठी नीटनेटके प्लेट्स, परफेक्ट पिनिंग आणि १०+ प्रादेशिक साडी व डबल-दुपट्टा लेहेंगा ड्रेपिंग शैली शिका.',
      highlights: [
        'कांजीवरम, बनारसी, नऊवारी आणि बंगाली ब्रायडल ड्रेप्स',
        'आधुनिक लेहेंगा डबल-दुपट्टा आणि व्हेल पिनिंग',
        'बॉक्स फोल्डिंग आणि अदृश्य सेफ्टी-पिन ट्रिक्स',
        'लग्नाच्या घाईत जलद साडी ड्रेपिंग सराव'
      ]
    },
    'crs-basic-beauty': {
      name: 'बेसिक ब्युटी कोर्स',
      category: 'फाउंडेशन',
      level: 'नवशिका',
      duration: '६ आठवडे',
      batch: 'सकाळ आणि संध्याकाळ',
      certificate: 'फाउंडेशनल कॉस्मेटोलॉजी प्रमाणपत्र',
      kitIncluded: 'स्टार्टर ग्रूमिंग आणि सराव किट',
      description: 'स्किनकेअर, आयब्रो मॅपिंग, मॅनिक्युअर/पेडिक्युअर, बेसिक हेअर आणि नैसर्गिक मेकअपचे संपूर्ण प्राथमिक सलून प्रशिक्षण.',
      highlights: [
        'क्लायंट आदरातिथ्य आणि सलून सुरक्षा मानके',
        'आयब्रो शेपिंग, वॅक्सिंग, थ्रेडिंग आणि फेशियल केअर',
        'बेसिक ब्लो-ड्राय, आयर्निंग आणि हेअर केअर',
        'सौम्य नैसर्गिक डे मेकअप आणि फेस्टिव्ह लूक्स'
      ]
    }
  };

  // Marathi overlay for default services by ID
  const SERVICES_MR = {
    'srv-bridal': {
      name: 'ब्रायडल मेकअप',
      category: 'ब्रायडल',
      duration: '३.५ तास',
      description: 'Dior, Charlotte Tilbury, NARS आणि MAC उत्पादनांचा वापर करून हेअरस्टायलिंग, लॅशेस व साडी/लेहेंगा ड्रेपिंगसह खास लक्झरी ब्रायडल मेकअप.',
      inclusions: ['स्किन प्रेप आणि २४K गोल्ड हायड्रेशन उपचार', 'एअरब्रश/HD दीर्घकाळ टिकणारा ब्रायडल बेस', 'कस्टम ब्रायडल हेअरस्टायलिंग आणि फुलांची सजावट', 'दुपट्टा व दागिने सेटिंग']
    },
    'srv-engagement': {
      name: 'साखरपुडा मेकअप',
      category: 'प्री-वेडिंग',
      duration: '२.५ तास',
      description: 'साखरपुडा आणि कॉकटेल संध्याकाळसाठी मऊ रोझ-गोल्ड रोमँटिक ग्लॅम, चमकदार गाल आणि सुंदर कर्ल्स.',
      inclusions: ['ड्यूई ग्लास-स्किन बेस', 'रोझ-गोल्ड शिमर किंवा सॉफ्ट हॅलो आइज', 'टेक्सचर्ड वेव्ह्ज किंवा लो बन', 'पोशाख ड्रेपिंग सहाय्य']
    },
    'srv-reception': {
      name: 'रिसेप्शन मेकअप',
      category: 'ब्रायडल',
      duration: '२.५ तास',
      description: 'फ्लॅश फोटोग्राफीसाठी परिपूर्ण रेड-कार्पेट इव्हिनिंग लूक, स्मोकी/मेटॅलिक आइज आणि आधुनिक हेअरस्टायलिंग.',
      inclusions: ['फ्लॅश-टेस्टेड HD बेस', 'स्मोकी रोझ किंवा शॅम्पेन मेटॅलिक आइज', 'स्लीक बन किंवा हॉलिवूड वेव्ह्ज', 'टच-अप लिप किट']
    },
    'srv-party': {
      name: 'पार्टी मेकअप',
      category: 'प्रसंग',
      duration: '१.५ तास',
      description: 'संगीत पाहुणे, करवल्या, वर्धापनदिन आणि सणांसाठी हलका, आरामदायक आणि १२ तास टिकणारा आकर्षक मेकअप.',
      inclusions: ['हलका श्वास घेण्यायोग्य बेस', 'सॉफ्ट विंग्ड लायनर आणि लॅशेस', 'ब्लो-ड्राय किंवा कर्ल हेअरस्टायलिंग', 'त्वरित पिन-अप फिनिशिंग']
    },
    'srv-hd': {
      name: 'HD मेकअप',
      category: 'ग्लॅम',
      duration: '२ तास',
      description: 'पोअर्स नैसर्गिकरीत्या लपवणारा अल्ट्रा-रिफाइन्ड हाय-डेफिनिशन लूक — दिवसाच्या समारंभांसाठी व क्लोज-अप फोटोंसाठी उत्तम.',
      inclusions: ['मायक्रो-मिस्ट हायड्रेशन प्रेप', '4K HD एकसंध ब्लेंडिंग', 'सॉफ्ट मॅट किंवा सॅटिन चीक स्कल्प्ट', 'क्लासिक हेअरस्टायलिंग']
    },
    'srv-hairstyling': {
      name: 'हेअरस्टायलिंग',
      category: 'हेअर',
      duration: '१ तास',
      description: 'कडकपणा न येता रात्रभर टिकणारे खास ब्रायडल बन, मरमेड वेण्या, विंटेज वेव्ह्ज आणि ताज्या फुलांची सजावट.',
      inclusions: ['हीट प्रोटेक्टंट आणि व्हॉल्यूम प्रेप', 'कस्टम अपडो किंवा ओपन वेव्ह्ज', 'गजरा / अॅक्सेसरी पिनिंग', 'अँटी-फ्रिझ ह्युमिडिटी शील्ड']
    },
    'srv-pre-bridal': {
      name: 'प्री-ब्रायडल पॅकेजेस',
      category: 'स्किनकेअर',
      duration: '३ सेशन्स',
      description: 'लग्नाआधी त्वचेला नैसर्गिक तेज देण्यासाठी गुलाब-पाकळी ब्राइटनिंग फेशियल, लिम्फॅटिक मसाज आणि बॉडी पॉलिशचे ३ खास सेशन्स.',
      inclusions: ['३ कस्टमाइज्ड स्किन ब्राइटनिंग फेशियल', 'लिम्फॅटिक ड्रेनेज आणि ग्लो मास्क', 'फुल बॉडी डी-टॅन आणि रोझ पॉलिश', 'मोफत ब्रायडल स्किन सल्लामसलत']
    },
    'srv-photoshoot': {
      name: 'फोटोशूट मेकअप',
      category: 'एडिटोरियल',
      duration: '२ तास',
      description: 'प्री-वेडिंग शूट, मॅटर्निटी पोर्ट्रेट, फॅशन लूकबुक आणि इन्फ्लुएन्सर मोहिमांसाठी स्टुडिओ-कॅलिब्रेटेड एडिटोरियल मेकअप.',
      inclusions: ['स्टुडिओ लाइट-बॅलन्स्ड बेस', 'एडिटोरियल डोळे आणि ओठ फिनिश', 'कॅमेरा-रेडी हेअरस्टायलिंग', '१ क्विक लूक रिफ्रेश पर्याय']
    }
  };

  // Marathi overlay for default gallery items by ID
  const GALLERY_MR = {
    'gal-ba-1': {
      title: 'रॉयल पेस्टल ब्रायडल ट्रान्सफॉर्मेशन',
      category: 'बिफोर आणि आफ्टर',
      artist: 'वैशैल ढोकाणे',
      caption: 'बोदवड दिवसाच्या लग्नासाठी तेजस्वी ग्लास-स्किन बेस, रोझ-गोल्ड हॅलो आइज आणि सॉफ्ट वेल्वेट लिप्स.'
    },
    'gal-ba-2': {
      title: 'संगीत रोझ-गोल्ड ग्लॅम मेकओव्हर',
      category: 'बिफोर आणि आफ्टर',
      artist: 'वैशैल ढोकाणे',
      caption: 'स्कल्प्टेड ग्लो, विंग्ड शिमर लायनर आणि रोमँटिक वेव्ह्जसह नैसर्गिक सौंदर्य वृद्धी.'
    },
    'gal-bridal-1': {
      title: 'ब्लश जरदोजी रॉयल नवरी',
      category: 'ब्रायडल पोर्टफोलिओ',
      artist: 'वैशैल ढोकाणे',
      caption: 'पेस्टल पिंक लेहेंगा आणि कुंदन पोल्कीसह सिग्नेचर सॉफ्ट-ग्लॅम ड्यूई नवरी.'
    },
    'gal-bridal-2': {
      title: 'क्रिमसन हेरिटेज महाराणी लूक',
      category: 'ब्रायडल पोर्टफोलिओ',
      artist: 'वैशैल ढोकाणे',
      caption: 'गोल्डन आय शिमर आणि रेखीव रोझ-क्रिमसन लिप्ससह पारंपरिक ब्रायडल कला.'
    },
    'gal-bridal-3': {
      title: 'आयव्हरी पर्ल रिसेप्शन नवरी',
      category: 'ब्रायडल पोर्टफोलिओ',
      artist: 'वैशैल ढोकाणे',
      caption: 'मोत्यासारखा तजेलदार ग्लो, स्मोकी ब्रॉन्झ क्रीज आणि स्लीक फ्लोरल लो बन.'
    },
    'gal-bridal-4': {
      title: 'सिग्नेचर पेस्टल साखरपुडा लूक',
      category: 'ब्रायडल पोर्टफोलिओ',
      artist: 'वैशैल ढोकाणे',
      caption: 'आउटडोअर सूर्यास्त साखरपुड्यासाठी खास डायमंड-डस्ट आय मेकअप.'
    },
    'gal-stu-1': {
      title: 'प्रो बॅच लाइव्ह स्टुडिओ प्रात्यक्षिक',
      category: 'विद्यार्थ्यांचे काम',
      artist: 'बॅच १८ — अनन्या वर्मा',
      caption: 'आठवडा ६ स्टुडिओ मूल्यमापनादरम्यान मार्गदर्शित आय ब्लेंडिंग आणि अंडरटोन मॅचिंग.'
    },
    'gal-stu-2': {
      title: 'अंतिम डिप्लोमा पोर्टफोलिओ शोकेस',
      category: 'विद्यार्थ्यांचे काम',
      artist: 'बॅच १८ — रिया देशमुख',
      caption: 'आमच्या बोदवड स्टुडिओमध्ये छायाचित्रित विद्यार्थिनीचे अंतिम ब्रायडल लूकबुक.'
    },
    'gal-stu-3': {
      title: 'एडिटोरियल हेअर आणि फ्लोरल पिनिंग',
      category: 'विद्यार्थ्यांचे काम',
      artist: 'बॅच १९ — मीरा जोशी',
      caption: 'ताज्या मोगऱ्याची फुले आणि पर्ल हेअर पिन्ससह टेक्सचर्ड ब्रायडल बन.'
    }
  };

  // Marathi overlay for default reviews by ID
  const REVIEWS_MR = {
    'rev-1': {
      name: 'नेहा सिंघानिया',
      role: 'ब्रायडल ग्राहक • बोदवड',
      category: 'सेवा',
      comment: 'माझ्या लग्नाच्या दिवशी वैशैल यांनी मला राणीसारखे सजवले! १४ तासांनंतरही माझी त्वचा ताजीतवानी आणि नैसर्गिक दिसत होती.'
    },
    'rev-2': {
      name: 'अनन्या वर्मा',
      role: 'प्रो कोर्स माजी विद्यार्थिनी • बॅच १८',
      category: 'अकॅडमी',
      comment: '१२ आठवड्यांच्या प्रोफेशनल मेकअप कोर्सने माझ्या आवडीचे यशस्वी करिअरमध्ये रूपांतर केले. वैशैल मॅडम प्रत्येक ब्रश स्ट्रोक वैयक्तिकरीत्या शिकवतात.'
    },
    'rev-3': {
      name: 'डॉ. काव्या राव',
      role: 'साखरपुडा व रिसेप्शन नवरी',
      category: 'सेवा',
      comment: 'मी माझा साखरपुडा आणि रिसेप्शन दोन्ही लूक वैशैल यांच्या स्टुडिओमध्ये करून घेतले. सर्वांनी माझ्या ग्लास-स्किन मेकअपचे आणि फ्लोरल बनचे खूप कौतुक केले.'
    },
    'rev-4': {
      name: 'सिमरन बेदी',
      role: 'ब्रायडल कोर्स पदवीधर • बॅच १७',
      category: 'अकॅडमी',
      comment: 'लाइव्ह मॉडेल सराव, स्टुडिओ लाइटिंग प्रशिक्षण आणि ISO प्रमाणपत्रामुळे कोर्स पूर्ण होताच दोन महिन्यांतच मला ६ ब्रायडल ऑर्डर्स मिळाल्या.'
    }
  };

  // Generic category / value translations for dynamic items and receipts
  const VALUE_MR = {
    // Categories
    'All': 'सर्व',
    'Pro Artistry': 'प्रो आर्टिस्ट्री',
    'Bridal': 'ब्रायडल',
    'Technical': 'तांत्रिक',
    'Personal': 'वैयक्तिक',
    'Hair': 'हेअर',
    'Skincare': 'स्किनकेअर',
    'Draping': 'ड्रेपिंग',
    'Foundation': 'फाउंडेशन',
    'Pre-Wedding': 'प्री-वेडिंग',
    'Occasion': 'प्रसंग',
    'Glam': 'ग्लॅम',
    'Editorial': 'एडिटोरियल',
    'Before & After': 'बिफोर आणि आफ्टर',
    'Bridal Portfolio': 'ब्रायडल पोर्टफोलिओ',
    'Student Work': 'विद्यार्थ्यांचे काम',
    'Luxury Service': 'लक्झरी सेवा',
    'Service': 'सेवा',
    'Academy': 'अकॅडमी',
    'Verified': 'प्रमाणित',
    'Client': 'ग्राहक',
    // Statuses
    'Pending': 'प्रलंबित',
    'Pending Verification': 'पडताळणी प्रलंबित',
    'Approved': 'मंजूर',
    'Confirmed': 'निश्चित',
    'Completed': 'पूर्ण',
    'Cancellation Requested': 'रद्द विनंती',
    'Cancelled': 'रद्द',
    'Rejected': 'नाकारले',
    'New': 'नवीन',
    'Contacted': 'संपर्क साधला',
    'Resolved': 'सोडवले',
    // Levels & batches & certificates
    'All Levels': 'सर्व स्तर',
    'Flexible': 'सोयीस्कर वेळ',
    'Flexible Batch': 'सोयीस्कर बॅच',
    'Certified Diploma': 'प्रमाणित डिप्लोमा',
    'Practice Tools Provided': 'सराव साधने उपलब्ध',
    'Provided': 'उपलब्ध',
    'Beginner': 'नवशिका',
    'Beginner (No Prior Experience)': 'नवशिका (पूर्वीचा अनुभव नाही)',
    'Self-Taught / Hobbyist': 'स्वतः शिकलेले / छंद म्हणून',
    'Salon / Freelance Artist': 'सलून / फ्रीलान्स आर्टिस्ट',
    'Morning Batch (10 AM – 1 PM)': 'सकाळची बॅच (सकाळी १० – दुपारी १)',
    'Afternoon Batch (2 PM – 5 PM)': 'दुपारची बॅच (दुपारी २ – सायं. ५)',
    'Weekend Batch (Sat – Sun)': 'वीकेंड बॅच (शनिवार – रविवार)',
    'UPI (Google Pay / PhonePe / Paytm)': 'UPI (Google Pay / PhonePe / Paytm)',
    'Cash at Academy Desk': 'अकॅडमी डेस्कवर रोख (Cash)',
    'Bank Transfer (NEFT / IMPS)': 'बँक ट्रान्सफर (NEFT / IMPS)',
    'Debit / Credit Card': 'डेबिट / क्रेडिट कार्ड',
    'At Studio (Jamner Road, Bodwad)': 'स्टुडिओमध्ये (जामनेर रोड, बोदवड)',
    'Client Venue / Destination': 'ग्राहकाचे ठिकाण / डेस्टिनेशन',
    'At Studio': 'स्टुडिओमध्ये',
    'Enrolled — Eligible on Completion': 'नोंदणीकृत — पूर्ण झाल्यावर पात्र',
    'Certificate Issued': 'प्रमाणपत्र जारी',
    'Pending Enrollment': 'प्रवेश प्रलंबित',
    // Times
    '09:00 AM': 'सकाळी ०९:००',
    '10:30 AM': 'सकाळी १०:३०',
    '12:00 PM': 'दुपारी १२:००',
    '02:00 PM': 'दुपारी ०२:००',
    '03:30 PM': 'दुपारी ०३:३०',
    '05:00 PM': 'संध्याकाळी ०५:००',
    '06:30 PM': 'संध्याकाळी ०६:३०'
  };

  function getLanguage() {
    if (global.KMAStorage && typeof global.KMAStorage.getLang === 'function') {
      return global.KMAStorage.getLang();
    }
    try {
      return localStorage.getItem('kma_lang') === 'mr' ? 'mr' : 'en';
    } catch (e) {
      return 'en';
    }
  }

  function t(key, vars) {
    const lang = getLanguage();
    const dict = UI_STRINGS[lang] || UI_STRINGS.en;
    let text = dict[key] !== undefined ? dict[key] : (UI_STRINGS.en[key] !== undefined ? UI_STRINGS.en[key] : key);
    if (vars && typeof vars === 'object') {
      Object.keys(vars).forEach(k => {
        text = text.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
      });
    }
    return text;
  }

  function translateValue(val) {
    if (val === null || val === undefined) return '';
    const str = String(val);
    if (getLanguage() !== 'mr') return str;
    return VALUE_MR[str] !== undefined ? VALUE_MR[str] : str;
  }

  function localizeSettings(rawSettings) {
    const settings = Object.assign({}, rawSettings);
    if (getLanguage() !== 'mr') return settings;
    const defaults = (global.KMAStorage && global.KMAStorage.DEFAULTS && global.KMAStorage.DEFAULTS.settings) || {};
    Object.keys(SETTINGS_MR).forEach(key => {
      if (!settings[key] || settings[key] === defaults[key]) {
        settings[key] = SETTINGS_MR[key];
      }
    });
    return settings;
  }

  function localizeCourse(course) {
    if (!course) return course;
    if (getLanguage() !== 'mr') return course;
    const mr = COURSES_MR[course.id];
    const defaults = (global.KMAStorage && global.KMAStorage.DEFAULTS && global.KMAStorage.DEFAULTS.courses) || [];
    const defCourse = defaults.find(c => c.id === course.id);
    if (!mr || !defCourse) {
      return Object.assign({}, course, {
        category: translateValue(course.category),
        level: translateValue(course.level),
        batch: translateValue(course.batch)
      });
    }
    const copy = Object.assign({}, course);
    ['name', 'category', 'level', 'duration', 'batch', 'certificate', 'kitIncluded', 'description'].forEach(field => {
      if (!copy[field] || copy[field] === defCourse[field]) {
        copy[field] = mr[field];
      } else {
        copy[field] = translateValue(copy[field]);
      }
    });
    if (Array.isArray(copy.highlights) && Array.isArray(defCourse.highlights) && JSON.stringify(copy.highlights) === JSON.stringify(defCourse.highlights)) {
      copy.highlights = mr.highlights.slice();
    }
    return copy;
  }

  function localizeService(service) {
    if (!service) return service;
    if (getLanguage() !== 'mr') return service;
    const mr = SERVICES_MR[service.id];
    const defaults = (global.KMAStorage && global.KMAStorage.DEFAULTS && global.KMAStorage.DEFAULTS.services) || [];
    const defService = defaults.find(s => s.id === service.id);
    if (!mr || !defService) {
      return Object.assign({}, service, {
        category: translateValue(service.category)
      });
    }
    const copy = Object.assign({}, service);
    ['name', 'category', 'duration', 'description'].forEach(field => {
      if (!copy[field] || copy[field] === defService[field]) {
        copy[field] = mr[field];
      } else {
        copy[field] = translateValue(copy[field]);
      }
    });
    if (Array.isArray(copy.inclusions) && Array.isArray(defService.inclusions) && JSON.stringify(copy.inclusions) === JSON.stringify(defService.inclusions)) {
      copy.inclusions = mr.inclusions.slice();
    }
    return copy;
  }

  function localizeGalleryItem(item) {
    if (!item) return item;
    if (getLanguage() !== 'mr') return item;
    const mr = GALLERY_MR[item.id];
    const defaults = (global.KMAStorage && global.KMAStorage.DEFAULTS && global.KMAStorage.DEFAULTS.gallery) || [];
    const defItem = defaults.find(g => g.id === item.id);
    if (!mr || !defItem) {
      return Object.assign({}, item, {
        category: translateValue(item.category)
      });
    }
    const copy = Object.assign({}, item);
    ['title', 'category', 'artist', 'caption'].forEach(field => {
      if (!copy[field] || copy[field] === defItem[field]) {
        copy[field] = mr[field];
      } else {
        copy[field] = translateValue(copy[field]);
      }
    });
    return copy;
  }

  function localizeReview(review) {
    if (!review) return review;
    if (getLanguage() !== 'mr') return review;
    const mr = REVIEWS_MR[review.id];
    const defaults = (global.KMAStorage && global.KMAStorage.DEFAULTS && global.KMAStorage.DEFAULTS.reviews) || [];
    const defRev = defaults.find(r => r.id === review.id);
    if (!mr || !defRev) {
      return Object.assign({}, review, {
        category: translateValue(review.category)
      });
    }
    const copy = Object.assign({}, review);
    ['name', 'role', 'category', 'comment'].forEach(field => {
      if (!copy[field] || copy[field] === defRev[field]) {
        copy[field] = mr[field];
      } else {
        copy[field] = translateValue(copy[field]);
      }
    });
    return copy;
  }

  function getLocalizedCourseSearchText(course) {
    const parts = [
      course.name,
      course.category,
      course.level,
      course.duration,
      course.description,
      ...(course.highlights || [])
    ];
    const mr = COURSES_MR[course.id];
    if (mr) {
      parts.push(mr.name, mr.category, mr.level, mr.duration, mr.description, ...(mr.highlights || []));
    }
    return parts.join(' ').toLowerCase();
  }

  function applyTranslations(root) {
    const scope = root || document;
    const lang = getLanguage();
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);

    // Document title
    const titleEl = document.querySelector('title[data-i18n]');
    if (titleEl) {
      document.title = t(titleEl.getAttribute('data-i18n'));
    }

    // Plain text translations
    scope.querySelectorAll('[data-i18n]').forEach(el => {
      if (el.tagName === 'TITLE') return;
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      el.textContent = t(key);
    });

    // HTML translations (e.g., headings with <em> or <strong>)
    scope.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (!key) return;
      el.innerHTML = t(key);
    });

    // Placeholder translations
    scope.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (!key) return;
      el.setAttribute('placeholder', t(key));
    });

    // Aria-label / title translations
    scope.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    scope.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', t(key));
    });

    // Sync active state on any language switcher buttons
    syncLanguageSwitchers();
  }

  function syncLanguageSwitchers() {
    const lang = getLanguage();
    document.querySelectorAll('[data-lang-choice]').forEach(btn => {
      const isMatch = btn.getAttribute('data-lang-choice') === lang;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  }

  function buildLanguageSwitcherHTML(extraClass) {
    const lang = getLanguage();
    const cls = extraClass ? `lang-switcher ${extraClass}` : 'lang-switcher';
    return `
      <div class="${cls}" role="group" aria-label="${t('nav.langSwitchAria')}">
        <button type="button" class="lang-btn ${lang === 'en' ? 'active' : ''}" data-lang-choice="en" aria-pressed="${lang === 'en'}">EN</button>
        <button type="button" class="lang-btn ${lang === 'mr' ? 'active' : ''}" data-lang-choice="mr" aria-pressed="${lang === 'mr'}">मराठी</button>
      </div>
    `;
  }

  function setLanguage(lang, silent) {
    const next = lang === 'mr' ? 'mr' : 'en';
    const prev = getLanguage();
    if (global.KMAStorage && typeof global.KMAStorage.setLang === 'function') {
      global.KMAStorage.setLang(next);
    } else {
      try {
        localStorage.setItem('kma_lang', next);
      } catch (e) {
        // Ignore storage errors
      }
      document.documentElement.setAttribute('lang', next);
      document.documentElement.setAttribute('data-lang', next);
    }

    if (global.KMAUI && typeof global.KMAUI.renderSharedChrome === 'function') {
      global.KMAUI.renderSharedChrome();
    }
    applyTranslations();
    if (global.KMAUI && typeof global.KMAUI.hydrateSettingsPlaceholders === 'function') {
      global.KMAUI.hydrateSettingsPlaceholders();
    }

    document.dispatchEvent(new CustomEvent('kma:langchange', { detail: { lang: next, prev } }));

    if (!silent && prev !== next && global.KMAUI && typeof global.KMAUI.showToast === 'function') {
      global.KMAUI.showToast(t('common.toastLangSwitched'));
    }
  }

  function toggleLanguage() {
    setLanguage(getLanguage() === 'mr' ? 'en' : 'mr');
  }

  // Global delegated click listener for all language switcher buttons
  document.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-lang-choice]');
    if (!btn) return;
    const chosen = btn.getAttribute('data-lang-choice');
    if (chosen) setLanguage(chosen);
  });

  // Apply initial lang attributes immediately before DOMContentLoaded
  const initialLang = getLanguage();
  document.documentElement.setAttribute('lang', initialLang);
  document.documentElement.setAttribute('data-lang', initialLang);

  KMAI18n.getLanguage = getLanguage;
  KMAI18n.setLanguage = setLanguage;
  KMAI18n.toggleLanguage = toggleLanguage;
  KMAI18n.t = t;
  KMAI18n.translateValue = translateValue;
  KMAI18n.localizeSettings = localizeSettings;
  KMAI18n.localizeCourse = localizeCourse;
  KMAI18n.localizeService = localizeService;
  KMAI18n.localizeGalleryItem = localizeGalleryItem;
  KMAI18n.localizeReview = localizeReview;
  KMAI18n.getLocalizedCourseSearchText = getLocalizedCourseSearchText;
  KMAI18n.applyTranslations = applyTranslations;
  KMAI18n.syncLanguageSwitchers = syncLanguageSwitchers;
  KMAI18n.buildLanguageSwitcherHTML = buildLanguageSwitcherHTML;

  global.KMAI18n = KMAI18n;
})(window);
