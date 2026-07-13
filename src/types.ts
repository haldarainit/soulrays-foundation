export interface Program {
  id: string;
  title: string;
  description: string;
  image: string;
  longDescription: string;
  impactStat: string;
  beneficiaries: string;
}

export interface ServiceArea {
  name: string;
  lat: number;
  lng: number;
  district: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  programId: string;
  caption: string;
}

export interface TeamMember {
  name: string;
  role: string;
  din?: string;
  appointed?: string;
  bio: string;
}

export interface OrgMetadata {
  name: string;
  tagline: string;
  type: string;
  founded: string;
  cin: string;
  pan: string;
  tan: string;
  darpanId: string;
  licenceNum: string;
  address: string;
  email: string;
  phone: string;
  reg12A: string;
  reg80G: string;
  csrNumber?: string;
  darpanRegDate?: string;
  username?: string;
  csrEmail?: string;
}
