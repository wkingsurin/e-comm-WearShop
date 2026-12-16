import { LucideIcon } from "lucide-react";
import { IColorOption } from "../../store/ui.types";

export interface IDummyProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  className?: string;
  type?: "favorites" | "cart" | "orders";
}

export interface IHeartButtonProps {
  isFavorite: boolean;
  productId: string;
  inline?: boolean;
  size?: "sm" | "md" | "lg";
}

export interface IRemoveButtonProps {
  data: IFavorite;
}

export interface ISectionSubtitleProps {
  children: string | React.ReactNode;
}

export interface ISectionTitleProps {
  children: string | React.ReactNode;
}

export interface ISectionProps {
  className?: string;
  children: React.ReactNode;
}

export interface IServiceLinkProps {
  isOpened?: boolean;
  href: string;
  children: string | React.ReactNode;
}

export interface ISortProps {
  className?: string;
}

export interface ICarouselProps {
  images: IColorOption["images"];
  activeIndex: number;
  type?: "Modal" | "Page";
  onSelect: (index: number) => void;
}

export interface IDashboardWrapperProps {
  className?: string;
  children: React.ReactNode;
}

export interface IFavorite {
  id: string;
  userId: string;
  productId: string;
  createdAt: string;
}
