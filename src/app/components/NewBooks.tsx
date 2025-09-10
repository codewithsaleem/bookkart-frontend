import { Card, CardContent } from "@/components/ui/card";
import { books } from "@/lib/Constant";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";

const NewBooks = () => {
  // 📱 Responsive slides per screen
  const getBooksPerSlide = () => {
    if (typeof window === "undefined") return 1;
    if (window.innerWidth < 640) return 1; // mobile
    if (window.innerWidth < 1024) return 2; // tablet
    return 3; // desktop
  };

  const [booksPerSlide, setBooksPerSlide] = useState(getBooksPerSlide());

  useEffect(() => {
    const handleResize = () => setBooksPerSlide(getBooksPerSlide());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Groups banaye booksPerSlide ke hisaab se
  const groups = useMemo(() => {
    const out: (typeof books)[] = [];
    for (let i = 0; i < books.length; i += booksPerSlide) {
      out.push(books.slice(i, i + booksPerSlide));
    }
    return out;
  }, [books, booksPerSlide]);

  const slideCount = Math.max(1, groups.length);
  const [active, setActive] = useState(0);

  // Auto slide
  useEffect(() => {
    if (!books.length) return;
    const id = setInterval(() => {
      setActive((p) => (p + 1) % slideCount);
    }, 2000);
    return () => clearInterval(id);
  }, [slideCount, books.length]);

  const calculateDiscount = (price: number, finalPrice: number) => {
    if (price === finalPrice) return null;
    const discount = ((price - finalPrice) / price) * 100;
    return `-${discount.toFixed(0)}%`;
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Newly Added Books
        </h2>

        {books.length ? (
          <div className="relative overflow-hidden">
            {/* Track */}
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                width: `${slideCount * 100}%`,
                transform: `translateX(-${(active * 100) / slideCount}%)`,
              }}
            >
              {groups.map((group, i) => (
                <div
                  key={i}
                  className="flex-none px-2"
                  style={{ width: `${100 / slideCount}%` }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {group.map((book) => (
                      <Card key={book._id} className="h-full">
                        <CardContent className="p-4">
                          <Link href={`/books/${book._id}`}>
                            <div className="relative">
                              {/* Image */}
                              <Image
                                src={book.images?.[0] || "/images/no-book.jpg"}
                                alt={book.title}
                                width={300}
                                height={200}
                                className="mb-4 w-full h-[200px] object-cover rounded-md"
                              />

                              {/* Discount badge */}
                              {calculateDiscount(
                                book.price,
                                book.finalPrice
                              ) && (
                                <span className="absolute top-2 left-2 bg-red-500 text-xs font-semibold text-white rounded px-2 py-1 shadow-md">
                                  {calculateDiscount(
                                    book.price,
                                    book.finalPrice
                                  )}
                                </span>
                              )}
                            </div>
                          </Link>

                          {/* Title + Author + Price */}
                          <div className="flex justify-between items-start mt-2">
                            {/* Left side: Title, Author, Price */}
                            <div>
                              <h3 className="font-bold text-sm">
                                {book.title}
                              </h3>
                              <p className="text-gray-600 text-sm">
                                {book.author}
                              </p>
                              <p className="text-gray-800 text-sm">
                                <span className="line-through mr-2">
                                  ${book.price}
                                </span>
                                <span className="font-semibold text-green-600">
                                  ${book.finalPrice}
                                </span>
                              </p>
                            </div>

                            {/* Right side: Condition + Button */}
                            <div className="flex flex-col items-end space-y-2">
                              <span className="text-xs font-medium text-gray-700 text-muted-foreground">
                                {book.condition}
                              </span>
                              <Button className="from-orange-500 to-orange-600 bg-gradient-to-r text-white text-xs px-3 py-1 rounded-lg hover:from-orange-600 hover:to-orange-700 transition">
                                Buy Now
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Dots */}
            <div className="flex justify-center mt-6 space-x-2">
              {Array.from({ length: slideCount }).map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2.5 w-2.5 rounded-full ${
                    idx === active ? "bg-blue-600" : "bg-gray-400"
                  }`}
                  onClick={() => setActive(idx)}
                />
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500">No new books available.</p>
        )}
      </div>
    </section>
  );
};

export default NewBooks;
