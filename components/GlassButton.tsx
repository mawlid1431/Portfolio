"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import {
  glassButtonClasses,
  type GlassButtonSize,
  type GlassButtonVariant,
} from "@/lib/glass-button-classes";
import Icon, { type IconName } from "./ui/Icon";

type BaseProps = {
  variant?: GlassButtonVariant;
  size?: GlassButtonSize;
  /** Optional leading icon; swaps places with the label on hover (reference micro-interaction). */
  icon?: IconName;
  className?: string;
  children: ReactNode;
};

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    external?: boolean;
  };

export type GlassButtonProps = ButtonProps | LinkProps;

function isExternal(href: string) {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  );
}

export default function GlassButton(props: GlassButtonProps) {
  const {
    variant = "primary",
    size = "md",
    icon,
    className,
    children,
    ...rest
  } = props;
  const [hovered, setHovered] = useState(false);

  const classes = cn(glassButtonClasses({ variant, size }), className);
  const hoverHandlers = icon
    ? {
        onMouseEnter: () => setHovered(true),
        onMouseLeave: () => setHovered(false),
      }
    : {};

  const content = icon ? (
    <>
      <motion.span layout className={cn("flex", hovered ? "order-1" : "order-0")}>
        <Icon name={icon} size={18} />
      </motion.span>
      <motion.span
        layout
        className={cn("glass-btn-label", hovered ? "order-0" : "order-1")}
      >
        {children}
      </motion.span>
    </>
  ) : (
    <span className="glass-btn-label">{children}</span>
  );

  if ("href" in props && props.href) {
    const { href, external, ...anchorRest } = rest as LinkProps;
    if (external || isExternal(href)) {
      const isBlank =
        href.startsWith("http://") || href.startsWith("https://");
      return (
        <a
          href={href}
          className={classes}
          {...anchorRest}
          {...hoverHandlers}
          {...(isBlank ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorRest} {...hoverHandlers}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonRest } = rest as ButtonProps;
  return (
    <button type={type} className={classes} {...buttonRest} {...hoverHandlers}>
      {content}
    </button>
  );
}
