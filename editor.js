( function ( blocks, element, blockEditor, components, data, i18n, serverSideRender ) {
	var el = element.createElement;
	var __ = i18n.__;
	var _n = i18n._n;
	var sprintf = i18n.sprintf;
	var TD = 'scroll-snap-gallery';

	var InspectorControls = blockEditor.InspectorControls;
	var BlockControls = blockEditor.BlockControls;
	var MediaUpload = blockEditor.MediaUpload;
	var MediaUploadCheck = blockEditor.MediaUploadCheck;
	var MediaPlaceholder = blockEditor.MediaPlaceholder;
	var useBlockProps = blockEditor.useBlockProps;

	var PanelBody = components.PanelBody;
	var RangeControl = components.RangeControl;
	var ToggleControl = components.ToggleControl;
	var SelectControl = components.SelectControl;
	var Button = components.Button;
	var ToolbarGroup = components.ToolbarGroup;
	var ToolbarButton = components.ToolbarButton;
	var ServerSideRender = serverSideRender;

	var FALLBACK_SIZES = [
		{ value: 'medium_large', label: 'Medium Large' },
		{ value: 'large', label: 'Large' },
		{ value: 'full', label: 'Full Size' },
	];

	blocks.registerBlockType( 'scroll-snap-gallery/gallery', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			var ids = attributes.ids || [];
			var hasPicked = ids.length > 0;

			// Only pass a real post ID (not a template slug) to the preview.
			var ctxPostId = props.context && props.context.postId;
			var postId = typeof ctxPostId === 'number' ? ctxPostId : 0;

			var sizeOptions = data.useSelect( function ( select ) {
				var store = select( 'core/block-editor' );
				var settings = store && store.getSettings ? store.getSettings() : null;
				var sizes = settings && settings.imageSizes;
				if ( ! sizes || ! sizes.length ) {
					return FALLBACK_SIZES;
				}
				return sizes
					.map( function ( s ) {
						return { value: s.slug, label: s.name };
					} )
					.concat( [ { value: 'full', label: __( 'Full Size', TD ) } ] );
			}, [] );

			function onSelect( media ) {
				var list = Array.isArray( media ) ? media : [ media ];
				setAttributes( {
					ids: list
						.filter( function ( m ) {
							return m && m.id;
						} )
						.map( function ( m ) {
							return m.id;
						} ),
				} );
			}

			function Empty() {
				return el( MediaPlaceholder, {
					icon: 'images-alt2',
					labels: {
						title: __( 'Scroll Snap Gallery', TD ),
						instructions: __(
							'Upload or choose images. Or skip this: with no images chosen, the gallery shows the images attached to each post automatically.',
							TD
						),
					},
					accept: 'image/*',
					allowedTypes: [ 'image' ],
					multiple: true,
					onSelect: onSelect,
				} );
			}

			var pickLabel = hasPicked
				? __( 'Edit gallery images', TD )
				: __( 'Choose images', TD );

			var picker = function ( render ) {
				return el(
					MediaUploadCheck,
					{},
					el( MediaUpload, {
						onSelect: onSelect,
						allowedTypes: [ 'image' ],
						multiple: true,
						gallery: true,
						value: ids,
						render: render,
					} )
				);
			};

			return el(
				'div',
				blockProps,
				el(
					BlockControls,
					{},
					el(
						ToolbarGroup,
						{},
						picker( function ( obj ) {
							return el( ToolbarButton, { onClick: obj.open }, pickLabel );
						} )
					)
				),
				el(
					InspectorControls,
					{},
					el(
						PanelBody,
						{ title: __( 'Images', TD ), initialOpen: true },
						el(
							'p',
							{},
							hasPicked
								? sprintf(
										/* translators: %d: number of images */
										_n( '%d image selected.', '%d images selected.', ids.length, TD ),
										ids.length
								  )
								: __(
										'Automatic: showing the images attached to the current post.',
										TD
								  )
						),
						picker( function ( obj ) {
							return el(
								Button,
								{ variant: 'secondary', onClick: obj.open },
								pickLabel
							);
						} ),
						hasPicked &&
							el(
								Button,
								{
									variant: 'link',
									isDestructive: true,
									style: { marginLeft: '12px' },
									onClick: function () {
										setAttributes( { ids: [] } );
									},
								},
								__( 'Use attached images instead', TD )
							)
					),
					el(
						PanelBody,
						{ title: __( 'Gallery Settings', TD ), initialOpen: true },
						el( ToggleControl, {
							label: __( 'Show featured image first', TD ),
							checked: !! attributes.includeFeatured,
							onChange: function ( value ) {
								setAttributes( { includeFeatured: value } );
							},
						} ),
						el( RangeControl, {
							label: __( 'Max images (automatic mode)', TD ),
							help: __(
								'Only applies when images come from the post attachments.',
								TD
							),
							value: attributes.imagesToShow,
							min: 1,
							max: 50,
							disabled: hasPicked,
							onChange: function ( value ) {
								setAttributes( { imagesToShow: value } );
							},
						} ),
						el( SelectControl, {
							label: __( 'Image size', TD ),
							value: attributes.imageSize,
							options: sizeOptions,
							onChange: function ( value ) {
								setAttributes( { imageSize: value } );
							},
						} ),
						el( ToggleControl, {
							label: __( 'Show arrow buttons (desktop)', TD ),
							checked: attributes.showArrows !== false,
							onChange: function ( value ) {
								setAttributes( { showArrows: value } );
							},
						} )
					)
				),
				el( ServerSideRender, {
					block: 'scroll-snap-gallery/gallery',
					attributes: attributes,
					urlQueryArgs: postId ? { post_id: postId } : {},
					EmptyResponsePlaceholder: Empty,
				} )
			);
		},

		// Dynamic block: the front end is rendered entirely by render.php.
		save: function () {
			return null;
		},
	} );
} )(
	window.wp.blocks,
	window.wp.element,
	window.wp.blockEditor,
	window.wp.components,
	window.wp.data,
	window.wp.i18n,
	window.wp.serverSideRender
);
