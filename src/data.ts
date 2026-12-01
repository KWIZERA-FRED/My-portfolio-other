export const profile = {
  logo: "KIF",
  firstName: "KWIZERA",
  lastName: "IYERA FRED",
  tagline:
    "I'M A SOFTWARE ENGINEER FOCUSED ON BUILDING SECURE, SCALABLE BACKEND SYSTEMS AND RELIABLE DIGITAL PRODUCTS.",
  badge: "BASED IN KIGALI · SOFTWARE ENGINEER · ",
  photo: import.meta.env.BASE_URL + "Profile-picture.jpeg",
  email: "your.email@example.com", // <-- change
  phone: "+250 7XX XXX XXX", // <-- change
  socials: {
    GH: "https://github.com/KWIZERA-FRED",
    IN: "https://www.linkedin.com/in/kwizera-iyera-263494418",
    EM: "mailto:your.email@example.com", // <-- change
  } as Record<string, string>,
};

export const about = [
  {
    no: "01",
    title: "WHO I AM",
    text: "I'M A THIRD-YEAR SOFTWARE ENGINEERING STUDENT AT UNILAK, PASSIONATE ABOUT TURNING REAL PROBLEMS INTO WORKING SOFTWARE.",
  },
  {
    no: "02",
    title: "MY JOURNEY",
    text: "I BUILD FULL-STACK APPLICATIONS WITH A STRONG FOCUS ON BACKEND, DATABASES AND INFRASTRUCTURE, AND I WORK AS AN INTERNSHIP TRAINER AND DEVELOPER AT SECUREAI LABS.",
  },
  {
    no: "03",
    title: "MY APPROACH",
    text: "I BELIEVE GOOD SOFTWARE IS SECURE, CLEAN AND EASY TO MAINTAIN. I START FROM THE CLIENT'S PROBLEM, NOT THE TECHNOLOGY.",
  },
];

// Edit years/text to match your real timeline
export const journey = [
  {
    year: "2024",
    title: "THE BEGINNING",
    text: "STARTED SOFTWARE ENGINEERING AT UNILAK AND LEARNED THE FUNDAMENTALS OF PROGRAMMING.",
    variant: "dark",
  },
  {
    year: "2025",
    title: "BUILDING PROJECTS",
    text: "BUILT FULL-STACK PROJECTS WITH FLASK, REACT, PHP AND MYSQL.",
    variant: "light",
  },
  {
    year: "2026",
    title: "SECUREAI LABS",
    text: "JOINED SECUREAI LABS AS AN INTERNSHIP TRAINER AND SOFTWARE DEVELOPER.",
    variant: "dark",
  },
  {
    year: "2027",
    title: "GRADUATION",
    text: "GRADUATING AND READY FOR BIGGER, REAL-WORLD ENGINEERING CHALLENGES.",
    variant: "dark",
  },
];

export const projects = [
  {
    name: "Golden Men's Fashion",
    stack: "Flask · React · MySQL",
    text: "Full-stack e-commerce platform with product catalogue, cart and admin management.",
    link: "https://github.com/KWIZERA-FRED",
  },
  {
    name: "Claim Processing System",
    stack: "ASP.NET Core · EF Core",
    text: "Academic staff engagement claim portal with role-based access and security hardening.",
    link: "https://github.com/KWIZERA-FRED",
  },
  {
    name: "Course Schedule Awareness System",
    stack: "Final Year Project",
    text: "Scheduling system for admins, HODs and lecturers to manage classes and awareness.",
    link: "https://github.com/KWIZERA-FRED",
  },
  {
    name: "Online Event Manager",
    stack: "PHP · MySQL",
    text: "Event management web app for creating, publishing and booking events.",
    link: "https://github.com/KWIZERA-FRED",
  },
];

export const services = [
  "BACKEND DEVELOPMENT",
  "FULL-STACK WEB APPS",
  "REST API DESIGN",
  "DATABASE DESIGN",
  "SECURITY HARDENING",
];