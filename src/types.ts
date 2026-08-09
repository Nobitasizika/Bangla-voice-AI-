export type VoiceGender = 'পুরুষ' | 'নারী';
export type VoiceAgeGroup = '১৫-২৫ বছর (তরুণ)' | '২৫-৪০ বছর (প্রাপ্তবয়স্ক)' | '৪০-৬০ বছর (বয়স্ক)' | '১০-১৫ বছর (কিশোর)';

export interface SpeechRequest {
  text: string;
  voice: 'Puck' | 'Fenrir' | 'Charon' | 'Zephyr' | 'Kore' | 'Aoede';
  gender?: VoiceGender;
  ageGroup?: VoiceAgeGroup;
  tone: 'hawker' | 'excited' | 'calm' | 'regional' | 'dramatic';
  district?: string;
  speakingStyle?: string;
}

export interface SpeechResponse {
  audioUrl: string;
  rawBase64: string;
  mimeType: string;
  error?: string;
}

export interface PresetScript {
  id: string;
  title: string;
  district: string;
  text: string;
  category: string;
  icon: string;
  dialectTag: string;
}

export interface VoiceOption {
  id: 'Puck' | 'Fenrir' | 'Charon' | 'Zephyr' | 'Kore' | 'Aoede';
  name: string;
  description: string;
  tag: string;
  gender: VoiceGender;
  ageGroup: VoiceAgeGroup;
}

export interface DistrictOption {
  id: string;
  name: string;
  division: string;
  sampleText: string;
  accentInstruction: string;
}

export interface AdminSettings {
  freeLimit: number;
  monthlyPrice: number;
  yearlyPrice: number;
  bkashNumber: string;
  nagadNumber: string;
  rocketNumber: string;
  enableAds: boolean;
  adminPassword: string;
  siteName: string;
  siteTagline: string;
  siteAnnouncement: string;
  customPromptInstruction?: string;
  proPhoneNumbers?: string[];
}

export interface PaymentRequest {
  id: string;
  userEmail?: string;
  phone: string;
  method: 'bKash' | 'Nagad' | 'Rocket';
  trxId: string;
  packageType: 'monthly' | 'yearly';
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
}

