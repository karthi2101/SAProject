import { motion } from "framer-motion";
import { ArrowRight, MapPin, Clock, Calendar, Smartphone, Star, Quote, Phone, Mail, MessageCircle, CheckCircle2, Users, Award, Navigation } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { useCreateBooking, useListFeedbacks, useCreateFeedback } from "@workspace/api-client-react";

const SERVICE_OPTIONS = [
  "Quick Rides",
  "Girivalam Rides",
  "Scheduled Pickup",
  "Package Rides (3-5 Days)",
];

const bookingSchema = z.object({
  full_name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  service_type: z.string().min(1, "Service type is required"),
  preferred_date: z.string().min(1, "Date is required"),
  notes: z.string().optional(),
});

const feedbackSchema = z.object({
  name: z.string().min(2, "Name is required"),
  content: z.string().min(10, "Please share a bit more about your experience"),
  rating: z.coerce.number().min(1).max(5),
});

export default function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <InfoSection />
      <ServicesSection />
      <FounderSection />
      <BookingSection />
      <FeedbackSection />
      <ContactSection />
    </div>
  );
}

function HeroSection() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Auto-rickshaw city street background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=2000&auto=format&fit=crop")',
          backgroundPosition: 'center 60%',
          backgroundSize: 'cover',
        }}
      >
        <div className="absolute inset-0 bg-secondary/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 via-secondary/40 to-secondary/80" />
      </div>

      {/* Yellow accent strip at top */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary z-20" />

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/90 text-secondary font-bold tracking-widest uppercase text-xs sm:text-sm mb-8 px-5 py-2 rounded-full">
            <span>🚖</span>
            <span>Trusted Auto Service — Tiruvannamalai</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.1]">
            Your Reliable <br />
            <span className="text-primary">Auto Ride</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Fast, safe, and affordable auto-rickshaw rides across Tiruvannamalai and surrounding areas. Girivalam rides, airport pickups, and multi-day packages — we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <a
              href="#bookings"
              className="px-8 py-4 bg-primary text-secondary font-bold rounded-full hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/30 flex items-center gap-2"
            >
              Book a Ride <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="tel:+919488436082"
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border-2 border-white/30 rounded-full font-semibold hover:bg-white/20 transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-1 h-14 rounded-full bg-gradient-to-b from-primary/80 to-transparent" />
      </div>
    </section>
  );
}

function InfoSection() {
  return (
    <section id="info" className="py-28 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[520px] rounded-[2rem] overflow-hidden shadow-2xl group"
          >
            <img
              src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1000&auto=format&fit=crop"
              alt="Tiruvannamalai City"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="bg-primary/90 backdrop-blur-md p-5 rounded-2xl">
                <h4 className="font-bold text-secondary text-lg mb-1">Serving Tiruvannamalai</h4>
                <p className="text-secondary/80 text-sm">Every route, every corner — we know the city like the back of our hand.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-primary bg-primary/10 border border-primary/20 font-semibold tracking-wider uppercase text-xs px-4 py-1.5 rounded-full mb-6 inline-block">About Us</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">
              Tiruvannamalai's Most<br/>
              <span className="text-secondary">Trusted Auto Service</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              SK Auto Service has been the go-to choice for locals and visitors in Tiruvannamalai for decades. Whether you need a quick ride across town, a comfortable Girivalam circuit, or a multi-day package — we are always ready.
            </p>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              We pick you up from bus stands, railway stations, or anywhere in the city. With digital payment support and transparent pricing, getting around Tiruvannamalai has never been easier.
            </p>

            <div className="grid grid-cols-2 gap-5">
              <div className="p-5 bg-white rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <h4 className="font-bold text-base mb-1">City-Wide Coverage</h4>
                <p className="text-muted-foreground text-sm">Every nook and corner of Tiruvannamalai covered.</p>
              </div>
              <div className="p-5 bg-white rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Smartphone className="text-primary w-6 h-6" />
                </div>
                <h4 className="font-bold text-base mb-1">Digital Payments</h4>
                <p className="text-muted-foreground text-sm">UPI, QR code, and all digital modes accepted.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    title: "Quick Rides",
    description: "Need to get somewhere fast? We offer instant auto-rickshaw rides to any destination within Tiruvannamalai — reliable, affordable, and always on time.",
    icon: Navigation,
    badge: "Most Popular",
  },
  {
    title: "Girivalam Rides",
    description: "Comfortable rides around the 14 km sacred Girivalam circuit. We know every stop, rest point, and shortcut along the route for a smooth experience.",
    icon: MapPin,
    badge: "Special Route",
  },
  {
    title: "Scheduled Pickup",
    description: "Pre-book your pickup from the bus stand, railway station, or any location in and around Tiruvannamalai. We'll be there when you need us.",
    icon: Clock,
    badge: "Pre-Book",
  },
  {
    title: "Package Rides (3–5 Days)",
    description: "Exploring Tiruvannamalai for a few days? Book our multi-day package for hassle-free travel with digital payment support and a dedicated driver.",
    icon: Calendar,
    badge: "Best Value",
  },
];

