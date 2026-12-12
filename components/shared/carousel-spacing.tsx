"use client";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "../ui/carousel";
import { Button } from "../ui/button";
import { ArrowDown, ArrowUp } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ICarouselProps } from "@/types/components/shared/shared.types";

export default function CarouselSpacing({
  images,
  activeIndex,
  onSelect,
  type = "Modal",
}: ICarouselProps) {
  const [api, setApi] = useState<CarouselApi>();

  const [canScrollPrev, setCanScrollPrev] = useState<boolean>(false);
  const [canScrollNext, setCanScrollNext] = useState<boolean>(true);

  const updateScollStatus = useCallback((emblaApi: CarouselApi) => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, []);

  const visibleItemsCount = type === "Modal" ? 6 : 6;

  useEffect(() => {
    if (!api) return;

    api.on("select", () => updateScollStatus(api));
    api.on("reInit", () => updateScollStatus(api));

    return () => {
      api.off("select", () => updateScollStatus(api));
      api.off("reInit", () => updateScollStatus(api));
    };
  }, [api, updateScollStatus]);

  return (
    <Carousel
      onClick={(e) => e.stopPropagation()}
      setApi={setApi}
      opts={{
        align: "start",
        containScroll: "trimSnaps",
        watchDrag: images.length > visibleItemsCount,
      }}
      orientation="vertical"
      className={`hidden lg:flex flex-col ${type === "Modal" ? "w-[74px] h-[calc((100px+8px)*6)]" : "min-w-20 w-[80px] h-[calc((100px+8px)*6)]"}`}
      draggable={false}
    >
      <CarouselContent className="flex flex-col w-full h-full -mt-2">
        {images.map((image, index) => {
          return (
            <CarouselItem
              key={image.id}
              className="w-full basis-auto pt-2 select-none"
              onClick={() => onSelect(index)}
            >
              <div
                key={image.id}
                className={`flex items-center justify-center ${type === "Modal" ? "h-[100px]" : "h-[100px]"} bg-white rounded-lg border-[2px] border-transparent transition-brand ${
                  activeIndex === index
                    ? "border-[#111827]!"
                    : "hover:border-black/50"
                }`}
              >
                <Image
                  src={`${image.src}`}
                  alt={image.id}
                  width={332}
                  height={480}
                  className="w-[90%] h-[90%] rounded-sm object-contain select-none"
                  draggable={false}
                />
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <Button
        className={`absolute z-100 top-0 flex w-full h-8 rounded-none bg-white hover:bg-white border-[2px] border-white border-b-[1px] border-b-[#F3F4F6] ${
          canScrollPrev && images.length > visibleItemsCount
            ? "group-hover/product:opacity-100 scale-100"
            : "opacity-0 pointer-events-none scale-90"
        }`}
        onClick={() => api?.scrollPrev()}
      >
        <ArrowUp className="size-4 stroke-[1.5px] stroke-black" />
      </Button>
      <Button
        className={`absolute z-100 bottom-0 flex w-full h-8 rounded-none bg-white hover:bg-white 
					border-[2px] border-white border-t-[1px] border-t-[#F3F4F6] ${
            canScrollNext && images.length > visibleItemsCount
              ? "group-hover/product:opacity-100 scale-100"
              : "opacity-0 pointer-events-none scale-90"
          }`}
        onClick={() => api?.scrollNext()}
      >
        <ArrowDown className="size-4 stroke-[1.5px] stroke-black" />
      </Button>
    </Carousel>
  );
}
