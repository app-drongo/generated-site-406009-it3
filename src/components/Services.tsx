// Template-enhanced component
// Generated: 2025-08-20T02:53:08.750Z
// Section: services
// Category: services
// Template ID: services-c002

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowRight,
  CheckCircle2,
  Star,
  Code2,
  Palette,
  Globe,
  Shield,
  Rocket,
  Users,
  BarChart3,
  Cpu
} from "lucide-react"

export default function ServicesListDescriptions() {
  const services = [
    {
      id: "sap-integration",
      title: "SAP Integration Services",
      description: "Seamless integration of your SAP systems with other business applications",
      longDescription: "Our SAP integration services help you connect your SAP systems with other critical business applications, enabling data flow, process automation, and real-time insights. We leverage our deep expertise in SAP and enterprise integration to deliver tailored solutions that drive operational efficiency.",
      icon: Cpu,
      benefits: [
        "Streamlined data exchange between SAP and other systems",
        "Automated business processes across applications",
        "Improved decision-making with unified data and analytics",
        "Reduced manual effort and errors"
      ],
      pricing: "Starting at $10,000/month",
      timeline: "3-6 months typical engagement",
      featured: true,
      badge: "Most Popular"
    },
    {
      id: "sap-consulting",
      title: "SAP Consulting Services",
      description: "Strategic guidance and implementation support for your SAP initiatives",
      longDescription: "Our SAP consulting services help you maximize the value of your SAP investments. From strategic planning to system implementation and optimization, we work closely with your team to ensure your SAP projects deliver tangible business outcomes.",
      icon: BarChart3,
      benefits: [
        "SAP system assessment and roadmap development",
        "SAP module selection and configuration",
        "Change management and user adoption support",
        "Ongoing optimization and support"
      ],
      pricing: "Custom quotes available",
      timeline: "Varies based on project scope"
    },
    {
      id: "sap-support",
      title: "SAP Support and Maintenance",
      description: "Comprehensive support for your SAP landscape",
      longDescription: "Ensure the smooth operation and continuous improvement of your SAP systems with our dedicated support and maintenance services. Our team of SAP experts provides 24/7 monitoring, issue resolution, and proactive maintenance to keep your business running efficiently.",
      icon: Shield,
      benefits: [
        "Rapid incident response and resolution",
        "Scheduled system updates and patches",
        "Performance optimization and tuning",
        "Customized service level agreements"
      ],
      pricing: "Starting at $5,000/month",
      timeline: "Ongoing service"
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            SAP Integration Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Unlock the Power of SAP with
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Our Specialized Solutions
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Leverage our deep expertise in SAP integration to streamline your business operations and drive growth.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon
            
            return (
              <div key={service.id}>
                <div className={`
                  group relative overflow-hidden rounded-2xl
                  ${service.featured 
                    ? 'border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-8' 
                    : 'border border-border/50 p-8 hover:border-primary/20 transition-colors duration-300'
                  }
                `}>
                  {/* Service Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className={`
                        size-14 rounded-xl flex items-center justify-center
                        ${service.featured 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-primary/10 text-primary'
                        }
                      `}>
                        <Icon className="size-7" />
                      </div>
                    </div>
                    
                    {/* Main Content */}
                    <div className="flex-grow space-y-4">
                      {/* Title and Badges */}
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold">
                          {service.title}
                        </h3>
                        {service.badge && (
                          <Badge variant={service.featured ? "default" : "secondary"}>
                            {service.badge}
                          </Badge>
                        )}
                        {service.featured && (
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="size-4 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                        )}
                      </div>
                      
                      {/* Descriptions */}
                      <p className="text-lg text-muted-foreground">
                        {service.description}
                      </p>
                      
                      {service.longDescription && (
                        <p className="text-muted-foreground">
                          {service.longDescription}
                        </p>
                      )}
                      
                      {/* Benefits Grid */}
                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {benefit}
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Pricing and Timeline */}
                      <div className="flex flex-wrap gap-6 pt-4">
                        {service.pricing && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Pricing:</span>
                            <span className="text-sm font-semibold">
                              {service.pricing}
                            </span>
                          </div>
                        )}
                        {service.timeline && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Timeline:</span>
                            <span className="text-sm font-semibold">
                              {service.timeline}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {/* CTA Button */}
                      <div className="pt-4">
                        <Button 
                          variant={service.featured ? "default" : "outline"}
                          className="group/btn"
                        >
                          Get Started
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Separator between items */}
                {index < services.length - 1 && (
                  <Separator className="my-8" />
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-muted/50 text-center">
          <h3 className="text-2xl font-semibold mb-3">Need a Custom SAP Integration?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our team of SAP experts can help you design and implement a tailored integration solution to meet your unique business requirements.
          </p>
          <Button size="lg">
            Schedule a Consultation
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}