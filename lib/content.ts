// All website text and links live here. Edit this file to change content.
import type { IconName } from "@/components/Icon";

export const SITE = {
  "name": "Lifetime Home Finance",
  "url": "https://lifetimehomefinance.com",
  "phone": "949-777-5444",
  "phoneHref": "tel:+19497775444",
  "email": "salem.laguna@gmail.com",
  "emailHref": "mailto:salem.laguna@gmail.com",
  "nmls": "1844772",
  "licensed": "Licensed in all 50 States (Certain Loans)",
  "applyUrl": "https://lifetime-home-finance-salem-aljawad.mymortgageapp.com/signup",
  "calendlyUrl": "https://calendly.com/zeenagroup-usa/30min",
  "linkedin": "https://www.linkedin.com/in/salem-aljawad-3858229",
  "facebook": "https://www.facebook.com/salem.laguna.90",
  "feeds": "https://feeds.lifetimehomefinance.com/",
  "nmlsAccess": "https://www.nmlsconsumeraccess.org/"
} as const;

// Where the site is hosted now. Vercel fills this in, and it changes by itself
// when the real domain is connected. Used for the picture shown in shared links.
export const LIVE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : SITE.url;

// Links in the header menu, on computers and phones
export const NAV = [
  {
    "label": "Home",
    "id": "top"
  },
  {
    "label": "Home Loans",
    "id": "loans"
  },
  {
    "label": "Why Salem",
    "id": "why-us"
  },
  {
    "label": "About",
    "id": "about"
  },
  {
    "label": "Calculator",
    "id": "calculator"
  },
  {
    "label": "Reviews",
    "id": "testimonials"
  },
  {
    "label": "Contact",
    "id": "contact"
  }
];

export type Loan = { icon: IconName; name: string; slug: string; text: string; features: string[] };
export const LOANS: Loan[] = [
  {
    "icon": "home",
    "name": "Purchase Loans",
    "slug": "loan-purchase-loans",
    "text": "Ready to buy your first home or upgrade? We offer flexible purchase loan options with competitive rates tailored to your financial goals.",
    "features": [
      "First-Time Buyer",
      "Move-Up Buyer",
      "Investment Property"
    ]
  },
  {
    "icon": "refi",
    "name": "Refinance",
    "slug": "loan-refinance",
    "text": "Lower your monthly payment, reduce your interest rate, or shorten your loan term. Our refinance options put more money back in your pocket.",
    "features": [
      "Rate & Term",
      "Cash-Out",
      "Streamline Refi"
    ]
  },
  {
    "icon": "bank",
    "name": "FHA Loans",
    "slug": "loan-fha-loans",
    "text": "Government-backed loans with low down payment requirements — ideal for first-time buyers or those rebuilding their credit.",
    "features": [
      "3.5% Down",
      "Flexible Credit",
      "Low Rates"
    ]
  },
  {
    "icon": "medal",
    "name": "VA Loans",
    "slug": "loan-va-loans",
    "text": "Exclusive benefits for veterans and active-duty service members — zero down payment, no PMI, and competitive rates.",
    "features": [
      "0% Down",
      "No PMI",
      "Veteran Exclusive"
    ]
  },
  {
    "icon": "estate",
    "name": "Jumbo Loans",
    "slug": "loan-jumbo-loans",
    "text": "Financing for high-value properties that exceed conventional loan limits. Bespoke solutions for luxury and high-end real estate.",
    "features": [
      "High-Value Homes",
      "Flexible Terms",
      "Custom Solutions"
    ]
  },
  {
    "icon": "cash",
    "name": "Cash-Out Refinance",
    "slug": "loan-cash-out-refinance",
    "text": "Tap into your home equity to fund renovations, consolidate debt, or reach your financial goals with a cash-out refinance.",
    "features": [
      "Home Equity",
      "Debt Consolidation",
      "Renovations"
    ]
  },
  {
    "icon": "reverse",
    "name": "Reverse Mortgage",
    "slug": "loan-reverse-mortgage",
    "text": "Homeowners 62 and older can convert home equity into tax-free cash — with no monthly mortgage payments while you live in your home. You must still pay property taxes, homeowners insurance and maintenance, and live in the home as your main residence, or the loan can become due.",
    "features": [
      "Age 62+",
      "No Monthly Payment",
      "Tap Equity"
    ]
  },
  {
    "icon": "chart",
    "name": "Investment Properties",
    "slug": "loan-investment-properties",
    "text": "Grow your portfolio with financing built for rentals and investment real estate, including DSCR and non-QM options for entrepreneurs.",
    "features": [
      "Rental Income",
      "DSCR Loans",
      "Portfolio Growth"
    ]
  },
  {
    "icon": "line",
    "name": "HELOC",
    "slug": "loan-heloc",
    "text": "A Home Equity Line of Credit gives you revolving access to your home equity. Borrow what you need, when you need it, and pay interest only on the amount you draw.",
    "features": [
      "Home Equity",
      "Revolving Credit",
      "Flexible Draws"
    ]
  }
];

