"use client";

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import Cookies from "js-cookie"; // <-- ✅ import js-cookie
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import {
  toggleLoginDialog,
  logout as logoutAction,
} from "@/store/slice/userSlice";
import { useGetUserQuery } from "@/store/api";

// ✅ Validation Schema with Yup
const validationSchema = Yup.object({
  title: Yup.string().required("Book title is required"),
  category: Yup.string().required("Category is required"),
  condition: Yup.string().required("Condition is required"),
  classType: Yup.string().required("Class Type is required"),
  subject: Yup.string().required("Subject is required"),
  price: Yup.number().required("Price is required").min(1, "Min ₹1"),
  finalPrice: Yup.number().required("Final Price is required"),
  shippingCharge: Yup.number().required("Shipping charge is required"),
  author: Yup.string().required("Author is required"),
  edition: Yup.string().required("Edition is required"),
  description: Yup.string().required("Description is required"),
  bankDetails: Yup.object({
    accountNumber: Yup.string()
      .matches(/^\d{12,16}$/, "Invalid account number")
      .required("Account number is required"),
    ifscCode: Yup.string()
      .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC code")
      .required("IFSC code is required"),
    bankName: Yup.string().required("Bank name is required"),
  }),
  seller: Yup.object({
    name: Yup.string().required("Seller name is required"),
    contact: Yup.string()
      .matches(/^\d{10}$/, "Invalid contact number")
      .required("Contact number is required"),
  }),
});

export default function BookSell() {
  const dispatch = useDispatch();

  // ✅ Get user info from backend using cookie
  const { data: user, isLoading } = useGetUserQuery();

  const handleLoginClick = () => {
    dispatch(toggleLoginDialog());
  };

  // ✅ Formik Setup
  const formik = useFormik({
    initialValues: {
      images: [] as File[],
      title: "",
      category: "",
      condition: "",
      classType: "",
      subject: "",
      price: "",
      author: "",
      edition: "",
      description: "",
      finalPrice: "",
      shippingCharge: "",
      paymentMode: "Bank Account",
      bankDetails: {
        accountNumber: "",
        ifscCode: "",
        bankName: "",
      },
      seller: {
        name: "",
        contact: "",
      },
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Book Sell Form Data:", values);
      // API call to backend yaha karein
    },
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      formik.setFieldValue("images", Array.from(e.target.files));
    }
  };

  // ✅ Loading state
  if (isLoading) {
    return <p className="text-center mt-20">Checking login status...</p>;
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50 p-6">
        <Image
          src="/images/login.jpg"
          alt="Login Required"
          width={300}
          height={300}
          className="mb-6"
        />
        <h2 className="text-2xl font-bold mb-4">
          Please login first to access your cart
        </h2>
        <Button onClick={handleLoginClick}>Login Now</Button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">Sell Your Book</h1>
      <Card className="shadow-lg border border-gray-200">
        <CardContent>
          <form className="space-y-4" onSubmit={formik.handleSubmit}>
            {/* Upload Images */}
            <Input
              type="file"
              name="images"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
            />

            {/* Book Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Input
                  name="title"
                  placeholder="Book Title"
                  value={formik.values.title}
                  onChange={formik.handleChange}
                />
                {formik.touched.title && formik.errors.title && (
                  <p className="text-red-500 text-sm">{formik.errors.title}</p>
                )}
              </div>
              <div>
                <Input
                  name="category"
                  placeholder="Category"
                  value={formik.values.category}
                  onChange={formik.handleChange}
                />
                {formik.touched.category && formik.errors.category && (
                  <p className="text-red-500 text-sm">
                    {formik.errors.category}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                name="condition"
                placeholder="Condition"
                value={formik.values.condition}
                onChange={formik.handleChange}
              />
              <Input
                name="classType"
                placeholder="Class Type"
                value={formik.values.classType}
                onChange={formik.handleChange}
              />
            </div>

            <Input
              name="subject"
              placeholder="Subject"
              value={formik.values.subject}
              onChange={formik.handleChange}
            />

            <div className="grid grid-cols-3 gap-4">
              <Input
                name="price"
                type="number"
                placeholder="Price"
                value={formik.values.price}
                onChange={formik.handleChange}
              />
              <Input
                name="finalPrice"
                type="number"
                placeholder="Final Price"
                value={formik.values.finalPrice}
                onChange={formik.handleChange}
              />
              <Input
                name="shippingCharge"
                type="number"
                placeholder="Shipping Charge"
                value={formik.values.shippingCharge}
                onChange={formik.handleChange}
              />
            </div>

            <Input
              name="author"
              placeholder="Author"
              value={formik.values.author}
              onChange={formik.handleChange}
            />
            <Input
              name="edition"
              placeholder="Edition"
              value={formik.values.edition}
              onChange={formik.handleChange}
            />
            <Textarea
              name="description"
              placeholder="Description"
              value={formik.values.description}
              onChange={formik.handleChange}
            />

            {/* Payment Details */}
            <h3 className="font-semibold">Payment Details</h3>
            <div className="grid grid-cols-3 gap-4">
              <Input
                name="bankDetails.accountNumber"
                placeholder="Bank Account Number"
                value={formik.values.bankDetails.accountNumber}
                onChange={formik.handleChange}
              />
              <Input
                name="bankDetails.ifscCode"
                placeholder="IFSC Code"
                value={formik.values.bankDetails.ifscCode}
                onChange={formik.handleChange}
              />
              <Input
                name="bankDetails.bankName"
                placeholder="Bank Name"
                value={formik.values.bankDetails.bankName}
                onChange={formik.handleChange}
              />
            </div>

            {/* Seller Info */}
            <h3 className="font-semibold">Seller Info</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input
                name="seller.name"
                placeholder="Your Name"
                value={formik.values.seller.name}
                onChange={formik.handleChange}
              />
              <Input
                name="seller.contact"
                placeholder="Contact Number"
                value={formik.values.seller.contact}
                onChange={formik.handleChange}
              />
            </div>

            <Button type="submit" className="w-full mt-4">
              Submit Book
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
