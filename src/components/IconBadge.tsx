import {
  Activity,
  Globe2,
  HandHeart,
  Mail,
  Network,
  ServerCog,
  ShieldCheck,
  ShoppingBag,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { SiCplusplus, SiDotnet, SiGithub, SiJavascript, SiMariadb, SiPostgresql, SiPython, SiReact, SiWordpress } from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

type IconBadgeProps = {
  id: string;
  size?: number;
  className?: string;
};

function BadgeShell({
  size,
  className,
  background,
  children,
}: {
  size: number;
  className?: string;
  background: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-grid place-items-center rounded-xl shrink-0 shadow-sm ${className ?? ""}`}
      style={{ width: size, height: size, background }}
      aria-hidden
    >
      {children}
    </span>
  );
}

function LucideInBadge({
  icon: Icon,
  size,
  className = "text-white",
}: {
  icon: LucideIcon;
  size: number;
  className?: string;
}) {
  return <Icon size={Math.round(size * 0.48)} strokeWidth={1.75} className={className} />;
}

/** Coloured icon badges for skills, languages, and topic pages. */
export function IconBadge({ id, size = 36, className }: IconBadgeProps) {
  const iconSize = Math.round(size * 0.52);

  if (id === "csharp") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #9B4F96 0%, #68217A 100%)">
        <TbBrandCSharp size={iconSize} className="text-white" />
      </BadgeShell>
    );
  }
  if (id === "cpp") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #0080CC 0%, #00599C 100%)">
        <SiCplusplus size={iconSize} className="text-white" />
      </BadgeShell>
    );
  }
  if (id === "python") {
    return (
      <BadgeShell
        size={size}
        className={className}
        background="linear-gradient(145deg, #FFD845 0%, #4B8BBE 55%, #306998 100%)"
      >
        <SiPython size={iconSize} className="text-white drop-shadow-sm" />
      </BadgeShell>
    );
  }
  if (id === "frontend") {
    return (
      <BadgeShell size={size} className={className} background="#1a1c1e">
        <span className="relative flex items-center justify-center">
          <SiReact size={iconSize} className="text-[#61DAFB]" />
          <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center rounded-full bg-[#F7DF1E] p-px">
            <SiJavascript size={Math.round(iconSize * 0.42)} className="text-[#1a1c1e]" />
          </span>
        </span>
      </BadgeShell>
    );
  }
  if (id === "react") {
    return (
      <BadgeShell size={size} className={className} background="#20232a">
        <SiReact size={iconSize} className="text-[#61DAFB]" />
      </BadgeShell>
    );
  }
  if (id === "dotnet") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #6B47D6 0%, #512BD4 100%)">
        <SiDotnet size={iconSize} className="text-white" />
      </BadgeShell>
    );
  }
  if (id === "medusa") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #2d2d2d 0%, #111 100%)">
        <ShoppingBag size={iconSize} strokeWidth={1.75} className="text-[#F5C518]" />
      </BadgeShell>
    );
  }
  if (id === "wordpress") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #3EA2DA 0%, #21759B 100%)">
        <SiWordpress size={iconSize} className="text-white" />
      </BadgeShell>
    );
  }
  if (id === "backend") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #475569 0%, #334155 100%)">
        <LucideInBadge icon={ServerCog} size={size} />
      </BadgeShell>
    );
  }
  if (id === "postgresql") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #4A90C2 0%, #336791 100%)">
        <SiPostgresql size={iconSize} className="text-white" />
      </BadgeShell>
    );
  }
  if (id === "mariadb") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #00758F 0%, #003545 100%)">
        <SiMariadb size={iconSize} className="text-white" />
      </BadgeShell>
    );
  }
  if (id === "resend") {
    return (
      <BadgeShell size={size} className={className} background="#111111">
        <LucideInBadge icon={Mail} size={size} />
      </BadgeShell>
    );
  }
  if (id === "cybersecurity") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #3d8b5f 0%, #2d6a4f 100%)">
        <LucideInBadge icon={ShieldCheck} size={size} />
      </BadgeShell>
    );
  }
  if (id === "simulation-modelling") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #0080CC 0%, #00599C 100%)">
        <LucideInBadge icon={Activity} size={size} />
      </BadgeShell>
    );
  }
  if (id === "github-workflow") {
    return (
      <BadgeShell size={size} className={className} background="#24292f">
        <SiGithub size={iconSize} className="text-white" />
      </BadgeShell>
    );
  }
  if (id === "system-architecture") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #9B4F96 0%, #68217A 100%)">
        <LucideInBadge icon={Network} size={size} />
      </BadgeShell>
    );
  }
  if (id === "leadership") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #E8A838 0%, #C47F00 100%)">
        <LucideInBadge icon={Users} size={size} />
      </BadgeShell>
    );
  }
  if (id === "volunteering") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #E85D75 0%, #BE123C 100%)">
        <LucideInBadge icon={HandHeart} size={size} />
      </BadgeShell>
    );
  }
  if (id === "english") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #3B82F6 0%, #1D4ED8 100%)">
        <LucideInBadge icon={Globe2} size={size} />
      </BadgeShell>
    );
  }
  if (id === "shona") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #FBBF24 0%, #059669 55%, #DC2626 100%)">
        <LucideInBadge icon={Globe2} size={size} />
      </BadgeShell>
    );
  }
  if (id === "ndebele") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #A78BFA 0%, #7C3AED 100%)">
        <LucideInBadge icon={Globe2} size={size} />
      </BadgeShell>
    );
  }
  if (id === "venda") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(145deg, #FB923C 0%, #EA580C 100%)">
        <LucideInBadge icon={Globe2} size={size} />
      </BadgeShell>
    );
  }
  if (id === "russian") {
    return (
      <BadgeShell size={size} className={className} background="linear-gradient(180deg, #FFFFFF 0%, #0039A6 50%, #D52B1E 100%)">
        <LucideInBadge icon={Globe2} size={size} className="text-[#0039A6] drop-shadow-sm" />
      </BadgeShell>
    );
  }

  return (
    <BadgeShell size={size} className={className} background="var(--color-border)">
      <Globe2 size={iconSize} className="text-[var(--color-text-secondary)]" strokeWidth={1.75} />
    </BadgeShell>
  );
}
