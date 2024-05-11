import { SocialLinksStatus } from "./SocialLinksStatus";

export interface SocialLinks {
    id: string;
    userId: string;
    facebookLink: string;
    XLink: string;
    instagramLink: string;
    youtubeLink: string;
    propertyLink: string;
    linkedInLink: string;
    status: SocialLinksStatus;
    isActive: boolean;
  }
  
  
  