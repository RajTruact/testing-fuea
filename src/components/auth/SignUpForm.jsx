"use client";
import { useTheme } from "@/src/context/ThemeContext";
import Input from "../ui/input/InputField";
import Label from "../ui/input/Label";
import {
  EyeIcon,
  EyeOffIcon,
  MailIcon,
  Loader2,
  ArrowLeftIcon,
} from "lucide-react";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import * as yup from "yup";
import Image from "next/image";
import { useAuth } from "@/src/context/AuthContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

// Validation schemas
const emailSchema = yup.object().shape({
  email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email address"),
});

const otpSchema = yup.object().shape({
  otp: yup
    .string()
    .required("OTP is required")
    .length(6, "OTP must be 6 digits")
    .matches(/^\d+$/, "OTP must contain only numbers"),
});

const BASE_URL =
  "https://iitk-50035778635.development.catalystappsail.in/api/userList";

export default function OTPSignInForm() {
  const [step, setStep] = useState(1); // 1: Email entry, 2: OTP entry
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSendingOTP, setIsSendingOTP] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [resendEnabled, setResendEnabled] = useState(false);

  const { login } = useAuth();
  const router = useRouter();
  const { colors } = useTheme();
  const primary = colors?.primaryColor;

  // Countdown timer for OTP resend
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setResendEnabled(true);
    }
  }, [countdown]);

  // Handle email submission
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      await emailSchema.validate({ email }, { abortEarly: false });

      // Send OTP API call
      setIsSendingOTP(true);
      const response = await fetch(`${BASE_URL}/sendOTP`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("OTP sent to your email!");
        setStep(2);
        setCountdown(60); // 60 seconds countdown
        setResendEnabled(false);
      } else {
        toast.error(data.message || "Failed to send OTP");
        setErrors({ email: data.message });
      }
    } catch (error) {
      const newErrors = {};
      if (error.inner) {
        error.inner.forEach((err) => {
          newErrors[err.path] = err.message;
        });
      } else {
        newErrors.email = error.message || "Failed to send OTP";
      }
      setErrors(newErrors);
    } finally {
      setIsSubmitting(false);
      setIsSendingOTP(false);
    }
  };

  // Handle OTP input change
  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }

    // Clear error
    if (errors.otp) {
      setErrors((prev) => ({ ...prev, otp: "" }));
    }
  };

  // Handle OTP backspace
  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  // Handle OTP paste
  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    if (/^\d{6}$/.test(pastedData)) {
      const otpArray = pastedData.split("").slice(0, 6);
      setOtp(otpArray);

      // Focus last input
      const lastInput = document.getElementById("otp-5");
      if (lastInput) lastInput.focus();
    }
  };

  // Resend OTP
  const handleResendOTP = async () => {
    if (!resendEnabled) return;

    setIsSendingOTP(true);
    setErrors({});

    try {
      const response = await fetch(`${BASE_URL}/sendOTP`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("New OTP sent to your email!");
        setOtp(["", "", "", "", "", ""]);
        setCountdown(60);
        setResendEnabled(false);

        // Focus first OTP input
        const firstInput = document.getElementById("otp-0");
        if (firstInput) firstInput.focus();
      } else {
        toast.error(data.message || "Failed to resend OTP");
      }
    } catch (error) {
      toast.error("Failed to resend OTP");
    } finally {
      setIsSendingOTP(false);
    }
  };

  // Handle OTP verification
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    const otpString = otp.join("");

    try {
      await otpSchema.validate({ otp: otpString }, { abortEarly: false });

      // Verify OTP API call
      const response = await fetch(`${BASE_URL}/login2`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          otp: otpString,
        }),
        credentials: "include", // Important for cookies
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Logged in successfully!");

        // Update auth context if needed
        if (login) {
          await login(email, otpString);
        }

        // Redirect based on role or to dashboard
        if (data.data?.Role) {
          router.push(`/superadmin`);
        } else {
          router.push("/signup");
        }
      } else {
        toast.error(data.message || "Invalid OTP");
        setErrors({ otp: data.message });
        // Clear OTP on error
        setOtp(["", "", "", "", "", ""]);
        const firstInput = document.getElementById("otp-0");
        if (firstInput) firstInput.focus();
      }
    } catch (error) {
      const newErrors = {};
      if (error.inner) {
        error.inner.forEach((err) => {
          newErrors[err.path] = err.message;
        });
      } else {
        newErrors.otp = error.message || "Verification failed";
      }
      setErrors(newErrors);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Go back to email step
  const handleBackToEmail = () => {
    setStep(1);
    setErrors({});
    setOtp(["", "", "", "", "", ""]);
  };

  return (
    <div className="flex flex-col flex-1 lg:w-1/2 w-full overflow-y-auto no-scrollbar">
      {/* Logo Section */}
      <div className="flex items-center justify-center w-full pt-8">
        <div className="relative w-32 h-32 md:w-40 md:h-40">
          <Image
            src="https://www.iitk.ac.in/dora/newsletters/2020/december/images/logo.png"
            alt="IITK Logo"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Sign In Form Section */}
      <div className="flex flex-col justify-center flex-1 w-full max-w-md px-4 mx-auto">
        <div>
          <div className="mb-6 sm:mb-8">
            <h1 className="mb-2 text-xl font-semibold text-center text-gray-800 md:text-2xl dark:text-white/90">
              {step === 1 ? "Sign In" : "Verify OTP"}
            </h1>
            <p className="text-sm text-center text-gray-500 dark:text-gray-400">
              {step === 1
                ? "Enter your email to receive OTP"
                : `Enter the 6-digit OTP sent to ${email}`}
            </p>
          </div>

          {step === 1 ? (
            // Email Entry Step
            <form onSubmit={handleEmailSubmit}>
              <div className="space-y-5">
                {/* Email Input */}
                <div>
                  <Label htmlFor="email">
                    Email<span className="text-error-500">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      type="email"
                      id="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      disabled={isSubmitting}
                    />
                    <MailIcon className="absolute w-5 h-5 text-gray-400 transform -translate-y-1/2 right-4 top-1/2" />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-sm text-error-500">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting || isSendingOTP}
                    className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg shadow-theme-xs disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ background: primary }}
                  >
                    {isSendingOTP ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Sending OTP...
                      </>
                    ) : (
                      "Send OTP"
                    )}
                  </button>
                </div>
              </div>
            </form>
          ) : (
            // OTP Entry Step
            <form onSubmit={handleOtpSubmit}>
              <div className="space-y-5">
                {/* OTP Inputs */}
                <div>
                  <Label htmlFor="otp-0">
                    OTP<span className="text-error-500">*</span>
                  </Label>
                  <div className="flex justify-between gap-2">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        pattern="\d"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        onPaste={index === 0 ? handleOtpPaste : undefined}
                        className="w-full h-12 text-2xl font-semibold text-center border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        disabled={isSubmitting}
                        autoFocus={index === 0}
                      />
                    ))}
                  </div>
                  {errors.otp && (
                    <p className="mt-1 text-sm text-error-500">{errors.otp}</p>
                  )}
                </div>

                {/* Countdown and Resend */}
                <div className="text-center">
                  {countdown > 0 ? (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Resend OTP in {countdown} seconds
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendOTP}
                      disabled={!resendEnabled || isSendingOTP}
                      className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSendingOTP ? (
                        <span className="flex items-center justify-center">
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Resending...
                        </span>
                      ) : (
                        "Resend OTP"
                      )}
                    </button>
                  )}
                </div>

                {/* Back to Email Button */}
                <div>
                  <button
                    type="button"
                    onClick={handleBackToEmail}
                    disabled={isSubmitting}
                    className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-gray-700 transition bg-gray-100 rounded-lg hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 disabled:opacity-50"
                  >
                    <ArrowLeftIcon className="w-4 h-4 mr-2" />
                    Back to Email
                  </button>
                </div>

                {/* Verify OTP Button */}
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting || otp.some((digit) => digit === "")}
                    className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg shadow-theme-xs disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ background: primary }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      "Verify OTP"
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
// "use client";
// import { useTheme } from "@/src/context/ThemeContext";
// import Checkbox from "../ui/input/Checkbox";
// import Input from "../ui/input/InputField";
// import Label from "../ui/input/Label";
// import { ChevronLeftIcon } from "lucide-react";
// import { EyeIcon, EyeOffIcon as EyeCloseIcon } from "lucide-react";
// import Link from "next/link";
// import React, { useState } from "react";
// import * as yup from "yup";
// import Image from "next/image";

