import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { IColorOption } from "@/types/store/ui.types";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

interface IProps {
  images: IColorOption["images"];
}

export default function ProductCarousel({ images }: IProps) {
  const [api, setApi] = useState<CarouselApi>();

  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const isDragging = useRef(false);

  const scrollSnaps = api?.scrollSnapList() ?? [];
  const scrollPrev = api?.scrollPrev;
  const scrollNext = api?.scrollNext;

  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const selectImage = (index: number) => {
    setSelectedIndex(index);
  };

  const [canScrollPrev, setCanScrollPrev] = useState<boolean>(false);
  const [canScrollNext, setCanScrollNext] = useState<boolean>(true);

  const updateScollStatus = useCallback((emblaApi: CarouselApi) => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, []);

  const handlePointerDown = (event: React.PointerEvent) => {
    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
    };

    isDragging.current = false;
  };

  const handlePointerMove = (event: React.PointerEvent) => {
    if (!pointerStart.current) return;

    const deltaX = Math.abs(event.clientX - pointerStart.current.x);
    const deltaY = Math.abs(event.clientY - pointerStart.current.y);

    if (deltaX > 5 || deltaY > 5) {
      isDragging.current = true;
    }
  };

  const handleClick = (event: React.MouseEvent) => {
    if (isDragging.current) {
      event.preventDefault();
      event.stopPropagation();
    }

    isDragging.current = false;
    pointerStart.current = null;
  };

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setSelectedIndex(api.selectedScrollSnap());
      updateScollStatus(api);
    };

    onSelect();

    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api, updateScollStatus]);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden">
      <Carousel
        setApi={setApi}
        opts={{ align: "start", containScroll: "trimSnaps", loop: true }}
        orientation="horizontal"
        className="group/product-carousel h-full flex"
      >
        <CarouselContent
          className="w-full h-full -ml-0"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => {}}
          onClick={handleClick}
        >
          {images.map((image, index) => (
            <CarouselItem
              key={image.id}
              onClick={() => selectImage(index)}
              className="basis-full flex items-center justify-center pl-0"
            >
              <Image
                src={image.src}
                alt={image.id}
                width={720}
                height={480}
                className="w-full h-full max-w-full max-h-full object-cover"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <Button
          className="absolute top-[calc(50%-12px)] -left-1 w-6 h-6 p-2 rounded-full bg-black/20 opacity-0 pointer-events-none group-hover/product-carousel:opacity-100 group-hover/product-carousel:pointer-events-auto group-hover/product-carousel:left-1 hover:bg-black/35 transition duration-200"
          onClick={(event) => {
            event.preventDefault();
            if (canScrollPrev && scrollPrev !== undefined) {
              scrollPrev();
            }
          }}
        >
          <ArrowLeft />
        </Button>
        <Button
          className="absolute top-[calc(50%-12px)] -right-1 w-6 h-6 p-2 rounded-full bg-black/20 opacity-0 pointer-events-none group-hover/product-carousel:opacity-100 group-hover/product-carousel:pointer-events-auto group-hover/product-carousel:right-1 hover:bg-black/65 transition duration-200"
          onClick={(event) => {
            event.preventDefault();
            if (canScrollNext && scrollNext !== undefined) {
              scrollNext();
            }
          }}
        >
          <ArrowRight />
        </Button>
      </Carousel>
      <div className="absolute left-1/2 bottom-2 -translate-x-1/2 flex justify-center items-center gap-1 w-full">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className={`h-1 rounded-full transition-all ${index === selectedIndex ? "w-2.5 bg-black scale-125" : "w-1 bg-black/25"}`}
          ></button>
        ))}
      </div>
    </div>
  );
}
