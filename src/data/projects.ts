export type ProjectSection = {
  heading: string;
  paragraphs: string[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  cover: string;
  href?: string;
  role?: string;
  year?: string;
  paragraphs?: string[];
  sections?: ProjectSection[];
  images?: string[];
};

export const projects: Project[] = [
  {
    slug: "heydoodle-tales",
    title: "HeyDoodle Tales",
    category: "Packaging, Product Design",
    cover: "/projects/heydoodle-tales.png",
    href: "/work/heydoodle-tales",
    role: "Product & Packaging Design",
    year: "2025",
    paragraphs: [
      "HeyDoodle Tales is a reusable foldable silicone colouring book designed to encourage creativity through endless play.",
      "For this project, I designed a premium packaging system that could be easily adapted across future book series while maintaining a consistent brand identity. Inspired by the look and feel of a hardcover book, the final design features a magnetic enclosure that elevates the unboxing experience and makes it ideal for gifting.",
      "All the illustrations are computer-drawn by me :)",
    ],
    images: [
      "https://framerusercontent.com/images/CbFkVsf4hQ3OPCBwQfuhdr5KyJU.png",
      "https://framerusercontent.com/images/3PEZdUtbGf5DbblKcBGMz60Q.jpg",
      "https://framerusercontent.com/images/SkL4aFVXIXGigiIc4GavKke84I.jpg",
      "https://framerusercontent.com/images/dwbRUNGdQSo6Bq666vnJoEn0nJc.png",
      "https://framerusercontent.com/images/rHjIO10dTB0rjTgN3M1VQu3r6vQ.jpg",
      "https://framerusercontent.com/images/ngKpHHKcmHRak7iVSjRvF8OqjMc.jpg",
    ],
  },
  {
    slug: "heydoodle",
    title: "HeyDoodle Tradeshow",
    category: "Branding, Digital, & Prints",
    cover: "/projects/heydoodle-tradeshow.jpg",
    href: "/work/heydoodle",
    role: "Brand & Print Design",
    year: "2025",
    paragraphs: [
      "HeyDoodle is a growing children's brand that creates reusable silicone activity mats designed to inspire creativity through play.",
      "As the sole designer at HeyDoodle, I work across every touchpoint of the brand—from product and packaging design to illustrations, marketing campaigns, retail assets, and trade show collateral. This role has given me the opportunity to help shape and evolve the brand as it continues to grow.",
      "This project showcases a selection of the marketing collateral I art directed and designed to support the brand across digital, retail, and wholesale channels.",
    ],
    sections: [
      {
        heading: "Uniform & Print Collaterals",
        paragraphs: [
          "Tradeshows are one of the key ways we connect directly with our customers, making it essential that our brand shows up at its core in every touchpoint. HeyDoodle regularly presented their product in various design market and B2B exhibitions.",
          "For this project, I designed the print collateral that brings a playful sense of fun and personality to HeyDoodle's tradeshow presence.",
        ],
      },
      {
        heading: "Tradeshow Booth System",
        paragraphs: [
          "As the brand grows into international markets, HeyDoodle has the opportunity to showcase its products at various exhibitions and trade shows internationally. We've designed a reusable booth system that allows the booth to be set up and packed down easily. The booth plinths are designed to be modular, as trade shows all have different requirements in terms of wall and room sizing.",
        ],
      },
      {
        heading: "Catalog & Brochure",
        paragraphs: [
          "To support HeyDoodle's growth, we regularly engage with prospective clients and distributors to introduce our products and explore partnership opportunities. I designed a range of editable brochures for sales pitches, collaboration proposals, and product pricing catalogs. Each brochure was created with flexibility in mind, allowing the team to quickly update content and respond to new opportunities without requiring extensive design work.",
        ],
      },
      {
        heading: "Social Media & Paid Ads Templates",
        paragraphs: [
          "I collaborated with our Social Media and Marketing Manager to define HeyDoodle's key content pillars. Based on these insights, I designed a suite of editable templates in Figma and Canva for social media and paid advertising. These templates streamlined the campaign creation process, enabling the marketing team to launch content more efficiently while reducing their reliance on design support.",
        ],
      },
    ],
    images: [
      "https://framerusercontent.com/images/zTcUqyUPG70TejP9Di7XquYw14o.jpg",
      "https://framerusercontent.com/images/Ih64HqIIt2OaQ7lDWHKT5cckKM.jpg",
      "https://framerusercontent.com/images/BtxsGITbt1O6mJuPl9nYt4YLUE.jpg",
      "https://framerusercontent.com/images/l5Isae2FuyQRkHT5q4ITOm4iX4.jpg",
      "https://framerusercontent.com/images/3LIXjGZed3P3U6ZUFRXh0GhW2Ag.jpg",
      "https://framerusercontent.com/images/CMHKPNpNFvXeRRZoujNBPWUqSU.jpg",
      "https://framerusercontent.com/images/ZuS54L5lN6yhHjDNIFZicf9F2YY.jpg",
      "https://framerusercontent.com/images/AvCzgefNZ7owgq9Af9V45ZrTs.jpg",
      "https://framerusercontent.com/images/dxuaSCcg6qpR8CeWlijgBKM8ISA.jpg",
      "https://framerusercontent.com/images/JjNFHzaOg2jpwI3f7HSLTaZcLA.jpg",
      "https://framerusercontent.com/images/ZVeL6IgghChl65V5IgKj7I6nJ8M.jpg",
      "https://framerusercontent.com/images/cqX1XnyXnwA0jqUrS1GKFORjRY.jpg",
      "https://framerusercontent.com/images/5pB9zguZ2T5fzxF8C4sAS3jqn44.jpg",
      "https://framerusercontent.com/images/YWX4QpRBd2rMNKx1XyTl5pYTRQ.gif",
      "https://framerusercontent.com/images/JU5XRk4OGX0UY295ZQ8yJGxGf1k.jpg",
      "https://framerusercontent.com/images/RDVWfALMcAI8LDToMTXuhEnghzc.gif",
      "https://framerusercontent.com/images/GKoG2Qtv3jg9UPPyMtUlrwlOzpM.jpg",
    ],
  },
  {
    slug: "reshot",
    title: "Reshot",
    category: "UI/UX Design",
    cover: "/projects/reshot.jpeg",
    href: "/work/reshot",
    role: "UI/UX Design",
    year: "2022",
    paragraphs: [
      "Reshot is a free icons, photos, and illustration provider, made by the team at Envato. Upon completion, Envato will have a high traffic “free stock” site to send potential subscribers to their site.",
    ],
    sections: [
      {
        heading: "Background",
        paragraphs: [
          "Envato Elements is a digital subscription service offering unlimited download of digital assets. Despite its expansive range and diversity of assets, Envato Elements faces a challenge in attracting potential customers due to financial barriers associated with subscription costs.",
          "To grow its number of subscribers, the team has identified an opportunity to tap into free stock assets needs. By offering a vast collection of premium assets with no cost, Envato Elements aims to attract broader audience, increase brand visibility, and drive traffic to its main platform.",
        ],
      },
      {
        heading: "Business Goal",
        paragraphs: [
          "Expand Envato Elements' visibility by leveraging organic traffic and new referral channels to attract potential customers.",
          "Facilitate seamless integration between Reshot and Envato Elements, providing customers with the option to subscribe when they are ready to make a decision.",
        ],
      },
      {
        heading: "Understanding User Needs",
        paragraphs: [
          "We run an interview with free stock users in various profession (designers, engineers, and marketers) to validate our idea and understand their behaviour when it comes to using free stock assets.",
          "We found out that using free assets is an integral part of creator’s workflow for concepting and ideating stages. Free stock assets are often used to visualise how the final project is going to look like",
          "Creators typically use paid assets when nearing project completion and preparing handover to client. They’re reluctant to spend money when they’re uncertain about the final usage of the assets.",
        ],
      },
      {
        heading: "Solution",
        paragraphs: [
          "I collaborate closely with Reshot's brand designer to brainstorm the visual styling and continuously gather feedback from Envato's design team throughout the solution development process.",
          "Additionally, we rely on user insights to guide our design decisions, particularly focusing on optimizing the ease of finding similar assets and ensuring a seamless download experience.",
        ],
      },
      {
        heading: "My Role in this project",
        paragraphs: [
          "Desktop and mobile responsive designs",
          "UI library creation and documentation to ensure smooth delivery to engineers",
          "Conduct user testing and usability testing",
          "Collaborating with brand designer, product manager, marketing, and engineering",
        ],
      },
    ],
    images: [
      "https://framerusercontent.com/images/r0KjNzIGSJle5qAiwkuEopVgY.jpg",
      "https://framerusercontent.com/images/UTAQ2cGdtLBit66lOUHZyv4WKS0.jpg",
      "https://framerusercontent.com/images/EJkil4r5x6Y4L92OJmXD6BS6BA.jpg",
      "https://framerusercontent.com/images/733nksBT9wtenBtG56yUJRfU.jpeg",
      "https://framerusercontent.com/images/a1O92L8NXXod8y6Tfr0bBDKYkk.jpg",
      "https://framerusercontent.com/images/I4mMaSjKBtMxqA28hqQfo7JMfKE.jpg",
      "https://framerusercontent.com/images/PYok5qQWzUCfeYV3mcfYgH11c.jpg",
      "https://framerusercontent.com/images/1yduY6rEhQM8TcBAodFWiN0lo.jpg",
    ],
  },
  {
    slug: "go-toll",
    title: "GoToll",
    category: "UI/UX Design",
    cover: "/projects/gotoll.jpg",
    href: "/work/go-toll",
    role: "UI Design",
    year: "2018",
    paragraphs: [
      "Originally launched in Australia as LinktGO, this mobile app uses your phone's GPS to track toll road trips in real time. When you travel on an eligible toll road, the app automatically detects your location and vehicle registration to record your journey.",
      "I was tasked with adapting the app for the US market under the new name GoToll, redesigning key features to align with US road regulations and user expectations while maintaining a familiar and intuitive user experience.",
      "I created a suite of playful illustrations and animations that enhance its visual identity and guide users through the onboarding experience, making it easy to understand how the app works.",
    ],
    images: [
      "https://framerusercontent.com/images/luLdVhodzjAfFJAOPn3RTk5qSU.jpg",
      "https://framerusercontent.com/images/tkQLj0bbAzHFazkXUiReru30To.jpg",
      "https://framerusercontent.com/images/AvXs0vRPn3fwVLK9XodKn8t9gnQ.jpg",
    ],
  },
  {
    slug: "illustrations",
    title: "Assorted Illustrations",
    category: "Just for fun!",
    cover: "/projects/illustrations.png",
  },
  {
    slug: "mecca",
    title: "MECCA Beauty App",
    category: "UI/UX Design",
    cover: "/projects/mecca.jpg",
    href: "/work/mecca",
    role: "UI Design",
    year: "2018",
    paragraphs: [
      "Reimagined Mecca shopping experience – We designed an app that provides customers with a seamless journey the moment they enter the store and taking their beauty product home.",
    ],
    images: [
      "https://framerusercontent.com/images/9QYije6xaoC0YKYaZ0rA9GS0hk.jpg",
      "https://framerusercontent.com/images/nl19IZih4LKcgO3eCLj62KxYeI.jpg",
      "https://framerusercontent.com/images/TubHzziJ6hSa3EI7ga7fzkmVgg.jpg",
    ],
  },
  {
    slug: "envato-about",
    title: "Envato.com",
    category: "UI/UX Design, Illustrations",
    cover: "/projects/envato.jpeg",
    href: "/work/envato-about",
    role: "UI/UX Design",
    year: "2021",
    paragraphs: [
      "I was briefed to redesign Envato.com's About Page to showcase the company’s commitment to its community.",
      "Faced with the absence of established brand guidelines, we have decided to keep the visual language minimalistic to avoid making assertive statements about the company's identity. I introduced subtle hand-drawn illustrations to the company’s creative and people focussed values.",
    ],
    sections: [
      {
        heading: "Elevating the content prior complete brand overhaul",
        paragraphs: [
          "The team wanted something minimal as we know that the company is going through complete brand overhaul. We introduced subtle hand-drawn illustrations and elements to uplift our interfaces.",
        ],
      },
      {
        heading: "Ensuring scalability",
        paragraphs: [
          "We created a comprehensive UI library to ensure content could be easily updated without having to create new components.",
        ],
      },
      {
        heading: "Elevate content using interactive infographics and animation",
        paragraphs: [
          "Introducing micro-interaction to engage visitors to read through our content.",
        ],
      },
      {
        heading: "Illustration styles",
        paragraphs: [
          "When creating the styles for the illustrations, we consider scalability since there may be a need for additional illustrations in the future.",
          "It's also crucial for the styles to avoid appearing overly generic. I believe incorporating hand-drawn lines would be an excellent way to stand out and they're easy to replicate too!",
        ],
      },
      {
        heading: "My Role",
        paragraphs: [
          "Desktop and mobile responsive designs",
          "Visual design and illustration",
          "Design system to capture components in all breakpoints",
          "Run ideation and prioritisation workshop with stakeholders and project team",
          "Collaborating with UX designer",
        ],
      },
    ],
    images: [
      "https://framerusercontent.com/images/Bpsza4A6OUzNwx8IMT9OvFido6w.jpg",
      "https://framerusercontent.com/images/JgQZRCA8FG0p16BwRat2aQCmU.jpg",
      "https://framerusercontent.com/images/bYIKylhWgLOf3AXcN7YfSNAic.jpg",
      "https://framerusercontent.com/images/dI4AuBHvJPRbZMBU57OAvuH1QXk.jpg",
      "https://framerusercontent.com/images/cmtQOTMNDM2C2h0HgIdsnCJc.jpg",
      "https://framerusercontent.com/images/S576T6EexohnL4XPKOuWdqvM.jpg",
      "https://framerusercontent.com/images/D4P9VPl78S8JIZyVmHqLUzgvUGY.jpg",
      "https://framerusercontent.com/images/YF4C6T5CESHDObfArxp72FeoU.jpg",
      "https://framerusercontent.com/images/wTCWFRWFs1fNx0UckmMIaXPqEgE.jpg",
      "https://framerusercontent.com/images/UrgVcmpVn1RbczWd8Z78uCOY3SM.jpg",
    ],
  },
  {
    slug: "heydoodle-products",
    title: "HeyDoodle Product Developments",
    category: "Packaging, Digital Campaigns",
    cover: "/projects/heydoodle-products.png",
    href: "/work/heydoodle-products",
    role: "Product & Packaging Design",
    year: "2025",
    paragraphs: [
      "HeyDoodle is a growing children's brand that creates reusable silicone activity mats designed to inspire creativity through play.",
      "During my time at HeyDoodle, I collaborated closely with the founder to bring new products to life, from initial concepts and illustrations to packaging design. Each product was carefully designed to deliver a fun and engaging experience for children while meeting manufacturing requirements and production constraints.",
    ],
    sections: [
      {
        heading: "Product Campaigns",
        paragraphs: [
          "I collaborated with our Social Media and Marketing Manager to define the marketing plan for product launches. This will then guide me to come up with the design direction for email, website landing pages, and socials.",
        ],
      },
      {
        heading: "Social Media Posts",
        paragraphs: [
          "To support the product launch, we created a series of social media posts featuring simple animations to highlight key product features. Motion was incorporated strategically, as video content typically performs better across social media platforms and helps increase engagement.",
        ],
      },
    ],
    images: [
      "https://framerusercontent.com/images/Nadd8e4ZVbHqsxFjNRnekv5mDqY.png",
      "https://framerusercontent.com/images/b0FfGvcVf827QhtqYTYtgmk4c.png",
      "https://framerusercontent.com/images/jDeQcMGrDCq9E8gHINaZElAYg4M.png",
      "https://framerusercontent.com/images/LMsI6gUCBPRtENUSEm2VeIZOQEA.jpg",
      "https://framerusercontent.com/images/XtNSQAXHfN8kHWefk4S8j9ihg.jpg",
      "https://framerusercontent.com/images/z98L9TW4KT95aFoNUr8eypTsg.png",
      "https://framerusercontent.com/images/ZVeL6IgghChl65V5IgKj7I6nJ8M.jpg",
      "https://framerusercontent.com/images/wrD90IaNoJwG9yURtcAY23GY5A.jpg",
      "https://framerusercontent.com/images/YQM5BkM9r2DzkBFAZEowJgxwibE.jpg",
      "https://framerusercontent.com/images/kkdLXhjumamj1CKzu5lkgia82Zs.jpg",
      "https://framerusercontent.com/images/YWX4QpRBd2rMNKx1XyTl5pYTRQ.gif",
      "https://framerusercontent.com/images/JU5XRk4OGX0UY295ZQ8yJGxGf1k.jpg",
      "https://framerusercontent.com/images/RDVWfALMcAI8LDToMTXuhEnghzc.gif",
    ],
  },
  {
    slug: "lettering",
    title: "Assorted Lettering",
    category: "Personal Project",
    cover: "/projects/lettering.png",
  },
  {
    slug: "sustainability-at-envato",
    title: "Envato sustainability page",
    category: "Digital Campaigns",
    cover: "/projects/sustainability.jpg",
    href: "/work/sustainability-at-envato",
    role: "Digital Campaign",
    year: "May 2023",
    paragraphs: [
      "Collage-based illustrations that I created recently for Envato’s sustainability page. The concept was to repurpose old scraps, junk, and materials to form brand-new objects.",
      "I also tried to use imperfect hand-drawn elements collages as it sets them apart from clean and precise digital graphics.",
    ],
    images: [
      "https://framerusercontent.com/images/pf3UP4t7av2W1pg3kRyFrb95ydk.jpg",
      "https://framerusercontent.com/images/FCcxHheen3E75bBQ0SVsV6CEE.jpg",
      "https://framerusercontent.com/images/anOfMllnk8v6e6pkvwL7mUZHA.jpg",
      "https://framerusercontent.com/images/oZv3Fr4HfvkUVSveDuaBWMs.jpg",
    ],
  },
  {
    slug: "nintendo",
    title: "Nintendo Landing Pages",
    category: "Digital Campaigns",
    cover: "/projects/nintendo.jpg",
    href: "/work/nintendo",
    role: "Digital Campaigns",
    year: "April 2019",
    paragraphs: [
      "Various landing pages that I created for Nintendo during my time working with Bliss Media. These landing pages played an important role in enhancing the new products and releases’ visibility and appeal.",
    ],
    images: [
      "https://framerusercontent.com/images/OhZiW7Y2XiChtgaiI0WEOFpHBU.jpg",
      "https://framerusercontent.com/images/u8iCaUcuSRL1QJ8hBiqZzJ9v9kk.jpg",
      "https://framerusercontent.com/images/VjuFWUbVxK5VBhCkvWS2YmoLDMU.jpg",
      "https://framerusercontent.com/images/irZf2BZ1IpSskMw8Nbv7b6qKEI.jpg",
    ],
  },
  {
    slug: "manggis",
    title: "Manggis & Friends",
    category: "Merch Design",
    cover: "/projects/manggis.png",
  },
];

export const experiences = [
  {
    company: "HeyDoodle",
    dates: "May 2024 - Present",
    description:
      "Designer – working across every touchpoint of the brand, from digital to print.",
  },
  {
    company: "Freelance Designer",
    dates: "September 2023 - Present",
    description:
      "Worked on various digital design projects for startups, small businesses, and design agencies.",
  },
  {
    company: "Envato",
    dates: "April 2019 - September 2023",
    description:
      "Product Designer – transitioning into product design, owning process from discovery to delivery.",
  },
  {
    company: "Outware Mobile",
    dates: "April 2017",
    description:
      "UI Designer – Designing & creating user interfaces for Android and iOS devices for various clients",
  },
  {
    company: "Bliss Media",
    dates: "February 2016",
    description:
      "UI/UX Designer – Conceptualise, create, and design user experience for websites under a fast-paced digital agency environment.",
  },
];

export const socials = [
  { label: "Instagram", href: "https://instagram.com/snoozyreni" },
  { label: "Dribbble", href: "https://dribbble.com/aurenia" },
  { label: "Linkedin", href: "https://www.linkedin.com/in/aurenia/" },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug && p.href);
}
