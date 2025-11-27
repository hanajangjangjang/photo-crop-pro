import { Preset } from '../types';

/**
 * Generates a printable 4x6 inch sheet with optimal layout.
 * Uses High-Density 600 DPI for professional print quality.
 */
export const generatePrintableSheet = (
  dataUrl: string, 
  preset: Preset,
  drawCutLines: boolean
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = dataUrl;
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }

      // High-Density 600 DPI for 4x6 inch paper
      const DPI = 600;
      const INCH_TO_MM = 25.4;
      const SHEET_WIDTH_PX = 2400; // 4 inches * 600
      const SHEET_HEIGHT_PX = 3600; // 6 inches * 600
      
      const SHEET_WIDTH_MM = (SHEET_WIDTH_PX / DPI) * INCH_TO_MM; // ~101.6mm
      const SHEET_HEIGHT_MM = (SHEET_HEIGHT_PX / DPI) * INCH_TO_MM; // ~152.4mm

      canvas.width = SHEET_WIDTH_PX;
      canvas.height = SHEET_HEIGHT_PX;

      // Fill white background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, SHEET_WIDTH_PX, SHEET_HEIGHT_PX);

      // --- Layout Calculation Strategy ---
      const photoW_mm = preset.widthMm;
      const photoH_mm = preset.heightMm;

      // Option 1: Upright photos
      const colsUp = Math.floor(SHEET_WIDTH_MM / photoW_mm);
      const rowsUp = Math.floor(SHEET_HEIGHT_MM / photoH_mm);
      const countUp = colsUp * rowsUp;

      // Option 2: Rotated photos (90 degrees)
      const colsRot = Math.floor(SHEET_WIDTH_MM / photoH_mm);
      const rowsRot = Math.floor(SHEET_HEIGHT_MM / photoW_mm);
      const countRot = colsRot * rowsRot;

      let useRotated = false;
      let cols = colsUp;
      let rows = rowsUp;

      // Logic: Prefer the orientation that fits more photos.
      // For 2-inch (35x45mm) on 4x6:
      // Upright: 2 cols x 3 rows = 6.
      // Rotated: 2 cols x 4 rows = 8. -> Wins.
      if (countRot > countUp) {
        useRotated = true;
        cols = colsRot;
        rows = rowsRot;
      }

      // Calculate margins to center the grid
      const targetW_mm = useRotated ? photoH_mm : photoW_mm;
      const targetH_mm = useRotated ? photoW_mm : photoH_mm;

      const targetW_px = (targetW_mm / INCH_TO_MM) * DPI;
      const targetH_px = (targetH_mm / INCH_TO_MM) * DPI;

      const totalGridW_px = cols * targetW_px;
      const totalGridH_px = rows * targetH_px;
      
      // Gap calculation
      // We keep a small gap for cutting if space permits, but ensure centering
      const GAP_MM = 1.0; 
      const GAP_PX = (GAP_MM / INCH_TO_MM) * DPI;

      // Check if gaps fit
      let finalGapX = GAP_PX;
      let finalGapY = GAP_PX;
      
      if (totalGridW_px + (cols - 1) * GAP_PX > SHEET_WIDTH_PX) finalGapX = 0;
      if (totalGridH_px + (rows - 1) * GAP_PX > SHEET_HEIGHT_PX) finalGapY = 0;

      const totalContentW = totalGridW_px + (cols - 1) * finalGapX;
      const totalContentH = totalGridH_px + (rows - 1) * finalGapY;

      const startX = (SHEET_WIDTH_PX - totalContentW) / 2;
      const startY = (SHEET_HEIGHT_PX - totalContentH) / 2;

      // High quality scaling
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Drawing Loop
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = startX + c * (targetW_px + finalGapX);
          const y = startY + r * (targetH_px + finalGapY);

          ctx.save();
          
          if (useRotated) {
            // Translate to center of cell, rotate, draw
            const cx = x + targetW_px / 2;
            const cy = y + targetH_px / 2;
            ctx.translate(cx, cy);
            ctx.rotate(-90 * Math.PI / 180);
            ctx.drawImage(img, -targetH_px / 2, -targetW_px / 2, targetH_px, targetW_px);
          } else {
            ctx.drawImage(img, x, y, targetW_px, targetH_px);
          }
          
          ctx.restore();

          // Cut Lines
          if (drawCutLines) {
            ctx.strokeStyle = '#cccccc'; // Light gray
            ctx.lineWidth = 2; // Thicker for high res
            ctx.setLineDash([10, 10]); // Dashed
            ctx.strokeRect(x, y, targetW_px, targetH_px);
            ctx.setLineDash([]);
          }
        }
      }

      resolve(canvas.toDataURL('image/jpeg', 0.95));
    };
    img.onerror = (err) => reject(err);
  });
};

export const downloadImage = (dataUrl: string, filename: string) => {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};