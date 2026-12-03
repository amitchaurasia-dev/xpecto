import SectionHeader from "../common/SectionHeader";
import ServiceCard from "./ServiceCard";

const Services = ({ services }) => {
  return (
    <section id="services" className="py-5 bg-light">
      <div className="container py-4">
        <SectionHeader
          eyebrow="Our Capabilities"
          title="Built for Performance & Scale"
          subtitle="Clean, reusable building blocks designed to deliver seamless digital experiences."
        />
        <div className="row g-4">
          {services.map((item) => (
            <ServiceCard
              key={item.id}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
