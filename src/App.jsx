import React from "react";
import MemberProfilePage from "./components/MemberProfilePage.jsx";

// Sample data — swap for a real API/CMS response with the same shape.
const member = {
  category: "Real Estate & Infrastructure",
  name: "Meridian Estates",
  personName: "Arjun Mehta",
  role: "Founder & CEO",
  description:
    "Meridian Estates is a real estate & infrastructure leader with a long-standing track record of delivering distinguished outcomes for partners and clients across the region.",
  quote: "Building excellence since 2005",
  services: [
    "Residential Development",
    "Commercial Leasing",
    "Property Advisory",
    "Project Management",
  ],
  tags: ["real estate", "luxury homes", "commercial", "infrastructure"],
  image: {
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    alt: "Glass skyscrapers viewed from street level",
    caption: "Meridian Tower — Mumbai",
  },
  contact: {
    location: "Mumbai, India",
    phone: "+91 98765 43210",
    email: "hello@meridian.estates.com",
    website: "www.meridian.estates.com",
    instagram: "@meridianestates",
    linkedin: "linkedin.com/company/meridian-estates",
  },
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
      alt: "Glass skyscrapers viewed from street level",
      caption: "Meridian Tower — Mumbai",
    },
    {
      src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
      alt: "Modern residential complex with landscaped courtyard",
      caption: "Meridian Gardens — Phase II",
    },
    {
      src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop",
      alt: "Interior of a bright commercial lobby",
      caption: "Meridian Exchange — Lobby",
    },
    {
      src: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1200&auto=format&fit=crop",
      alt: "Aerial view of a business district at dusk",
      caption: "Bandra-Kurla Complex — Site Overview",
    },
    {
      src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
      alt: "Architectural detail of a modern office facade",
      caption: "Meridian Exchange — Facade Detail",
    },
  ],
};

export default function App() {
  return <MemberProfilePage member={member} />;
}