// // Validation schema
// const formSchema = yup.object().shape({
//   firstName: yup
//     .string()
//     .required("First name is required")
//     .min(2, "First name must be at least 2 characters")
//     .max(50, "First name must be less than 50 characters")
//     .matches(/^[a-zA-Z\s]+$/, "First name can only contain letters and spaces"),

//   lastName: yup
//     .string()
//     .required("Last name is required")
//     .min(2, "Last name must be at least 2 characters")
//     .max(50, "Last name must be less than 50 characters")
//     .matches(/^[a-zA-Z\s]+$/, "Last name can only contain letters and spaces"),

//   email: yup
//     .string()
//     .required("Email is required")
//     .email("Please enter a valid email address"),

//   password: yup
//     .string()
//     .required("Password is required")
//     .min(8, "Password must be at least 8 characters")
//     .matches(
//       /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
//       "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
//     ),

//   termsAccepted: yup
//     .boolean()
//     .oneOf([true], "You must accept the terms and conditions")
//     .required("You must accept the terms and conditions"),
// });

// export default function SignUpForm() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [isChecked, setIsChecked] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     password: "",
//     termsAccepted: false,
//   });

//   const { colors } = useTheme();
//   const primary = colors?.primaryColor;

//   const handleInputChange = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     // Clear error when user starts typing
//     if (errors[field]) {
//       setErrors((prev) => ({ ...prev, [field]: "" }));
//     }
//   };

