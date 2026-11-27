'use client';

import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useAuth, AuthUser } from '@/hooks/useAuth';
import { Compass, Loader2 } from 'lucide-react';

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  defaultTab?: 'signin' | 'signup';
  onSuccess?: (user: AuthUser) => void;
}

export default function AuthModal({
  open,
  onOpenChange,
  title = 'Sign in to Pahadi Basera',
  description = 'Access your bookings, saved stays, and mountain itineraries',
  defaultTab = 'signin',
  onSuccess,
}: AuthModalProps) {
  const { login, register } = useAuth();
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>(defaultTab);

  // Sign In States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Sign Up States
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) return;

    setIsLoggingIn(true);
    try {
      const user = await login(loginEmail, loginPassword);
      onOpenChange(false);
      onSuccess?.(user);
    } catch {
      // toast is handled in useAuth
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regEmail || !regPassword) return;

    setIsRegistering(true);
    try {
      const user = await register({
        fullName: regName,
        email: regEmail,
        phoneNumber: regPhone,
        password: regPassword,
      });
      onOpenChange(false);
      onSuccess?.(user);
    } catch {
      // toast is handled in useAuth
    } finally {
      setIsRegistering(false);
    }
  };

  const fillQuickCredentials = (email: string, pass: string) => {
    setLoginEmail(email);
    setLoginPassword(pass);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md w-full bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(31,27,22,0.08)] text-[#1f1b16]">
        <DialogHeader className="text-left sm:text-left space-y-2">
          <div className="w-10 h-10 rounded-[10px] bg-[#efe9df] border border-[#1f1b16]/10 flex items-center justify-center text-[#1e5c45] mb-1">
            <Compass className="w-5 h-5" strokeWidth={1.5} />
          </div>
          <DialogTitle className="text-xl font-medium tracking-[-0.01em] text-[#1f1b16]">
            {title}
          </DialogTitle>
          <DialogDescription className="text-sm text-[#5e554a] leading-relaxed">
            {description}
          </DialogDescription>
        </DialogHeader>

        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as 'signin' | 'signup')}
          className="mt-6 w-full"
        >
          <TabsList className="grid grid-cols-2 bg-[#efe9df] p-1 rounded-[12px] h-10 border border-[#1f1b16]/8">
            <TabsTrigger
              value="signin"
              className="rounded-[8px] text-sm font-medium text-[#5e554a] data-[state=active]:bg-[#fdfbf7] data-[state=active]:text-[#1f1b16] data-[state=active]:shadow-[0_1px_2px_rgba(31,27,22,0.06)] transition-colors duration-150"
            >
              Sign in
            </TabsTrigger>
            <TabsTrigger
              value="signup"
              className="rounded-[8px] text-sm font-medium text-[#5e554a] data-[state=active]:bg-[#fdfbf7] data-[state=active]:text-[#1f1b16] data-[state=active]:shadow-[0_1px_2px_rgba(31,27,22,0.06)] transition-colors duration-150"
            >
              Create account
            </TabsTrigger>
          </TabsList>

          <TabsContent value="signin" className="mt-6">
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-2 text-left">
                <Label htmlFor="auth-login-email" className="text-[13px] font-medium text-[#1f1b16]">
                  Email address
                </Label>
                <Input
                  id="auth-login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  className="h-10 rounded-[10px] bg-[#f7f4ee] border-[#1f1b16]/12 text-sm text-[#1f1b16] placeholder:text-[#7b7266]/70 focus-visible:ring-[#1e5c45]/25 focus-visible:border-[#1e5c45]"
                />
              </div>

              <div className="space-y-2 text-left">
                <Label htmlFor="auth-login-password" className="text-[13px] font-medium text-[#1f1b16]">
                  Password
                </Label>
                <Input
                  id="auth-login-password"
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  className="h-10 rounded-[10px] bg-[#f7f4ee] border-[#1f1b16]/12 text-sm text-[#1f1b16] placeholder:text-[#7b7266]/70 focus-visible:ring-[#1e5c45]/25 focus-visible:border-[#1e5c45]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs text-[#7b7266]">Demo account</span>
                <button
                  type="button"
                  onClick={() => fillQuickCredentials('guest1@pahadibasera.com', 'password123')}
                  className="font-mono text-xs bg-[#efe9df] text-[#1f1b16] hover:bg-[#e5ddd0] border border-[#1f1b16]/10 px-2.5 py-1 rounded-[6px] transition-colors duration-150 cursor-pointer"
                >
                  guest1@pahadibasera.com
                </button>
              </div>

              <Button
                type="submit"
                disabled={isLoggingIn}
                className="w-full h-11 rounded-[10px] bg-[#1e5c45] hover:bg-[#174836] text-[#fdfbf7] text-sm font-medium border-0 shadow-[0_1px_2px_rgba(31,27,22,0.08)] active:scale-[0.99] transition-[background-color,transform] duration-150 cursor-pointer mt-2"
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Signing in...
                  </>
                ) : (
                  'Sign in'
                )}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup" className="mt-6">
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-2 text-left">
                <Label htmlFor="auth-reg-name" className="text-[13px] font-medium text-[#1f1b16]">
                  Full name
                </Label>
                <Input
                  id="auth-reg-name"
                  type="text"
                  placeholder="Aarav Sharma"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="h-10 rounded-[10px] bg-[#f7f4ee] border-[#1f1b16]/12 text-sm text-[#1f1b16] placeholder:text-[#7b7266]/70 focus-visible:ring-[#1e5c45]/25 focus-visible:border-[#1e5c45]"
                />
              </div>

              <div className="space-y-2 text-left">
                <Label htmlFor="auth-reg-email" className="text-[13px] font-medium text-[#1f1b16]">
                  Email address
                </Label>
                <Input
                  id="auth-reg-email"
                  type="email"
                  placeholder="you@example.com"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  required
                  className="h-10 rounded-[10px] bg-[#f7f4ee] border-[#1f1b16]/12 text-sm text-[#1f1b16] placeholder:text-[#7b7266]/70 focus-visible:ring-[#1e5c45]/25 focus-visible:border-[#1e5c45]"
                />
              </div>

              <div className="space-y-2 text-left">
                <Label htmlFor="auth-reg-phone" className="text-[13px] font-medium text-[#1f1b16]">
                  Phone number
                </Label>
                <Input
                  id="auth-reg-phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="h-10 rounded-[10px] bg-[#f7f4ee] border-[#1f1b16]/12 text-sm text-[#1f1b16] placeholder:text-[#7b7266]/70 focus-visible:ring-[#1e5c45]/25 focus-visible:border-[#1e5c45]"
                />
              </div>

              <div className="space-y-2 text-left">
                <Label htmlFor="auth-reg-password" className="text-[13px] font-medium text-[#1f1b16]">
                  Password
                </Label>
                <Input
                  id="auth-reg-password"
                  type="password"
                  placeholder="At least 8 characters"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  required
                  className="h-10 rounded-[10px] bg-[#f7f4ee] border-[#1f1b16]/12 text-sm text-[#1f1b16] placeholder:text-[#7b7266]/70 focus-visible:ring-[#1e5c45]/25 focus-visible:border-[#1e5c45]"
                />
              </div>

              <Button
                type="submit"
                disabled={isRegistering}
                className="w-full h-11 rounded-[10px] bg-[#1e5c45] hover:bg-[#174836] text-[#fdfbf7] text-sm font-medium border-0 shadow-[0_1px_2px_rgba(31,27,22,0.08)] active:scale-[0.99] transition-[background-color,transform] duration-150 cursor-pointer mt-2"
              >
                {isRegistering ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Creating account...
                  </>
                ) : (
                  'Create account'
                )}
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        <div className="mt-6 pt-4 border-t border-[#1f1b16]/8 text-left">
          <p className="text-xs text-[#7b7266]">
            Staff and administrators:{' '}
            <a href="/admin" className="text-[#1f1b16] hover:text-[#1e5c45] underline underline-offset-2 font-medium transition-colors duration-150">
              Admin portal
            </a>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
