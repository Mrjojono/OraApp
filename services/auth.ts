import { api } from "./api";
import {
  LoginDto,
  LoginResponseDto,
  MfaLoginDto,
  MfaLoginResponseDto,
  RegisterStep1Dto,
  RegisterStep2Dto,
  RegisterStep3Dto,
  AuthResponseDto,
  VerifySetPasswordTokenDto,
  VerifySetPasswordTokenResponseDto,
  SetPasswordDto,
  SetPasswordResponseDto,
  RefreshTokenDto,
  RefreshResponseDto,
  ForgotPasswordStep1Dto,
  ForgotPasswordStep2Dto,
  ForgotPasswordStep3Dto,
  ForgotPasswordResponseDto,
  ResendOtpDto,
  MessageResponseDto,
  EnableMfaResponseDto,
  VerifyMfaDto,
  DisableMfaDto,
  MfaStatusResponseDto,
} from "@/types/auth";

// Helper to add _skipAuth to public endpoints — prevents expired tokens from being sent
// and triggering the refresh interceptor on endpoints that don't need auth.
function publicRequest<T>(method: "post" | "get", url: string, data?: any): Promise<T> {
  const config: any = { _skipAuth: true };
  if (method === "post") {
    return api.post<T>(url, data, config).then((r) => r.data);
  }
  return api.get<T>(url, config).then((r) => r.data);
}

export async function login(
  credentials: LoginDto,
): Promise<LoginResponseDto> {
  return publicRequest("post", "/auth/login", credentials);
}

export async function loginWithMfa(
  mfaData: MfaLoginDto,
): Promise<MfaLoginResponseDto> {
  return publicRequest("post", "/auth/login/mfa", mfaData);
}

export async function registerStep1(
  data: RegisterStep1Dto,
): Promise<AuthResponseDto> {
  return publicRequest("post", "/auth/register", data);
}

export async function registerStep2(
  data: RegisterStep2Dto,
): Promise<AuthResponseDto> {
  return publicRequest("post", "/auth/register", {
    ...data,
    contactType: data.contactType ?? "email",
  });
}

export async function registerStep3(
  data: RegisterStep3Dto,
): Promise<AuthResponseDto> {
  return publicRequest("post", "/auth/register", data);
}

export async function verifySetPasswordToken(
  data: VerifySetPasswordTokenDto,
): Promise<VerifySetPasswordTokenResponseDto> {
  return publicRequest("get", `/auth/verify-set-password-token?token=${data.token}`);
}

export async function setPassword(
  data: SetPasswordDto,
): Promise<SetPasswordResponseDto> {
  return publicRequest("post", "/auth/set-password", data);
}

export async function refreshTokens(
  refreshToken: string,
): Promise<RefreshResponseDto> {
  const res = await api.post<RefreshResponseDto>("/auth/refresh", {
    refreshToken,
  });
  return res.data;
}

export async function forgotPasswordStep1(
  data: ForgotPasswordStep1Dto,
): Promise<ForgotPasswordResponseDto> {
  return publicRequest("post", "/auth/forgot-password", data);
}

export async function forgotPasswordStep2(
  data: ForgotPasswordStep2Dto,
): Promise<ForgotPasswordResponseDto> {
  return publicRequest("post", "/auth/forgot-password", data);
}

export async function forgotPasswordStep3(
  data: ForgotPasswordStep3Dto,
): Promise<ForgotPasswordResponseDto> {
  return publicRequest("post", "/auth/forgot-password", data);
}

export async function resendOtp(
  data: ResendOtpDto,
): Promise<MessageResponseDto> {
  return publicRequest("post", "/auth/resend-otp", data);
}

export async function enableMfa(): Promise<EnableMfaResponseDto> {
  const res = await api.post<EnableMfaResponseDto>("/auth/mfa/enable");
  return res.data;
}

export async function verifyMfa(code: string): Promise<MessageResponseDto> {
  const res = await api.post<MessageResponseDto>("/auth/mfa/verify", { code });
  return res.data;
}

export async function disableMfa(password: string): Promise<MessageResponseDto> {
  const res = await api.post<MessageResponseDto>("/auth/mfa/disable", { password });
  return res.data;
}

export async function getMfaStatus(): Promise<MfaStatusResponseDto> {
  const res = await api.get<MfaStatusResponseDto>("/auth/mfa/status");
  return res.data;
}

export async function enableEmailMfa(): Promise<MessageResponseDto> {
  const res = await api.post<MessageResponseDto>("/auth/mfa/enable-email");
  return res.data;
}

export async function verifyEmailMfa(code: string): Promise<MessageResponseDto> {
  const res = await api.post<MessageResponseDto>("/auth/mfa/verify-email", { code });
  return res.data;
}

export async function changePassword(
  currentPassword: string,
  newPassword: string,
): Promise<MessageResponseDto> {
  const res = await api.post<MessageResponseDto>("/auth/change-password", {
    currentPassword,
    newPassword,
  });
  return res.data;
}
