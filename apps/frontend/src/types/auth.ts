export type TaxRegime = 'monotributo' | 'responsable_inscripto';
export type SubscriptionPlan = 'free' | 'pro';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  taxRegime: TaxRegime;
  subscriptionPlan: SubscriptionPlan;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}
