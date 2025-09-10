"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";
import { Heart, Loader2, Share2, ShoppingCart, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";

const Page = () => {
  const params = useParams();
  const id = params.id;
  const [selectedImage, setSelectedImage] = useState(0);
  const router = useRouter();
  const [isAddToCart, setIsAddToCart] = useState(true);

  const book = {
    _id: "1",
    images: [
      "https://images.unsplash.com/photo-1604866830893-c13cafa515d5?w=800&auto=format&fit=crop&q=60",
      "https://media.istockphoto.com/id/910384920/photo/kid-reading-near-locked-door.webp?a=1&b=1&s=612x612&w=0&k=20&c=J3FL4ZVORItw_bkLzlVo4WO-xUy22S7Qqbuq2xusNnc=",
    ],
    title: "The Alchemist",
    category: "Reading Books (Novels)",
    condition: "Excellent",
    classType: "B.Com",
    subject: "Fiction",
    price: 300,
    author: "Paulo Coelho",
    edition: "25th Anniversary Edition",
    description:
      "A philosophical book about a shepherd's journey to realize his dreams.",
    finalPrice: 250,
    shippingCharge: 50,
    paymentMode: "UPI",
    paymentDetails: {
      upiId: "example@upi",
    },
    createdAt: new Date("2024-01-01"),
    seller: { name: "John Doe", contact: "1234567890" },
  };

  const handleAddToCart = (productId: string) => {
    setIsAddToCart(false);
    setTimeout(() => {
      setIsAddToCart(true);
      alert("Book added to cart!");
    }, 1500);
  };

  const handleAddToWishlist = (productId: string) => {
    alert("Book added to wishlist!");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: book.title,
        text: "Check out this book!",
        url: window.location.href,
      });
    } else {
      alert("Sharing not supported on this browser.");
    }
  };

  const handleRemove = () => {
    alert("Book removed!");
  };

  const bookImage = book?.images || [];

  const calculateDiscount = (price: number, finalPrice: number) => {
    if (price === finalPrice) return null;
    const discount = ((price - finalPrice) / price) * 100;
    return `-${discount.toFixed(0)}%`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return formatDistanceToNow(date, { addSuffix: true });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto p-4">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="text-primary hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/books" className="text-primary hover:underline">
            Books
          </Link>
          <span>/</span>
          <span className="text-muted-foreground">{book.category}</span>
          <span>/</span>
          <span className="text-muted-foreground">{book.title}</span>
        </nav>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Left Image Section */}
          <div className="space-y-4">
            <div className="relative h-[400px] overflow-hidden rounded-lg border bg-white shadow-md hover:shadow-xl transition">
              <Image
                src={bookImage[selectedImage] || "/images/no-book.jpg"}
                alt={book.title}
                fill
                className="object-contain"
              />
              {calculateDiscount(book.price, book.finalPrice) && (
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                  {calculateDiscount(book.price, book.finalPrice)} Off
                </div>
              )}
              <button
                onClick={() => handleAddToWishlist(book._id)}
                className="absolute top-2 right-2 bg-white rounded-full p-2 shadow hover:bg-gray-100 transition"
              >
                <Heart className="h-5 w-5 text-red-500" />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto">
              {bookImage.map((image, index) => (
                <div
                  key={index}
                  className={`relative h-24 w-24 overflow-hidden rounded-md border cursor-pointer transition ${
                    selectedImage === index
                      ? "ring-2 ring-blue-500"
                      : "hover:opacity-80"
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={image}
                    alt={`Book Image ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Details Section */}
          <div className="bg-white p-6 rounded-lg shadow relative hover:shadow-xl transition">
            {/* Top Right Icons */}
            <div className="absolute top-4 right-4 flex gap-3">
              <button
                onClick={handleShare}
                className="p-2 rounded-full hover:bg-gray-100 transition"
              >
                <Share2 className="h-5 w-5 text-blue-600" />
              </button>
              <button
                onClick={handleRemove}
                className="p-2 rounded-full hover:bg-gray-100 transition"
              >
                <Trash2 className="h-5 w-5 text-red-600" />
              </button>
            </div>

            <h1 className="text-2xl font-bold mb-2">{book.title}</h1>
            <p className="text-sm text-gray-500 mb-2">
              By {book.author} • {book.edition}
            </p>

            {/* Created Date */}
            <p className="text-xs text-gray-500 mb-4">
              Posted {formatDate(book.createdAt)}
            </p>

            <div className="flex items-center gap-4 mb-4">
              <span className="text-2xl font-bold text-blue-600">
                ₹{book.finalPrice}
              </span>
              {book.finalPrice !== book.price && (
                <span className="text-gray-500 line-through text-sm">
                  ₹{book.price}
                </span>
              )}
              {book.shippingCharge && (
                <span className="text-sm font-medium text-green-600">
                  Shipping Available
                </span>
              )}
            </div>

            <p className="text-gray-700 mb-4">{book.description}</p>

            <Button
              className="w-full py-6 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg flex items-center justify-center"
              onClick={() => handleAddToCart(book._id)}
            >
              {!isAddToCart ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Adding to
                  Cart...
                </>
              ) : (
                <>
                  <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                </>
              )}
            </Button>

            <Card className="border border-gray-200 bg-gray-50 p-4 mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Book Details</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="font-medium text-muted-foreground">
                    Subject/Title
                  </div>
                  <div>{book.subject}</div>
                  <div className="font-medium text-muted-foreground">
                    Course
                  </div>
                  <div>{book.classType}</div>
                  <div className="font-medium text-muted-foreground">
                    Category
                  </div>
                  <div>{book.category}</div>
                  <div className="font-medium text-muted-foreground">
                    Author
                  </div>
                  <div>{book.author}</div>
                  <div className="font-medium text-muted-foreground">
                    Edition
                  </div>
                  <div>{book.edition}</div>
                  <div className="font-medium text-muted-foreground">
                    Condition
                  </div>
                  <div>{book.condition}</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-8 gap-8 grid md:grid-cols-3">
          {/* Description Card */}
          <Card className="border border-gray-200 shadow-sm hover:shadow-md transition rounded-2xl">
            <CardHeader className="border-b pb-2">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <span className="p-2 bg-blue-100 text-blue-600 rounded-full">
                  📖
                </span>
                Description
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 text-sm leading-relaxed">
              <p className="text-gray-700">{book.description}</p>
            </CardContent>
          </Card>

          {/* Seller Information Card */}
          <Card className="border border-gray-200 shadow-sm hover:shadow-md transition rounded-2xl">
            <CardHeader className="border-b pb-2">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <span className="p-2 bg-green-100 text-green-600 rounded-full">
                  👤
                </span>
                Seller Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 text-sm">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">🙍‍♂️</span>
                  <span className="font-medium text-gray-800">
                    {book.seller?.name || "N/A"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">📞</span>
                  {book.seller?.contact ? (
                    <a
                      href={`tel:${book.seller.contact}`}
                      className="text-blue-600 hover:underline"
                    >
                      {book.seller.contact}
                    </a>
                  ) : (
                    <span className="text-gray-400">N/A</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How Does It Work Card */}
          <Card className="border border-gray-200 shadow-sm hover:shadow-md transition rounded-2xl">
            <CardHeader className="border-b pb-2">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <span className="p-2 bg-purple-100 text-purple-600 rounded-full">
                  ⚡
                </span>
                How Does It Work
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 text-sm space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-purple-600 font-bold">1.</span>
                <p className="text-gray-700">
                  Browse through the list of available second-hand books.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-purple-600 font-bold">2.</span>
                <p className="text-gray-700">
                  Contact the seller directly using the provided details.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-purple-600 font-bold">3.</span>
                <p className="text-gray-700">
                  Discuss price, confirm order, and get your book delivered.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Page;
