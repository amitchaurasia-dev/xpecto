import heroBannerImg from "../assets/images/hero-banner.png";
import aboutTeamImg from "../assets/images/about-team.png";
import project1Img from "../assets/images/project-1.png";
import project2Img from "../assets/images/project-2.png";
import project3Img from "../assets/images/project-3.png";

export const navLinks = [
  { id: "home", label: "Home", href: "#home" },
  { id: "services", label: "Services", href: "#services" },
  { id: "about", label: "About", href: "#about" },
  { id: "portfolio", label: "Work", href: "#portfolio" },
];

export const heroContent = {
  badge: "Modern Web Engineering",
  title: "Crafting Fast, Scalable & User-Centric Digital Products",
  description:
    "We design and develop responsive web applications using modern frontend architectures that drive real business results.",
  primaryCta: { label: "Start a Project", href: "#contact" },
  secondaryCta: { label: "View Our Work", href: "#portfolio" },
  image: heroBannerImg,
  imageAlt: "Digital Product Dashboard Preview",
};

export const servicesList = [
  {
    id: 1,
    icon: "bi-code-slash",
    title: "Frontend Architecture",
    description:
      "Modular, component-driven React applications built for speed, maintainability, and scale.",
  },
  {
    id: 2,
    icon: "bi-phone",
    title: "Responsive UI Design",
    description:
      "Mobile-first layouts powered by Bootstrap 5 grid systems that look sharp on every screen size.",
  },
  {
    id: 3,
    icon: "bi-lightning-charge",
    title: "Performance Optimization",
    description:
      "Clean asset loading, optimized rendering, and SEO-friendly structure for top Core Web Vitals.",
  },
];

export const aboutContent = {
  eyebrow: "WHO WE ARE",
  title: "Engineering Clean Solutions With Attention to Detail",
  description:
    "Every component is structured for reusability, accessibility, and seamless user interaction—bridging the gap between clean design and solid engineering.",
  image: aboutTeamImg,
  imageAlt: "Team Collaboration",
  stats: [
    { value: "99%", label: "Performance Score" },
    { value: "100%", label: "Responsive Grid" },
    { value: "24/7", label: "Code Maintainability" },
  ],
};

export const portfolioList = [
  {
    id: 1,
    title: "Analytics SaaS Platform",
    category: "React & Bootstrap",
    description:
      "Real-time data visualization dashboard with modular widget components.",
    image: project1Img,
  },
  {
    id: 2,
    title: "E-Commerce Storefront",
    category: "Frontend UI/UX",
    description:
      "High-conversion product catalog with dynamic filtering and cart state.",
    image: project2Img,
  },
  {
    id: 3,
    title: "Corporate Portal",
    category: "Web Application",
    description:
      "Enterprise landing experience with interactive lead capture workflows.",
    image: project3Img,
  },
];
