"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Mail,
  Lock,
  User,
  Loader2,
  CheckCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import {
  useLoginMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
} from "../../store/api"; // ✅ import RTK Query hooks
import { useDispatch } from "react-redux";
import { setUser, authStatus } from "../../store/slice/userSlice";
import { useRouter } from "next/navigation";

interface LoginFormData {
  email: string;
  password: string;
}
interface SignupFormData {
  name: string;
  email: string;
  password: string;
  agreeTerms?: boolean;
}
interface ForgotFormData {
  email: string;
}
interface LoginProps {
  isLoginOpen: boolean;
  setIsLoginOpen: (open: boolean) => void;
}

const AuthPage: React.FC<LoginProps> = ({ isLoginOpen, setIsLoginOpen }) => {
  const [currentTab, setCurrentTab] = useState<"login" | "signup" | "forgot">(
    "login"
  );
  const [showPassword, setShowPassword] = useState(false);

  const [forgotSuccess, setForgotSuccess] = useState(false);

  const [loginServerError, setLoginServerError] = useState<string | null>(null);
  const [signupServerError, setSignupServerError] = useState<string | null>(
    null
  );
  const [forgotServerError, setForgotServerError] = useState<string | null>(
    null
  );

  const dispatch = useDispatch();
  const router = useRouter();
  // =============================
  // API Mutations
  // =============================
  const [login, { isLoading: loginLoading }] = useLoginMutation();
  const [registerUser, { isLoading: signupLoading }] = useRegisterMutation();
  const [forgotPassword, { isLoading: forgotLoading }] =
    useForgotPasswordMutation();

  const [googleLoading, setGoogleLoading] = useState(false);

  // =============================
  // React Hook Form
  // =============================
  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginError },
    reset: resetLoginForm,
  } = useForm<LoginFormData>();

  const {
    register: registerSignup,
    handleSubmit: handleSignupSubmit,
    formState: { errors: signupError },
    reset: resetSignupForm,
  } = useForm<SignupFormData>();

  const {
    register: registerForgot,
    handleSubmit: handleForgotSubmit,
    formState: { errors: forgotError },
    reset: resetForgotForm,
  } = useForm<ForgotFormData>();

  // =============================
  // Handlers
  // =============================
  const handleLogin = async (data: LoginFormData) => {
    setLoginServerError(null);
    try {
      const res = await login(data).unwrap();
      // ✅ Token ko save karo localStorage me
      if (res.token) {
        localStorage.setItem("token", res.token);
      }
      dispatch(setUser(res.user));
      dispatch(authStatus());
      setIsLoginOpen(false);
      resetLoginForm(); // Reset form after success
      // ✅ Redirect to dashboard ("/")
      window.location.href = "/";
    } catch (err: any) {
      console.error("Login failed:", err);
      setLoginServerError(err.data?.message || "Login failed");
    }
  };

  const handleSignup = async (data: SignupFormData) => {
    setSignupServerError(null);
    try {
      const res = await registerUser(data).unwrap();
      setCurrentTab("login");
      resetSignupForm(); // Reset form after success
    } catch (err: any) {
      console.error("Signup failed:", err);
      setSignupServerError(err.data?.message || "Signup failed");
    }
  };

  const handleForgot = async (data: ForgotFormData) => {
    setForgotServerError(null);
    try {
      const res = await forgotPassword(data).unwrap();
      setForgotSuccess(true);
      resetForgotForm(); // Reset form after success
    } catch (err: any) {
      console.error("Forgot password error:", err);
      setForgotServerError(err.data?.message || "Something went wrong");
    }
  };

  const handleGoogleLogin = () => {
    setGoogleLoading(true);
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/google`; // ✅ redirect to backend Google OAuth
  };

  return (
    <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
      <DialogContent className="sm:max-w-[425px] p-6">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold mb-4">
            Welcome to Book Kart
          </DialogTitle>

          <Tabs
            value={currentTab}
            onValueChange={(value) =>
              setCurrentTab(value as "login" | "signup" | "forgot")
            }
          >
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
              <TabsTrigger value="forgot">Forgot</TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab + (forgotSuccess ? "-success" : "")}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* ---------------- LOGIN ---------------- */}
                <TabsContent value="login" className="space-y-4">
                  <form
                    onSubmit={handleLoginSubmit(handleLogin)}
                    className="space-y-4"
                  >
                    <div className="relative">
                      <Mail
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                        size={20}
                      />
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        className="pl-10"
                        {...registerLogin("email", {
                          required: "Email is required",
                        })}
                      />
                    </div>
                    {loginError.email && (
                      <p className="text-red-500 text-sm">
                        {loginError.email.message}
                      </p>
                    )}

                    <div className="relative">
                      <Lock
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                        size={20}
                      />
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        className="pl-10 pr-10"
                        onCopy={(e) => e.preventDefault()}
                        onPaste={(e) => e.preventDefault()}
                        {...registerLogin("password", {
                          required: "Password is required",
                        })}
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                    {loginError.password && (
                      <p className="text-red-500 text-sm">
                        {loginError.password.message}
                      </p>
                    )}
                    {loginServerError && (
                      <p className="text-red-500 text-sm">{loginServerError}</p>
                    )}

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={loginLoading}
                    >
                      {loginLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Logging in...
                        </>
                      ) : (
                        "Login"
                      )}
                    </Button>
                  </form>

                  {/* Divider */}
                  <div className="flex items-center my-4">
                    <div className="flex-1 h-px bg-gray-300" />
                    <span className="px-2 text-gray-500 text-sm">or</span>
                    <div className="flex-1 h-px bg-gray-300" />
                  </div>

                  {/* Google login */}
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleGoogleLogin}
                    disabled={googleLoading}
                  >
                    {googleLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <img
                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                        alt="Google"
                        className="w-5 h-5 mr-2"
                      />
                    )}
                    {googleLoading ? "Connecting..." : "Continue with Google"}
                  </Button>

                  {/* Extra links */}
                  <div className="flex justify-between text-sm mt-3">
                    <a
                      href="/terms-of-use"
                      className="text-blue-600 hover:underline"
                    >
                      Terms of Use
                    </a>
                    <a
                      href="/privacy-policy"
                      className="text-blue-600 hover:underline"
                    >
                      Privacy & Policy
                    </a>
                  </div>
                </TabsContent>

                {/* ---------------- SIGNUP ---------------- */}
                <TabsContent value="signup" className="space-y-4">
                  <form
                    onSubmit={handleSignupSubmit(handleSignup)}
                    className="space-y-4"
                  >
                    <div className="relative">
                      <User
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                        size={20}
                      />
                      <Input
                        type="text"
                        placeholder="Full Name"
                        className="pl-10"
                        {...registerSignup("name", {
                          required: "Name is required",
                        })}
                      />
                    </div>
                    {signupError.name && (
                      <p className="text-red-500 text-sm">
                        {signupError.name.message}
                      </p>
                    )}

                    <div className="relative">
                      <Mail
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                        size={20}
                      />
                      <Input
                        type="email"
                        placeholder="Email"
                        className="pl-10"
                        {...registerSignup("email", {
                          required: "Email is required",
                        })}
                      />
                    </div>
                    {signupError.email && (
                      <p className="text-red-500 text-sm">
                        {signupError.email.message}
                      </p>
                    )}

                    <div className="relative">
                      <Lock
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                        size={20}
                      />
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        className="pl-10 pr-10"
                        onCopy={(e) => e.preventDefault()}
                        onPaste={(e) => e.preventDefault()}
                        {...registerSignup("password", {
                          required: "Password is required",
                          minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                          },
                        })}
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                    {signupError.password && (
                      <p className="text-red-500 text-sm">
                        {signupError.password.message}
                      </p>
                    )}
                    {signupServerError && (
                      <p className="text-red-500 text-sm">
                        {signupServerError}
                      </p>
                    )}

                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        {...registerSignup("agreeTerms", {
                          required:
                            "You must agree to the terms and conditions",
                        })}
                        className="mr-2"
                      />
                      <label className="text-sm text-gray-700">
                        I agree to the{" "}
                        <a
                          href="/terms-of-use"
                          className="text-blue-600 hover:underline"
                        >
                          Terms
                        </a>{" "}
                        &
                        <a
                          href="/privacy-policy"
                          className="text-blue-600 hover:underline ml-1"
                        >
                          Privacy
                        </a>
                      </label>
                    </div>
                    {signupError.agreeTerms && (
                      <p className="text-red-500 text-sm">
                        {signupError.agreeTerms.message}
                      </p>
                    )}

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={signupLoading}
                    >
                      {signupLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Registering...
                        </>
                      ) : (
                        "Register"
                      )}
                    </Button>
                  </form>
                </TabsContent>

                {/* ---------------- FORGOT ---------------- */}
                <TabsContent value="forgot" className="space-y-4">
                  {!forgotSuccess ? (
                    <form
                      onSubmit={handleForgotSubmit(handleForgot)}
                      className="space-y-4"
                    >
                      <div className="relative">
                        <Mail
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                          size={20}
                        />
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          className="pl-10"
                          {...registerForgot("email", {
                            required: "Email is required",
                          })}
                        />
                      </div>
                      {forgotError.email && (
                        <p className="text-red-500 text-sm">
                          {forgotError.email.message}
                        </p>
                      )}
                      {forgotServerError && (
                        <p className="text-red-500 text-sm">
                          {forgotServerError}
                        </p>
                      )}

                      <Button
                        type="submit"
                        className="w-full"
                        disabled={forgotLoading}
                      >
                        {forgotLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          "Send Reset Link"
                        )}
                      </Button>
                      <div className="text-center">
                        <label className="text-sm text-gray-700">
                          By clicking agree, you agree to our{" "}
                          <a
                            href="/terms-of-use"
                            className="text-blue-600 hover:underline"
                          >
                            Terms
                          </a>{" "}
                          &
                          <a
                            href="/privacy-policy"
                            className="text-blue-600 hover:underline ml-1"
                          >
                            Privacy
                          </a>
                        </label>
                      </div>
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center space-y-4"
                    >
                      <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
                      <h3 className="text-xl font-semibold text-gray-700">
                        Reset Link Sent
                      </h3>
                      <p className="text-gray-500">
                        We have sent a password reset link to your email. Please
                        check your inbox and follow the instructions.
                      </p>
                      <Button
                        className="w-full"
                        onClick={() => setForgotSuccess(false)}
                      >
                        Back to Login
                      </Button>
                    </motion.div>
                  )}
                </TabsContent>
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default AuthPage;
