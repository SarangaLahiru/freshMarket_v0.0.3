"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowRight, ArrowLeft, Mail, Phone, User, CheckCircle, Loader2, X, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiClient } from "@/lib/api-client";

interface OnboardingFlowProps {
  onComplete: (user: any, token?: string) => void;
  onClose: () => void;
}

export function OnboardingFlow({ onComplete, onClose }: OnboardingFlowProps) {
  // 1: name → 2: email/phone → 3: otp → 4: set password → 5: success
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    otp: "",
    otpId: "",
    password: "",
    confirmPassword: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const handleSendOTP = async () => {
    if (!formData.email.trim()) return;
    setLoading(true);
    try {
      const res = await apiClient.sendOTP(formData.email, formData.phone || undefined);
      if (res.success) {
        const newOtpId = (res.otpId || (res.data as any)?.otpId || "");
        setFormData(prev => ({ ...prev, otpId: newOtpId }));
        setStep(3);
        toast({ title: "OTP sent ✉️", description: `We emailed a code to ${formData.email}` });
      } else {
        toast({ title: "Failed to send OTP", description: res.message || "Please try again.", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Network error", description: "Please try again.", variant: "destructive" });
    } finally { setLoading(false); }
  };

  const handleVerifyOTP = async () => {
    if (!formData.otpId || formData.otp.length !== 6) return;
    setLoading(true);
    try {
      const res = await apiClient.verifyOTP(formData.otpId, formData.otp);
      if (res.success) {
        setStep(4);
        toast({ title: "Email verified ✅", description: "Set a password to complete signup." });
      } else {
        toast({ title: "Invalid OTP", description: res.message || "Check the code and try again.", variant: "destructive" });
      }
    } catch {
      toast({ title: "Error", description: "Something went wrong.", variant: "destructive" });
    } finally { setLoading(false); }
  };

  const passwordsValid =
    formData.password.length >= 8 &&
    formData.password === formData.confirmPassword &&
    /[A-Za-z]/.test(formData.password) &&
    /\d/.test(formData.password);

  const handleCompleteRegistration = async () => {
    if (!passwordsValid) {
      toast({ title: "Fix your password", description: "Use 8+ chars, include letters & numbers, and match both fields.", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const res = await apiClient.register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || undefined,
        password: formData.password,
      });

      if (res.success && (res.user || (res.data as any)?.user)) {
        const user = res.user || (res.data as any).user;
        const token = res.token || (res.data as any)?.token;
        setStep(5);
        toast({ title: "Welcome to FreshMarket! 🥬", description: "Your account is ready." });
        // slight delay for the success UI
        setTimeout(() => onComplete(user, token), 800);
      } else {
        toast({ title: "Registration failed", description: res.message || "Please try again.", variant: "destructive" });
      }
    } catch {
      toast({ title: "Error", description: "Something went wrong.", variant: "destructive" });
    } finally { setLoading(false); }
  };

  if (!mounted) return null;

  const StepDots = () => (
    <div className="flex justify-center mb-4">
      <div className="flex space-x-2">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className={`w-2 h-2 rounded-full transition-colors duration-300 ${i <= step ? "bg-primary" : "bg-muted"}`} />
        ))}
      </div>
    </div>
  );

  const modalContent = (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="w-full max-w-md transform transition-all duration-200 ease-out">
        <Card className="border-0 shadow-2xl bg-white relative">
          <CardHeader className="text-center pb-2 relative">
            <Button variant="ghost" size="icon" onClick={onClose} className="absolute right-2 top-2 hover:bg-gray-100 z-10">
              <X className="w-4 h-4" />
            </Button>
            <StepDots />
          </CardHeader>

          <CardContent className="relative">
            <div className="space-y-6">
              {step === 1 && (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <User className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Welcome to FreshMarket</h2>
                    <p className="text-muted-foreground">Let’s start with your name</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <Button onClick={() => setStep(2)} className="w-full" disabled={!formData.name.trim()}>
                      Continue <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Mail className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Contact Information</h2>
                    <p className="text-muted-foreground">We’ll send a verification code</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number (Optional)</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div className="flex space-x-3">
                      <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back
                      </Button>
                      <Button onClick={handleSendOTP} className="flex-1" disabled={!formData.email.trim() || loading}>
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Send OTP"}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Phone className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Verify Your Email</h2>
                    <p className="text-muted-foreground">
                      Enter the 6-digit code sent to<br /><span className="font-medium">{formData.email}</span>
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="otp">Verification Code</Label>
                      <Input
                        id="otp"
                        value={formData.otp}
                        onChange={(e) => setFormData(prev => ({ ...prev, otp: e.target.value }))}
                        placeholder="Enter 6-digit code"
                        maxLength={6}
                        className="text-center text-lg tracking-widest"
                        required
                      />
                    </div>
                    <div className="flex space-x-3">
                      <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back
                      </Button>
                      <Button onClick={handleVerifyOTP} className="flex-1" disabled={formData.otp.length !== 6 || loading}>
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify"}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Lock className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Set a Password</h2>
                    <p className="text-muted-foreground">Use at least 8 characters with letters & numbers</p>
                  </div>
                  <div className="space-y-4 text-left">
                    <div>
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                        placeholder="Enter password"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                        placeholder="Re-enter password"
                        required
                      />
                      {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                        <p className="text-sm text-destructive mt-1">Passwords do not match</p>
                      )}
                    </div>
                    <div className="flex space-x-3">
                      <Button variant="outline" onClick={() => setStep(3)} className="flex-1">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back
                      </Button>
                      <Button onClick={handleCompleteRegistration} className="flex-1" disabled={!passwordsValid || loading}>
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Account"}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Welcome Aboard!</h2>
                    <p className="text-muted-foreground">Your account has been created successfully.</p>
                  </div>
                  {loading && (
                    <div className="flex items-center justify-center">
                      <Loader2 className="w-6 h-6 animate-spin text-primary" />
                      <span className="ml-2 text-sm text-muted-foreground">Setting up your account...</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-4">
          <Button variant="ghost" onClick={onClose} className="text-sm text-white hover:text-gray-200">
            Already have an account? Sign in
          </Button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
