<?php
/**
 * Plugin Name:       Scroll Snap Gallery
 * Plugin URI:        https://github.com/RC69PK/scroll-snap-gallery
 * Description:       A lightweight, swipeable image gallery block. Native CSS scroll-snap, no libraries. Uses images you pick, or the images attached to the current post.
 * Version:           1.0.0
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            Petr Kinzel
 * Author URI:        https://petrkinzel.com.au
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       scroll-snap-gallery
 *
 * @package ScrollSnapGallery
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // No direct access.
}

define( 'SCROLL_SNAP_GALLERY_VERSION', '1.0.0' );

/**
 * Register the block from block.json.
 *
 * Scripts, styles and the server-side render file are all declared in
 * block.json, and WordPress only loads them where the block is used.
 */
function scroll_snap_gallery_register_block() {
	register_block_type_from_metadata( __DIR__ );
}
add_action( 'init', 'scroll_snap_gallery_register_block' );