export const WHY: { icon: IconName; title: string; text: string }[] = [
  {
    "icon": "clock",
    "title": "Fast Pre-Approvals",
    "text": "Get a pre-approval decision quickly so you can move with confidence in any market."
  },
  {
    "icon": "person",
    "title": "Dedicated Loan Officer",
    "text": "Work directly with Salem — one person who knows your file and is always available to answer your calls."
  },
  {
    "icon": "percent",
    "title": "Competitive Rates",
    "text": "Salem shops multiple lenders to find the most competitive rate and terms for your specific situation."
  },
  {
    "icon": "doc",
    "title": "Transparent Process",
    "text": "No hidden fees, no surprises. Every number is explained so you always know exactly where you stand."
  }
];

export const STEPS = [
  {
    "number": "01",
    "title": "Apply or Book a Call",
    "text": "Start your application online or schedule a free call with Salem to talk through your situation."
  },
  {
    "number": "02",
    "title": "Review Your Loan Options with Salem",
    "text": "Salem walks you through every loan option, rate, and term — no pressure, just clear information."
  },
  {
    "number": "03",
    "title": "Complete Your Application and Move Forward",
    "text": "Once you choose your loan, Salem handles the details and keeps you updated until you close."
  }
];

// Shown in the About section. The ones with an href are links to their own page.
export const SPECIALTIES: { name: string; href?: string }[] = [
  { "name": "Purchase Loans" },
  { "name": "Refinance" },
  { "name": "VA Loans" },
  { "name": "FHA Loans" },
  { "name": "Conventional" },
  { "name": "Jumbo" },
  { "name": "Non-QM" },
  { "name": "Reverse Mortgage" },
  { "name": "Fix & Flip", "href": "/loans/fix-and-flip" },
  { "name": "Investment Properties", "href": "/loans/investment-properties" }
];

// Loan specialty pages. Each one is shown at /loans/<slug>
export type LoanPageContent = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  features: string[];
  cards: { icon: IconName; title: string; text: string }[];
  prepare: { title: string; text: string; items: string[] };
};
export const LOAN_PAGES: LoanPageContent[] = [
  {
    "slug": "fix-and-flip",
    "name": "Fix & Flip",
    "title": "Fix & Flip Loans for Real Estate Investors",
    "description": "Short-term financing to buy and renovate an investment property. Work directly with Salem Aljawad, NMLS #1844772, to compare fix and flip loan options.",
    "intro": "Short-term financing to help you buy a property, renovate it, and then sell or refinance. Salem looks at your project, your budget, and your exit plan with you before you apply.",
    "features": [
      "Purchase & Renovation",
      "Short-Term Financing",
      "Sell or Refinance"
    ],
    "cards": [
      {
        "icon": "home",
        "title": "Buy the Property",
        "text": "Financing for the purchase of a property you plan to improve, matched to your deal and your timeline."
      },
      {
        "icon": "wrench",
        "title": "Fund the Renovation",
        "text": "Ask about options that can include renovation costs, so your repair budget is part of the plan from day one."
      },
      {
        "icon": "chart",
        "title": "Plan Your Exit",
        "text": "Sell after the work is done, or refinance and keep the property as a rental. Salem helps you think through both."
      }
    ],
    "prepare": {
      "title": "What to Have Ready",
      "text": "Requirements vary by lender, program, and property. These are common items to gather before your call:",
      "items": [
        "Purchase contract or property details",
        "Renovation budget and timeline",
        "Estimated value after repairs",
        "Your exit plan: sell or refinance",
        "Income or asset information"
      ]
    }
  },
  {
    "slug": "investment-properties",
    "name": "Investment Properties",
    "title": "Investment Property Loans",
    "description": "Financing for rentals and investment real estate, including DSCR and non-QM options. Work directly with Salem Aljawad, NMLS #1844772.",
    "intro": "Grow your portfolio with financing built for rentals and investment real estate, including DSCR and non-QM options for entrepreneurs.",
    "features": [
      "Rental Income",
      "DSCR Loans",
      "Portfolio Growth"
    ],
    "cards": [
      {
        "icon": "estate",
        "title": "Buy a Rental Property",
        "text": "Purchase financing for your first rental or the next property in your portfolio, compared across multiple lenders."
      },
      {
        "icon": "chart",
        "title": "Qualify with Cash Flow",
        "text": "DSCR options look at the income the property produces rather than personal W-2 income."
      },
      {
        "icon": "refi",
        "title": "Refinance What You Own",
        "text": "Review rate-and-term or cash-out options on a property you already own, and see whether the numbers make sense."
      }
    ],
    "prepare": {
      "title": "What to Have Ready",
      "text": "Requirements vary by lender, program, and property. These are common items to gather before your call:",
      "items": [
        "Property details or purchase contract",
        "Current leases or expected rent",
        "Tax returns or bank statements",
        "Your planned down payment and reserves",
        "A list of properties you already own"
      ]
    }
  }
];

