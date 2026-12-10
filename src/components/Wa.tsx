import { Icon } from "./Icon";
import { waLink } from "@/lib/site";

type Props = {
  message: string;
  label?: string;
  size?: "md" | "lg" | "xl";
  variant?: "wa" | "y" | "dark";
  block?: boolean;
  pulse?: boolean;
  className?: string;
};

export function WaButton({ message, label = "Chat WhatsApp Sekarang", size = "lg", variant = "wa", block, pulse, className = "" }: Props) {
  const cls = `btn btn-${variant} ${size === "md" ? "" : `btn-${size}`} ${block ? "btn-block" : ""} ${pulse ? "pulse" : ""} ${className}`;
  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${label} (membuka WhatsApp 081385253051)`}>
      <Icon name="whatsapp" size={size === "xl" ? 32 : 26} />
      {label}
    </a>
  );
}

export function WaFloat() {
  return (
    <a
      href={waLink("Halo ARVANTA EQUIPMENT, saya ingin bertanya mengenai sewa alat berat.")}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat WhatsApp ARVANTA EQUIPMENT 081385253051"
    >
      <span className="wic">
        <Icon name="whatsapp" size={34} />
      </span>
      <span>
        Chat WhatsApp
        <small>Respon cepat, minta penawaran</small>
      </span>
    </a>
  );
}
