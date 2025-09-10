"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { books, filters } from "@/lib/Constant";
import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import BookLoader from "@/lib/BookLoader";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "next/navigation";

const Books = () => {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [selectedCondition, setSelectedCondition] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
  const [selectedType, setSelectedType] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState("newest");
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get("search") || "";

  const bookPerPage = 6;

  const toggleFilter = (section: string, item: string) => {
    const updateFilter = (prev: string[]) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item];

    switch (section) {
      case "condition":
        setSelectedCondition(updateFilter);
        break;
      case "category":
        setSelectedCategory(updateFilter);
        break;
      case "classType":
        setSelectedType(updateFilter);
        break;
      default:
        break;
    }
    setCurrentPage(1);
  };

  const booksFilter = books.filter((book) => {
    const conditionMatch =
      selectedCondition.length === 0 ||
      selectedCondition
        .map((c) => c.toLowerCase())
        .includes(book.condition.toLowerCase());

    const categoryMatch =
      selectedCategory.length === 0 ||
      selectedCategory
        .map((c) => c.toLowerCase())
        .includes(book.category.toLowerCase());

    const typeMatch =
      selectedType.length === 0 ||
      selectedType
        .map((c) => c.toLowerCase())
        .includes(book.classType.toLowerCase());

    const searchMatch =
      searchTerm.trim() === "" ||
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.category.toLowerCase().includes(searchTerm.toLowerCase());

    return conditionMatch && categoryMatch && typeMatch && searchMatch;
  });

  const sortedBooks = [...booksFilter].sort((a, b) => {
    switch (sortOption) {
      case "newest":
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      case "oldest":
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      case "title":
        return a.title.localeCompare(b.title);
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedBooks.length / bookPerPage);
  const currentBooks = sortedBooks.slice(
    (currentPage - 1) * bookPerPage,
    currentPage * bookPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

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
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="text-primary hover:underline">
            Home
          </Link>
          <span>/</span>
          <span>Books</span>
        </nav>

        {/* Heading */}
        <h1 className="text-3xl font-bold mb-8">
          Find from over {books.length}+ used books online
        </h1>

        <div className="grid gap-8 md:grid-cols-[280px_1fr]">
          {/* Filters Section */}
          <div className="space-y-6">
            <Accordion
              type="multiple"
              className="bg-white p-6 border rounded-lg"
            >
              {Object.entries(filters).map(([key, values]) => (
                <AccordionItem key={key} value={key}>
                  <AccordionTrigger className="text-lg font-semibold text-blue-500">
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="mt-2 space-y-2">
                      {values.map((item) => (
                        <button
                          key={item}
                          className="flex items-center space-x-2 text-left w-full text-sm hover:text-blue-500"
                          type="button"
                        >
                          <Checkbox
                            id={item}
                            checked={
                              key === "condition"
                                ? selectedCondition.includes(item)
                                : key === "classType"
                                ? selectedType.includes(item)
                                : selectedCategory.includes(item)
                            }
                            onCheckedChange={() => toggleFilter(key, item)}
                            className="border-gray-600 data-[state=checked]:bg-gray-700 data-[state=checked]:text-white"
                          />
                          <label
                            htmlFor={item}
                            className="text-sm font-medium leading-none"
                          >
                            {item}
                          </label>
                        </button>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Books Section */}
          <div className="space-y-6">
            {isLoading ? (
              <BookLoader />
            ) : currentBooks.length > 0 ? (
              <>
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                  {/* Heading */}
                  <div className="text-xl font-semibold">
                    Buy Second Hand Books Online, Used Books For Sale
                  </div>

                  {/* Sort Select */}
                  <Select value={sortOption} onValueChange={setSortOption}>
                    <SelectTrigger className="w-full md:w-[200px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="oldest">Oldest First</SelectItem>
                      <SelectItem value="price-low">
                        Price: Low to High
                      </SelectItem>
                      <SelectItem value="price-high">
                        Price: High to Low
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {/* Books Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentBooks.map((book) => (
                    <Card
                      key={book._id}
                      className="rounded-xl shadow-md hover:shadow-xl transition-transform duration-300 hover:scale-105 cursor-pointer bg-white"
                    >
                      <CardContent className="p-4">
                        {/* Book Image with Discount Badge */}
                        <Link href={`/books/${book._id}`} className="relative">
                          <div className="relative w-full h-48 mb-4">
                            <Image
                              src={book.image || "/images/no-book.jpg"}
                              alt={book.title}
                              fill
                              className="object-contain rounded-md"
                            />

                            {/* Discount Badge */}
                            {book.finalPrice &&
                              book.finalPrice < book.price && (
                                <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded shadow-md">
                                  {calculateDiscount(
                                    book.price,
                                    book.finalPrice
                                  )}{" "}
                                  Off
                                </span>
                              )}

                            {/* Heart Icon */}
                            <button className="absolute top-2 right-2 p-1 rounded-full bg-white shadow hover:bg-gray-100">
                              <Heart className="h-5 w-5 text-gray-600 hover:text-red-500" />
                            </button>
                          </div>

                          {/* Title + Author */}
                          <h3 className="text-lg font-semibold mb-2">
                            {book.title}
                          </h3>
                          <p className="text-sm text-gray-500 mb-2">
                            {book.author}
                          </p>

                          {/* Price */}
                          <p className="text-base font-bold text-gray-800">
                            ₹{book.finalPrice || book.price}
                            {book.finalPrice &&
                              book.finalPrice < book.price && (
                                <span className="ml-2 line-through text-gray-400 text-sm">
                                  ₹{book.price}
                                </span>
                              )}
                          </p>

                          {/* Date + Condition */}
                          <div className="mt-2 flex justify-between text-xs text-gray-500">
                            <span>{formatDate(book.createdAt)}</span>
                            <span className="capitalize">{book.condition}</span>
                          </div>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center gap-2 mt-6">
                  {/* Previous Button */}
                  <Button
                    onClick={() =>
                      currentPage > 1 && handlePageChange(currentPage - 1)
                    }
                    disabled={currentPage === 1}
                    className={`flex items-center gap-1 px-3 py-1 rounded ${
                      currentPage === 1
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-gray-200 hover:bg-gray-300"
                    }`}
                  >
                    <ChevronLeft className="h-4 w-4 text-gray-800" />
                  </Button>

                  {/* Page Numbers */}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`px-3 py-1 rounded ${
                          currentPage === page
                            ? "bg-blue-600 text-white"
                            : "bg-gray-200 hover:bg-gray-300"
                        }`}
                      >
                        {page}
                      </button>
                    )
                  )}

                  {/* Next Button */}
                  <Button
                    onClick={() =>
                      currentPage < totalPages &&
                      handlePageChange(currentPage + 1)
                    }
                    disabled={currentPage === totalPages}
                    className={`flex items-center gap-1 px-3 py-1 rounded ${
                      currentPage === totalPages
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-gray-200 hover:bg-gray-300"
                    }`}
                  >
                    <ChevronRight className="h-4 w-4 text-gray-800" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 bg-white rounded-lg shadow-sm">
                {/* Empty State Image */}
                <div className="w-48 h-48 mb-6 relative">
                  <Image
                    src="/images/no-book.jpg" // apna empty image path use karo
                    alt="No books found"
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Message */}
                <p className="text-lg font-semibold text-gray-700 mb-4">
                  No books found
                </p>
                <p className="text-sm text-gray-500 mb-6 text-center">
                  It looks like no books match your search. Why not list your
                  own used book for sale?
                </p>

                {/* Sell Used Book Button */}
                <Link href="/book-sell">
                  <Button className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
                    Sell Used Book
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Books;
