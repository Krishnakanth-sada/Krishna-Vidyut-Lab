// ============================================================
//  EDIT THIS FILE FIRST
//  Change the details below and they update on every page.
// ============================================================

export const site = {
  labName: "Vidyut Electrochemistry Group", // full name of your lab
  shortName: "VEG", // small badge shown next to the name in the header
  tagline: "From tejas to vidyut: storing energy, delivering electricity.",
  department: "Materials Science Centre",
  institute: "IIT Kharagpur",
  piName: "Dr. Krishnakanth Sada",
  email: "krish@matsc.iitkgp.ac.in",
  phone: "+91 94949 24290",
  address: "Room 226, Materials Science Centre, Indian Institute of Technology Kharagpur, Kharagpur, PIN 721302",
};

// Adds the "/Krishna-Vidyut-Lab" part to links and photo paths, so they work on GitHub Pages.
// Usage in pages: link("/research")  or  link("/gallery/photo1.jpg")
export function link(path = "/") {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path; // outside links stay as they are
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : "/" + path;
  return clean === "/" ? base + "/" : base + clean;
}

// The menu at the top of every page. Change the order here if you like.
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Research", href: "/research" },
  { label: "Team", href: "/team" },
  { label: "Publications", href: "/publications" },
  { label: "Teaching", href: "/teaching" },
  { label: "News", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "PI", href: "/pi" },
  { label: "Contact", href: "/contact" },
];