function ServicesSection() {
  return (
    <section id="services" className="py-28 bg-secondary text-white relative overflow-hidden">
      {/* Decorative yellow strip */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary" />
      <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-4 block">What We Offer</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5">Our Services</h2>
          <p className="text-lg text-white/70">
            From quick city hops to extended travel packages — SK Auto Service covers all your transportation needs in Tiruvannamalai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative bg-white/5 border border-white/10 p-7 rounded-3xl hover:bg-primary/10 hover:border-primary/40 hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="absolute top-4 right-4">
                <span className="text-xs font-bold bg-primary text-secondary px-2.5 py-1 rounded-full">{service.badge}</span>
              </div>
              <div className="w-14 h-14 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <service.icon className="h-7 w-7 text-primary group-hover:text-secondary transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-white/65 leading-relaxed text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Digital payments callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 p-7 bg-primary/10 border border-primary/25 rounded-3xl flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left"
        >
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shrink-0">
            <Smartphone className="w-8 h-8 text-secondary" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-white mb-1">Digital Payments Accepted</h4>
            <p className="text-white/70">Pay with UPI, Google Pay, PhonePe, or any QR-based payment method. We make every ride convenient and cashless.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FounderSection() {
  const stats = [
    { value: "45+", label: "Years of Experience", icon: Award },
    { value: "200+", label: "Trusted Customers", icon: Users },
    { value: "24/7", label: "Available for Rides", icon: Clock },
  ];

  return (
    <section id="founder" className="py-28 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-primary bg-primary/10 border border-primary/20 font-semibold tracking-wider uppercase text-xs px-4 py-1.5 rounded-full mb-5 inline-block">Meet the Owner</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Know Your Founder</h2>
          <p className="text-lg text-muted-foreground">The person behind your every reliable ride in Tiruvannamalai.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          {/* Main founder card */}
          <div className="bg-white rounded-[2.5rem] shadow-xl border border-border/40 overflow-hidden">
            {/* Yellow-green header strip */}
            <div className="h-3 bg-gradient-to-r from-secondary via-primary to-secondary" />

            <div className="p-8 sm:p-12">
              <div className="flex flex-col sm:flex-row gap-8 items-start">
                {/* Avatar */}
                <div className="shrink-0">
                  <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center shadow-lg">
                    <span className="text-primary font-black text-5xl">S</span>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-3xl font-bold text-foreground">Mr. Srinivasan</h3>
                    <span className="bg-primary text-secondary text-xs font-bold px-3 py-1 rounded-full">Founder & Owner</span>
                  </div>
                  <p className="text-muted-foreground font-medium mb-6">SK Auto Service · Tiruvannamalai</p>

                  <p className="text-foreground/80 leading-relaxed mb-5">
                    Mr. Srinivasan is the heart and soul of SK Auto Service. With over <strong>45 years of experience</strong> navigating every lane, street, and shortcut of Tiruvannamalai, he knows this city better than anyone. From the busy Chengam Road to the quiet ashram bylanes — there isn't a corner he hasn't been to.
                  </p>
                  <p className="text-foreground/80 leading-relaxed mb-8">
                    His commitment to punctuality, passenger comfort, and honest pricing has earned him the trust of <strong>200+ regular and loyal customers</strong> — locals and visitors alike who wouldn't trust anyone else for their rides in and around Tiruvannamalai.
                  </p>

                  {/* Quote */}
                  <div className="bg-secondary/5 border-l-4 border-primary pl-6 py-4 rounded-r-xl mb-8">
                    <Quote className="w-5 h-5 text-primary mb-2" />
                    <p className="text-foreground/85 italic font-medium">
                      "I know every nook and corner of this city. Wherever you want to go, I'll get you there safely and on time."
                    </p>
                    <p className="text-muted-foreground text-sm mt-2 font-semibold">— Mr. Srinivasan</p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/40">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center p-4 bg-background rounded-2xl border border-border/40">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                      <stat.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-2xl font-black text-secondary">{stat.value}</div>
                    <div className="text-xs text-muted-foreground font-medium mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function BookingSection() {
  const { mutateAsync: createBooking, isPending } = useCreateBooking();
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof bookingSchema>>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      full_name: "",
      email: "",
      service_type: SERVICE_OPTIONS[0],
      preferred_date: "",
      notes: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof bookingSchema>) => {
    try {
      await createBooking({ data: values });
      setIsSuccess(true);
      form.reset();
    } catch (error) {
      console.error("Booking failed", error);
    }
  };

  return (
    <section id="bookings" className="py-28 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-primary bg-primary/10 border border-primary/20 font-semibold tracking-wider uppercase text-xs px-4 py-1.5 rounded-full mb-5 inline-block">Reserve Your Ride</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">Book a Ride</h2>
          <p className="text-lg text-muted-foreground">
            Fill in the details below and we'll confirm your booking shortly. You can also call or WhatsApp us directly.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-[2rem] shadow-xl border border-border p-8 sm:p-12">
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-primary/20 mb-6">
                <CheckCircle2 className="h-10 w-10 text-secondary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">Booking Confirmed! 🚖</h3>
              <p className="text-muted-foreground text-lg mb-8">We'll contact you shortly to confirm the ride details. You can also call <strong>9488436082</strong>.</p>
              <button onClick={() => setIsSuccess(false)} className="text-secondary font-semibold hover:underline">
                Book another ride
              </button>
            </motion.div>
          ) : (
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Full Name</label>
                  <input
                    {...form.register("full_name")}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    placeholder="Your name"
                  />
                  {form.formState.errors.full_name && <p className="text-destructive text-xs">{form.formState.errors.full_name.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Email Address</label>
                  <input
                    {...form.register("email")}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    placeholder="you@example.com"
                  />
                  {form.formState.errors.email && <p className="text-destructive text-xs">{form.formState.errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Service Type</label>
                  <select
                    {...form.register("service_type")}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none appearance-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Preferred Date</label>
                  <input
                    type="date"
                    {...form.register("preferred_date")}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                  />
                  {form.formState.errors.preferred_date && <p className="text-destructive text-xs">{form.formState.errors.preferred_date.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Pickup Location / Notes</label>
                <textarea
                  {...form.register("notes")}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none"
                  placeholder="e.g. Bus stand, railway station, hotel name or any special instructions..."
                />
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full py-4 bg-primary text-secondary rounded-xl font-bold text-lg hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isPending ? "Submitting..." : "Confirm Booking Request 🚖"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function FeedbackSection() {
  const { data: feedbacks } = useListFeedbacks();
  const { mutateAsync: createFeedback, isPending } = useCreateFeedback();
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof feedbackSchema>>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: { name: "", content: "", rating: 5 },
  });

  const onSubmit = async (values: z.infer<typeof feedbackSchema>) => {
    try {
      await createFeedback({ data: values });
      setIsSuccess(true);
      form.reset();
      setTimeout(() => setIsSuccess(false), 3500);
    } catch (error) {
      console.error("Feedback failed", error);
    }
  };

  const displayFeedbacks = feedbacks?.slice(0, 3) || [];

  return (
    <section id="feedback" className="py-28 bg-secondary relative overflow-hidden flex items-center min-h-[700px]">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary" />
      {/* City streets background */}
      <div
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=2000&auto=format&fit=crop")',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <div>
            <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-4 block">Customer Reviews</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5">What Our Riders Say</h2>
            <p className="text-white/70 text-lg mb-10 max-w-lg leading-relaxed">
              Hundreds of happy passengers trust SK Auto Service for their daily and special rides in Tiruvannamalai.
            </p>

            <div className="space-y-5">
              {displayFeedbacks.map((f, index) => (
                <motion.div
                  key={f.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-5 bg-white/8 backdrop-blur-sm border border-white/12 rounded-2xl"
                >
                  <div className="flex gap-1 mb-3">
                    {[...Array(f.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                    ))}
                  </div>
                  <p className="text-white/80 text-sm italic mb-4">"{f.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/25 flex items-center justify-center font-bold text-primary">
                      {f.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-white font-medium text-sm">{f.name}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[2rem] p-8 sm:p-10 shadow-2xl">
            <h3 className="text-2xl font-bold text-foreground mb-1">Share Your Experience</h3>
            <p className="text-muted-foreground mb-7 text-sm">Tell others how your ride with SK Auto Service was!</p>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Your Name</label>
                <input
                  {...form.register("name")}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                  placeholder="Your name"
                />
                {form.formState.errors.name && <p className="text-destructive text-xs">{form.formState.errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Service Used</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none appearance-none"
                  disabled
                  defaultValue=""
                >
                  <option value="" disabled>Select the service you used (optional)</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Rating</label>
                <select
                  {...form.register("rating")}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                >
                  <option value="5">⭐⭐⭐⭐⭐ — Excellent</option>
                  <option value="4">⭐⭐⭐⭐ — Very Good</option>
                  <option value="3">⭐⭐⭐ — Good</option>
                  <option value="2">⭐⭐ — Fair</option>
                  <option value="1">⭐ — Poor</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Your Experience</label>
                <textarea
                  {...form.register("content")}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none"
                  placeholder="How was your ride with us?"
                />
                {form.formState.errors.content && <p className="text-destructive text-xs">{form.formState.errors.content.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isPending || isSuccess}
                className="w-full py-4 bg-secondary text-white rounded-xl font-bold hover:bg-primary hover:text-secondary transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSuccess ? "✅ Thank you for your feedback!" : isPending ? "Submitting..." : "Submit Feedback"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary bg-primary/10 border border-primary/20 font-semibold tracking-wider uppercase text-xs px-4 py-1.5 rounded-full mb-5 inline-block">Contact Us</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">Get In Touch</h2>
          <p className="text-lg text-muted-foreground">
            Need a ride or have a question? Reach out to us anytime — we're always available.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <a
            href="tel:+919488436082"
            className="flex flex-col items-center p-8 bg-white rounded-[1.75rem] border-2 border-border/50 hover:border-primary hover:shadow-xl hover:-translate-y-1 transition-all group"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300">
              <Phone className="h-8 w-8 text-primary group-hover:text-secondary transition-colors duration-300" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-1">Call Us</h3>
            <p className="text-muted-foreground text-sm text-center">9488436082<br/>6382423366</p>
          </a>

          <a
            href="https://wa.me/919488436082"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center p-8 bg-white rounded-[1.75rem] border-2 border-border/50 hover:border-[#25D366] hover:shadow-xl hover:-translate-y-1 transition-all group"
          >
            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-[#25D366] transition-colors duration-300">
              <MessageCircle className="h-8 w-8 text-[#25D366] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-1">WhatsApp</h3>
            <p className="text-muted-foreground text-sm text-center">Chat with us<br/>9488436082</p>
          </a>

          <a
            href="mailto:skkarthi2131@gmail.com"
            className="flex flex-col items-center p-8 bg-white rounded-[1.75rem] border-2 border-border/50 hover:border-primary hover:shadow-xl hover:-translate-y-1 transition-all group"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300">
              <Mail className="h-8 w-8 text-primary group-hover:text-secondary transition-colors duration-300" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-1">Email</h3>
            <p className="text-muted-foreground text-sm text-center break-all">skkarthi2131<br/>@gmail.com</p>
          </a>

          <div className="flex flex-col items-center p-8 bg-white rounded-[1.75rem] border-2 border-border/50 hover:border-secondary hover:shadow-xl hover:-translate-y-1 transition-all group">
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-secondary transition-colors duration-300">
              <MapPin className="h-8 w-8 text-secondary group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-1">Location</h3>
            <p className="text-muted-foreground text-sm text-center">Chengam Road,<br/>Tiruvannamalai</p>
          </div>
        </div>
      </div>
    </section>
  );
}
