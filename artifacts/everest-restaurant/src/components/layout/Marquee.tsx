import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChiliSVG } from "@/components/Icons";

interface MarqueeProps {
  text: string;
  items?: string[];
  className?: string;
  textClassName?: string;
  speed?: number;
  separator?: "dot" | "chili";
}

export function Marquee({ text, items, className, textClassName, speed = 20, separator = "dot" }: MarqueeProps) {
  // Use items array or split text into array
  const displayItems = items || (text ? [text] : []);
  
  return (
    <div className={cn("overflow-hidden whitespace-nowrap flex items-center relative py-2", className)}>
      <motion.div
        className="flex shrink-0 items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {/* Render twice for seamless loop */}
        {[...Array(2)].map((_, groupIndex) => (
          <div key={groupIndex} className="flex items-center shrink-0">
            {displayItems.map((item, i) => (
              <div key={`${groupIndex}-${i}`} className="flex items-center">
                <span className={cn("px-4 uppercase font-sans tracking-widest text-sm", textClassName)}>
                  {item}
                </span>
                {separator === "chili" ? (
                  <ChiliSVG className="w-4 h-4 mx-2 text-brand-chili shrink-0" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50 mx-4 shrink-0" />
                )}
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