//   const validateField = async (field, value) => {
//     try {
//       await formSchema.validateAt(field, { [field]: value });
//       setErrors((prev) => ({ ...prev, [field]: "" }));
//     } catch (error) {
//       setErrors((prev) => ({ ...prev, [field]: error.message }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     try {
//       await formSchema.validate(formData, { abortEarly: false });
//       // Form is valid, proceed with submission
//       console.log("Form data:", formData);
//       // Add your API call here
//       setErrors({});
//     } catch (error) {
//       const newErrors = {};
//       error.inner.forEach((err) => {
//         newErrors[err.path] = err.message;
//       });
//       setErrors(newErrors);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="flex flex-col flex-1 lg:w-1/2 w-full overflow-y-auto no-scrollbar">
//       <div className="w-full max-w-md sm:pt-10 mx-auto mb-0">
//         <Link
//           href="/"
//           className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
//         >
//           <ChevronLeftIcon />
//           Back to dashboard
//         </Link>
//       </div>
//       <div className="flex flex-col items-center -mb-8">
//         <div className="flex items-center justify-center w-full h-full -mb-8">
//           <div className="relative w-40 h-40">
//             <Image
//               src="https://www.truact.in/Truact_logo_reverse-01.png"
//               alt="Truact Logo"
//               fill
//               className="object-contain"
//               priority
//             />
//           </div>
//         </div>
//         <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
//           Create your account to get started
//         </p>
//       </div>

//       <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
//         <div>
//           <div className="mb-5 sm:mb-8">
//             <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
//               Sign Up
//             </h1>
//             <p className="text-sm text-gray-500 dark:text-gray-400">
//               Enter your email and password to sign up!
//             </p>
//           </div>
//           <div>
//             <form onSubmit={handleSubmit}>
//               <div className="space-y-5">
//                 <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//                   {/* First Name */}
//                   <div className="sm:col-span-1">
//                     <Label htmlFor="firstName">
//                       First Name<span className="text-error-500">*</span>
//                     </Label>
//                     <Input
//                       type="text"
//                       id="firstName"
//                       placeholder="Enter your first name"
//                       value={formData.firstName}
//                       onChange={(e) =>
//                         handleInputChange("firstName", e.target.value)
//                       }
//                       onBlur={() =>
//                         validateField("firstName", formData.firstName)
//                       }
//                     />
//                     {errors.firstName && (
//                       <p className="mt-1 text-sm text-error-500">
//                         {errors.firstName}
//                       </p>
//                     )}
//                   </div>

