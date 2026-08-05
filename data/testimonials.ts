export type Testimonial = {
  label: string;
  area: string;
  rating: number;
  quote: string;
  image: string;
  /**
   * Set to true once the business has approved the testimonial for publishing.
   * Unapproved entries are hidden from the site automatically.
   */
  approved: boolean;
};

export const testimonials: Testimonial[] = [
  {
    label: "Approved testimonial pending",
    area: "Dubai Marina",
    rating: 5,
    quote:
      "Replace this placeholder with an approved client testimonial before publishing. No public review source was available in the audited pages.",
    image: "/images/service-makeup-glam.jpg",
    approved: false,
  },
];
