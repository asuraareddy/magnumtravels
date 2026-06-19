import React from "react";
import * as Icons from "lucide-react";

interface LucideIconProps {
  name: string;
  size?: number;
  className?: string;
}

export default function LucideIcon({ name, size = 24, className }: LucideIconProps) {
  const IconComponent = (Icons as any)[name];
  
  if (!IconComponent) {
    // Return standard help circle as fallback
    return <Icons.HelpCircle size={size} className={className} />;
  }
  
  return <IconComponent size={size} className={className} />;
}
export { Icons };
