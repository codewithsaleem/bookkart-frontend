"use client";

import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BookOpen,
  Camera,
  CreditCard,
  Library,
  Search,
  ShoppingBag,
  Store,
  Tag,
  Truck,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import NewBooks from "./components/NewBooks";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const bannerImages = [
    "/images/book1.jpg",
    "/images/book2.jpg",
    "/images/book3.jpg",
  ];

  const blogPosts = [
    {
      imageSrc:
        "https://images.unsplash.com/photo-1604866830893-c13cafa515d5?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8b25saW5lJTIwc2VsbCUyMGJvb2tzfGVufDB8fDB8fHww",
      title: "Where and how to sell old books online?",
      description:
        "Get started with selling your used books online and earn money from your old books.",
      icon: <BookOpen className="w-6 h-6 text-primary" />,
    },
    {
      imageSrc:
        "https://media.istockphoto.com/id/910384920/photo/kid-reading-near-locked-door.webp?a=1&b=1&s=612x612&w=0&k=20&c=J3FL4ZVORItw_bkLzlVo4WO-xUy22S7Qqbuq2xusNnc=",
      title: "What to do with old books?",
      description:
        "Learn about different ways to make use of your old books and get value from them.",
      icon: <Library className="w-6 h-6 text-primary" />,
    },
    {
      imageSrc:
        "https://images.unsplash.com/photo-1492539438225-2666b2a98f93?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG9sZCUyMCUyMGJvb2tzfGVufDB8fDB8fHww",
      title: "What is BookKart?",
      description:
        "Discover how BookKart helps you buy and sell used books online easily.",
      icon: <Store className="w-6 h-6 text-primary" />,
    },
  ];

  const sellSteps = [
    {
      step: "Step 1",
      title: "Post an ad for selling used books",
      description:
        "Post an ad on BookKart describing your book details to sell your old books online.",
      icon: <Camera className="h-8 w-8 text-primary" />,
    },
    {
      step: "Step 2",
      title: "Set the selling price for your books",
      description:
        "Set the price for your books at which you want to sell them.",
      icon: <Tag className="h-8 w-8 text-primary" />,
    },
    {
      step: "Step 3",
      title: "Get paid into your UPI/Bank account",
      description:
        "You will get money into your account once you receive an order for your book.",
      icon: <Wallet className="h-8 w-8 text-primary" />,
    },
  ];

  const buySteps = [
    {
      step: "Step 1",
      title: "Select the used books you want",
      description:
        "Search from over thousands of used books listed on BookKart.",
      icon: <Search className="h-8 w-8 text-primary" />,
    },
    {
      step: "Step 2",
      title: "Place the order by making payment",
      description:
        "Then simply place the order by clicking on the 'Buy Now' button.",
      icon: <CreditCard className="h-8 w-8 text-primary" />,
    },
    {
      step: "Step 3",
      title: "Get the books delivered at your doorstep",
      description: "The books will be delivered to you at your doorstep!",
      icon: <Truck className="h-8 w-8 text-primary" />,
    },
  ];

  const [currentImage, setCurrentImage] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % bannerImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen">
      <section className="relative h-[600px] overflow-hidden">
        {bannerImages.map((src, index) => (
          <div
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentImage === index ? "opacity-100" : "opacity-0"
            }`}
            key={index}
          >
            <Image
              src={src}
              alt="banner"
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
        ))}

        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-8">
            Buy and Sell Used Books Online
          </h1>
          <div className="flex flex-col sm:flex-row gap-6">
            <Button
              size="lg"
              className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-6 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-lg group-hover:bg-white/20 transition-colors">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <Link href="/books">
                  <div className="text-left">
                    <div className="text-sm opacity-90">Start Shopping</div>
                    <div className="text-semibold">Buy Used Books</div>
                  </div>
                </Link>
              </div>
            </Button>

            <Button
              size="lg"
              className="group bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-6 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <div className="bg-black/20 p-2 rounded-lg group-hover:bg-black/30 transition-colors">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <Link href="/book-sell">
                  <div className="text-left">
                    <div className="text-sm opacity-90">Start Selling</div>
                    <div className="text-semibold">Sell Old Books</div>
                  </div>
                </Link>
              </div>
            </Button>
          </div>
        </div>
      </section>

      <NewBooks />
      <Button
        size="lg"
        className="flex mb-10 mx-auto bg-yellow-500 px-8 py-6 rounded-xl"
      >
        <Link href="/books">
          <div className="text-sm">Explore All Books</div>
        </Link>
      </Button>

      {/* How to sell books section */}
      <section className="py-10 bg-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-4 py-4">
            <h2 className="text-3xl font-bold">How to Sell Books</h2>
            <p className="text-sm opacity-80">
              Follow these simple steps to sell your books.
            </p>
          </div>

          <div className="relative">
            {/* Grid for steps */}
            <div className="grid md:grid-cols-3 gap-8 relative z-10">
              {sellSteps.map((step, index) => (
                <div key={index} className="relative flex flex-col h-full">
                  <div className="bg-white rounded-xl p-8 shadow-lg text-center flex-grow flex flex-col">
                    {/* Step number badge */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 px-4 py-1 rounded-full">
                      {step.step}
                    </div>

                    {/* Icon */}
                    <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center relative z-10">
                      {step.icon}
                    </div>

                    {/* Title & Description */}
                    <h3 className="mb-2 font-semibold">{step.title}</h3>
                    <p className="text-gray-600 flex-grow text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dashed connecting line */}
            <div className="hidden md:block absolute top-[5.5rem] left-[12%] right-[12%] h-0.5 border-t-2 border-dashed border-gray-300 z-0"></div>
          </div>
        </div>
      </section>

      {/* How to buy books section */}
      <section className="py-10 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-4 py-4">
            <h2 className="text-3xl font-bold">How to Buy Books</h2>
            <p className="text-sm opacity-80">
              Follow these simple steps to buy your books.
            </p>
          </div>

          <div className="relative">
            {/* Grid for steps */}
            <div className="grid md:grid-cols-3 gap-8 relative z-10">
              {buySteps.map((step, index) => (
                <div key={index} className="relative flex flex-col h-full">
                  <div className="bg-white rounded-xl p-8 shadow-lg text-center flex-grow flex flex-col">
                    {/* Step number badge */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 px-4 py-1 rounded-full">
                      {step.step}
                    </div>

                    {/* Icon */}
                    <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center relative z-10">
                      {step.icon}
                    </div>

                    {/* Title & Description */}
                    <h3 className="mb-2 font-semibold">{step.title}</h3>
                    <p className="text-gray-600 flex-grow text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dashed connecting line */}
            <div className="hidden md:block absolute top-[5.5rem] left-[12%] right-[12%] h-0.5 border-t-2 border-dashed border-gray-300 z-0"></div>
          </div>
        </div>
      </section>

      {/* Blog Post Section */}
      <section className="py-16 bg-[rgb(221,234,254)]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">
            Read from our <span className="text-primary">Blog</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card
                key={index}
                className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg"
              >
                <CardContent className="p-4 flex flex-col h-full">
                  {/* Blog Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.imageSrc}
                      alt={post.title}
                      fill
                      className="mb-4 w-full h-[200px] object-cover rounded-md"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                      <div className="bg-primary/10 text-primary p-2 rounded-full">
                        {post.icon}
                      </div>
                      <span className="flex-grow">{post.title}</span>
                    </h3>

                    <p className="text-gray-600 text-sm flex-grow">
                      {post.description}
                    </p>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-4 flex items-center text-primary hover:underline"
                    >
                      Read More <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
