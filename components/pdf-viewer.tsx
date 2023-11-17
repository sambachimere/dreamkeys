import React, { useRef } from "react";

import { Button } from "@/components/UI/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/UI/dialog";

export function PdfViewer({ pdfUrl }) {
  const iframeRef = useRef(null);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      iframeRef.current.requestFullscreen().catch((err) => {
        alert(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <iframe ref={iframeRef} src={pdfUrl} title="PDF Viewer" />
      {/* <button onClick={toggleFullScreen} className="bg-greenDK text-white rounded-full px-4 py-2">
        Voir le document
      </button> */}
      <Dialog>
        <DialogTrigger asChild>
          <Button className="bg-greenDK text-white rounded-full">Voir le document</Button>
        </DialogTrigger>
        <DialogContent className="md:max-w-fit flex flex-col items-center">
          <iframe
            ref={iframeRef}
            src={pdfUrl}
            title="PDF Viewer"
            className="w-full md:w-[700px] h-[400px] md:h-[700px] mt-4 border"
          />
          {/* <DialogFooter className="sm:justify-center">
            <DialogClose asChild>
              <Button className="bg-orangeDK hover:bg-orangeDK text-white rounded-full text-sm md:text-xl">Fermer</Button>
            </DialogClose>
          </DialogFooter> */}
        </DialogContent>
      </Dialog>
    </div>
  );
}
