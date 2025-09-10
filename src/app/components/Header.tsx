"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  toggleLoginDialog,
  logout as logoutAction,
} from "@/store/slice/userSlice";
import { RootState } from "@/store/store";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import {
  BookLock,
  ChevronRight,
  FileTerminal,
  Heart,
  HelpCircle,
  Lock,
  LogOut,
  Menu,
  Package,
  PiggyBank,
  Search,
  ShoppingCart,
  User,
  User2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  Sheet,
  SheetTrigger,
} from "@/components/ui/sheet";
import AuthPage from "./AuthPage";
import { useLogoutMutation } from "@/store/api";

const Header = () => {
  const [search, setSearch] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();

  // Redux state
  const isLoginOpen = useSelector(
    (state: RootState) => state.user.isLoginDialogOpen
  );
  const user = useSelector((state: RootState) => state.user.user);
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn);

  const [logoutApi] = useLogoutMutation();

  const userPlaceholder =
    user?.name
      ?.split(" ")
      .map((word) => word[0]?.toUpperCase())
      .join("") || "";

  const handleLoginClick = () => {
    dispatch(toggleLoginDialog());
    setIsDropdownOpen(false);
  };

  const handleSearch = () => {
    if (search.trim()) {
      router.push(`/books?search=${encodeURIComponent(search.trim())}`);
    }
  };

  const handleProtectionNavigation = (href: string) => {
    if (isLoggedIn) {
      router.push(href);
      setIsDropdownOpen(false);
    } else {
      dispatch(toggleLoginDialog());
      setIsDropdownOpen(false);
    }
  };

  const handleLogoutClick = async () => {
    try {
      await logoutApi().unwrap();
      localStorage.removeItem("token"); // agar manually set kiya hai
      dispatch(logoutAction());
      setIsDropdownOpen(false);
      window.location.href = "/";
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const menuItems = [
    ...(isLoggedIn
      ? []
      : [
          {
            icon: <Lock className="h-5 w-5" />,
            label: "Login/Sign Up",
            onClick: handleLoginClick,
          },
        ]),
    {
      icon: <User className="h-5 w-5" />,
      label: "My Profile",
      onClick: () => handleProtectionNavigation("/account/profile"),
    },
    {
      icon: <Package className="h-5 w-5" />,
      label: "My Orders",
      onClick: () => handleProtectionNavigation("/account/orders"),
    },
    {
      icon: <PiggyBank className="h-5 w-5" />,
      label: "My Selling Orders",
      onClick: () => handleProtectionNavigation("/account/selling-products"),
    },
    {
      icon: <ShoppingCart className="h-5 w-5" />,
      label: "Cart",
      onClick: () => handleProtectionNavigation("/checkout/cart"),
    },
    {
      icon: <Heart className="h-5 w-5" />,
      label: "My Wishlist",
      onClick: () => handleProtectionNavigation("/account/wishlist"),
    },
    {
      icon: <User2 className="h-5 w-5" />,
      label: "About Us",
      href: "/about-us",
    },
    {
      icon: <FileTerminal className="h-5 w-5" />,
      label: "Terms & Use",
      href: "/terms-of-use",
    },
    {
      icon: <BookLock className="h-5 w-5" />,
      label: "Privacy Policy",
      href: "/privacy-policy",
    },
    {
      icon: <HelpCircle className="h-5 w-5" />,
      label: "Help",
      href: "/how-it-works",
    },
    ...(isLoggedIn
      ? [
          {
            icon: <LogOut className="h-5 w-5" />,
            label: "Logout",
            onClick: handleLogoutClick,
          },
        ]
      : []),
  ];

  const menuItemsMapped = ({ className = "" }) => {
    return (
      <div className={className}>
        {menuItems?.map((item, index) =>
          item?.href ? (
            <Link
              key={index}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 text-sm rounded-lg hover:bg-gray-200"
              onClick={() => setIsDropdownOpen(false)}
            >
              {item.icon}
              <span>{item?.label}</span>
              {item?.content && <div className="mt-1">{item?.content}</div>}
              <ChevronRight className="h-4 w-4 ml-auto" />
            </Link>
          ) : (
            <button
              key={index}
              className="flex w-full items-center gap-3 px-4 py-3 text-sm rounded-lg hover:bg-gray-200"
              onClick={item.onClick}
            >
              {item.icon}
              <span>{item?.label}</span>
              <ChevronRight className="h-4 w-4 ml-auto" />
            </button>
          )
        )}
      </div>
    );
  };

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      {/* Desktop header */}
      <div className="container w-[80%] mx-auto hidden lg:flex items-center justify-between p-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/images/web-logo.png"
            alt="Bookstore Logo"
            width={450}
            height={100}
            className="h-15 w-auto"
          />
        </Link>
        <div className="flex flex-1 items-center justify-center max-w-xl px-4">
          <div className="relative w-full">
            <Input
              type="text"
              className="w-full pr-10"
              placeholder="Book Name / Author / Subject / Category"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
            />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-0 top-1/2 -translate-y-1/2"
              onClick={handleSearch}
            >
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/book-sell">
            <Button
              variant="secondary"
              className="bg-yellow-400 text-gray-900 hover:bg-yellow-500"
            >
              Sell Used Book
            </Button>
          </Link>

          <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2">
                <Avatar
                  className={`h-8 w-8 rounded-full flex items-center justify-center font-bold ${
                    userPlaceholder
                      ? "bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {user?.userPicture ? (
                    <AvatarImage alt="user_image" src={user.userPicture} />
                  ) : userPlaceholder ? (
                    <AvatarFallback>{userPlaceholder}</AvatarFallback>
                  ) : (
                    <User className="h-6 w-6" />
                  )}
                </Avatar>
                My Account
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-80 p-2">
              {user && (
                <DropdownMenuItem className="flex items-center gap-3 p-2 border-b">
                  <Avatar
                    className={`h-8 w-8 rounded-full flex items-center justify-center font-bold ${
                      userPlaceholder
                        ? "bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {user?.userPicture ? (
                      <AvatarImage alt="user_image" src={user.userPicture} />
                    ) : userPlaceholder ? (
                      <AvatarFallback>{userPlaceholder}</AvatarFallback>
                    ) : (
                      <User className="h-6 w-6" />
                    )}
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-semibold text-md">
                      {user?.name || userPlaceholder}
                    </span>
                    <span className="text-xs text-gray-500">{user?.email}</span>
                  </div>
                </DropdownMenuItem>
              )}

              {menuItemsMapped({ className: "" })}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/checkout/cart">
            <div className="relative">
              <Button variant="ghost" className="relative">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Cart
              </Button>
              {isLoggedIn && (
                <span className="absolute top-2 left-3 transform translate-x-1/2 -translate-y-1/2 bg-red-500 text-white text-xs font-bold px-1 rounded-full">
                  45
                </span>
              )}
            </div>
          </Link>
        </div>
      </div>

      {/* Mobile header */}
      <div className="container mx-auto flex lg:hidden items-center justify-between p-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 p-0">
            <SheetHeader>
              <SheetTitle className="sr-only"></SheetTitle>
            </SheetHeader>
            <div className="border-b p-4">
              <Link href="/">
                <Image
                  src="/images/web-logo.png"
                  alt="Bookstore Logo"
                  width={150}
                  height={40}
                  className="h-10 w-auto"
                />
              </Link>
              {menuItemsMapped({ className: "py-2" })}
            </div>
          </SheetContent>
        </Sheet>

        <Link href="/" className="flex items-center">
          <Image
            src="/images/web-logo.png"
            alt="Bookstore Logo"
            width={450}
            height={100}
            className="h-6 md:h-10 w-20 md:w-auto"
          />
        </Link>
        <div className="flex flex-1 items-center justify-center max-w-xl px-4">
          <div className="relative w-full">
            <Input
              type="text"
              className="w-full pr-10"
              placeholder="Search books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-0 top-1/2 -translate-y-1/2"
            >
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <Link href="/checkout/cart">
          <div className="relative">
            <Button variant="ghost" className="relative">
              <ShoppingCart className="h-5 w-5 mr-2" />
            </Button>
            {isLoggedIn && (
              <span className="absolute top-2 left-3 transform translate-x-1/2 -translate-y-1/2 bg-red-500 text-white text-xs font-bold px-1 rounded-full">
                45
              </span>
            )}
          </div>
        </Link>
      </div>

      <AuthPage isLoginOpen={isLoginOpen} setIsLoginOpen={handleLoginClick} />
    </header>
  );
};

export default Header;
