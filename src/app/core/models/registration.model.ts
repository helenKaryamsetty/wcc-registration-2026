export interface RegistrationRequest {
  fullName: string;
  phone: string;
  email: string;
}

export interface Registration {
  id: string;
  registrationCode: string;
  fullName: string;
  createdAt: string;
}
