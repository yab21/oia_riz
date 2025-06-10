"use client";

import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Linkedin, Copy } from "lucide-react";

interface ShareButtonsProps {
  shareUrl: string;
  shareText: string;
}

export function ShareButtons({ shareUrl, shareText }: ShareButtonsProps) {
  const handleFacebookShare = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      "_blank"
    );
  };

  const handleTwitterShare = () => {
    window.open(
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
      "_blank"
    );
  };

  const handleLinkedinShare = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      "_blank"
    );
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    // TODO: Ajouter un toast de confirmation
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">Partager :</span>
      <div className="flex gap-1">
        <Button variant="outline" size="sm" onClick={handleFacebookShare}>
          <Facebook className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={handleTwitterShare}>
          <Twitter className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={handleLinkedinShare}>
          <Linkedin className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={handleCopyLink}>
          <Copy className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