//                   {/* Last Name */}
//                   <div className="sm:col-span-1">
//                     <Label htmlFor="lastName">
//                       Last Name<span className="text-error-500">*</span>
//                     </Label>
//                     <Input
//                       type="text"
//                       id="lastName"
//                       placeholder="Enter your last name"
//                       value={formData.lastName}
//                       onChange={(e) =>
//                         handleInputChange("lastName", e.target.value)
//                       }
//                       onBlur={() =>
//                         validateField("lastName", formData.lastName)
//                       }
//                     />
//                     {errors.lastName && (
//                       <p className="mt-1 text-sm text-error-500">
//                         {errors.lastName}
//                       </p>
//                     )}
//                   </div>
//                 </div>

//                 {/* Email */}
//                 <div>
//                   <Label htmlFor="email">
//                     Email<span className="text-error-500">*</span>
//                   </Label>
//                   <Input
//                     type="email"
//                     id="email"
//                     placeholder="Enter your email"
//                     value={formData.email}
//                     onChange={(e) => handleInputChange("email", e.target.value)}
//                     onBlur={() => validateField("email", formData.email)}
//                   />
//                   {errors.email && (
//                     <p className="mt-1 text-sm text-error-500">
//                       {errors.email}
//                     </p>
//                   )}
//                 </div>

//                 {/* Password */}
//                 <div>
//                   <Label htmlFor="password">
//                     Password<span className="text-error-500">*</span>
//                   </Label>
//                   <div className="relative">
//                     <Input
//                       id="password"
//                       placeholder="Enter your password"
//                       type={showPassword ? "text" : "password"}
//                       value={formData.password}
//                       onChange={(e) =>
//                         handleInputChange("password", e.target.value)
//                       }
//                       onBlur={() =>
//                         validateField("password", formData.password)
//                       }
//                     />
//                     <span
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
//                     >
//                       {showPassword ? (
//                         <EyeIcon className="fill-gray-500 dark:fill-gray-400" />
//                       ) : (
//                         <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400" />
//                       )}
//                     </span>
//                   </div>
//                   {errors.password && (
//                     <p className="mt-1 text-sm text-error-500">
//                       {errors.password}
//                     </p>
//                   )}
//                 </div>

//                 {/* Checkbox */}
//                 <div className="flex items-start gap-3">
//                   <Checkbox
//                     className="w-5 h-5 mt-0.5"
//                     checked={formData.termsAccepted}
//                     onChange={(checked) => {
//                       handleInputChange("termsAccepted", checked);
//                       validateField("termsAccepted", checked);
//                     }}
//                   />
//                   <div>
//                     <p className="inline-block font-normal text-gray-500 dark:text-gray-400">
//                       By creating an account means you agree to the{" "}
//                       <span className="text-gray-800 dark:text-white/90">
//                         Terms and Conditions,
//                       </span>{" "}
//                       and our{" "}
//                       <span className="text-gray-800 dark:text-white">
//                         Privacy Policy
//                       </span>
//                     </p>
//                     {errors.termsAccepted && (
//                       <p className="mt-1 text-sm text-error-500">
//                         {errors.termsAccepted}
//                       </p>
//                     )}
//                   </div>
//                 </div>

//                 {/* Button */}
//                 <div>
//                   <button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg shadow-theme-xs disabled:opacity-50 disabled:cursor-not-allowed"
//                     style={{ background: primary }}
//                   >
//                     {isSubmitting ? "Signing Up..." : "Sign Up"}
//                   </button>
//                 </div>
//               </div>
//             </form>

//             <div className="mt-5">
//               <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
//                 Already have an account?{" "}
//                 <Link
//                   href="/login"
//                   className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
//                 >
//                   Log In
//                 </Link>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
