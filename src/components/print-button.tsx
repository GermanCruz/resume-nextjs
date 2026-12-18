"use client";

import { DownloadIcon } from "lucide-react";
import { Button } from "./ui/button";

export const PrintButton = () => {
  return (
    <Button
      variant="outline"
      size="sm"
      className="h-8 gap-1.5"
      onClick={() => window.print()}
    >
      <DownloadIcon className="h-4 w-4" />
      Save resume as PDF
    </Button>
  );
};
