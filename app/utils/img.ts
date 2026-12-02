/** Smaller copies of a work screenshot (600px and 320px wide), for cards and strips. Made from the original in public/img. */
export const thumb = (src: string) => src.replace(/\.webp$/, '-600.webp')
export const thumbSet = (src: string) => `${src.replace(/\.webp$/, '-320.webp')} 320w, ${thumb(src)} 600w`
