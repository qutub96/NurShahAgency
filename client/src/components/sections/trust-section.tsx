import FadeIn from "@/components/ui/fade-in";

export default function TrustSection() {
  const trustPoints = [
    {
      icon: "fas fa-handshake",
      title: "Trusted Network",
      description: "Established relationships with verified suppliers and buyers worldwide"
    },
    {
      icon: "fas fa-globe-americas",
      title: "Global Reach",
      description: "Operations spanning Turkey, Pakistan, China, Europe, and the United States"
    },
    {
      icon: "fas fa-shield-alt",
      title: "Smooth Deals",
      description: "Risk-reduced transactions with transparent pricing and reliable execution"
    }
  ];

  return (
    <section className="golden-ratio-section bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {trustPoints.map((point, index) => (
            <FadeIn key={point.title} delay={index * 200}>
              <div className="text-center p-6" data-testid={`trust-${point.title.toLowerCase().replace(' ', '-')}`}>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${point.icon} text-primary-foreground text-2xl`}></i>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">{point.title}</h3>
                <p className="text-muted-foreground">{point.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
