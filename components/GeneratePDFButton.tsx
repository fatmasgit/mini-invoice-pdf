"use client";

import { RefObject } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function GeneratePDFButton({
    containerRef,
    fileName = "invoice",
    scale = 1.5,
    quality = 0.8,
}: {
    containerRef: RefObject<HTMLDivElement | null>;
    fileName?: string;
    scale?: number;
    quality?: number;
}) {
    const onDownload = async () => {
        const element = containerRef.current;
        if (!element) return;

        // Capture DOM → canvas
        const canvas = await html2canvas(element, {
            scale: 2
        });
        const imgData = canvas.toDataURL("image/jpeg", quality);

        // Create PDF
        const pdf = new jsPDF("p", "px", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const margin = 20;
        const contentWidth = pdfWidth - margin * 2;

        const imgProps = pdf.getImageProperties(imgData);
        const pdfHeight = (imgProps.height * contentWidth) / imgProps.width;

        pdf.addImage(
            imgData,
            "JPEG",
            margin,
            margin,
            contentWidth,
            pdfHeight,
            "",
            "FAST"
        );

        pdf.save(`${fileName}.pdf`);
    };

    return (
        <div className="w-full flex justify-end mt-4">
            <button
                onClick={onDownload}
                className="px-5 py-2 bg-[#2563eb] text-white text-base font-medium rounded-md shadow-md hover:bg-[#1e4db7] transition"
            >
                Generate PDF
            </button>
        </div>
    );
}
