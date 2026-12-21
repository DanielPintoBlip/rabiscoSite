"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export interface GalleryImage {
  src: string;
  alt: string;
}

interface ServiceGalleryDialogProps {
  title: string;
  images: GalleryImage[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ServiceGalleryDialog = ({
  title,
  images,
  open,
  onOpenChange,
}: ServiceGalleryDialogProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="max-w-4xl w-[95vw] sm:w-[90vw] p-0 rounded-lg">
      <div className="p-4 md:p-6 w-full max-h-[85vh] flex flex-col">
        <DialogHeader className="mb-4 pr-6 sm:pr-0">
          <DialogTitle className="font-headline text-2xl pt-2">{title}</DialogTitle>
        </DialogHeader>
        <div className="w-full flex-1 flex items-center justify-center">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="w-full aspect-video flex items-center justify-center bg-transparent rounded-lg overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-contain max-h-[70vh]"
                      loading="lazy"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </div>
    </DialogContent>
  </Dialog>
);

export default ServiceGalleryDialog;
