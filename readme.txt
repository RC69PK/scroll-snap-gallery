=== Scroll Snap Gallery ===
Contributors: yourwordpressorgusername
Tags: gallery, slider, carousel, block, swipe
Requires at least: 6.3
Tested up to: 6.9
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A tiny swipeable image gallery block. Native CSS scroll-snap, no JavaScript libraries. Pick images or use the ones attached to the post.

== Description ==

Scroll Snap Gallery adds one block to the editor: a horizontal, swipeable image gallery like the ones used on directory, travel, real estate and listing sites.

* **Swipe on mobile**: a native scroll with one image and a peek of the next.
* **Arrow buttons on desktop**: 2 to 3 images visible at once.
* **Very light**: about 100 lines of JavaScript, one small stylesheet, no Swiper, no jQuery.
* **Loads only where used**: scripts and styles are only added to pages that contain the block.
* **Accessible**: keyboard scrollable, labelled buttons, respects reduced motion, RTL ready.
* **Works with any post type**, including custom post types and block themes.

= Where do the images come from? =

WordPress posts only have one featured image, so the block offers three easy ways to fill the gallery:

1. **Choose images** in the block (upload or pick from the Media Library, drag to reorder).
2. **Leave it empty** and it shows the images attached to the current post (images uploaded while editing that post). Add the block once to your single post / listing template in the Site Editor and every post gets its own gallery automatically.
3. **Developers** can supply image IDs from any source (for example an ACF gallery field) with the `scroll_snap_gallery_image_ids` filter.

= Customising =

Override these CSS variables on `.ssg-gallery` in your theme: `--ssg-gap`, `--ssg-slide-width`, `--ssg-height`, `--ssg-radius`, `--ssg-arrow-bg`, `--ssg-arrow-color`, `--ssg-arrow-size`.

== Installation ==

1. Upload the `scroll-snap-gallery` folder to `/wp-content/plugins/`, or install it from the Plugins screen.
2. Activate the plugin.
3. In the editor, add the **Scroll Snap Gallery** block.

== Frequently Asked Questions ==

= The gallery shows nothing on my post =

With no images chosen, the block shows images attached to that post. Images uploaded to the Media Library separately are not attached. Either choose the images in the block, or upload them from inside the post editor.

= Can I use it in a template? =

Yes. In the Site Editor, add the block to your single post template and leave it empty. Each post shows its own attached images.

= Can I use an ACF gallery field? =

Yes:

`add_filter( 'scroll_snap_gallery_image_ids', function ( $ids, $post_id ) { $gallery = get_field( 'gallery', $post_id ); return $gallery ? $gallery : $ids; }, 10, 2 );`

(The ACF field must return image IDs.)

= Does it work with page builders or the classic editor? =

It is a Gutenberg block. It works wherever blocks are supported.

== Screenshots ==

1. The gallery on mobile (swipe).
2. The gallery on desktop with arrow buttons.
3. Block settings in the editor.

== Changelog ==

= 1.0.0 =
* First public release.

== Upgrade Notice ==

= 1.0.0 =
First public release.
