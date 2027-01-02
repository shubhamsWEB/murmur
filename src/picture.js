/** Opens a picture away from the page. Drawn straight from an <img>, a big one is opened in the middle of a frame, and
 * scrolling stops until it's done. */
export async function opened(url) {
  try {
    return await createImageBitmap(await (await fetch(url)).blob());
  } catch {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  }
}
