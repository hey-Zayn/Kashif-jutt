"use client";
import React, { useRef, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Link,
  CircularProgress,
  Snackbar,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useRouter } from "next/navigation";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import SendIcon from "@mui/icons-material/Send";

const Background = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  width: "100vw",
  backgroundColor: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  position: "relative",
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
  },
}));

const Card = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(6),
  borderRadius: "16px",
  backgroundColor: "#fff",
  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.08)",
  minWidth: 400,
  maxWidth: "95vw",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  border: "1px solid rgba(0, 0, 0, 0.05)",
  position: "relative",
  overflow: "hidden",
  [theme.breakpoints.down("sm")]: {
    minWidth: "unset",
    padding: theme.spacing(3),
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "6px",
    backgroundColor: "#ff6d00",
  },
}));

const AnimatedShape = styled(Box)(({ size, color, top, left, rotate, theme }) => ({
  position: "absolute",
  width: size,
  height: size,
  background: color,
  top,
  left,
  opacity: 0.08,
  zIndex: 0,
  borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
  transform: `rotate(${rotate}deg)`,
  pointerEvents: "none",
  [theme.breakpoints.down("sm")]: {
    display: "none",
  },
}));

function generateVerificationCode() {
  // 6 digit numeric code
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export default function RegisterPage() {
  const cardRef = useRef();
  const titleRef = useRef();
  const formRef = useRef();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    verificationCode: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Verification code state
  const [sentCode, setSentCode] = useState("");
  const [showVerificationInput, setShowVerificationInput] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const [verifying, setVerifying] = useState(false);

  // Snackbar for notifications
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // Step: 0 = form, 1 = verification
  const [step, setStep] = useState(0);

  const validateForm = () => {
    const newErrors = {};
    if (!form.name) {
      newErrors.name = "Name is required";
    }
    if (!form.username) {
      newErrors.username = "Username is required";
    } else if (!/^[a-zA-Z0-9_]{3,20}$/.test(form.username)) {
      newErrors.username = "Username must be 3-20 characters, letters, numbers, or _";
    }
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setErrors((prev) => ({
      ...prev,
      [e.target.name]: undefined,
    }));
    if (e.target.name === "verificationCode") {
      // clear error on typing
      setErrors((prev) => ({
        ...prev,
        verificationCode: undefined,
      }));
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrors({});
    setSubmitting(true);

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitting(false);
      return;
    }

    // Send verification code
    setSendingCode(true);
    const code = generateVerificationCode();
    try {
      const res = await fetch("/api/sendVerification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email,
          code,
        }),
      });
      if (!res.ok) {
        let errorMsg = "Failed to send verification code.";
        try {
          const data = await res.json();
          if (data && data.error) {
            errorMsg = data.error;
          }
        } catch (err) {}
        setSnackbar({
          open: true,
          message: errorMsg,
          severity: "error",
        });
        setSendingCode(false);
        setSubmitting(false);
        return;
      }
      setSentCode(code);
      setShowVerificationInput(true);
      setStep(1);
      setSnackbar({
        open: true,
        message: "Verification code sent to your email.",
        severity: "success",
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: "Network error. Please try again.",
        severity: "error",
      });
    }
    setSendingCode(false);
    setSubmitting(false);
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setErrors({});
    setVerifying(true);

    if (!form.verificationCode) {
      setErrors({ verificationCode: "Verification code is required" });
      setVerifying(false);
      return;
    }
    if (form.verificationCode !== sentCode) {
      setErrors({ verificationCode: "Invalid verification code" });
      setVerifying(false);
      return;
    }

    // Register user
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          username: form.username,
          password: form.password,
        }),
      });

      if (!res.ok) {
        let errorMsg = "Registration failed. Please try again.";
        try {
          const data = await res.json();
          if (data && data.error) {
            errorMsg = data.error;
          }
        } catch (err) {}
        setSnackbar({
          open: true,
          message: errorMsg,
          severity: "error",
        });
        setVerifying(false);
        return;
      }

      // Registration successful
      setSnackbar({
        open: true,
        message: "Registration successful!",
        severity: "success",
      });
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (err) {
      setSnackbar({
        open: true,
        message: "Network error. Please try again.",
        severity: "error",
      });
    }
    setVerifying(false);
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <Background>
      {/* Abstract background shapes */}
      <AnimatedShape
        size="300px"
        color="#ff6d00"
        top="10%"
        left="10%"
        rotate="45"
      />
      <AnimatedShape
        size="400px"
        color="#ff6d00"
        top="60%"
        left="80%"
        rotate="120"
      />
      <AnimatedShape
        size="200px"
        color="#ff6d00"
        top="80%"
        left="15%"
        rotate="20"
      />

      <Card elevation={0} ref={cardRef}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 4,
            zIndex: 1,
          }}
        >
          <Typography
            ref={titleRef}
            variant="h4"
            fontWeight={700}
            color="#000"
            sx={{
              letterSpacing: "0.5px",
              mb: 1,
              textAlign: "center",
            }}
          >
            Create Account
          </Typography>
          <Typography
            variant="subtitle1"
            color="rgba(0,0,0,0.6)"
            sx={{ fontWeight: 400, textAlign: "center" }}
          >
            Sign up to get started
          </Typography>
        </Box>

        {/* Step 0: Registration Form */}
        {step === 0 && (
          <Box
            component="form"
            ref={formRef}
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 2,
              zIndex: 1,
            }}
            autoComplete="off"
            onSubmit={handleSignUp}
          >
            <TextField
              label="Name"
              name="name"
              variant="outlined"
              fullWidth
              value={form.name}
              onChange={handleChange}
              error={!!errors.name}
              helperText={errors.name}
              InputProps={{
                style: { color: "#000" },
              }}
              InputLabelProps={{
                style: { color: "rgba(0,0,0,0.6)" },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "rgba(0,0,0,0.1)",
                    borderRadius: "8px",
                  },
                  "&:hover fieldset": {
                    borderColor: "rgba(0,0,0,0.2)",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#ff6d00",
                    borderWidth: "1px",
                  },
                },
              }}
              autoFocus
              autoComplete="name"
            />
            <TextField
              label="Username"
              name="username"
              variant="outlined"
              fullWidth
              value={form.username}
              onChange={handleChange}
              error={!!errors.username}
              helperText={errors.username}
              InputProps={{
                style: { color: "#000" },
              }}
              InputLabelProps={{
                style: { color: "rgba(0,0,0,0.6)" },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "rgba(0,0,0,0.1)",
                    borderRadius: "8px",
                  },
                  "&:hover fieldset": {
                    borderColor: "rgba(0,0,0,0.2)",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#ff6d00",
                    borderWidth: "1px",
                  },
                },
              }}
              autoComplete="username"
            />
            <TextField
              label="Email"
              name="email"
              variant="outlined"
              fullWidth
              value={form.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
              InputProps={{
                style: { color: "#000" },
              }}
              InputLabelProps={{
                style: { color: "rgba(0,0,0,0.6)" },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "rgba(0,0,0,0.1)",
                    borderRadius: "8px",
                  },
                  "&:hover fieldset": {
                    borderColor: "rgba(0,0,0,0.2)",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#ff6d00",
                    borderWidth: "1px",
                  },
                },
              }}
              autoComplete="email"
            />
            <TextField
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              variant="outlined"
              fullWidth
              value={form.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
              InputProps={{
                style: { color: "#000" },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((show) => !show)}
                      edge="end"
                      tabIndex={-1}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              InputLabelProps={{
                style: { color: "rgba(0,0,0,0.6)" },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "rgba(0,0,0,0.1)",
                    borderRadius: "8px",
                  },
                  "&:hover fieldset": {
                    borderColor: "rgba(0,0,0,0.2)",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#ff6d00",
                    borderWidth: "1px",
                  },
                },
              }}
              autoComplete="new-password"
            />
            <TextField
              label="Confirm Password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              variant="outlined"
              fullWidth
              value={form.confirmPassword}
              onChange={handleChange}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              InputProps={{
                style: { color: "#000" },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowConfirmPassword((show) => !show)}
                      edge="end"
                      tabIndex={-1}
                    >
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              InputLabelProps={{
                style: { color: "rgba(0,0,0,0.6)" },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "rgba(0,0,0,0.1)",
                    borderRadius: "8px",
                  },
                  "&:hover fieldset": {
                    borderColor: "rgba(0,0,0,0.2)",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#ff6d00",
                    borderWidth: "1px",
                  },
                },
              }}
              autoComplete="new-password"
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{
                mt: 2,
                backgroundColor: "#ff6d00",
                color: "#fff",
                fontWeight: 600,
                letterSpacing: "0.5px",
                borderRadius: "8px",
                padding: "12px 0",
                textTransform: "none",
                fontSize: "16px",
                boxShadow: "0 4px 16px rgba(255, 109, 0, 0.3)",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "#ff8500",
                  boxShadow: "0 6px 20px rgba(255, 109, 0, 0.4)",
                  transform: "translateY(-2px)",
                },
                minHeight: 48,
                zIndex: 20,
              }}
              fullWidth
              disabled={submitting || sendingCode}
              endIcon={sendingCode ? <CircularProgress size={20} sx={{ color: "#fff" }} /> : <SendIcon />}
            >
              {sendingCode ? "Sending Code..." : "Sign Up"}
            </Button>
          </Box>
        )}

        {/* Step 1: Verification Code Input */}
        {step === 1 && (
          <Box
            component="form"
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 2,
              zIndex: 1,
            }}
            autoComplete="off"
            onSubmit={handleVerifyCode}
          >
            <Typography
              variant="subtitle1"
              color="rgba(0,0,0,0.7)"
              sx={{ mb: 1, textAlign: "center" }}
            >
              Enter the verification code sent to your email.
            </Typography>
            <TextField
              label="Verification Code"
              name="verificationCode"
              variant="outlined"
              fullWidth
              value={form.verificationCode}
              onChange={handleChange}
              error={!!errors.verificationCode}
              helperText={errors.verificationCode}
              InputProps={{
                style: { color: "#000" },
                endAdornment: (
                  <InputAdornment position="end">
                    <CheckCircleOutlineIcon color="action" />
                  </InputAdornment>
                ),
              }}
              InputLabelProps={{
                style: { color: "rgba(0,0,0,0.6)" },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "rgba(0,0,0,0.1)",
                    borderRadius: "8px",
                  },
                  "&:hover fieldset": {
                    borderColor: "rgba(0,0,0,0.2)",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#ff6d00",
                    borderWidth: "1px",
                  },
                },
              }}
              autoFocus
              autoComplete="off"
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{
                mt: 2,
                backgroundColor: "#ff6d00",
                color: "#fff",
                fontWeight: 600,
                letterSpacing: "0.5px",
                borderRadius: "8px",
                padding: "12px 0",
                textTransform: "none",
                fontSize: "16px",
                boxShadow: "0 4px 16px rgba(255, 109, 0, 0.3)",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "#ff8500",
                  boxShadow: "0 6px 20px rgba(255, 109, 0, 0.4)",
                  transform: "translateY(-2px)",
                },
                minHeight: 48,
                zIndex: 20,
              }}
              fullWidth
              disabled={verifying}
              endIcon={verifying ? <CircularProgress size={20} sx={{ color: "#fff" }} /> : <CheckCircleOutlineIcon />}
            >
              {verifying ? "Verifying..." : "Verify & Register"}
            </Button>
          </Box>
        )}

        <Typography
          variant="body2"
          color="rgba(0,0,0,0.6)"
          mt={4}
          sx={{ fontSize: 14, textAlign: "center" }}
        >
          Already have an account?{" "}
          <Link
            href="/login"
            sx={{
              color: "#ff6d00",
              textDecoration: "none",
              fontWeight: 600,
              "&:hover": {
                textDecoration: "underline",
                color: "#ff8500",
              },
            }}
            tabIndex={0}
            aria-label="Sign in"
          >
            Sign in
          </Link>
        </Typography>
        <Snackbar
          open={snackbar.open}
          autoHideDuration={2000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
          message={
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {snackbar.severity === "success" ? (
                <CheckCircleOutlineIcon color="success" />
              ) : (
                <CheckCircleOutlineIcon color="error" />
              )}
              <span>{snackbar.message}</span>
            </Box>
          }
        />
      </Card>
    </Background>
  );
}