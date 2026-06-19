import React from "react";
import Link from "next/link";
import {
  Compass,
  Award,
  Users,
  ShieldCheck,
  Globe,
  Clock,
  CheckCircle,
  FileText,
  MapPin,
  Mail,
  Phone,
  Calendar,
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import FAQAccordion from "@/components/FAQAccordion";
import LucideIcon from "@/components/LucideIcon";
import EnquiryForm from "@/components/EnquiryForm";
import { getResourceList } from "@/lib/db-adapter";

export const revalidate = 0; // Ensure data stays fresh on admin updates

export default async function Home() {
  // Query all database resources directly during server-side render
  const banners = await getResourceList("banners");
  const services = await getResourceList("services");
  const destinations = await getResourceList("destinations");
  const offers = await getResourceList("offers");
  const testimonials = await getResourceList("testimonials");
  const faqList = await getResourceList("faqs");
  const galleryItems = await getResourceList("gallery");
  const blogs = await getResourceList("blogs");

  // Filter only active banners
  const activeBanners = banners.filter((b) => b.active);

  // Statistics data
  const stats = [
    { value: "5,000+", label: "Happy Travelers", icon: Users },
    { value: "100+", label: "Countries Served", icon: Globe },
    { value: "24/7", label: "Customer Support", icon: Clock },
    { value: "10+", label: "Years Experience", icon: Award },
    { value: "98%", label: "Satisfaction Rate", icon: CheckCircle },
  ];

  // Why choose us items
  const whyChooseUs = [
    {
      title: "Visa Experts",
      desc: "99% approval rates on UAE tourist visas and professional Schengen / UK / US visa documentation consultancy.",
      icon: FileText,
    },
    {
      title: "Trusted Company",
      desc: "Licensed travel operator with a solid physical headquarters in Business Bay, Dubai, serving corporate and leisure clients.",
      icon: ShieldCheck,
    },
    {
      title: "Affordable Packages",
      desc: "Pre-negotiated corporate rates on flights and luxury hotel properties passed directly to our customers.",
      icon: Compass,
    },
    {
      title: "Quick Response",
      desc: "Dedicated personal travel consultants responding in less than 15 minutes to any inquiry or booking change requests.",
      icon: Clock,
    },
  ];

  return (
    <div className="w-full flex flex-col bg-background">
      
      {/* 1. HERO SLIDER SECTION */}
      <section className="w-full">
        <HeroSlider banners={activeBanners} />
      </section>

      {/* 2. STATS BANNER */}
      <section className="bg-primary py-10 dark:bg-primary-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center text-white">
            {stats.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <div key={idx} className="flex flex-col items-center space-y-2 p-2">
                  <div className="bg-white/10 p-2.5 rounded-full">
                    <StatIcon size={20} className="text-accent" />
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-300 font-medium">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900/30 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* About text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-l-4 border-accent pl-3">
                WHO WE ARE
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
                Magnum Travel & Tourism <br />
                <span className="text-primary dark:text-accent">Your Trusted Luxury Gateway</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-350 leading-relaxed">
                Based in the prestigious Business Bay area of Dubai, Magnum Travel and Tourism has established itself as an elite, premium travel agent. We take pride in delivering highly specialized international visa assistance, prompt flight bookings, comfortable hotel reservations, and custom holiday tour packages tailored to your corporate and family requirements.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center space-x-3 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle size={18} className="text-accent shrink-0" />
                  <span>Licensed UAE Tour Operator</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle size={18} className="text-accent shrink-0" />
                  <span>TripAdvisor Excellence Rated</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle size={18} className="text-accent shrink-0" />
                  <span>24/7 Dedicated Concierge Support</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle size={18} className="text-accent shrink-0" />
                  <span>Worldwide Travel Cover Assistance</span>
                </div>
              </div>
              <div className="pt-4 flex items-center space-x-4">
                <Link
                  href="/contact"
                  className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-6 py-3 rounded-lg shadow-md hover-lift transition-all"
                >
                  Contact Us
                </Link>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-gray-500">TripAdvisor Excellence Badge</span>
                  <div className="h-6 w-16 bg-green-600 text-white font-extrabold text-[10px] rounded flex items-center justify-center tracking-tight">
                    ★★★★★
                  </div>
                </div>
              </div>
            </div>
            {/* Image side */}
            <div className="lg:col-span-5 relative h-96 sm:h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl border border-border-color">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1547886596-4301b64e9047?q=80&w=800')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                <div className="text-white space-y-1">
                  <h3 className="font-bold text-lg">Magnum Safari Camps</h3>
                  <p className="text-xs text-gray-300">Premium desert dunes experience, Dubai UAE.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1">
              SERVICES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
              Premium Offerings Tailored For You
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Explore our wide range of professional visa applications, flight bookings, luxury stays, and adventure tours designed to take the stress out of travel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.slice(0, 8).map((srv) => (
              <div
                key={srv.id}
                className="bg-card border border-border-color rounded-2xl overflow-hidden shadow-sm hover-lift flex flex-col group"
              >
                {/* Image background */}
                <div className="h-44 w-full relative overflow-hidden bg-gray-200">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${srv.imageUrl}')` }}
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                  {/* Floating Icon */}
                  <div className="absolute top-4 left-4 bg-primary text-white p-2.5 rounded-xl shadow-md border border-accent/20">
                    <LucideIcon name={srv.iconName} size={18} />
                  </div>
                </div>
                {/* Details */}
                <div className="p-6 flex-grow flex flex-col space-y-2">
                  <h3 className="font-bold text-base text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-accent transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed flex-grow">
                    {srv.description}
                  </p>
                  <div className="pt-4 flex items-center justify-between border-t border-border-color">
                    <Link
                      href={`/services/${srv.id}`}
                      className="text-primary dark:text-accent hover:underline text-xs font-semibold"
                    >
                      Read Guidelines
                    </Link>
                    <Link
                      href={`/services/${srv.id}#inquire`}
                      className="bg-primary hover:bg-primary-hover text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-md shadow transition-colors"
                    >
                      Apply Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center justify-center bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-white text-xs font-bold px-8 py-3.5 rounded-lg border border-border-color transition-colors"
            >
              View All 20+ Travel Services
            </Link>
          </div>
        </div>
      </section>

      {/* 5. POPULAR DESTINATIONS */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1">
              DESTINATIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
              Popular Global Holidays
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Hand-picked escapes and holiday packages starting at absolute bargain rates. Book complete guides and tours to make memories.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.slice(0, 6).map((dest) => (
              <div
                key={dest.id}
                className="bg-card border border-border-color rounded-2xl overflow-hidden shadow-sm hover-lift group"
              >
                {/* Cover Image */}
                <div className="h-60 w-full relative overflow-hidden bg-gray-200">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${dest.imageUrl}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                  
                  {/* Price Tag */}
                  <div className="absolute bottom-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow border border-accent/20">
                    From {dest.price}
                  </div>
                </div>
                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="font-extrabold text-lg text-gray-900 dark:text-white">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed">
                    {dest.shortDescription}
                  </p>
                  <div className="pt-4 flex items-center justify-between border-t border-border-color">
                    <Link
                      href={`/destinations/${dest.id}`}
                      className="text-primary dark:text-accent hover:underline text-xs font-semibold"
                    >
                      View Itinerary
                    </Link>
                    <Link
                      href={`/destinations/${dest.id}#book`}
                      className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow transition-colors"
                    >
                      Book Tour
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/destinations"
              className="inline-flex items-center justify-center bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-white text-xs font-bold px-8 py-3.5 rounded-lg border border-border-color transition-colors"
            >
              Explore All Destinations
            </Link>
          </div>
        </div>
      </section>

      {/* 6. OFFERS SECTION */}
      {offers.length > 0 && (
        <section className="py-20 bg-background border-t border-border-color">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1">
                LIMITED PROMOTIONS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
                Exclusive Travel Offers
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Avail massive discounts on seasonal packages and express visa approvals. Expiring soon!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {offers.map((off) => (
                <div
                  key={off.id}
                  className="bg-card border border-border-color rounded-2xl overflow-hidden shadow-sm flex flex-col group hover:border-primary/30 transition-all duration-300"
                >
                  <div className="h-48 w-full relative overflow-hidden bg-gray-200">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundImage: `url('${off.imageUrl}')` }}
                    />
                    <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded shadow">
                      Limited Time
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col space-y-3">
                    <h3 className="font-extrabold text-md text-gray-900 dark:text-white">
                      {off.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed flex-grow">
                      {off.description}
                    </p>
                    <div className="flex items-center space-x-2 text-[10px] font-bold text-red-500">
                      <Calendar size={12} />
                      <span>Expires: {off.expiryDate}</span>
                    </div>
                    <div className="pt-4 border-t border-border-color">
                      <Link
                        href="/contact?service=Offers Inquiry"
                        className="w-full text-center block bg-primary hover:bg-primary-hover text-white text-xs font-bold py-2.5 rounded-lg transition-colors"
                      >
                        {off.buttonText || "Inquire Offer"}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. WHY CHOOSE US */}
      <section className="py-20 bg-gray-900 text-white dark:bg-black border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-accent font-bold text-xs uppercase tracking-widest border-l-4 border-accent pl-3">
                WHY MAGNUM
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Our Commitment to <br />
                Your Journey
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed">
                As a leading Dubai travel agent, we blend custom planning tools with personal attention to design holidays that fit your goals perfectly.
              </p>
              <div className="border-t border-gray-800 pt-6 flex items-center space-x-6">
                <div className="flex flex-col">
                  <span className="text-3xl font-extrabold text-accent">99%</span>
                  <span className="text-xs text-gray-400">Visa Success Rate</span>
                </div>
                <div className="w-px h-10 bg-gray-850" />
                <div className="flex flex-col">
                  <span className="text-3xl font-extrabold text-accent">5.0★</span>
                  <span className="text-xs text-gray-400">Google Customer Score</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyChooseUs.map((w, idx) => {
                const WIcon = w.icon;
                return (
                  <div
                    key={idx}
                    className="bg-gray-800/40 border border-gray-800 p-6 rounded-2xl flex flex-col space-y-3"
                  >
                    <div className="bg-accent/10 text-accent p-3 rounded-xl w-fit">
                      <WIcon size={20} />
                    </div>
                    <h3 className="font-bold text-base text-white">{w.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{w.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section id="testimonials" className="py-20 bg-background border-t border-border-color scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1">
                TESTIMONIALS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
                What Our Clients Say
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Real customer feedback parsed directly from our Google My Business and TripAdvisor reviews.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((test) => (
                <div
                  key={test.id}
                  className="bg-card border border-border-color p-8 rounded-2xl shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md transition-all duration-300 relative"
                >
                  <span className="text-5xl text-accent/10 absolute top-4 left-6 select-none font-serif">
                    “
                  </span>
                  <div className="space-y-4 relative z-10">
                    {/* Stars */}
                    <div className="flex space-x-1">
                      {Array.from({ length: test.rating }).map((_, i) => (
                        <span key={i} className="text-accent text-sm">
                          ★
                        </span>
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-350 leading-relaxed italic">
                      &quot;{test.review}&quot;
                    </p>
                  </div>
                  {/* User Profile */}
                  <div className="flex items-center space-x-3 pt-4 border-t border-border-color">
                    <div
                      className="h-10 w-10 rounded-full bg-cover bg-center border border-accent/20"
                      style={{ backgroundImage: `url('${test.photoUrl}')` }}
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs text-gray-900 dark:text-white truncate">
                        {test.name}
                      </h4>
                      <p className="text-[10px] text-gray-400">{test.source}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. PHOTO GALLERY */}
      {galleryItems.length > 0 && (
        <section className="py-20 bg-gray-50 dark:bg-gray-900/30 border-t border-border-color">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1">
                MEMORIES
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
                Vibrant Travel Gallery
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Witness beautiful captures from recent honeymoon getaways, red dune desert safaris, and group tours.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {galleryItems.map((gal) => (
                <div
                  key={gal.id}
                  className="relative aspect-square rounded-xl overflow-hidden group shadow-sm hover:shadow-lg transition-shadow duration-300"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url('${gal.url}')` }}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-3">
                    <span className="text-white text-xs font-semibold text-center select-none">
                      {gal.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. BLOG HIGHLIGHTS */}
      {blogs.length > 0 && (
        <section className="py-20 bg-background border-t border-border-color">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
              <div className="space-y-4">
                <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-l-4 border-accent pl-3">
                  LATEST UPDATES
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
                  Travel Tips & Visa News
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-primary dark:text-accent text-sm font-semibold hover:underline mt-4 md:mt-0"
              >
                Read All Articles →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogs.slice(0, 3).map((post) => (
                <div
                  key={post.id}
                  className="bg-card border border-border-color rounded-2xl overflow-hidden shadow-sm hover-lift flex flex-col group"
                >
                  <div className="h-52 w-full relative overflow-hidden bg-gray-200">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundImage: `url('${post.imageUrl}')` }}
                    />
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        {new Date(post.createdAt).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <h3 className="font-extrabold text-base text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-accent transition-colors leading-tight">
                        {post.title}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed line-clamp-3">
                        {post.content}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-border-color flex items-center justify-between">
                      <span className="text-[10px] text-gray-400">By {post.author}</span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-primary dark:text-accent hover:underline text-xs font-semibold"
                      >
                        Read More
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 11. FAQ ACCORDION SECTION */}
      {faqList.length > 0 && (
        <section id="faq" className="py-20 bg-gray-50 dark:bg-gray-900/30 border-t border-border-color scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1">
                QUESTIONS & ANSWERS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Get instant answers to typical visa documentation requirements, airline booking rules, and refund policies.
              </p>
            </div>

            <FAQAccordion faqs={faqList} />
          </div>
        </section>
      )}

      {/* 12. DETAILED CONTACT SECTION */}
      <section id="contact" className="py-20 bg-background border-t border-border-color">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Office credentials & details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-l-4 border-accent pl-3">
                  TALK TO US
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
                  Reach Our Dubai Office
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  Drop by our headquarters opposite Marriott Marquis in Business Bay, or connect via WhatsApp or email. Our team is happy to assist.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 text-primary dark:text-accent p-3.5 rounded-xl shrink-0">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">Office Address</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      RAG BIZ HQ, 1st Floor, Office No.13, Opp. Marriott Marquis, Business Bay, Dubai, United Arab Emirates
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 text-primary dark:text-accent p-3.5 rounded-xl shrink-0">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">Phone Numbers</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex flex-col">
                      <a href="tel:+971502959606" className="hover:underline">+971 502959606</a>
                      <a href="tel:+971503489606" className="hover:underline">+971 503489606</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 text-primary dark:text-accent p-3.5 rounded-xl shrink-0">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">Email Addresses</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex flex-col">
                      <a href="mailto:info@magnumtourism.com" className="hover:underline">info@magnumtourism.com</a>
                      <a href="mailto:bookings@magnumtourism.com" className="hover:underline">bookings@magnumtourism.com</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7 w-full">
              <EnquiryForm layout="full" defaultService="UAE Tourist Visa" />
            </div>

          </div>
        </div>
      </section>

      {/* JSON-LD LocalBusiness Schema Markup for Google Search Engine */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            "name": "Magnum Travel and Tourism",
            "image": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800",
            "@id": "https://magnumtourism.com/#agency",
            "url": "https://magnumtourism.com",
            "telephone": "+971502959606",
            "email": "info@magnumtourism.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "RAG BIZ HQ, 1st Floor, Office No.13, Opp. Marriott Marquis, Business Bay",
              "addressLocality": "Dubai",
              "addressRegion": "Dubai",
              "postalCode": "00000",
              "addressCountry": "AE"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 25.1983057,
              "longitude": 55.2678643
            },
            "sameAs": [
              "https://www.facebook.com/magnumtourism",
              "https://www.instagram.com/magnumtourism"
            ],
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
              ],
              "opens": "09:00",
              "closes": "19:00"
            }
          })
        }}
      />

    </div>
  );
}
