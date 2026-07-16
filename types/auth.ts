// Auth Types
export interface User {
  id: string;
  email: string;
  name?: string;
  role: UserRole;
  username?: string;
  bankCustomerId?: string;
}

export interface LoginDto {
  contact: string;
  password: string;
}

export interface LoginResponseDto {
  accessToken: string;
  refreshToken: string;
  user: User;
  mfaRequired?: boolean;
  mfaToken?: string;
}

export interface MfaLoginDto {
  mfaToken: string;
  code: string;
}

export interface MfaLoginResponseDto {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// Backend RegisterDto: accountNumber required on EVERY step, other fields determine the step
export interface RegisterStep1Dto {
  accountNumber: string;  // step 1: verify bank account exists
}

export interface RegisterStep2Dto {
  accountNumber: string;  // required on every step
  contact: string;        // email or phone matching the bank account
  contactType: 'email' | 'phone';
}

export interface RegisterStep3Dto {
  accountNumber: string;  // required on every step
  otp: string;            // 6-digit code sent via email
}

// Single union — backend determines step by which fields are present
export type RegisterDto = RegisterStep1Dto | RegisterStep2Dto | RegisterStep3Dto;

export interface AuthResponseDto {
  step: string;
  message: string;
  token?: string;
  refreshToken?: string;
}

// Magic Link — verify token
export interface VerifySetPasswordTokenDto {
  token: string;
}

export interface VerifySetPasswordTokenResponseDto {
  valid: boolean;
  accountNumber: string;
}

// Magic Link — set password
export interface SetPasswordDto {
  token: string;
  password: string;
}

export interface SetPasswordResponseDto {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface RefreshTokenDto {
  refreshToken: string;
}

export interface RefreshResponseDto {
  accessToken: string;
  refreshToken: string;
}

export interface ForgotPasswordStep1Dto {
  contact: string;
}

export interface ForgotPasswordStep2Dto {
  contact: string;
  otp: string;
}

export interface ForgotPasswordStep3Dto {
  contact: string;
  newPassword: string;
}

export type ForgotPasswordDto = ForgotPasswordStep1Dto | ForgotPasswordStep2Dto | ForgotPasswordStep3Dto;

export interface ForgotPasswordResponseDto {
  step: string;
  message: string;
}

export interface ResendOtpDto {
  accountNumber: string;
}

export interface MessageResponseDto {
  message: string;
}

export interface EnableMfaResponseDto {
  secret: string;
  uri: string;
}

export interface VerifyMfaDto {
  code: string;
}

export interface DisableMfaDto {
  password: string;
}

export interface MfaStatusResponseDto {
  enabled: boolean;
  method: 'TOTP' | 'EMAIL' | null;
}

export enum UserRole {
  CLIENT = 'CLIENT',
  AGENT = 'AGENT',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
}
