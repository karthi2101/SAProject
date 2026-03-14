import { motion } from "framer-motion";
import { ArrowRight, MapPin, Home as HomeIcon, Camera, Heart, Star, Quote, Phone, Mail, MessageCircle, CheckCircle2, Instagram, Facebook, Twitter } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { useCreateBooking, useListFeedbacks, useCreateFeedback } from "@workspace/api-client-react";

// --- Form Schemas ---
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

// --- Sections ---

function HeroSection() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* landing page hero scenic mountain landscape */}
      <div 
        className="absolute inset-0 z-0 scale-105 transform animate-in fade-in duration-1000"
        style={{
          backgroundImage: 'url("https://pixabay.com/get/gead18075260e351555fbcb19c587169da0f9f6e4b08361aa9854fd0a9857c31861485262fa0b59614eb86f34e751906b6d06f71958e3c85af66b6dca2f7175cd_1280.jpg")',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      >
        <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-stone-900/40 to-stone-900/90" />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm md:text-base mb-6 block">
            Welcome to the spiritual heart of India
          </span>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif font-bold text-white mb-8 leading-[1.1]">
            Experience the Peace of <br />
            <span className="text-primary italic">Arunachala</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            A transformative journey to Tiruvannamalai. Discover the sacred mountain, ancient temples, and the profound silence of the Self.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <a
              href="#bookings"
              className="px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/20 flex items-center gap-2"
            >
              Plan Your Journey <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#info"
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-medium hover:bg-white/20 transition-all"
            >
              Discover More
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-1 h-16 rounded-full bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
}

function InfoSection() {
  return (
    <section id="info" className="py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-[2.5rem] overflow-hidden shadow-2xl group"
          >
            {/* beautiful ancient temple architecture */}
            <img
              src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1000&auto=format&fit=crop"
              alt="Annamalaiyar Temple"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="bg-white/20 backdrop-blur-md border border-white/30 p-6 rounded-2xl text-white">
                <h4 className="font-serif text-xl font-bold mb-2">Annamalaiyar Temple</h4>
                <p className="text-white/80 text-sm">One of the largest temple complexes in India, dedicated to Lord Shiva.</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">About the Holy Land</span>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-8 leading-tight">
              The Sacred Fire of <br/>Tiruvannamalai
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Tiruvannamalai is one of the most ancient heritage sites of India and a global center for spiritual seekers. The Arunachala hill itself is revered as the embodiment of Lord Shiva—a silent guru calling seekers back to their true nature.
            </p>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Whether you are seeking deep meditation at Sri Ramana Ashram or wishing to witness the architectural marvel of the Annamalaiyar Temple, we curate an experience that honors the sanctity of your spiritual quest.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-white rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-lg mb-2">Ancient Heritage</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">Over 1000 years of unbroken spiritual tradition and history.</p>
              </div>
              <div className="p-6 bg-white rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Heart className="text-primary w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-lg mb-2">Global Sanctuary</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">Home to enlightened masters and world-renowned ashrams.</p>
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
    title: 'Guided Pilgrimage',
    description: 'Expert-led walks around the sacred Girivalam path with deep historical and spiritual insights.',
    icon: MapPin,
  },
  {
    title: 'Ashram Retreats',
    description: 'Curated accommodation near Sri Ramana Ashram for a peaceful, immersive experience.',
    icon: HomeIcon,
  },
  {
    title: 'Sacred Photography',
    description: 'Capture the divine aesthetic of the mountain and temple during the golden morning hours.',
    icon: Camera,
  },
  {
    title: 'Inner Wellness',
    description: 'Guided meditation sessions and silence retreats designed for profound inner peace.',
    icon: Heart,
  },
];

function ServicesSection() {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Our Offerings</span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">Curated Spiritual Experiences</h2>
          <p className="text-lg text-muted-foreground">
            We handle the worldly details so you can focus entirely on your inner journey in the presence of Arunachala.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-background p-8 rounded-3xl border border-border/60 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-primary transition-colors duration-300">
                <service.icon className="h-8 w-8 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FounderSection() {
  return (
    <section id="founder" className="py-32 bg-stone-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <motion.div 
            className="lg:col-span-5"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] border border-white/10 shadow-2xl">
              {/* portrait of an indian spiritual guide */}
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop" 
                alt="Sri Krishnamurthy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 w-full p-8">
                <div className="flex gap-4">
                  <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
                    <div className="text-primary font-bold text-xl">30+</div>
                    <div className="text-xs text-white/80 uppercase tracking-wider">Years Exp</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
                    <div className="text-primary font-bold text-xl">5k+</div>
                    <div className="text-xs text-white/80 uppercase tracking-wider">Pilgrims</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Meet The Founder</span>
            <h2 className="text-4xl sm:text-6xl font-serif font-bold text-white mb-2">Sri Krishnamurthy</h2>
            <p className="text-xl text-primary/80 italic font-serif mb-8">Founder & Spiritual Guide</p>
            
            <div className="space-y-6 text-white/70 text-lg leading-relaxed font-light mb-10">
              <p>
                Born in the sacred land of Tiruvannamalai, Sri Krishnamurthy has spent over 30 years dedicated to sharing the spiritual heritage of Arunachala with seekers from around the world. 
              </p>
              <p>
                After completing his studies at Ramanashramam under the guidance of senior disciples, he founded Arunachala Grace with a singular vision: to make the transformative power of Arunachala accessible to sincere spiritual seekers. 
              </p>
              <p>
                His deep knowledge of the region's hidden temples, ashrams, and sacred routes has helped thousands find inner peace and spiritual clarity away from the noise of modern life.
              </p>
            </div>

            <blockquote className="border-l-4 border-primary pl-6 py-2 mb-10">
              <p className="font-serif text-2xl italic text-white/90 leading-relaxed">
                "Arunachala is not merely a mountain of stone. It is the embodiment of the Self — pure consciousness, ever present, silently calling every seeker home."
              </p>
            </blockquote>

            <div className="flex items-center gap-6">
              <span className="text-sm uppercase tracking-widest text-white/50">Connect</span>
              <div className="h-[1px] w-12 bg-white/20"></div>
              <div className="flex gap-4">
                <a href="#" className="text-white/60 hover:text-primary transition-colors"><Instagram className="w-6 h-6" /></a>
                <a href="#" className="text-white/60 hover:text-primary transition-colors"><Facebook className="w-6 h-6" /></a>
                <a href="#" className="text-white/60 hover:text-primary transition-colors"><Twitter className="w-6 h-6" /></a>
              </div>
            </div>
          </motion.div>
        </div>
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
      service_type: "Guided Pilgrimage",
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
      // In a real app we'd show a toast error here
    }
  };

  return (
    <section id="bookings" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Begin Your Journey</span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">Plan Your Visit</h2>
          <p className="text-lg text-muted-foreground">
            Let us prepare the ground for your spiritual retreat. Fill out the details below and our team will contact you within 24 hours.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-[2rem] shadow-xl shadow-stone-200/50 border border-border p-8 sm:p-12">
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-3xl font-serif font-bold text-foreground mb-4">Request Received</h3>
              <p className="text-muted-foreground text-lg mb-8">Your journey to Arunachala begins now. We will be in touch shortly.</p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="text-primary font-semibold hover:underline"
              >
                Submit another request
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
                    placeholder="Jane Doe"
                  />
                  {form.formState.errors.full_name && <p className="text-destructive text-xs">{form.formState.errors.full_name.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Email Address</label>
                  <input
                    {...form.register("email")}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    placeholder="jane@example.com"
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
                    <option value="Guided Pilgrimage">Guided Pilgrimage</option>
                    <option value="Ashram Stay">Ashram Retreat</option>
                    <option value="Photography Tour">Sacred Photography</option>
                    <option value="Spiritual Wellness">Inner Wellness</option>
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
                <label className="text-sm font-semibold text-foreground">Special Requirements or Notes</label>
                <textarea
                  {...form.register("notes")}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none"
                  placeholder="Tell us what you seek from this journey..."
                />
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isPending ? "Sending Request..." : "Confirm Booking Request"}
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
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      console.error("Feedback failed", error);
    }
  };

  // Only show top 3 feedbacks for UI
  const displayFeedbacks = feedbacks?.slice(0, 3) || [];

  return (
    <section id="feedback" className="py-32 bg-stone-900 relative overflow-hidden flex items-center min-h-[800px]">
      {/* background image for dark section */}
      <div 
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1605152276897-4f618f831968?q=80&w=2000&auto=format&fit=crop")',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Testimonials</span>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6">Words from the Heart</h2>
            <p className="text-white/70 text-lg mb-12 max-w-lg leading-relaxed">
              Read about the profound experiences and inner transformations of those who have walked the sacred paths with us.
            </p>
            
            <div className="space-y-6">
              {displayFeedbacks.map((f, i) => (
                <motion.div 
                  key={f.id || i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl"
                >
                  <Quote className="h-8 w-8 text-primary/40 mb-4" />
                  <p className="text-white/90 italic mb-4 font-serif text-lg">"{f.content}"</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                        {f.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-white font-medium">{f.name}</span>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(f.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-2xl">
            <h3 className="text-3xl font-serif font-bold text-foreground mb-2">Share Your Story</h3>
            <p className="text-muted-foreground mb-8">We would love to hear about your experience.</p>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Your Name</label>
                <input
                  {...form.register("name")}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Rating</label>
                <select
                  {...form.register("rating")}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                >
                  <option value="5">5 Stars - Exceptional</option>
                  <option value="4">4 Stars - Very Good</option>
                  <option value="3">3 Stars - Good</option>
                  <option value="2">2 Stars - Fair</option>
                  <option value="1">1 Star - Poor</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Your Experience</label>
                <textarea
                  {...form.register("content")}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none"
                  placeholder="How was your journey..."
                />
              </div>

              <button
                type="submit"
                disabled={isPending || isSuccess}
                className="w-full py-4 bg-foreground text-white rounded-xl font-bold hover:bg-primary transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSuccess ? "Thank you!" : isPending ? "Submitting..." : "Submit Feedback"}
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
    <section id="contact" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Get In Touch</span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">We're Here to Guide You</h2>
          <p className="text-lg text-muted-foreground">
            Reach out with any questions about planning your spiritual retreat to Tiruvannamalai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <a 
            href="tel:+919876543210"
            className="flex flex-col items-center p-10 bg-white rounded-[2rem] border border-border/60 hover:border-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all group"
          >
            <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
              <Phone className="h-8 w-8 text-primary group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-serif font-bold text-foreground mb-2">Call Us</h3>
            <p className="text-muted-foreground text-lg">+91 98765 43210</p>
          </a>

          <a 
            href="#"
            className="flex flex-col items-center p-10 bg-white rounded-[2rem] border border-border/60 hover:border-[#25D366]/30 hover:shadow-xl hover:-translate-y-1 transition-all group"
          >
            <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#25D366] transition-colors duration-300">
              <MessageCircle className="h-8 w-8 text-[#25D366] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-serif font-bold text-foreground mb-2">WhatsApp</h3>
            <p className="text-muted-foreground text-lg">Message us directly</p>
          </a>

          <a 
            href="mailto:info@arunachalagrace.com"
            className="flex flex-col items-center p-10 bg-white rounded-[2rem] border border-border/60 hover:border-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all group"
          >
            <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
              <Mail className="h-8 w-8 text-primary group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-serif font-bold text-foreground mb-2">Email</h3>
            <p className="text-muted-foreground text-lg">info@arunachalagrace.com</p>
          </a>
        </div>
      </div>
    </section>
  );
}
