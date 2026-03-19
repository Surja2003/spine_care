import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  Heart, 
  Users, 
  Award,
  CheckCircle2,
  ArrowRight,
  Star,
  MapPin,
  Phone,
  Clock,
  MessageSquare,
  Bone,
  Target,
  Zap,
  Home
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Button } from './components/Button';
import { FloatingButtons } from './components/FloatingButtons';
import { ImageWithFallback } from './components/ImageWithFallback';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your message! We will contact you soon.');
    setFormData({ name: '', phone: '', message: '' });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const conditions = [
    { icon: Activity, title: 'Back & Spine Pain' },
    { icon: Bone, title: 'Knee & Joint Pain' },
    { icon: Zap, title: 'Sports Injuries' },
    { icon: Heart, title: 'Post-Surgery Rehab' },
    { icon: Target, title: 'Neurological Conditions' },
    { icon: Users, title: 'Pre/Post Natal Physio' }
  ];

  const services = [
    {
      title: 'Manual Therapy',
      description: 'Hands-on techniques to restore mobility and reduce pain through joint mobilization and soft tissue manipulation.',
      image: 'https://images.unsplash.com/photo-1700882304335-34d47c682a4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW51YWwlMjB0aGVyYXB5JTIwbWFzc2FnZXxlbnwxfHx8fDE3NzM4NTgzNjR8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Electrotherapy',
      description: 'Advanced TENS, IFT, and Ultrasound treatments for deep tissue healing and effective pain management.',
      image: 'https://images.unsplash.com/photo-1766325693728-348c38374d33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvdGhlcmFweSUyMG1lZGljYWwlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzczODU4MzY1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Exercise Rehabilitation',
      description: 'Personalized exercise programs designed to strengthen muscles, improve flexibility, and prevent future injuries.',
      image: 'https://images.unsplash.com/photo-1764426445457-59169e244cce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGVyY2lzZSUyMHJlaGFiaWxpdGF0aW9uJTIwZml0bmVzc3xlbnwxfHx8fDE3NzM4NTgzNjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Dry Needling',
      description: 'Targeted trigger point therapy to release muscle tension and alleviate chronic pain effectively.',
      image: 'https://images.unsplash.com/photo-1529088512498-64b87b354b8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcnklMjBuZWVkbGluZyUyMGFjdXB1bmN0dXJlfGVufDF8fHx8MTc3Mzg1ODM2Nnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Postural Correction',
      description: 'Comprehensive assessment and treatment to improve posture and prevent work-related musculoskeletal issues.',
      image: 'https://images.unsplash.com/photo-1758599881262-7b79a56ac284?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3N0dXJlJTIwY29ycmVjdGlvbiUyMHlvZ2F8ZW58MXx8fHwxNzczODU4MzY2fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Home Visit Physiotherapy',
      description: 'Professional physiotherapy services delivered at your doorstep for your comfort and convenience.',
      image: 'https://images.unsplash.com/photo-1758691462321-9b6c98c40f7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwdmlzaXQlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3Mzg1ODM2Nnww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      condition: 'Back Pain',
      quote: 'After suffering from chronic back pain for years, I finally found relief at HZ Spin Care - Physiotherapy. The personalized treatment plan and caring staff made all the difference.',
      rating: 5
    },
    {
      name: 'Priya Singh',
      condition: 'Post-Surgery Rehabilitation',
      quote: 'The team helped me recover faster than I expected after my knee surgery. Their expertise and modern equipment are truly exceptional.',
      rating: 5
    },
    {
      name: 'Amit Sharma',
      condition: 'Sports Injury',
      quote: 'As a cricket player, I needed quick recovery. Dr. and the team got me back on the field in no time with their effective rehabilitation program.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <FloatingButtons />

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-[#0B6E6E] via-[#0B6E6E]/80 to-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-white mb-6">
                Expert Physiotherapy for a Pain-Free Life
              </h1>
              <p className="text-white/90 text-xl mb-8">
                Trusted by 1000+ patients in Patliputra, Patna
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer border-2 bg-white text-[#0B6E6E] border-white hover:bg-white/90 hover:shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
                <a 
                  href="https://wa.me/919876543210"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer border-2 bg-transparent text-white border-white hover:bg-white/10"
                >
                  <MessageSquare className="w-5 h-5" />
                  WhatsApp Us
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div className="flex items-center justify-center sm:justify-start gap-2 min-w-0">
                  <CheckCircle2 className="w-5 h-5 text-[#74A98A]" />
                  <span className="text-white/90 text-sm leading-snug">10+ Years Experience</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 min-w-0">
                  <CheckCircle2 className="w-5 h-5 text-[#74A98A]" />
                  <span className="text-white/90 text-sm leading-snug">1000+ Patients</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 min-w-0">
                  <CheckCircle2 className="w-5 h-5 text-[#74A98A]" />
                  <span className="text-white/90 text-sm leading-snug">Expert Therapists</span>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1649751361457-01d3a696c7e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaW90aGVyYXB5JTIwdHJlYXRtZW50JTIwYmFjayUyMHBhaW58ZW58MXx8fHwxNzczODU4MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Physiotherapy Treatment"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative blob */}
              <div className="absolute -z-10 top-10 right-10 w-72 h-72 bg-[#74A98A]/20 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Conditions We Treat */}
      <section id="conditions" className="py-20 bg-[#EFF6F5]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="mb-4">Conditions We Treat</h2>
            <p className="text-[#5A6470] max-w-2xl mx-auto">
              We specialize in treating a wide range of musculoskeletal and neurological conditions
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {conditions.map((condition, index) => {
              const Icon = condition.icon;
              return (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8, boxShadow: 'var(--shadow-hover)' }}
                  className="bg-white rounded-2xl p-6 text-center shadow-[var(--shadow-soft)] transition-all"
                >
                  <div className="w-16 h-16 bg-[#0B6E6E]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-[#0B6E6E]" />
                  </div>
                  <h3 className="text-lg">{condition.title}</h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="mb-4">Our Services</h2>
            <p className="text-[#5A6470] max-w-2xl mx-auto">
              Comprehensive physiotherapy services tailored to your unique needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, boxShadow: 'var(--shadow-hover)' }}
                className="bg-white rounded-2xl overflow-hidden shadow-[var(--shadow-soft)] transition-all"
              >
                <div className="h-48 overflow-hidden">
                  <ImageWithFallback 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-3">{service.title}</h3>
                  <p className="text-[#5A6470] mb-4">{service.description}</p>
                  <a href="#contact" className="text-[#0B6E6E] font-medium flex items-center gap-2 hover:gap-3 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-20 bg-[#EFF6F5]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left - Stats */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-[#0B6E6E] rounded-3xl p-8 lg:p-12 text-white"
            >
              <h2 className="text-white mb-8">Why Choose Us</h2>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-5xl font-heading mb-2">10+</div>
                  <p className="text-white/80">Years Experience</p>
                </div>
                <div>
                  <div className="text-5xl font-heading mb-2">1000+</div>
                  <p className="text-white/80">Happy Patients</p>
                </div>
                <div>
                  <div className="text-5xl font-heading mb-2">98%</div>
                  <p className="text-white/80">Satisfaction Rate</p>
                </div>
                <div>
                  <div className="text-5xl font-heading mb-2">15+</div>
                  <p className="text-white/80">Conditions Treated</p>
                </div>
              </div>
            </motion.div>

            {/* Right - Features */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              {[
                { icon: Award, text: 'Certified & Experienced Physiotherapists' },
                { icon: Users, text: 'Personalized Treatment Plans' },
                { icon: Activity, text: 'Modern Equipment & Techniques' },
                { icon: Heart, text: 'Transparent Pricing, No Hidden Costs' }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-start gap-4 bg-white rounded-2xl p-6 shadow-[var(--shadow-soft)]">
                    <div className="w-12 h-12 bg-[#0B6E6E]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-[#0B6E6E]" />
                    </div>
                    <div>
                      <p className="text-[#1A1A2E] font-medium text-lg">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet the Doctor */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="bg-[#F7F9FC] rounded-3xl p-8 lg:p-12 border-l-8 border-[#0B6E6E]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-[#0B6E6E]">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1615177393114-bd2917a4f74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaW90aGVyYXBpc3QlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM4NTgzNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Dr. Physiotherapist"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                <h2 className="mb-2">Meet Dr. Anand Verma</h2>
                <p className="text-[#0B6E6E] font-medium mb-4">BPT, MPT (Orthopedics)</p>
                <p className="text-[#5A6470] mb-6">
                  With over 10 years of dedicated experience in physiotherapy, Dr. Anand Verma has helped thousands of patients 
                  recover from pain and regain their mobility. His patient-centered approach combines evidence-based treatments 
                  with compassionate care, ensuring every individual receives the attention and expertise they deserve.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#74A98A]" />
                    <span className="text-[#5A6470]">MPT in Orthopedic Physiotherapy</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#74A98A]" />
                    <span className="text-[#5A6470]">Certified Manual Therapist</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#74A98A]" />
                    <span className="text-[#5A6470]">Sports Injury Specialist</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#74A98A]" />
                    <span className="text-[#5A6470]">10+ Years Clinical Experience</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#EFF6F5]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="mb-4">How It Works</h2>
            <p className="text-[#5A6470] max-w-2xl mx-auto">
              Your journey to recovery in three simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector Line - Desktop Only */}
            <div className="hidden md:block absolute top-16 left-0 right-0 h-1 bg-[#E3E8EF]" style={{ width: 'calc(100% - 8rem)', left: '4rem' }}></div>

            {[
              { icon: Phone, title: 'Book Appointment', desc: 'Call or WhatsApp us to schedule your visit at your convenience' },
              { icon: Activity, title: 'Get Diagnosed', desc: 'Our expert will assess your condition and create a personalized plan' },
              { icon: Heart, title: 'Start Recovery', desc: 'Begin your treatment journey and experience lasting pain relief' }
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.2 }}
                  className="text-center relative"
                >
                  <div className="w-20 h-20 bg-[#0B6E6E] rounded-full flex items-center justify-center mx-auto mb-4 relative z-10 shadow-lg">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-[#0B6E6E]/20 rounded-full -z-0"></div>
                  <h3 className="mb-2">{step.title}</h3>
                  <p className="text-[#5A6470]">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="mb-4">What Our Patients Say</h2>
            <p className="text-[#5A6470] max-w-2xl mx-auto">
              Real stories from real people who've experienced life-changing results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-[var(--shadow-soft)] border-l-4 border-[#74A98A]"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FFB800] text-[#FFB800]" />
                  ))}
                </div>
                <p className="text-[#5A6470] italic font-heading text-lg mb-4">"{testimonial.quote}"</p>
                <div>
                  <p className="font-medium text-[#1A1A2E]">{testimonial.name}</p>
                  <p className="text-sm text-[#5A6470]">{testimonial.condition}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-[#0B6E6E] to-[#74A98A]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center"
          >
            <h2 className="text-white mb-4">Ready to Live Pain-Free?</h2>
            <p className="text-white/90 text-xl mb-8 max-w-2xl mx-auto">
              Take the first step towards a healthier, more active life. Book your appointment today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer border-2 bg-white text-[#0B6E6E] border-white hover:bg-white/90 hover:shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a
                href="https://wa.me/919876543210"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer border-2 bg-transparent text-white border-white hover:bg-white/10"
              >
                <MessageSquare className="w-5 h-5" />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-[#F7F9FC]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="mb-4">Get In Touch</h2>
            <p className="text-[#5A6470] max-w-2xl mx-auto">
              Have questions? We're here to help. Reach out to us today.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 shadow-[var(--shadow-soft)]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0B6E6E]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#0B6E6E]" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-2">Address</h3>
                    <p className="text-[#5A6470]">Patliputra, Patna, Bihar 800013</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-[var(--shadow-soft)]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0B6E6E]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#0B6E6E]" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-2">Phone</h3>
                    <a href="tel:+919876543210" className="text-[#5A6470] hover:text-[#0B6E6E]">+91 98765 43210</a>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-[var(--shadow-soft)]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0B6E6E]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#0B6E6E]" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-2">Working Hours</h3>
                    <p className="text-[#5A6470]">Monday - Saturday: 9:00 AM - 7:00 PM</p>
                    <p className="text-[#5A6470]">Sunday: 10:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-[var(--shadow-soft)]">
                <div className="mb-6">
                  <label htmlFor="name" className="block text-[#1A1A2E] mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-[#E3E8EF] focus:border-[#0B6E6E] focus:outline-none transition-colors"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label htmlFor="phone" className="block text-[#1A1A2E] mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-[#E3E8EF] focus:border-[#0B6E6E] focus:outline-none transition-colors"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label htmlFor="message" className="block text-[#1A1A2E] mb-2">Message</label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border-2 border-[#E3E8EF] focus:border-[#0B6E6E] focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your condition"
                    required
                  />
                </div>

                <Button type="submit" variant="primary" className="w-full">
                  Send Message
                </Button>
              </form>
            </motion.div>
          </div>

          {/* Google Maps */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-12"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-[var(--shadow-soft)] h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115175.78092429926!2d85.0489!3d25.5940!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5844f0bb6903%3A0x57ad3fed1bbae325!2sPatliputra%2C%20Patna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1647856478923!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="HZ Spin Care - Physiotherapy Location"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}