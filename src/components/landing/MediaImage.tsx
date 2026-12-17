import { getImageProps, type ImageProps } from "next/image";
import { preload } from "react-dom";

/** GIF 1×1 trong suốt nội tuyến: ảnh dự phòng khi media không khớp, không phát sinh request. */
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/** Breakpoint `lg` của Tailwind (64rem), viết theo cú pháp media query cổ điển cho trình duyệt cũ. */
export const DESKTOP = "(min-width: 64rem)";
export const MOBILE = "not all and (min-width: 64rem)";

/**
 * Giống `next/image` nhưng chỉ tải khi `media` khớp (art direction bằng <picture>).
 * Dùng cho ảnh chỉ hiện ở một khoảng màn hình: các ảnh bị `hidden`/`lg:hidden` bằng CSS
 * vẫn bị trình duyệt tải về nếu là eager, còn ở đây phía không khớp chỉ nhận GIF nội tuyến.
 * `preload` chèn <link rel="preload" media=…> nên preload cũng chỉ chạy đúng breakpoint.
 */
export function MediaImage({ media, preload: shouldPreload, ...props }: ImageProps & { media: string }) {
  const {
    props: { srcSet, sizes, src, ...img },
  } = getImageProps(props);

  if (shouldPreload) {
    preload(src, {
      as: "image",
      imageSrcSet: srcSet,
      imageSizes: sizes,
      media,
      fetchPriority: props.fetchPriority,
    });
  }

  return (
    <picture>
      <source media={media} srcSet={srcSet ?? src} sizes={sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt nằm trong img props */}
      <img {...img} src={BLANK} />
    </picture>
  );
}