export const REVIEWS = [
  {
    "name": "Noreen W.",
    "place": "Sacramento, CA",
    "loan": "Refinance",
    "highlight": "Salem saved me $400 a month.",
    "text": "Honest, responsive, and clear throughout the refinance process. I felt Salem was dedicated to my best interest — he's someone you can trust."
  },
  {
    "name": "Mark J.",
    "place": "Aliso Viejo, CA",
    "loan": "Refinance",
    "highlight": "The process was smooth and easy.",
    "text": "He was upfront about my options and got me approved and closed within just a few weeks — after another lender had already backed out."
  },
  {
    "name": "Patricia C.",
    "place": "Fontana, CA",
    "loan": "Refinance",
    "highlight": "He was with us every step of the way.",
    "text": "Salem does what he says he can do. The result was actually BETTER than he said, saving us $500 a month. Patient with every question, big or small."
  },
  {
    "name": "Bill M.",
    "place": "Whittier, CA",
    "loan": "Refinance",
    "highlight": "Now saving $500/month with one payment.",
    "text": "Salem suggested combining our mortgage, HELOC, and car loan into one. His professionalism and honesty throughout the process was impressive."
  },
  {
    "name": "Melinda A.",
    "place": "Whittier, CA",
    "loan": "Refinance",
    "highlight": "Intelligent, fast, and found the best rate.",
    "text": "The refinance was done with clarity and great timing. We secured a great new loan that will save us several hundred dollars a month."
  },
  {
    "name": "Cathy M.",
    "place": "Los Angeles, CA",
    "loan": "Purchase Loan",
    "highlight": "Quick, efficient, and always kept me informed.",
    "text": "Salem guided me through an issue that came up and kept things on track. I would highly recommend him for loan services."
  },
  {
    "name": "Chris B.",
    "place": "Lancaster, CA",
    "loan": "Refinance",
    "highlight": "Always available and very patient.",
    "text": "After refinancing with other lenders in the past, Salem made a great impression on us. He answered every question throughout the process."
  }
];

export const FAQS = [
  {
    "question": "What credit score do I need to buy a home?",
    "answer": "Many loan programs work with credit scores as low as 580 (FHA), and conventional financing often starts around 620. VA loans can work with even lower scores. Higher scores earn better rates, but imperfect credit does not automatically disqualify you. Salem reviews your full profile, not just one number."
  },
  {
    "question": "I am self-employed. Can I qualify?",
    "answer": "Yes, if you meet the program requirements. Self-employed borrowers can qualify with two years of tax returns (or bank statements for non-QM and DSCR programs). Investment-property entrepreneurs can also use rental income and DSCR options, which qualify based on property cash flow rather than personal W-2 income."
  },
  {
    "question": "How much down payment do I need?",
    "answer": "VA loans require zero down, FHA loans start at 3.5%, and conventional financing is available from 3% for qualified buyers. Many first-time programs also offer down payment assistance. Checking your rate has no credit impact, so it is free to see what you qualify for."
  },
  {
    "question": "How long does approval take?",
    "answer": "You can start your pre-approval online. Closing timelines average 30 to 45 days, and Salem keeps you informed at every milestone. Reviews consistently mention how quickly approvals and closings happened, in some cases within just a few weeks."
  },
  {
    "question": "I already have a mortgage. Can I refinance?",
    "answer": "Yes, if you qualify. Refinance options include rate-and-term, cash-out, and streamline programs. FHA and VA streamline refis often require no appraisal and little documentation. Salem will compare your current payment against a new one and tell you honestly whether it is worth it."
  },
  {
    "question": "Do you work with borrowers outside California?",
    "answer": "Yes. Lifetime Home Finance is licensed in all 50 States (Certain Loans), so you can apply from anywhere. Salem regularly helps borrowers across the country, with the same process and the same direct line to your loan officer."
  }
];
