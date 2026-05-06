export type Review = {
  id: string;
  name: string;
  designation: string;
  company: string;
  quote: string;
  rating: number;
};

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Rajesh Kumar",
    designation: "Procurement Head",
    company: "Larsen Constructions Pvt Ltd",
    quote: "CableSale has transformed our supply chain. Their inventory depth for HT/LT cables is unmatched, and delivery to our pan-India sites is always on schedule. 100% genuine products.",
    rating: 5,
  },
  {
    id: "r2",
    name: "Amit Desai",
    designation: "MEP Consultant",
    company: "Apex MEP Consultants",
    quote: "As consultants, we strictly recommend ISI certified products. CableSale provides exact technical datasheets and test certificates with every batch. Highly reliable partner.",
    rating: 5,
  },
  {
    id: "r3",
    name: "Sanjay Singhania",
    designation: "Managing Director",
    company: "Shree Balaji Builders",
    quote: "The pricing transparency and bulk discounts we get here for our residential projects are excellent. Their house wires (FR/FRLS) are top-tier.",
    rating: 5,
  },
  {
    id: "r4",
    name: "Vikram Sharma",
    designation: "Plant Engineer",
    company: "TechFab Auto Components",
    quote: "We source all our control and instrumentation cables from CableSale. The quality of shielding and flexibility of the multi-strand copper is exactly as per IS standards.",
    rating: 5,
  },
  {
    id: "r5",
    name: "Neha Gupta",
    designation: "Project Manager",
    company: "SolarTech EPC",
    quote: "Sourcing UV-resistant solar DC cables used to be a hassle until we partnered with CableSale. Their 4sqmm and 6sqmm tinned copper stock is always ready to dispatch.",
    rating: 5,
  },
  {
    id: "r6",
    name: "Anil Verma",
    designation: "Electrical Contractor",
    company: "Verma Electricals",
    quote: "Quick quotes, instant availability, and flawless billing. CableSale's team understands the urgency of site requirements. They are our go-to supplier for all commercial wiring.",
    rating: 5,
  },
];
