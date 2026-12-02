<?php
/**
 * Server-side render for scroll-snap-gallery/gallery.
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Block content (unused).
 * @var WP_Block $block      Block instance.
 *
 * @package ScrollSnapGallery
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Works in query loops (block context) and falls back to the current post.
$ssg_post_id = ! empty( $block->context['postId'] ) ? (int) $block->context['postId'] : (int) get_the_ID();
$ssg_max     = isset( $attributes['imagesToShow'] ) ? max( 1, min( 50, (int) $attributes['imagesToShow'] ) ) : 12;

// 1) Images picked in the block.
$ssg_manual = isset( $attributes['ids'] ) && is_array( $attributes['ids'] ) ? $attributes['ids'] : array();
$ssg_ids    = array_values( array_unique( array_filter( array_map( 'absint', $ssg_manual ) ) ) );
$ssg_auto   = empty( $ssg_ids );

// 2) Nothing picked: use the images attached to the current post.
if ( $ssg_auto && $ssg_post_id ) {
	$ssg_ids = get_posts(
		array(
			'post_parent'    => $ssg_post_id,
			'post_type'      => 'attachment',
			'post_status'    => 'inherit',
			'post_mime_type' => 'image',
			'posts_per_page' => $ssg_max,
			'orderby'        => 'menu_order ID',
			'order'          => 'ASC',
			'fields'         => 'ids',
			'no_found_rows'  => true,
		)
	);
}

// 3) Featured image first (optional), or as a fallback when nothing else exists.
if ( $ssg_post_id && ( ! empty( $attributes['includeFeatured'] ) || empty( $ssg_ids ) ) ) {
	$ssg_thumb = (int) get_post_thumbnail_id( $ssg_post_id );
	if ( $ssg_thumb ) {
		array_unshift( $ssg_ids, $ssg_thumb );
		$ssg_ids = array_values( array_unique( $ssg_ids ) );
	}
}

if ( $ssg_auto ) {
	$ssg_ids = array_slice( $ssg_ids, 0, $ssg_max );
}

/**
 * Filter the attachment IDs shown by the gallery.
 *
 * Use this to feed the gallery from any source, e.g. an ACF gallery field.
 *
 * @param int[]  $ssg_ids     Attachment IDs.
 * @param int    $ssg_post_id Current post ID (0 if none).
 * @param array  $attributes  Block attributes.
 */
$ssg_ids = apply_filters( 'scroll_snap_gallery_image_ids', $ssg_ids, $ssg_post_id, $attributes );
$ssg_ids = array_values( array_unique( array_filter( array_map( 'absint', (array) $ssg_ids ) ) ) );
$ssg_ids = array_values( array_filter( $ssg_ids, 'wp_attachment_is_image' ) );

if ( empty( $ssg_ids ) ) {
	return; // Nothing to show; output nothing on the front end.
}

$ssg_size = isset( $attributes['imageSize'] ) ? sanitize_key( $attributes['imageSize'] ) : 'large';
if ( 'full' !== $ssg_size && ! in_array( $ssg_size, get_intermediate_image_sizes(), true ) ) {
	$ssg_size = 'large';
}

$ssg_classes = 'ssg-gallery';
if ( isset( $attributes['showArrows'] ) && ! $attributes['showArrows'] ) {
	$ssg_classes .= ' ssg-no-arrows';
}
if ( count( $ssg_ids ) < 2 ) {
	$ssg_classes .= ' ssg-single';
}

$ssg_fallback_alt = $ssg_post_id ? wp_strip_all_tags( get_the_title( $ssg_post_id ) ) : '';
$ssg_sizes_attr   = '(min-width: 1200px) 31vw, (min-width: 768px) 42vw, 85vw';
$ssg_wrapper      = get_block_wrapper_attributes( array( 'class' => $ssg_classes ) );
?>
<div <?php echo $ssg_wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="ssg-track" role="region" tabindex="0" aria-label="<?php esc_attr_e( 'Image gallery', 'scroll-snap-gallery' ); ?>">
		<div class="ssg-slides">
			<?php foreach ( $ssg_ids as $ssg_index => $ssg_id ) : ?>
				<?php
				$ssg_alt = trim( (string) get_post_meta( $ssg_id, '_wp_attachment_image_alt', true ) );
				if ( '' === $ssg_alt ) {
					$ssg_alt = $ssg_fallback_alt;
				}
				$ssg_img_attrs = array(
					'alt'      => $ssg_alt,
					'sizes'    => $ssg_sizes_attr,
					'loading'  => $ssg_index < 2 ? 'eager' : 'lazy',
					'decoding' => 'async',
				);
				if ( 0 === $ssg_index ) {
					$ssg_img_attrs['fetchpriority'] = 'high';
				}
				?>
				<div class="ssg-slide">
					<?php echo wp_get_attachment_image( $ssg_id, $ssg_size, false, $ssg_img_attrs ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
	<div class="ssg-controls">
		<button type="button" class="ssg-btn ssg-prev" aria-label="<?php esc_attr_e( 'Previous image', 'scroll-snap-gallery' ); ?>">
			<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M15 18l-6-6 6-6"/></svg>
		</button>
		<button type="button" class="ssg-btn ssg-next" aria-label="<?php esc_attr_e( 'Next image', 'scroll-snap-gallery' ); ?>">
			<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 18l6-6-6-6"/></svg>
		</button>
	</div>
</div>
