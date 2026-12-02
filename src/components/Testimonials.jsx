import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Section, SectionHeader } from "./ui";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    highlight:
      "Henrik and Scalar supported a recent digital campaign for our firm, targeting a specific segment of professional services firms. We found him to be tech-savvy, proactive, flexible, and communicative. He truly cares about client success, and his service provides good results-based value for money.",
    author: "Tony Cord",
    role: "Head of Corporate Development, Count",
  },
  {
    highlight:
      "Henrik approached me in a pleasant and professional way, which immediately resonated with me as a marketing-minded entrepreneur. The results speak for themselves, and working together was genuinely enjoyable.",
    author: "Nicolas Borer",
    role: "Managing Partner, Kontaktkompass",
  },
  {
    highlight:
      "Henrik knows how to build scalable automations — especially when it comes to the interplay between outbound tools and CRM systems.",
    author: "Patrick Perner",
    role: "Co-Founder, Founder Sales",
  },
];

const TestimonialCard = ({ highlight, author, role }) => (
  <div className="p-6 md:p-8 flex flex-col h-full">
    <p className="type-lead text-body">&ldquo;{highlight}&rdquo;</p>

    <div className="mt-auto pt-6">
      <p className="type-small font-medium text-heading">{author}</p>
      {role && <p className="type-small text-muted">{role}</p>}
    </div>
  </div>
);

// The header can be passed in, so the German page can use German copy.
// The quotes themselves stay as the clients wrote them
const Testimonials = ({
  eyebrow = "Testimonials",
  title = "Our clients get results and",
  accent = "enjoy the process",
}) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".test-header", {
        y: 30,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
      gsap.from(".test-grid", {
        y: 30,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <Section id="testimonials" ref={sectionRef}>
      <SectionHeader
        className="test-header"
        eyebrow={eyebrow}
        title={title}
        accent={accent}
      />

      <div className="frame-body">
        <div className="test-grid box-grid">
          {testimonials.map((t) => (
            <TestimonialCard key={t.author} {...t} />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Testimonials;
