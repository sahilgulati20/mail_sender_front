import React, { useState } from "react";
import {
  Mail,
  X,
  AlertCircle,
  LogIn,
  ShieldCheck,
  KeyRound,
  ArrowLeft,
  Loader2,
} from "lucide-react";

// -----------------------
// Reusable Components
// -----------------------

function Button({
  children,
  className = "",
  variant = "default",
  size = "default",
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-lg font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses = {
    default: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500",
    primary:
      "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white focus:ring-blue-500",
    outline:
      "border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-700",
    ghost:
      "bg-transparent hover:bg-gray-100 text-gray-700 focus:ring-blue-500 dark:text-gray-300 dark:hover:bg-gray-800",
  };

  const sizeClasses = {
    default: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
    icon: "p-2",
  };

  return (
    <button
      {...props}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </button>
  );
}

function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border bg-clip-padding backdrop-filter backdrop-blur-xl bg-opacity-60 
                  border-gray-200 bg-white 
                  dark:border-gray-700 dark:bg-gray-800/60 
                  shadow-xl overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

function CardContent({ children, className = "" }) {
  return <div className={`p-6 md:p-8 ${className}`}>{children}</div>;
}

function AlertMessage({ message, type = "error", onClose }) {
  if (!message) return null;

  const colors = {
    error: "bg-red-100 border-red-400 text-red-700 dark:bg-red-900/50 dark:border-red-700 dark:text-red-200",
    success: "bg-green-100 border-green-400 text-green-700 dark:bg-green-900/50 dark:border-green-700 dark:text-green-200",
  };

  return (
    <div
      className={`border rounded-lg p-4 mb-6 flex items-center justify-between ${colors[type]}`}
      role="alert"
    >
      <div className="flex items-center">
        <AlertCircle className="h-5 w-5 mr-3" />
        <span className="font-medium">{message}</span>
      </div>
      <button onClick={onClose} className="p-1 rounded-full hover:bg-red-200 dark:hover:bg-red-800">
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}

const FormInput = ({
  id,
  label,
  value,
  onChange,
  placeholder,
  className = "",
  ...props
}) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium mb-1.5">
      {label}
    </label>
    <input
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full p-3 rounded-lg border bg-gray-50 border-gray-300 
                  focus:outline-none focus:ring-2 focus:ring-blue-500 
                  dark:bg-gray-700 dark:border-gray-600 dark:text-white 
                  dark:placeholder-gray-400 ${className}`}
      {...props}
    />
  </div>
);

// -----------------------
// 1. LOGIN PAGE
// -----------------------
function LoginPage({ onEmailSubmit, loading, error, setError }) {
  const [email, setEmail] = useState("");

  // ✅ Use Vite env variable safely
  const allowedEmailsList = (
    import.meta.env.VITE_ALLOWED_EMAILS || ""
  )
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  const handleLogin = (e) => {
    e.preventDefault();
    setError(null);

    if (allowedEmailsList.includes(email.toLowerCase())) {
      onEmailSubmit(email);
    } else {
      setError("Access Denied. Please contact an administrator.");
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent>
        <div className="text-center">
          <ShieldCheck className="w-16 h-16 text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Authorized Access</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Please enter your email to verify your identity.
          </p>
        </div>

        <AlertMessage message={error} type="error" onClose={() => setError(null)} />

        <form onSubmit={handleLogin} className="space-y-6 mt-8">
          <FormInput
            id="email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your-email@example.com"
            required
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Sending OTP...
              </>
            ) : (
              <>
                <LogIn className="mr-2 h-5 w-5" />
                Send OTP
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

// -----------------------
// 2. OTP PAGE
// -----------------------
function OtpPage({ email, onVerify, onGoBack, loading, error, setError }) {
  const [otp, setOtp] = useState("");
  const MOCK_OTP = "123456";

  const handleVerify = (e) => {
    e.preventDefault();
    setError(null);

    if (otp === MOCK_OTP) {
      onVerify();
    } else {
      setError("Invalid OTP. Please try again.");
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent>
        <div className="text-center">
          <KeyRound className="w-16 h-16 text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Check Your Email</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            We sent a 6-digit code to <strong>{email}</strong>
          </p>
          <p className="text-xs text-blue-500 mt-2">
            (Mock OTP for demo: <strong>123456</strong>)
          </p>
        </div>

        <AlertMessage message={error} type="error" onClose={() => setError(null)} />

        <form onSubmit={handleVerify} className="space-y-6 mt-8">
          <FormInput
            id="otp"
            label="OTP Code"
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="123456"
            required
            maxLength={6}
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <ShieldCheck className="mr-2 h-5 w-5" />
                Verify & Log In
              </>
            )}
          </Button>
        </form>

        <Button
          onClick={onGoBack}
          variant="ghost"
          size="default"
          className="w-full mt-4"
          disabled={loading}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Go Back
        </Button>
      </CardContent>
    </Card>
  );
}

// -----------------------
// 3. MAIN AUTH CONTROLLER
// -----------------------
function AuthManager({ onLoginSuccess }) {
  const [page, setPage] = useState("login");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleEmailSubmit = (submittedEmail) => {
    setLoading(true);
    setError(null);
    setTimeout(() => {
      setEmail(submittedEmail);
      setPage("otp");
      setLoading(false);
    }, 1500);
  };

  const handleOtpVerify = () => {
    setLoading(true);
    setError(null);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess();
    }, 1500);
  };

  const handleGoBack = () => {
    setPage("login");
    setEmail("");
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-950 dark:to-blue-950 text-gray-900 dark:text-gray-100 p-4 md:p-8 font-sans transition-colors duration-300 relative overflow-hidden flex items-center justify-center">
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-200 rounded-full opacity-30 -translate-x-16 -translate-y-16 blur-2xl dark:bg-blue-800"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-200 rounded-full opacity-30 translate-x-16 translate-y-16 blur-2xl dark:bg-purple-800"></div>

      <div className="relative z-10 w-full">
        {page === "login" ? (
          <LoginPage
            onEmailSubmit={handleEmailSubmit}
            loading={loading}
            error={error}
            setError={setError}
          />
        ) : (
          <OtpPage
            email={email}
            onVerify={handleOtpVerify}
            onGoBack={handleGoBack}
            loading={loading}
            error={error}
            setError={setError}
          />
        )}
      </div>
    </div>
  );
}

export default AuthManager;
