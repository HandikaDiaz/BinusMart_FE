import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuthLogin } from '@/hooks/use-login';
import { useAuthRegister } from '@/hooks/use-register';
import { AlertCircle, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { useState } from 'react';

interface AuthModalProps {
    trigger?: React.ReactNode;
    defaultTab?: 'login' | 'register';
}

export default function AuthModal({
    trigger,
    defaultTab = 'login'
}: AuthModalProps) {
    const { submit: submitLogin, register: registerLogin, isSubmitting: isSubmittingLogin, errors: errorsLogin } = useAuthLogin();
    const { submit: submitRegister, register: registerRegister, isSubmitting: isSubmittingRegister, errors: errorRegister } = useAuthRegister();
    const [open, setOpen] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {trigger}
            </DialogTrigger>
            <DialogContent className="bg-white backdrop-opacity-80 backdrop-blur sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-center text-2xl">
                        Welcome to BinusMart
                    </DialogTitle>
                    <DialogDescription className="text-center">
                        Sign in to your account or create a new one
                    </DialogDescription>
                </DialogHeader>

                <Tabs defaultValue={defaultTab} className="w-full">
                    <TabsList className="grid w-full gap-5 grid-cols-2">
                        <TabsTrigger value="login">
                            Login
                        </TabsTrigger>
                        <TabsTrigger value="register">
                            Register
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="login" className="space-y-4 pt-4">
                        <form onSubmit={submitLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email-login">Email</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="email-login"
                                        type="email"
                                        placeholder="Enter your email"
                                        {...registerLogin('username')}
                                        className="pl-10"
                                        required
                                    />
                                </div>
                                {errorsLogin?.username && (
                                    <div className="flex items-center gap-1 text-sm text-red-600 mt-1">
                                        <AlertCircle className="h-3 w-3" />
                                        <span>{errorsLogin.username.message}</span>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password-login">Password</Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="password-login"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        {...registerLogin('password')}
                                        className="pl-10 pr-10"
                                        required
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-0 top-0 h-full"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </Button>
                                </div>
                                {errorsLogin?.password && (
                                    <div className="flex items-center gap-1 text-sm text-red-600 mt-1">
                                        <AlertCircle className="h-3 w-3" />
                                        <span>{errorsLogin.password.message}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="remember" />
                                    <label
                                        htmlFor="remember"
                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                    >
                                        Remember me
                                    </label>
                                </div>
                                <Button variant="link" className="px-0 text-sm">
                                    Forgot password?
                                </Button>
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-gray-400/40 border border-black hover:text-white hover:bg-gray-400/60 transition-colors"
                                disabled={isSubmittingLogin}>
                                {isSubmittingLogin ?
                                    <div className="flex items-center space-x-2">
                                        <div className="animate-spin h-5 w-5 border-2 border-black border-t-transparent rounded-full"></div>
                                        <div className="flex items-center">
                                            <span>Signing in</span>
                                            <div className="flex ml-1 space-x-1">
                                                <span className="animate-bounce">.</span>
                                                <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>.</span>
                                                <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>.</span>
                                            </div>
                                        </div>
                                    </div> : 'Sign In'}
                            </Button>
                        </form>
                    </TabsContent>

                    <TabsContent value="register" className="space-y-4 pt-4">
                        <form onSubmit={submitRegister} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="name"
                                        type="text"
                                        placeholder="Enter your full name"
                                        {...registerRegister('fullname')}
                                        className="pl-10"
                                        required
                                    />
                                </div>
                                {errorRegister?.fullname && (
                                    <div className="flex items-center gap-1 text-sm text-red-600 mt-1">
                                        <AlertCircle className="h-3 w-3" />
                                        <span>{errorRegister.fullname.message}</span>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email-register">Email</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="email-register"
                                        type="email"
                                        placeholder="Enter your email"
                                        {...registerRegister('email')}
                                        className="pl-10"
                                        required
                                    />
                                </div>
                                {errorRegister?.email && (
                                    <div className="flex items-center gap-1 text-sm text-red-600 mt-1">
                                        <AlertCircle className="h-3 w-3" />
                                        <span>{errorRegister.email.message}</span>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password-register">Password</Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="password-register"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Create a password"
                                        {...registerRegister('password')}
                                        className="pl-10 pr-10"
                                        required
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-0 top-0 h-full"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </Button>
                                </div>
                                {errorRegister?.password && (
                                    <div className="flex items-center gap-1 text-sm text-red-600 mt-1">
                                        <AlertCircle className="h-3 w-3" />
                                        <span>{errorRegister.password.message}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox id="terms" required />
                                <label
                                    htmlFor="terms"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    I agree to the{' '}
                                    <Button variant="link" className="p-0 h-auto">
                                        Terms of Service
                                    </Button>{' '}
                                    and{' '}
                                    <Button variant="link" className="p-0 h-auto">
                                        Privacy Policy
                                    </Button>
                                </label>
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-gray-400/40 border border-black hover:text-white hover:bg-gray-400/60 transition-colors"
                                disabled={isSubmittingRegister}>
                                {isSubmittingRegister ?
                                    <div className="flex items-center space-x-2">
                                        <div className="animate-spin h-5 w-5 border-2 border-black border-t-transparent rounded-full"></div>
                                        <div className="flex items-center">
                                            <span>Creating Account</span>
                                            <div className="flex ml-1 space-x-1">
                                                <span className="animate-bounce">.</span>
                                                <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>.</span>
                                                <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>.</span>
                                            </div>
                                        </div>
                                    </div>
                                    : 'Create Account'}
                            </Button>
                        </form>
                    </TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog >
    );
};