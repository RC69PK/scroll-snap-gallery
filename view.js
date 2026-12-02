/**
 * Front-end behaviour for the Scroll Snap Gallery block.
 * Loaded by WordPress only on pages where the block is rendered.
 * Dependency-free. Swiping is native; this only powers the arrow buttons.
 */
( function () {
	'use strict';

	var reduceMotion =
		window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' );

	function init( container ) {
		if ( container.dataset.ssgInit ) {
			return;
		}
		container.dataset.ssgInit = '1';

		var track = container.querySelector( '.ssg-track' );
		var prev = container.querySelector( '.ssg-prev' );
		var next = container.querySelector( '.ssg-next' );
		if ( ! track || ! prev || ! next ) {
			return;
		}

		function stepSize() {
			var slides = track.querySelectorAll( '.ssg-slide' );
			if ( slides.length > 1 ) {
				return Math.abs( slides[ 1 ].offsetLeft - slides[ 0 ].offsetLeft );
			}
			return track.clientWidth;
		}

		function go( direction ) {
			var rtl = window.getComputedStyle( track ).direction === 'rtl';
			track.scrollBy( {
				left: direction * stepSize() * ( rtl ? -1 : 1 ),
				behavior: reduceMotion && reduceMotion.matches ? 'auto' : 'smooth',
			} );
		}

		function update() {
			var max = track.scrollWidth - track.clientWidth;
			var pos = Math.abs( track.scrollLeft );
			prev.setAttribute( 'aria-disabled', pos <= 1 ? 'true' : 'false' );
			next.setAttribute( 'aria-disabled', pos >= max - 1 ? 'true' : 'false' );
			container.classList.toggle( 'ssg-no-overflow', max <= 1 );
		}

		var ticking = false;
		function onScroll() {
			if ( ticking ) {
				return;
			}
			ticking = true;
			window.requestAnimationFrame( function () {
				ticking = false;
				update();
			} );
		}

		prev.addEventListener( 'click', function () {
			if ( prev.getAttribute( 'aria-disabled' ) !== 'true' ) {
				go( -1 );
			}
		} );
		next.addEventListener( 'click', function () {
			if ( next.getAttribute( 'aria-disabled' ) !== 'true' ) {
				go( 1 );
			}
		} );

		track.addEventListener( 'scroll', onScroll, { passive: true } );
		window.addEventListener( 'resize', onScroll );
		if ( window.ResizeObserver ) {
			new ResizeObserver( onScroll ).observe( track );
		}

		container.classList.add( 'ssg-ready' );
		update();
	}

	function initAll() {
		document.querySelectorAll( '.ssg-gallery' ).forEach( init );
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', initAll );
	} else {
		initAll();
	}
} )();
