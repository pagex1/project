"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, ArrowRight, Menu, Instagram, Twitter, Facebook } from "lucide-react";
import { useState, useEffect } from "react";

const products = [
  {
    id: 1,
    name: "Silk Slip Dress",
    price: "$290",
    image: "/dress.png",
    category: "Apparel",
  },
  {
    id: 2,
    name: "Minimalist Gold Necklace",
    price: "$450",
    image: "/necklace.png",
    category: "Jewelry",
  },
  {
    id: 3,
    name: "Classic Leather Clutch",
    price: "$180",
    image: "/clutch.png",
    category: "Accessories",
  },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Navbar */}
      <nav
        className={`fixed top-0 z-50 w-full px-6 py-4 transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-md shadow-sm" : "bg-transparent"
          }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Menu className="h-6 w-6 cursor-pointer md:hidden" />
          <h1 className="text-2xl font-serif tracking-widest uppercase">Aurelia</h1>
          <div className="hidden space-x-8 text-sm font-medium tracking-wide uppercase md:flex">
            <a href="#" className="hover:text-accent transition-colors">Collections</a>
            <a href="#" className="hover:text-accent transition-colors">Philosophy</a>
            <a href="#" className="hover:text-accent transition-colors">Boutique</a>
          </div>
          <div className="flex items-center space-x-4">
            <ShoppingBag className="h-5 w-5 cursor-pointer hover:text-accent transition-colors" />
            <span className="hidden text-xs font-semibold md:block">CART (0)</span>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-screen w-full overflow-hidden">
          <Image
            src="/hero.png"
            alt="Aurelia Collection"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-sm tracking-[0.3em] uppercase mb-4"
            >
              New Collection 2024
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-5xl md:text-7xl mb-8 leading-tight"
            >
              The Art of <br /> Essential Luxury
            </motion.h2>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="group flex items-center gap-2 border border-white px-8 py-3 tracking-widest uppercase text-xs hover:bg-white hover:text-black transition-all"
            >
              Explore Shop <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-24 px-6 md:px-12 bg-background">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 flex flex-col items-end justify-between md:flex-row md:items-center">
              <div>
                <h3 className="font-serif text-3xl md:text-4xl">Featured Edit</h3>
                <p className="mt-2 text-foreground/60 max-w-md">Our signature pieces, designed for longevity and redefined by modern minimalism.</p>
              </div>
              <a href="#" className="mt-4 flex items-center gap-2 text-sm font-semibold tracking-wide uppercase group md:mt-0">
                View All <div className="h-px w-8 bg-foreground group-hover:w-12 transition-all" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/5" />
                    <button className="absolute bottom-4 left-4 right-4 bg-background py-3 text-xs tracking-widest uppercase opacity-0 transition-all hover:bg-foreground hover:text-background group-hover:opacity-100">
                      Add to Bag
                    </button>
                  </div>
                  <div className="mt-6 flex justify-between">
                    <div>
                      <span className="text-[10px] tracking-widest uppercase text-foreground/40">{product.category}</span>
                      <h4 className="mt-1 font-serif text-lg">{product.name}</h4>
                    </div>
                    <p className="text-sm font-medium">{product.price}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Brand Philosophy */}
        <section className="bg-foreground text-background py-24 px-6">
          <div className="mx-auto max-w-3xl text-center">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-serif text-4xl mb-8 italic"
            >
              "Luxury is not about abundance, but about the purity of the essential."
            </motion.h3>
            <p className="text-background/80 leading-relaxed text-lg">
              Aurelia was born from the desire to create a wardrobe that transcends trends.
              We believe in the power of quality materials, mindful craftsmanship, and the
              quiet confidence of a minimalist aesthetic. Each piece is a testament to the modern woman.
            </p>
          </div>
        </section>

        {/* Newsletter / CTA */}
        <section className="py-24 px-6 md:px-12 border-b border-foreground/10">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-xl">
                <h3 className="font-serif text-3xl mb-4">Join the Aurelia Circle</h3>
                <p className="text-foreground/60">Receive early access to new collections, exclusive invitations, and curated editorial content.</p>
              </div>
              <div className="flex w-full max-w-md gap-2">
                <input
                  type="email"
                  placeholder="EMAIL ADDRESS"
                  className="flex-grow border-b border-foreground/30 bg-transparent py-2 text-sm focus:border-foreground focus:outline-none transition-colors"
                />
                <button className="text-xs tracking-widest uppercase font-semibold hover:text-accent transition-colors">Subscribe</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background py-16 px-6">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="flex flex-col gap-6">
            <h1 className="text-3xl font-serif tracking-widest uppercase">Aurelia</h1>
            <div className="flex gap-4">
              <Instagram className="h-5 w-5 cursor-pointer hover:text-accent transition-colors" />
              <Twitter className="h-5 w-5 cursor-pointer hover:text-accent transition-colors" />
              <Facebook className="h-5 w-5 cursor-pointer hover:text-accent transition-colors" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
            <div className="flex flex-col gap-4">
              <h5 className="text-[10px] tracking-widest uppercase font-bold">Services</h5>
              <ul className="flex flex-col gap-2 text-sm text-foreground/60">
                <li className="hover:text-foreground list-none cursor-pointer">Shipping</li>
                <li className="hover:text-foreground list-none cursor-pointer">Returns</li>
                <li className="hover:text-foreground list-none cursor-pointer">Contact</li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h5 className="text-[10px] tracking-widest uppercase font-bold">Legal</h5>
              <ul className="flex flex-col gap-2 text-sm text-foreground/60">
                <li className="hover:text-foreground list-none cursor-pointer">Privacy</li>
                <li className="hover:text-foreground list-none cursor-pointer">Terms</li>
                <li className="hover:text-foreground list-none cursor-pointer">Cookies</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl mt-16 pt-8 border-t border-foreground/5 text-center">
          <p className="text-[10px] tracking-widest text-foreground/40 uppercase">© 2024 Aurelia Luxury. Designed for the Essential.</p>
        </div>
      </footer>
    </div>
  );
}
