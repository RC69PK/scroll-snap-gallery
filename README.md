# Scroll Snap Gallery

A tiny, swipeable image gallery block for WordPress. Native CSS scroll-snap, no JavaScript libraries.

Swipe on mobile, arrow buttons on desktop. The kind of gallery used on directory, travel, real estate and listing sites, without the weight of a slider library.


## Features

- Native scroll-snap: smooth, touch-friendly, nothing to break
- About 100 lines of JS, one small stylesheet, no dependencies, no build step
- Assets load only on pages that contain the block
- Works with any post type and with block themes (Site Editor templates)
- Accessible: keyboard scrollable, labelled buttons, reduced-motion aware, RTL ready
- Responsive: 1 image + peek on mobile, 2 on tablet, 3 on desktop

## Who is it for?

WordPress posts only have **one featured image**. If you run a directory, listings site, travel guide, portfolio or product catalogue and want several images per item in a swipeable strip, this is for you.

## Installation

**From a release zip**

1. Download `scroll-snap-gallery.zip` from the [latest release](../../releases/latest).
2. In WordPress: **Plugins → Add New → Upload Plugin**, choose the zip, activate.

**From source**

Clone or copy this repository into `wp-content/plugins/scroll-snap-gallery/` and activate it. There is no build step.

Requires WordPress 6.3+ and PHP 7.4+.

## Usage

In the block editor, add **Scroll Snap Gallery**, then use any of these:

| Method | How |
| --- | --- |
| **Pick images** | Click *Choose images*, upload or select from the Media Library, reorder in the dialog. |
| **Automatic (attached images)** | Leave the block empty. It shows images attached to the current post (uploaded while editing that post). |
| **Template (zero effort per post)** | In **Appearance → Editor**, edit your single post template (or your custom post type template), add the block once, leave it empty. Every post gets its own gallery. |

Block settings: show featured image first, max images (automatic mode), image size, show/hide arrows.

If nothing is available to show, the block outputs nothing on the front end.

## Customising

Override these CSS variables in your theme or Additional CSS:

```css
.ssg-gallery {
  --ssg-gap: 10px;
  --ssg-slide-width: 85%;   /* mobile */
  --ssg-height: 400px;
  --ssg-radius: 0;
  --ssg-arrow-bg: #111;
  --ssg-arrow-color: #fff;
  --ssg-arrow-size: 48px;
}
@media (min-width: 768px)  { .ssg-gallery { --ssg-slide-width: 42%; --ssg-height: 450px; } }
@media (min-width: 1200px) { .ssg-gallery { --ssg-slide-width: 31%; --ssg-height: 600px; } }
```

## Developers

Supply images from any source with the `scroll_snap_gallery_image_ids` filter (it runs after the block's own logic):

```php
// Example: ACF gallery field (return format: Image ID)
add_filter( 'scroll_snap_gallery_image_ids', function ( $ids, $post_id, $attributes ) {
	$gallery = get_field( 'gallery', $post_id );
	return $gallery ? $gallery : $ids;
}, 10, 3 );
```

Block name: `scroll-snap-gallery/gallery`.

## FAQ

**The gallery is empty on my post.**
With no images chosen, the block uses images *attached* to that post. Images added to the Media Library on their own are not attached. Choose the images in the block, or upload them from inside the post editor.

**Does it need Swiper.js?**
No. It uses CSS scroll-snap and `scrollBy()`.

## Contributing

Issues and pull requests are welcome. Please keep the plugin dependency-free and small.

## Releasing

1. Bump the version in `scroll-snap-gallery.php`, `block.json`, `editor.asset.php` and `readme.txt`.
2. Commit, then tag: `git tag v1.0.1 && git push --tags`.
3. The GitHub Action builds `scroll-snap-gallery.zip` and attaches it to the release.

## License

GPL-2.0-or-later. See [LICENSE](LICENSE).
