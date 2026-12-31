(function () {
  'use strict';

  var PHONE = '917855801655';

  /* ---------- Bilingual Content Dictionary (EN / HI) ---------- */
  var I18N = {
    en: {
      brandSub: 'Dharua Electrical Work · Siletpara',
      navServices: 'Services',
      navWorkshop: 'Workshop',
      navProcess: 'How We Work',
      navReviews: 'Reviews',
      navBook: 'Book Visit',
      ctaCallShort: 'Call Bikram',
      ctaBookShort: 'Book WhatsApp',
      heroKicker: 'AT/ SILETPARA · PATNAGARH · ODISHA',
      heroTitle1: 'Electrical & Motor Craft,',
      heroTitle2: 'Built to Last.',
      heroTagline: '"Bijli ka kaam, bharosa ka naam."',
      heroDesc: 'On-site single & three-phase service across Patnagarh and nearby villages by Bikram Dharua — hand-wound borewell motors, submersible pumps, house wiring, MCB panels, AC & home appliances.',
      heroBookCta: 'Request Service / Quote',
      heroCallCta: 'Call +91 78558 01655',
      spec1Val: 'Single & 3-Phase',
      spec1Lbl: 'Clamp-meter fault diagnosis',
      spec2Val: '30% Off Labour',
      spec2Lbl: 'Complex rewinds & panel overhauls',
      spec3Val: 'Upfront Quote First',
      spec3Lbl: 'Price confirmed before work begins',
      heroPhotoTitle: 'Bikram Dharua · Field & Bench Testing',
      heroPhotoSub: 'Siletpara Workshop · Load-tested before handover',
      svcKicker: 'SERVICES & REPAIRS',
      svcHeading: 'Complete Electrical Work We Take On',
      svcSub: 'On-site service across Patnagarh and nearby villages — motors, borewell pumps, wiring panels, cooling, and every home appliance in between.',
      filterAll: 'All Services (8)',
      filterMotors: 'Motors & Pumps',
      filterWiring: 'Wiring & Panels',
      filterAppliances: 'AC & Appliances',
      svc1Title: 'Motor Winding & Repair',
      svc1Desc: 'Submersible, fan and cooler motors — rewound by hand with copper wire and load-tested.',
      svc2Title: 'Submersible Pump Service',
      svc2Desc: 'Borewell pump installation, starter troubleshooting, fault diagnosis and on-site repair.',
      svc3Title: 'Panel & House Wiring',
      svc3Desc: 'Complete new house wiring, distribution panel boards, MCB protection and fuse setup.',
      svc4Title: 'Fan & Cooler Repair',
      svc4Desc: 'Ceiling fans, exhaust fans and air coolers — capacitor, bearing and motor serviced on-site.',
      svc5Title: 'Geyser & Water Heater',
      svc5Desc: 'New installation, water leak fixes, thermostat checks and heating-element replacement.',
      svc6Title: 'Home Appliance Repair',
      svc6Desc: 'Electric iron, mixer-grinder, drill machine and everyday tools — fast workshop turnaround.',
      svc7Title: 'AC Service & Repair',
      svc7Desc: 'Split & window AC gas refill, cooling restoration, general servicing and new installation.',
      svc8Title: 'Switch, Socket & MCB',
      svc8Desc: 'Old switchboard replacement, earthing safety checks and overload protection upgrades.',
      tagOffer: '30% Off Complex',
      tag3Phase: '1-Phase & 3-Phase',
      tagOnSite: 'On-Site Service',
      tagSameDay: 'Quick Turnaround',
      tagCooling: 'Gas & Install',
      tagSafety: 'Safety Upgrade',
      svcAction: 'Book Now →',
      workKicker: 'THE WORKSHOP & OPERATOR',
      workHeading: 'On the Tools, Not Behind a Desk',
      workSub: 'Every motor coil, panel terminal, and three-phase line is measured, tested, and verified in front of you before the supply goes back on.',
      craft1Title: 'Hand-Wound Copper Coils',
      craft1Desc: 'Fresh slot insulation, neat enameled copper turns and load testing so borewell & farm motors run cool and strong.',
      craft2Title: 'Clean MCB & Panel Boards',
      craft2Desc: 'Balanced phase loads, labeled circuits, proper copper earthing and voltage verification at every breaker.',
      opTitle: 'Bikram Dharua — Lead Technician',
      opBio: 'Bikram Dharua runs Maa Bastrein Electrical Solutions out of Siletpara — diagnosing three-phase farm faults with a clamp meter, tracing household voltage drops, and rewinding burnt motors by hand instead of pushing unnecessary replacements.',
      specOp: 'Operator',
      specBase: 'Base Location',
      specPhase: 'Phase Support',
      specPhaseVal: 'Single & Three-Phase',
      specFocus: 'Speciality',
      specFocusVal: 'Motor winding & submersible pumps',
      specReach: 'Service Area',
      specReachVal: 'Siletpara, Patnagarh & nearby villages',
      specPhone: 'Direct Line',
      specEmail: 'Email',
      specSocial: 'Connect Online',
      procKicker: 'TRANSPARENT PROCESS',
      procHeading: 'How Every Job Gets Done',
      procSub: 'No guesswork and no surprise billing — you know the fault and the cost before any repair begins.',
      step1Title: 'Call or WhatsApp',
      step1Desc: "Share your village, appliance or pump issue and whether it's urgent.",
      step2Title: 'Meter Diagnosis',
      step2Desc: 'Single or three-phase testing with a clamp meter to pinpoint the real fault.',
      step3Title: 'Upfront Quote First',
      step3Desc: 'Bikram gives the full estimate — with 30% labour discount on complex jobs — before starting.',
      step4Title: 'Load-Tested Handover',
      step4Desc: 'Every switch point, panel or rewound motor is checked under live load in front of you.',
      offerKicker: 'SPECIAL LABOUR DISCOUNT',
      offerHeading: 'Complex Job? 30% Off Labour.',
      offerDesc: 'Applies to multi-point house rewiring, full panel board overhauls and complete motor rewinds. Bikram quotes the job first — the 30% discount is on the table before any work starts.',
      offerCta: 'Claim 30% Labour Offer →',
      bookKicker: 'QUICK SERVICE REQUEST',
      bookHeading: 'Book a Visit or Get an Estimate on WhatsApp',
      bookSub: 'Fill in your service and location below — we prepare a clean WhatsApp message straight to Bikram Dharua (+91 78558 01655).',
      lblName: 'Your Name',
      lblArea: 'Village / Locality',
      lblService: 'Service Needed',
      lblPhase: 'Connection / Urgency',
      lblNotes: 'Brief Issue Details (Optional)',
      lblOfferCheck: 'This is a complex job (multi-point rewiring, panel overhaul, or full motor rewind) — apply 30% off labour quote.',
      prevTitle: 'Ready-to-Send WhatsApp Message',
      prevSub: 'Tap below to open WhatsApp directly with your details filled in.',
      btnSendWa: 'Send Request on WhatsApp →',
      btnCopyMsg: 'Copy Message Text',
      btnDirectCall: 'Or Call Direct: +91 78558 01655',
      covTitle: 'Service Coverage:',
      covEmail: 'Email:',
      covDesc: 'AT/ Siletpara, Patnagarh Town & surrounding villages across Odisha. Upfront quote before work starts.',
      revKicker: 'LOCAL TRUST',
      revHeading: 'What Families & Farmers Say',
      revSub: 'Real feedback from customers across Patnagarh, Siletpara, and nearby villages.',
      revCount: '10 Local Customer Reviews',
      revShowAll: 'Show All 10 Reviews',
      revShowLess: 'Show Fewer Reviews',
      faqKicker: 'FREQUENT QUESTIONS',
      faqHeading: 'Common Questions Before You Call',
      faq1Q: 'Which villages and areas do you cover?',
      faq1A: 'We operate out of AT/ Siletpara, Patnagarh (Odisha) and provide on-site visits across Patnagarh town and nearby villages for house wiring, borewell motors, AC servicing and appliance faults.',
      faq2Q: 'How does the 30% off labour discount work?',
      faq2A: 'The 30% labour discount applies to complex jobs such as multi-point house rewiring, distribution panel overhauls, and full motor rewinds. Bikram inspects the fault first and gives a clear quote with the discount applied before any work starts.',
      faq3Q: 'Do you test motors and submersible pumps before handover?',
      faq3A: 'Yes. Every rewound motor and repaired submersible pump is tested with a digital clamp meter and checked under load in front of the customer before completion.',
      faq4Q: 'Can you fix three-phase borewell and farm motors as well as home appliances?',
      faq4A: 'Yes. We work on both single-phase home wiring/appliances (AC, geyser, mixer-grinder, cooler, iron, switchboards) and three-phase agricultural/borewell motors and starter panels.',
      footDesc: 'Honest electrical diagnostics, hand motor winding, submersible pump care and home wiring across Siletpara and Patnagarh.',
      footContact: 'Contact',
      footLoc: 'Workshop Location',
      footReach: 'Patnagarh & nearby villages',
      footLinks: 'Quick Links',
      waBubbleMsg: 'Need urgent electrical help in Patnagarh?',
      waBubbleLink: 'Chat now on WhatsApp →'
    },
    hi: {
      brandSub: 'धारुआ इलेक्ट्रिकल वर्क · सिलेटपाड़ा',
      navServices: 'सेवाएं',
      navWorkshop: 'वर्कशॉप',
      navProcess: 'कार्य प्रक्रिया',
      navReviews: 'ग्राहक राय',
      navBook: 'बुकिंग करें',
      ctaCallShort: 'कॉल करें',
      ctaBookShort: 'WhatsApp बुक',
      heroKicker: 'सिलेटपाड़ा · पाटनागढ़ · ओडिशा',
      heroTitle1: 'बिजली और मोटर रिपेयर,',
      heroTitle2: 'भरोसे के साथ.',
      heroTagline: '"बिजली का काम, भरोसे का नाम।"',
      heroDesc: 'बिक्रम धारुआ द्वारा पाटनागढ़ और आस-पास के गांवों में सिंगल और थ्री-फेज सेवा — हाथ से मोटर वाइंडिंग, सबमर्सिबल पंप, घर की वायरिंग, MCB पैनल, AC और घरेलू उपकरण रिपेयर।',
      heroBookCta: 'सर्विस / रेट पूछें',
      heroCallCta: 'कॉल +91 78558 01655',
      spec1Val: 'सिंगल और 3-फेज',
      spec1Lbl: 'क्लैंप-मीटर से सटीक फॉल्ट जांच',
      spec2Val: 'लेबर पर 30% छूट',
      spec2Lbl: 'बड़ी वायरिंग, पैनल और फुल वाइंडिंग',
      spec3Val: 'पहले पक्का रेट',
      spec3Lbl: 'काम शुरू होने से पहले पूरी कीमत तय',
      heroPhotoTitle: 'बिक्रम धारुआ · फील्ड और वर्कशॉप टेस्टिंग',
      heroPhotoSub: 'सिलेटपाड़ा वर्कशॉप · लोड टेस्टिंग के बाद डिलीवरी',
      svcKicker: 'हमारी सेवाएं',
      svcHeading: 'बिजली और रिपेयर के सभी काम',
      svcSub: 'पाटनागढ़ और आस-पास के गांवों में ऑन-साइट सेवा — मोटर, बोरवेल पंप, वायरिंग पैनल, AC और हर घरेलू उपकरण।',
      filterAll: 'सभी सेवाएं (8)',
      filterMotors: 'मोटर और पंप',
      filterWiring: 'वायरिंग और पैनल',
      filterAppliances: 'AC और उपकरण',
      svc1Title: 'मोटर वाइंडिंग और रिपेयर',
      svc1Desc: 'सबमर्सिबल, पंखा और कूलर मोटर — तांबे के तार से हाथ की वाइंडिंग और लोड टेस्टिंग।',
      svc2Title: 'सबमर्सिबल पंप सर्विस',
      svc2Desc: 'बोरवेल पंप फिटिंग, स्टार्टर फॉल्ट जांच और ऑन-साइट रिपेयर।',
      svc3Title: 'पैनल और घर वायरिंग',
      svc3Desc: 'नए घर की पूरी वायरिंग, डिस्ट्रीब्यूशन पैनल बोर्ड, MCB और फ्यूज सेटअप।',
      svc4Title: 'पंखा और कूलर रिपेयर',
      svc4Desc: 'सीलिंग फैन, एग्जॉस्ट फैन और एयर कूलर की ऑन-साइट मरम्मत।',
      svc5Title: 'गीज़र और वॉटर हीटर',
      svc5Desc: 'नई फिटिंग, लीकेज सुधार, थर्मोस्टेट और हीटिंग एलिमेंट बदलना।',
      svc6Title: 'घरेलू उपकरण रिपेयर',
      svc6Desc: 'प्रेस (आयरन), मिक्सर-ग्राइंडर और ड्रिल मशीन की तेज़ मरम्मत।',
      svc7Title: 'AC सर्विस और रिपेयर',
      svc7Desc: 'गैस रिफिल, कूलिंग जांच, जनरल सर्विसिंग और नई AC फिटिंग।',
      svc8Title: 'स्विच, सॉकेट और MCB',
      svc8Desc: 'पुराने स्विचबोर्ड बदलना, अर्थिंग जांच और घर के लिए सुरक्षा अपग्रेड।',
      tagOffer: '30% लेबर छूट',
      tag3Phase: '1-फेज और 3-फेज',
      tagOnSite: 'ऑन-साइट सेवा',
      tagSameDay: 'त्वरित सेवा',
      tagCooling: 'गैस और फिटिंग',
      tagSafety: 'सुरक्षा अपग्रेड',
      svcAction: 'बुक करें →',
      workKicker: 'वर्कशॉप और कारीगर',
      workHeading: 'खुद औज़ारों के साथ मैदान में',
      workSub: 'हर मोटर कॉइल, पैनल टर्मिनल और थ्री-फेज लाइन को आपके सामने मीटर से जांचकर सप्लाई चालू की जाती है।',
      craft1Title: 'हाथ से तांबे की वाइंडिंग',
      craft1Desc: 'मजबूत स्लॉट इंसुलेशन, साफ कॉपर वाइंडिंग और लोड टेस्टिंग ताकि मोटर लंबे समय तक चले।',
      craft2Title: 'साफ MCB और पैनल बोर्ड',
      craft2Desc: 'सही फेज बैलेंस, साफ वायरिंग, कॉपर अर्थिंग और हर ब्रेकर पर वोल्टेज की जांच।',
      opTitle: 'बिक्रम धारुआ — मुख्य तकनीशियन',
      opBio: 'बिक्रम धारुआ सिलेटपाड़ा से माँ बस्त्रैन इलेक्ट्रिकल सॉल्यूशंस चलाते हैं — क्लैंप मीटर से थ्री-फेज खेत मोटर के फॉल्ट पकड़ना, वोल्टेज ड्रॉप ठीक करना और जली मोटर को हाथ से रीवाइंड करना।',
      specOp: 'संचालक',
      specBase: 'पता',
      specPhase: 'फेज क्षमता',
      specPhaseVal: 'सिंगल और थ्री-फेज',
      specFocus: 'विशेषता',
      specFocusVal: 'मोटर वाइंडिंग और सबमर्सिबल पंप',
      specReach: 'सेवा क्षेत्र',
      specReachVal: 'सिलेटपाड़ा, पाटनागढ़ और आस-पास के गांव',
      specPhone: 'सीधा नंबर',
      specEmail: 'ईमेल',
      specSocial: 'ऑनलाइन जुड़ें',
      procKicker: 'साफ कार्य प्रणाली',
      procHeading: 'काम करने का हमारा तरीका',
      procSub: 'कोई छिपा खर्च नहीं — काम शुरू होने से पहले ही पूरी जानकारी और कीमत तय की जाती है।',
      step1Title: 'कॉल या WhatsApp',
      step1Desc: 'अपने गांव का नाम और बिजली या मोटर की समस्या बताएं।',
      step2Title: 'मीटर से जांच',
      step2Desc: 'क्लैंप मीटर से सिंगल या थ्री-फेज लाइन की सटीक जांच।',
      step3Title: 'पहले पक्का कोटेशन',
      step3Desc: 'काम से पहले पूरा खर्च — बड़े काम पर 30% लेबर छूट के साथ — बताया जाता है।',
      step4Title: 'लोड-टेस्टेड हैंडओवर',
      step4Desc: 'हर प्वाइंट, पैनल या मोटर को आपके सामने चालू करके चेक किया जाता है।',
      offerKicker: 'विशेष लेबर छूट',
      offerHeading: 'बड़ा काम है? लेबर पर 30% छूट.',
      offerDesc: 'मल्टी-पॉइंट रीवायरिंग, पैनल ओवरहाल और फुल मोटर रीवाइंडिंग पर लागू। काम से पहले ही छूट के साथ रेट बताया जाता है।',
      offerCta: '30% छूट का लाभ लें →',
      bookKicker: 'तुरंत सर्विस बुकिंग',
      bookHeading: 'WhatsApp पर विज़िट बुक करें या रेट जानें',
      bookSub: 'नीचे अपनी जानकारी भरें — बिक्रम धारुआ (+91 78558 01655) को भेजने के लिए WhatsApp मैसेज तैयार हो जाएगा।',
      lblName: 'आपका नाम',
      lblArea: 'गांव / क्षेत्र',
      lblService: 'कौन-सी सेवा चाहिए',
      lblPhase: 'कनेक्शन / समय',
      lblNotes: 'समस्या की जानकारी (वैकल्पिक)',
      lblOfferCheck: 'यह बड़ा काम है (फुल वायरिंग, पैनल ओवरहाल या फुल मोटर वाइंडिंग) — 30% लेबर छूट शामिल करें।',
      prevTitle: 'भेजने के लिए तैयार WhatsApp मैसेज',
      prevSub: 'सीधे WhatsApp खोलने के लिए नीचे बटन दबाएं।',
      btnSendWa: 'WhatsApp पर अनुरोध भेजें →',
      btnCopyMsg: 'मैसेज कॉपी करें',
      btnDirectCall: 'या सीधे कॉल करें: +91 78558 01655',
      covTitle: 'सेवा क्षेत्र:',
      covEmail: 'ईमेल:',
      covDesc: 'सिलेटपाड़ा, पाटनागढ़ शहर और आस-पास के गांव (ओडिशा)। काम से पहले पक्का रेट।',
      revKicker: 'ग्राहकों का भरोसा',
      revHeading: 'परिवार और किसान क्या कहते हैं',
      revSub: 'पाटनागढ़, सिलेटपाड़ा और आस-पास के गांवों के ग्राहकों के अनुभव।',
      revCount: '10 स्थानीय ग्राहक समीक्षाएं',
      revShowAll: 'सभी 10 समीक्षाएं देखें',
      revShowLess: 'कम समीक्षाएं दिखाएं',
      faqKicker: 'अक्सर पूछे जाने वाले सवाल',
      faqHeading: 'कॉल करने से पहले जरूरी जानकारी',
      faq1Q: 'आप किन गांवों और क्षेत्रों में सेवा देते हैं?',
      faq1A: 'हम सिलेटपाड़ा, पाटनागढ़ (ओडिशा) से काम करते हैं और पाटनागढ़ शहर व आस-पास के गांवों में ऑन-साइट विज़िट देते हैं।',
      faq2Q: 'लेबर पर 30% छूट कैसे मिलती है?',
      faq2A: 'मल्टी-पॉइंट घर रीवायरिंग, पैनल ओवरहाल और फुल मोटर वाइंडिंग जैसे बड़े कामों की लेबर पर 30% की छूट दी जाती है। काम शुरू करने से पहले ही कोटेशन में छूट जोड़ दी जाती है।',
      faq3Q: 'क्या वाइंडिंग या पंप रिपेयर के बाद टेस्टिंग की जाती है?',
      faq3A: 'जी हां। हर रीवाइंड की गई मोटर और पंप को ग्राहक के सामने क्लैंप मीटर और लोड पर चलाकर चेक किया जाता है।',
      faq4Q: 'क्या आप खेत के थ्री-फेज पंप और घर के उपकरण दोनों ठीक करते हैं?',
      faq4A: 'जी हां। हम सिंगल-फेज घरेलू उपकरण (AC, गीज़र, कूलर, मिक्सर, स्विचबोर्ड) और थ्री-फेज बोरवेल/खेत की मोटर व स्टार्टर पैनल दोनों ठीक करते हैं।',
      footDesc: 'सिलेटपाड़ा और पाटनागढ़ में ईमानदार जांच, हाथ से मोटर वाइंडिंग, पंप सेवा और घर की वायरिंग।',
      footContact: 'संपर्क',
      footLoc: 'वर्कशॉप पता',
      footReach: 'पाटनागढ़ और आस-पास के गांव',
      footLinks: 'त्वरित लिंक',
      waBubbleMsg: 'पाटनागढ़ में तुरंत बिजली सेवा चाहिए?',
      waBubbleLink: 'WhatsApp पर बात करें →'
    }
  };

  /* ---------- Reviews Data (Authentic 10 Reviews) ---------- */
  var REVIEWS = [
    { name: 'Mukesh D', service: 'Motor Winding & Repair', text: 'My borewell motor burnt out and another mechanic told me to buy a new one. Bikram bhai rewound it and it is running perfectly since. Honest work, fair price.' },
    { name: 'Akash M', service: 'Panel & Wiring', text: 'Got the full wiring and panel board done for our new house. Neat work, proper MCB setup, and he finished on the day he promised. Highly recommended.' },
    { name: 'Ramesh', service: 'Submersible Pump Service', text: 'Pump stopped giving water in peak summer. He came the same day, found the fault quickly and fixed it. Pani wapas aa gaya, bahut badhiya service.' },
    { name: 'Karthik', service: 'AC Service & Repair', text: 'AC was not cooling at all. After gas refill and servicing it works like new. He explained the problem clearly and did not overcharge.' },
    { name: 'Mahesh', service: 'Fan & Cooler Repair', text: 'Three fans and our cooler were lying dead for months. Everything repaired in one visit. Kaam saaf aur bharosemand hai.' },
    { name: 'Meher Babu', service: 'Complex Rewiring Job', text: 'Quoted the job before starting and gave a good discount on labour for the full rewiring. No hidden charges, and he checked every point before leaving.' },
    { name: 'Lipu', service: 'Geyser & Water Heater', text: 'Our geyser was leaking and the heating element was gone. Replaced quickly and it has been working fine since. Very polite and professional.' },
    { name: 'Dulamani Majhi', service: 'Motor Rewinding', text: 'He rewound my farm motor by hand and load-tested it in front of me. Season ke time pe bahut kaam aaya. Will call him again for sure.' },
    { name: 'Pabitra', service: 'Switch, Socket & MCB', text: 'Replaced all the old switchboards and sockets in our house. Safe, clean finishing, and he cleaned up after the work. Very satisfied.' },
    { name: 'Uma', service: 'Home Appliance Repair', text: 'Mixer-grinder and iron both fixed on the same day at a very small cost. Quick turnaround and genuine advice. Sabko recommend karungi.' }
  ];
  var AVATAR_COLORS = ['#EA580C', '#15803D', '#1E3A5F', '#B45309', '#475569', '#0F766E', '#9F1239', '#4D7C0F', '#92400E', '#7C2D12'];

  var currentLang = 'en';
  var reviewOffset = 0;
  var showAllReviews = false;

  /* ---------- Helpers ---------- */
  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------- Language Switcher ---------- */
  var langToggle = document.getElementById('langToggle');
  var langLabel = document.getElementById('langLabel');

  function applyLanguage(lang) {
    currentLang = lang;
    var dict = I18N[lang];
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    if (langLabel) {
      langLabel.textContent = lang === 'en' ? 'हिंदी' : 'English';
    }

    var toggleBtn = document.getElementById('toggleAllReviewsBtn');
    if (toggleBtn) {
      toggleBtn.textContent = showAllReviews ? dict.revShowLess : dict.revShowAll;
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLanguage(currentLang === 'en' ? 'hi' : 'en');
    });
  }

  /* ---------- Mobile Menu Drawer ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      var isOpen = !mobileDrawer.classList.contains('open');
      setDrawerOpen(isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
  }

  /* ---------- Service Category Filter ---------- */
  var filterTabs = document.querySelectorAll('.filter-tab');
  var serviceCards = document.querySelectorAll('.service-card');

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var category = tab.getAttribute('data-filter');
      filterTabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');

      serviceCards.forEach(function (card) {
        var cardCat = card.getAttribute('data-category');
        var visible = category === 'all' || cardCat === category;
        card.classList.toggle('is-hidden', !visible);
      });
    });
  });

  /* ---------- Booking Builder & WhatsApp Message Sync ---------- */
  var customerName = document.getElementById('customerName');
  var customerArea = document.getElementById('customerArea');
  var serviceType = document.getElementById('serviceType');
  var phaseType = document.getElementById('phaseType');
  var problemNotes = document.getElementById('problemNotes');
  var complexOfferCheck = document.getElementById('complexOfferCheck');
  var waPreviewBox = document.getElementById('waPreviewBox');
  var sendWaBtn = document.getElementById('sendWaBtn');
  var copyMsgBtn = document.getElementById('copyMsgBtn');
  var copyFeedback = document.getElementById('copyFeedback');
  var areaChips = document.querySelectorAll('.quick-chip[data-area]');

  function buildWhatsappText() {
    var name = customerName && customerName.value.trim() ? customerName.value.trim() : 'Customer';
    var area = customerArea && customerArea.value.trim() ? customerArea.value.trim() : 'Siletpara, Patnagarh';
    var svc = serviceType ? serviceType.value : 'Electrical Service';
    var phase = phaseType ? phaseType.value : 'Same-Day Urgent Visit';
    var notes = problemNotes && problemNotes.value.trim() ? problemNotes.value.trim() : 'Need inspection and quote.';
    var offerLine = complexOfferCheck && complexOfferCheck.checked
      ? '\nOffer: Requesting 30% Off Labour (Complex Job)'
      : '';

    return (
      'Namaste Bikram bhai,\n' +
      'Name: ' + name + '\n' +
      'Area: ' + area + '\n' +
      'Service: ' + svc + '\n' +
      'Type: ' + phase +
      offerLine + '\n' +
      'Issue: ' + notes
    );
  }

  function refreshWhatsappPreview() {
    var msg = buildWhatsappText();
    if (waPreviewBox) {
      waPreviewBox.textContent = msg;
    }
    if (sendWaBtn) {
      sendWaBtn.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg);
    }
  }

  [customerName, customerArea, serviceType, phaseType, problemNotes, complexOfferCheck].forEach(function (el) {
    if (el) {
      el.addEventListener('input', refreshWhatsappPreview);
      el.addEventListener('change', refreshWhatsappPreview);
    }
  });

  areaChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var val = chip.getAttribute('data-area');
      if (customerArea) {
        customerArea.value = val;
      }
      areaChips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      refreshWhatsappPreview();
    });
  });

  if (copyMsgBtn) {
    copyMsgBtn.addEventListener('click', function () {
      var text = buildWhatsappText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          if (copyFeedback) {
            copyFeedback.textContent = currentLang === 'hi' ? 'मैसेज कॉपी हो गया!' : 'Message copied to clipboard.';
            setTimeout(function () { copyFeedback.textContent = ''; }, 3000);
          }
        });
      }
    });
  }

  /* Pre-fill Booking Form from Service Cards & Offer Banner */
  document.querySelectorAll('[data-select-service]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var chosen = btn.getAttribute('data-select-service');
      if (serviceType) {
        serviceType.value = chosen;
      }
      if (complexOfferCheck) {
        complexOfferCheck.checked = (chosen === 'Motor Winding & Repair' || chosen === 'Panel & Wiring');
      }
      refreshWhatsappPreview();
      var bookEl = document.getElementById('book');
      if (bookEl) {
        bookEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  var claimOfferBtn = document.getElementById('claimOfferBtn');
  if (claimOfferBtn) {
    claimOfferBtn.addEventListener('click', function () {
      if (serviceType) serviceType.value = 'Panel & Wiring';
      if (complexOfferCheck) complexOfferCheck.checked = true;
      refreshWhatsappPreview();
      var bookEl = document.getElementById('book');
      if (bookEl) {
        bookEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  refreshWhatsappPreview();

  /* ---------- Reviews Rendering & Controls ---------- */
  var reviewsGrid = document.getElementById('reviewsGrid');
  var revPrevBtn = document.getElementById('revPrevBtn');
  var revNextBtn = document.getElementById('revNextBtn');
  var toggleAllReviewsBtn = document.getElementById('toggleAllReviewsBtn');

  var starSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>';

  function renderReviews() {
    if (!reviewsGrid) return;
    reviewsGrid.innerHTML = '';

    var countToShow = showAllReviews ? REVIEWS.length : 3;
    for (var i = 0; i < countToShow; i++) {
      var idx = showAllReviews ? i : (reviewOffset + i) % REVIEWS.length;
      var rv = REVIEWS[idx];
      var color = AVATAR_COLORS[idx % AVATAR_COLORS.length];

      var card = document.createElement('article');
      card.className = 'review-card';
      card.innerHTML =
        '<div>' +
          '<div class="review-head">' +
            '<div class="review-avatar" style="background:' + color + '">' + escHtml(rv.name.charAt(0).toUpperCase()) + '</div>' +
            '<div>' +
              '<p class="review-name">' + escHtml(rv.name) + '</p>' +
              '<p class="review-service">' + escHtml(rv.service) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="star-row" style="margin:14px 0 10px" aria-label="5 out of 5 stars">' +
            starSvg + starSvg + starSvg + starSvg + starSvg +
          '</div>' +
          '<p class="review-quote">\u201C' + escHtml(rv.text) + '\u201D</p>' +
        '</div>';
      reviewsGrid.appendChild(card);
    }

    if (revPrevBtn && revNextBtn) {
      revPrevBtn.style.visibility = showAllReviews ? 'hidden' : 'visible';
      revNextBtn.style.visibility = showAllReviews ? 'hidden' : 'visible';
    }
  }

  if (revPrevBtn) {
    revPrevBtn.addEventListener('click', function () {
      reviewOffset = (reviewOffset - 3 + REVIEWS.length) % REVIEWS.length;
      renderReviews();
    });
  }

  if (revNextBtn) {
    revNextBtn.addEventListener('click', function () {
      reviewOffset = (reviewOffset + 3) % REVIEWS.length;
      renderReviews();
    });
  }

  if (toggleAllReviewsBtn) {
    toggleAllReviewsBtn.addEventListener('click', function () {
      showAllReviews = !showAllReviews;
      renderReviews();
      var dict = I18N[currentLang];
      toggleAllReviewsBtn.textContent = showAllReviews ? dict.revShowLess : dict.revShowAll;
    });
  }

  renderReviews();

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', function () {
      var isOpen = item.getAttribute('data-open') === 'true';
      document.querySelectorAll('.faq-item').forEach(function (other) {
        other.setAttribute('data-open', 'false');
        var t = other.querySelector('.faq-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      item.setAttribute('data-open', isOpen ? 'false' : 'true');
      trigger.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    });
  });

  /* ---------- Floating WhatsApp Bubble ---------- */
  var waFab = document.getElementById('waFab');
  var waBubble = document.getElementById('waBubble');
  var waClose = document.getElementById('waClose');
  var waDismissed = false;

  if (waBubble) {
    setTimeout(function () {
      if (!waDismissed && window.scrollY < 160 && window.innerWidth >= 768) {
        waBubble.classList.add('show');
        setTimeout(function () {
          waBubble.classList.remove('show');
        }, 5000);
      }
    }, 2200);

    window.addEventListener('scroll', function () {
      if (window.scrollY > 180) {
        waBubble.classList.remove('show');
      }
    }, { passive: true });
  }

  if (waClose && waBubble) {
    waClose.addEventListener('click', function (e) {
      e.stopPropagation();
      waDismissed = true;
      waBubble.classList.remove('show');
    });
  }

  if (waFab && waBubble) {
    waFab.addEventListener('mouseenter', function () {
      if (!waDismissed) waBubble.classList.add('show');
    });
    waFab.addEventListener('click', function () {
      window.open('https://wa.me/' + PHONE + '?text=Namaste%2C%20mujhe%20electrical%20kaam%20ke%20liye%20quote%20chahiye', '_blank', 'noopener');
    });
  }
})();
