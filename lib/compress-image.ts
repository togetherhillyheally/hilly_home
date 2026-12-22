/**
 * 올리기 전에 브라우저에서 그림 줄이기 (2026-12-22).
 *
 * 우표(퍼즐) 그림을 고른 파일 그대로 올리고 있었다. "캘리포니아의 아침"은 4108 × 2767, 8MB 로 올라갔고
 * 앱의 모든 화면이 그 원본을 그대로 받았다(아이콘 탭에서 그 칸만 들어올 때마다 깜빡였다).
 * → 올리는 길목에서 줄인다. 긴 변을 UPLOAD_MAX_SIDE 로 맞추고 JPEG 로 다시 눌러, 저장소에는 줄인 것만 들어간다.
 *
 * 앱(hilly_rn lib/utils/compressImage.ts)과 같은 숫자를 쓴다. 바꿀 때 둘 다 바꾼다.
 * PNG 는 투명한 곳이 있을 수 있어 PNG 로 둔다(크기만 줄인다). 줄인 것이 더 크거나 줄이다 실패하면 고른 파일을 그대로 쓴다.
 */
export const UPLOAD_MAX_SIDE = 2048;
export const UPLOAD_JPEG_QUALITY = 0.85;

export async function compressImageFile(
  file: File,
  maxSide = UPLOAD_MAX_SIDE
): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  try {
    const bitmap = await createImageBitmap(file, {
      imageOrientation: "from-image",
    });
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const w = Math.max(1, Math.round(bitmap.width * scale));
    const h = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, w, h);
    bitmap.close();
    const png = file.type === "image/png";
    const type = png ? "image/png" : "image/jpeg";
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, type, UPLOAD_JPEG_QUALITY)
    );
    if (!blob || blob.size >= file.size) return file;
    const name = file.name.replace(/\.[^.]+$/, "") + (png ? ".png" : ".jpg");
    return new File([blob], name, { type });
  } catch {
    return file;
  }
}
