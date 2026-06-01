import { Phone } from "lucide-react";

export function MobileBar() {
  return (
    <a
      href="tel:+381600000000"
      aria-label="Pozovi"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_10px_30px_-8px_rgba(212,175,55,0.7),0_0_0_1px_rgba(212,175,55,0.4)] transition-transform hover:scale-110 lg:bottom-8 lg:right-8 lg:h-16 lg:w-16"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-gold/30" />
      <Phone className="h-5 w-5 lg:h-6 lg:w-6" />
    </a>
  );
}
