export const MAX_IMAGE_BYTES = 700_000;
export const MAX_AUDIO_BYTES = 2_500_000;
export function validImageData(value: string) {
  return (
    value.length <= 950_000 &&
    /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)
  );
}
export function readDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
