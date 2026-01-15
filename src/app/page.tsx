import BlogSection from "./component/blogs";
import DigitalExperience from "./component/DigitalExperience";
import Hero from "./component/Hero";
import ServicesSection from "./component/servies";
import TestimonialSection from "./component/TestimonialSection";

export default function Home() {
  return (
    <div className="">
      <Hero />
      <ServicesSection />
      <BlogSection />
      {/* <DigitalExperience /> */}
      <TestimonialSection />
    </div>
  );
}
