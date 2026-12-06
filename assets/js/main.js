/**
 * Template Name: MyResume - v2.1.0
 * Template URL: https://bootstrapmade.com/free-html-bootstrap-template-my-resume/
 * Author: BootstrapMade.com
 * License: https://bootstrapmade.com/license/
 */
!(function($) {
    "use strict";

    // Smooth, consistent scroll (ease-in-out, max ~1.2s regardless of distance)
    function fastScrollTo(y) {
        var html = document.documentElement;
        var start = window.pageYOffset, dist = y - start;
        if (Math.abs(dist) < 2) return 0;
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { window.scrollTo(0, y); return 0; }
        var dur = Math.min(1200, 600 + Math.abs(dist) / 12), t0 = null;
        var prev = html.style.scrollBehavior;
        html.style.scrollBehavior = 'auto';
        function step(ts) {
            if (t0 === null) t0 = ts;
            var p = Math.min(1, (ts - t0) / dur);
            var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
            window.scrollTo(0, start + dist * e);
            if (p < 1) requestAnimationFrame(step); else html.style.scrollBehavior = prev;
        }
        requestAnimationFrame(step);
        return dur;
    }


    // Preloader
    $(window).on('load', function() {
        if ($('#preloader').length) {
            $('#preloader').delay(100).fadeOut('slow', function() {
                $(this).remove();
            });
        }
    });

    // Hero typed
    if ($('.typed').length) {
        var typed_strings = $(".typed").data('typed-items');
        typed_strings = typed_strings.split(',')
        new Typed('.typed', {
            strings: typed_strings,
            loop: true,
            startDelay:0,
            typeSpeed: 30,
            backSpeed: 40,
            backDelay: 800
        });
    }

    // Menu: smooth scroll, highlight the clicked item immediately and keep it during the glide
    var navLockUntil = 0;
    function setActiveNav(hash) {
        var items = document.querySelectorAll('.nav-menu li');
        for (var i = 0; i < items.length; i++) {
            var a = items[i].querySelector('a');
            items[i].classList.toggle('active', !!a && a.hash === hash);
        }
    }
    $(document).on('click', '.nav-menu a, .scrollto', function(e) {
        if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
            var target = document.querySelector(this.hash);
            if (target) {
                e.preventDefault();
                if (window.revealAll) window.revealAll();
                var top = target.getBoundingClientRect().top + window.pageYOffset;
                var max = document.documentElement.scrollHeight - window.innerHeight;
                var dur = fastScrollTo(Math.min(top, max));
                setActiveNav(this.hash);
                navLockUntil = Date.now() + dur + 150;
                if ($('body').hasClass('mobile-nav-active')) {
                    $('body').removeClass('mobile-nav-active');
                    $('.mobile-nav-toggle i').toggleClass('icofont-navigation-menu icofont-close');
                }
                return false;
            }
        }
    });

    // Activate smooth scroll on page load with hash links in the url
    $(document).ready(function() {
        if (window.location.hash) {
            var initial_nav = window.location.hash;
            if ($(initial_nav).length) {
                var scrollto = $(initial_nav).offset().top;
                fastScrollTo(scrollto);
            }
        }
    });

    $(document).on('click', '.mobile-nav-toggle', function(e) {
        $('body').toggleClass('mobile-nav-active');
        $('.mobile-nav-toggle i').toggleClass('icofont-navigation-menu icofont-close');
    });

    $(document).click(function(e) {
        var container = $(".mobile-nav-toggle");
        if (!container.is(e.target) && container.has(e.target).length === 0) {
            if ($('body').hasClass('mobile-nav-active')) {
                $('body').removeClass('mobile-nav-active');
                $('.mobile-nav-toggle i').toggleClass('icofont-navigation-menu icofont-close');
            }
        }
    });

    // One lightweight scroll handler: current-section highlight + back-to-top visibility
    var navHashes = [];
    $('.nav-menu a[href^="#"]').each(function() { if (document.querySelector(this.hash)) navHashes.push(this.hash); });
    var navTops = [];
    function measureSections() {
        navTops = navHashes.map(function(h) {
            return document.querySelector(h).getBoundingClientRect().top + window.pageYOffset;
        });
    }
    var btt = document.querySelector('.back-to-top');
    var ticking = false;
    function onScrollFrame() {
        ticking = false;
        var y = window.pageYOffset, vh = window.innerHeight;
        if (btt) btt.classList.toggle('show', y > 100);
        if (Date.now() < navLockUntil || !navTops.length) return;
        var current = navHashes[0];
        if (y + vh >= document.documentElement.scrollHeight - 4) {
            current = navHashes[navHashes.length - 1];
        } else {
            var probe = y + vh * 0.35;
            for (var i = 0; i < navTops.length; i++) { if (navTops[i] <= probe) current = navHashes[i]; }
        }
        setActiveNav(current);
    }
    window.addEventListener('scroll', function() {
        if (!ticking) { ticking = true; requestAnimationFrame(onScrollFrame); }
    }, { passive: true });
    window.addEventListener('resize', function() { measureSections(); onScrollFrame(); });
    $(window).on('load', function() { measureSections(); onScrollFrame(); });
    measureSections();
    onScrollFrame();

    $('.back-to-top').click(function() {
        fastScrollTo(0);
        return false;
    });

    // jQuery counterUp
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 1000
    });

    // Skills section
    $('.skills-content').waypoint(function() {
        $('.progress .progress-bar').each(function() {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {
        offset: '80%'
    });

    // Init AOS
    function aos_init() {
        AOS.init({
            duration: 1000,
            once: true
        });
    }

    // Porfolio isotope and filter
    $(window).on('load', function() {
        var portfolioIsotope = $('.portfolio-container').isotope({
            itemSelector: '.portfolio-item'
        });

        $('#portfolio-flters li').on('click', function() {
            $("#portfolio-flters li").removeClass('filter-active');
            $(this).addClass('filter-active');

            portfolioIsotope.isotope({
                filter: $(this).data('filter')
            });
            aos_init();
        });

        // Initiate venobox (lightbox feature used in portofilo)
        $('.venobox').venobox({
            'share': false
        });

        // Initiate aos_init() function
        aos_init();

    });

    // Testimonials carousel (uses the Owl Carousel library)
    $(".testimonials-carousel").owlCarousel({
        autoplay: true,
        dots: true,
        loop: true,
        items: 1
    });

    // Portfolio details carousel
    $(".portfolio-details-carousel").owlCarousel({
        autoplay: true,
        dots: true,
        loop: true,
        items: 1
    });

})(jQuery);