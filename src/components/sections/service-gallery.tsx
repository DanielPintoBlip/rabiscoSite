"use client";

import { lazy, Suspense, useState } from "react";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { GalleryImage } from "./service-gallery-dialog";

// The dialog and carousel code is only downloaded when a gallery is opened,
// so it does not weigh on the first page load.
const ServiceGalleryDialog = lazy(() => import("./service-gallery-dialog"));

interface ServiceGalleryProps {
  title: string;
  images: GalleryImage[];
}

const ServiceGallery = ({ title, images }: ServiceGalleryProps) => {
  const [open, setOpen] = useState(false);
  const [requested, setRequested] = useState(false);

  return (
    <>
      <Button
        variant="outline"
        className="mt-6"
        onClick={() => {
          setRequested(true);
          setOpen(true);
        }}
        onPointerEnter={() => setRequested(true)}
      >
        <Eye className="mr-2 h-4 w-4" /> Ver Galeria
      </Button>
      {requested && (
        <Suspense fallback={null}>
          <ServiceGalleryDialog
            title={title}
            images={images}
            open={open}
            onOpenChange={setOpen}
          />
        </Suspense>
      )}
    </>
  );
};

export default ServiceGallery;
