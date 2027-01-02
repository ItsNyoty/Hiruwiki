/* =========================================================
 * Hiruwiki module: newton-cannon
 * Newton's cannonball: a cannon on a very high mountain fires
 * horizontally. Depending on the speed the ball falls back,
 * goes into orbit, or escapes.
 *
 *   <div class="hiruwiki" data-module="newton-cannon"
 *        data-speed="5" data-height="500"></div>
 *
 *   data-speed   initial launch speed, 1–12 km/s, default 5
 *   data-height  height of the mountain, 100–2000 km, default 500
 *
 * Physics: the ball moves under a = −GM·r/|r|³ around a round,
 * non-rotating Earth with no atmosphere. The path is integrated
 * with RK4 when the cannon is fired and then played back with
 * its real timing (sped up), so the ball slows down as it climbs.
 *
 * The limits marked under the slider are those at the top of the
 * mountain, v = √(GM/r) and √(2GM/r) with r = R + height, so they
 * are a little below the familiar surface values (7.9 and
 * 11.2 km/s).
 *
 * Earlier shots stay on screen as faint lines, as in Newton's
 * own drawing. The view zooms out to fit the current shot.
 * =========================================================
 * i18n: messages live in locale/*.yaml and are injected here by
 *       build_i18n.py. Banana falls back to 'en' when a key is
 *       missing.
 * ========================================================= */

( function () {

/* ── I18N ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ── */
var messages = /* I18N_START */ {
    "lb": {
        "mountain": "Héicht vum Bierg: $1 km",
        "earth": "Äerd",
        "days": "$1 Deeg"
    },
    "en": {
        "_name": "Newton's cannonball",
        "hint": "Fire faster and the ball lands farther away; fast enough, it keeps falling without ever reaching the ground: it is in orbit",
        "fire": "Fire!",
        "clear": "Clear",
        "note": "No air resistance · animation sped up",
        "speed": "Cannon speed",
        "presetFall": "Falls",
        "presetCircle": "Circular orbit",
        "presetEllipse": "Elliptical orbit",
        "presetEscape": "Escapes",
        "circular": "circular",
        "escape": "escape",
        "result": "Result",
        "ready": "Press “Fire!”",
        "flying": "In flight…",
        "fell": "It fell to the ground",
        "orbitCircle": "Circular orbit",
        "orbitEllipse": "Elliptical orbit",
        "far": "It goes very far, but it will return",
        "escaped": "It escaped: it won't return",
        "distance": "Distance travelled over the ground",
        "flightTime": "Flight time",
        "period": "Time per orbit",
        "maxAltitude": "Greatest altitude",
        "farSpeed": "Speed left when very far away",
        "altitude": "Altitude",
        "live": "Speed: $1 km/s · Altitude: $2 km",
        "mountain": "Mountain height: $1 km",
        "earth": "Earth",
        "minutes": "$1 min",
        "hours": "$1 h",
        "days": "$1 days",
        "canvasLabel": "The Earth with a cannon on a very high mountain. The cannonball's path is drawn when it is fired."
    },
    "eu": {
        "_name": "Newtonen kanoi-bala",
        "hint": "Zenbat eta azkarrago jaurti, orduan eta urrunago erortzen da bala; nahikoa azkar bada, erortzen jarraitzen du, baina inoiz lurra jo gabe: orbitan dago",
        "fire": "Tiro egin!",
        "clear": "Garbitu",
        "note": "Airerik gabe · animazioa azkartua",
        "speed": "Balaren abiadura",
        "presetFall": "Erori",
        "presetCircle": "Orbita zirkularra",
        "presetEllipse": "Orbita eliptikoa",
        "presetEscape": "Ihes egin",
        "circular": "zirkularra",
        "escape": "ihesa",
        "result": "Emaitza",
        "ready": "Sakatu «Tiro egin!»",
        "flying": "Hegan…",
        "fell": "Lurrera erori da",
        "orbitCircle": "Orbita zirkularra",
        "orbitEllipse": "Orbita eliptikoa",
        "far": "Oso urrun doa, baina itzuliko da",
        "escaped": "Ihes egin du: ez da itzuliko",
        "distance": "Lurraren gainean egindako distantzia",
        "flightTime": "Hegaldiaren iraupena",
        "period": "Orbita baten iraupena",
        "maxAltitude": "Altuera handiena",
        "farSpeed": "Oso urrun geratzen zaion abiadura",
        "altitude": "Altuera",
        "live": "Abiadura: $1 km/s · Altuera: $2 km",
        "mountain": "Mendiaren altuera: $1 km",
        "earth": "Lurra",
        "minutes": "$1 min",
        "hours": "$1 h",
        "days": "$1 egun",
        "canvasLabel": "Lurra eta mendi oso garai baten gainean dagoen kanoi bat. Tiro egitean, balaren ibilbidea marrazten da."
    },
    "fr": {
        "_name": "Le canon de Newton",
        "hint": "Plus le tir est rapide, plus le boulet retombe loin ; s'il est assez rapide, il continue de tomber sans jamais toucher le sol : il est en orbite",
        "fire": "Tirer !",
        "clear": "Effacer",
        "note": "Sans air · animation accélérée",
        "speed": "Vitesse du boulet",
        "presetFall": "Retombe",
        "presetCircle": "Orbite circulaire",
        "presetEllipse": "Orbite elliptique",
        "presetEscape": "S'échappe",
        "circular": "circulaire",
        "escape": "libération",
        "result": "Résultat",
        "ready": "Appuyez sur « Tirer ! »",
        "flying": "En vol…",
        "fell": "Il est retombé au sol",
        "orbitCircle": "Orbite circulaire",
        "orbitEllipse": "Orbite elliptique",
        "far": "Il part très loin, mais il reviendra",
        "escaped": "Il s'est échappé : il ne reviendra pas",
        "distance": "Distance parcourue au sol",
        "flightTime": "Durée du vol",
        "period": "Durée d'une orbite",
        "maxAltitude": "Altitude maximale",
        "farSpeed": "Vitesse restante très loin",
        "altitude": "Altitude",
        "live": "Vitesse : $1 km/s · Altitude : $2 km",
        "mountain": "Hauteur de la montagne : $1 km",
        "earth": "Terre",
        "minutes": "$1 min",
        "hours": "$1 h",
        "days": "$1 jours",
        "canvasLabel": "La Terre avec un canon sur une très haute montagne. La trajectoire du boulet est tracée lors du tir."
    },
    "es": {
        "_name": "La bala de cañón de Newton",
        "hint": "Cuanto más rápido se dispara, más lejos cae la bala; si va lo bastante rápido, sigue cayendo sin llegar nunca al suelo: está en órbita",
        "fire": "¡Disparar!",
        "clear": "Borrar",
        "note": "Sin aire · animación acelerada",
        "speed": "Velocidad de la bala",
        "presetFall": "Cae",
        "presetCircle": "Órbita circular",
        "presetEllipse": "Órbita elíptica",
        "presetEscape": "Escapa",
        "circular": "circular",
        "escape": "escape",
        "result": "Resultado",
        "ready": "Pulsa «¡Disparar!»",
        "flying": "En vuelo…",
        "fell": "Ha caído al suelo",
        "orbitCircle": "Órbita circular",
        "orbitEllipse": "Órbita elíptica",
        "far": "Llega muy lejos, pero volverá",
        "escaped": "Ha escapado: no volverá",
        "distance": "Distancia recorrida sobre el suelo",
        "flightTime": "Duración del vuelo",
        "period": "Duración de una órbita",
        "maxAltitude": "Altitud máxima",
        "farSpeed": "Velocidad que conserva muy lejos",
        "altitude": "Altitud",
        "live": "Velocidad: $1 km/s · Altitud: $2 km",
        "mountain": "Altura de la montaña: $1 km",
        "earth": "Tierra",
        "minutes": "$1 min",
        "hours": "$1 h",
        "days": "$1 días",
        "canvasLabel": "La Tierra con un cañón sobre una montaña muy alta. Al disparar se dibuja la trayectoria de la bala."
    },
    "qqq": {
        "_name": "Name of the Newton's cannonball module",
        "hint": "Instruction text shown in the footer.",
        "fire": "Button that fires the cannon.",
        "clear": "Button that erases all the paths drawn so far.",
        "note": "Note above the canvas: air resistance is ignored and time is sped up.",
        "speed": "Label of the slider that sets the launch speed (km/s).",
        "presetFall": "Button that sets a speed at which the ball falls back to the ground, and fires.",
        "presetCircle": "Button that sets the circular-orbit speed, and fires.",
        "presetEllipse": "Button that sets a speed giving an elliptical orbit, and fires.",
        "presetEscape": "Button that sets a speed above escape velocity, and fires.",
        "circular": "Short label of the circular-orbit speed mark under the slider. Keep it short.",
        "escape": "Short label of the escape-velocity mark under the slider. Keep it short.",
        "result": "Stat card: what happened to the ball.",
        "ready": "Result before the first shot. The text in quotes is {{msg|fire}}.",
        "flying": "Result while the ball is still moving.",
        "fell": "Result: the ball hit the ground.",
        "orbitCircle": "Result: circular orbit.",
        "orbitEllipse": "Result: elliptical orbit.",
        "far": "Result: elliptical orbit so long that the ball leaves the picture.",
        "escaped": "Result: the speed was above escape velocity.",
        "distance": "Stat card: distance along the Earth's surface between the mountain and the impact.",
        "flightTime": "Stat card: time from the shot to the impact.",
        "period": "Stat card: orbital period.",
        "maxAltitude": "Stat card: altitude of the farthest point of the orbit.",
        "farSpeed": "Stat card: speed the ball keeps when it is infinitely far away (hyperbolic excess speed).",
        "altitude": "Stat card: constant altitude of a circular orbit.",
        "live": "Text on the canvas. $1: current speed; $2: current altitude.",
        "mountain": "Text on the canvas. $1: height of the mountain in km.",
        "earth": "Canvas label on the Earth.",
        "minutes": "Duration. $1: number of minutes.",
        "hours": "Duration. $1: number of hours.",
        "days": "Duration. $1: number of days (always more than 2).",
        "canvasLabel": "Accessible label of the canvas."
    },
    "skr-arab": {
        "hours": "$1 گھ"
    }
} /* I18N_END */
var lang = (window.mw && mw.config.get('wgUserLanguage')) || 'en';
var banana = new Banana(lang.split('-')[0]);
banana.load(messages);

function t(key, vars) {
    var args = Array.isArray(vars) ? vars : [];
    var str = banana.i18n(key, ...args);
    if (vars && typeof vars === 'object' && !Array.isArray(vars)) {
        Object.keys(vars).forEach(function(k) {
            str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
        });
    }
    return str;
}

/* ── Constants ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ── */
var H_PX      = 360;       /* canvas height (px)                            */
var GM        = 398600.4;  /* Earth's gravitational parameter (km³/s²)      */
var R         = 6371;      /* Earth's mean radius (km)                      */
var V_MIN     = 1;         /* slider range (km/s)                           */
var V_MAX     = 12;
var ORBIT_CAP = 30 * R;    /* orbits reaching farther are not drawn whole   */
var EXIT_R    = 12 * R;    /* ...their path is cut here, like an escape     */
var SPEEDUP   = 700;       /* simulated seconds per real second             */
var PLAY_MIN  = 1.2;       /* limits on the playback time (real s)          */
var PLAY_MAX  = 10;
var MAX_GHOSTS = 6;        /* earlier shots kept on screen                  */
var uid = 0;

/* ── Shared helpers ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ── */
function el( tag, cls, text ) {
	var e = document.createElement( tag );
	if ( cls ) { e.className = cls; }
	if ( text !== undefined ) { e.textContent = text; }
	return e;
}

function num( v, min, max, def ) {
	var n = parseFloat( v );
	if ( isNaN( n ) ) { return def; }
	return Math.max( min, Math.min( max, n ) );
}

/* Some browsers ship no number format for a few languages and silently fall
 * back to English ("1,083" for 1083). Borrow one with the same separators. */
var NUM_FALLBACK = { eu: 'de' };   /* 1.083 · 7,6 */
var numLang = lang;
try {
	if ( !Intl.NumberFormat.supportedLocalesOf( lang ).length ) {
		numLang = NUM_FALLBACK[ lang.split( '-' )[ 0 ] ] || lang;
	}
} catch ( e ) { /* keep lang */ }

function fmt( n, d ) {
	try {
		return n.toLocaleString( numLang, { minimumFractionDigits: d, maximumFractionDigits: d } );
	} catch ( e ) {
		return n.toFixed( d );
	}
}

function isDark() {
	var root = document.documentElement;
	return root.classList.contains( 'skin-theme-clientpref-night' ) ||
		root.classList.contains( 'client-dark-mode' ) ||
		document.body.classList.contains( 'mw-dark-mode' ) ||
		( root.classList.contains( 'skin-theme-clientpref-os' ) &&
			window.matchMedia && window.matchMedia( '(prefers-color-scheme: dark)' ).matches );
}

function palette() {
	var d = isDark();
	return {
		earth:    d ? '#1F5F8B' : '#8FC1E3',
		edge:     d ? '#85B7EB' : '#185FA5',
		mountain: d ? '#B4B2A9' : '#5F5E5A',
		ball:     d ? '#FAC775' : '#BA7517',
		fall:     d ? '#F0997B' : '#C04A22',
		orbit:    d ? '#5DCAA5' : '#0F6E56',
		escape:   d ? '#AFA9EC' : '#534AB7',
		text:     d ? '#D3D1C7' : '#444441',
		onEarth:  d ? '#E6F1FB' : '#042C53'
	};
}

function makeFooter( container, text ) {
	var footer = el( 'div', 'hw-footer' );
	var logo = el( 'a', 'hw-footer-icon' );
	logo.href = ( window.mw && mw.util && mw.util.getUrl( 'Wikipedia:Hiruwiki' ) ) || '#';
	logo.title = 'Hiruwiki';
	if ( window.hiruwiki && window.hiruwiki.getLogoSvg ) {
		logo.insertAdjacentHTML( 'beforeend', window.hiruwiki.getLogoSvg( 22 ) );
	}
	footer.appendChild( logo );
	footer.appendChild( el( 'span', 'hw-footer__text', text ) );
	container.appendChild( footer );
}

function makeButton( label, iconText ) {
	var b = el( 'button', 'hw-cannon__btn' );
	b.type = 'button';
	var icon = el( 'span', 'hw-cannon__icon', iconText );
	icon.setAttribute( 'aria-hidden', 'true' );
	var txt = el( 'span', null, label );
	b.appendChild( icon ); b.appendChild( txt );
	return { el: b, icon: icon, txt: txt };
}

function animator( target, frame ) {
	var visible = true, raf = null, last = 0;
	var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	function tick( now ) {
		raf = null;
		var dt = last ? Math.min( ( now - last ) / 1000, 0.05 ) : 0;
		last = now;
		frame( reduce ? 0 : dt );
		if ( visible && !reduce ) { raf = requestAnimationFrame( tick ); }
	}
	function start() {
		if ( !raf ) { last = 0; raf = requestAnimationFrame( tick ); }
	}
	if ( 'IntersectionObserver' in window ) {
		new IntersectionObserver( function ( entries ) {
			visible = entries[ 0 ].isIntersecting;
			if ( visible ) { start(); }
		} ).observe( target );
	}
	start();
	return { redraw: function () { frame( 0 ); }, reduced: reduce };
}

/* ── Physics ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ── */

/* Shot fired horizontally (towards +x) from (0, r0) at v km/s.
 * kind: 'fall' | 'orbit' | 'far' | 'escape'; pts: { t, x, y, v }. */
function computeShot( r0, v ) {
	var energy = v * v / 2 - GM / r0;
	var a = -GM / ( 2 * energy );              /* semi-major axis (< 0: hyperbola) */
	var other = energy < 0 ? 2 * a - r0 : Infinity;   /* the opposite apsis */
	var shot = {
		v: v,
		kind: energy >= 0 ? 'escape' : ( other <= R ? 'fall' : ( other > ORBIT_CAP ? 'far' : 'orbit' ) ),
		period: energy < 0 ? 2 * Math.PI * Math.sqrt( a * a * a / GM ) : Infinity,
		apogee: Math.max( other, r0 ) - R,
		circular: Math.abs( other - r0 ) / r0 < 0.02,
		vInf: energy > 0 ? Math.sqrt( 2 * energy ) : 0,
		pts: []
	};

	function acc( x, y ) {
		var r = Math.hypot( x, y ), k = -GM / ( r * r * r );
		return [ k * x, k * y ];
	}

	var s = { t: 0, x: 0, y: r0, vx: v, vy: 0 };
	function push() {
		shot.pts.push( { t: s.t, x: s.x, y: s.y, v: Math.hypot( s.vx, s.vy ) } );
	}
	function rk4( h ) {
		var a1 = acc( s.x, s.y );
		var x2 = s.x + s.vx * h / 2, y2 = s.y + s.vy * h / 2;
		var u2 = s.vx + a1[ 0 ] * h / 2, w2 = s.vy + a1[ 1 ] * h / 2;
		var a2 = acc( x2, y2 );
		var x3 = s.x + u2 * h / 2, y3 = s.y + w2 * h / 2;
		var u3 = s.vx + a2[ 0 ] * h / 2, w3 = s.vy + a2[ 1 ] * h / 2;
		var a3 = acc( x3, y3 );
		var x4 = s.x + u3 * h, y4 = s.y + w3 * h;
		var u4 = s.vx + a3[ 0 ] * h, w4 = s.vy + a3[ 1 ] * h;
		var a4 = acc( x4, y4 );
		return {
			t: s.t + h,
			x: s.x + h / 6 * ( s.vx + 2 * u2 + 2 * u3 + u4 ),
			y: s.y + h / 6 * ( s.vy + 2 * w2 + 2 * w3 + w4 ),
			vx: s.vx + h / 6 * ( a1[ 0 ] + 2 * a2[ 0 ] + 2 * a3[ 0 ] + a4[ 0 ] ),
			vy: s.vy + h / 6 * ( a1[ 1 ] + 2 * a2[ 1 ] + 2 * a3[ 1 ] + a4[ 1 ] )
		};
	}

	push();
	for ( var i = 0; i < 5000; i++ ) {
		var r = Math.hypot( s.x, s.y );
		var h = 0.012 * Math.sqrt( r * r * r / GM );      /* ~520 steps per circular orbit */
		if ( shot.kind === 'orbit' && s.t + h >= shot.period ) {
			s = rk4( shot.period - s.t );
			push();
			break;
		}
		var n = rk4( h );
		if ( shot.kind === 'fall' && Math.hypot( n.x, n.y ) <= R ) {
			/* bisect the last step to land exactly on the surface */
			var lo = 0, hi = h;
			for ( var b = 0; b < 30; b++ ) {
				var mid = ( lo + hi ) / 2, m = rk4( mid );
				if ( Math.hypot( m.x, m.y ) > R ) { lo = mid; } else { hi = mid; }
			}
			s = rk4( hi );
			push();
			break;
		}
		s = n;
		push();
		if ( ( shot.kind === 'far' || shot.kind === 'escape' ) && Math.hypot( s.x, s.y ) > EXIT_R ) { break; }
	}

	var end = shot.pts[ shot.pts.length - 1 ];
	shot.total = end.t;
	shot.ground = R * Math.abs( Math.atan2( end.x, end.y ) );
	shot.play = Math.max( PLAY_MIN, Math.min( PLAY_MAX, shot.total / SPEEDUP ) );
	return shot;
}

/* Position at simulated time tt: { i: index of the last passed point, x, y, v } */
function at( shot, tt ) {
	var p = shot.pts, lo = 0, hi = p.length - 1;
	if ( tt >= shot.total ) { return { i: hi, x: p[ hi ].x, y: p[ hi ].y, v: p[ hi ].v }; }
	while ( hi - lo > 1 ) {
		var mid = ( lo + hi ) >> 1;
		if ( p[ mid ].t <= tt ) { lo = mid; } else { hi = mid; }
	}
	var k = ( tt - p[ lo ].t ) / ( p[ hi ].t - p[ lo ].t || 1 );
	return {
		i: lo,
		x: p[ lo ].x + ( p[ hi ].x - p[ lo ].x ) * k,
		y: p[ lo ].y + ( p[ hi ].y - p[ lo ].y ) * k,
		v: p[ lo ].v + ( p[ hi ].v - p[ lo ].v ) * k
	};
}

/* ── Build widget ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ── */
function buildWidget( container ) {
	var ds = container.dataset;
	var height = num( ds.height, 100, 2000, 500 );
	var r0 = R + height;
	var vCirc = Math.sqrt( GM / r0 );
	var vEsc = Math.sqrt( 2 * GM / r0 );
	/* below this the orbit's lowest point is inside the Earth */
	var vLow = Math.sqrt( 2 * GM * R / ( r0 * ( r0 + R ) ) );

	var state = {
		v: num( ds.speed, V_MIN, V_MAX, 5 ),
		shot: null,       /* the current shot                          */
		clock: 0,         /* real seconds since it was fired           */
		done: false,      /* its result has been shown                 */
		ghosts: []        /* earlier shots                             */
	};
	var W = 600;
	var anim = null;

	container.innerHTML = '';
	var root = el( 'div', 'hw-cannon' );
	container.appendChild( root );

	/* -- top bar -- */
	var bar = el( 'div', 'hw-cannon__bar' );
	var btns = el( 'div', 'hw-cannon__btns' );
	var fireBtn = makeButton( t( 'fire' ), '●' );
	fireBtn.el.classList.add( 'hw-cannon__btn--main' );
	var clearBtn = makeButton( t( 'clear' ), '↺' );
	btns.appendChild( fireBtn.el );
	btns.appendChild( clearBtn.el );
	bar.appendChild( btns );
	bar.appendChild( el( 'span', 'hw-cannon__note', t( 'note' ) ) );
	root.appendChild( bar );

	/* -- canvas -- */
	var canvas = el( 'canvas', 'hw-cannon__canvas' );
	canvas.style.height = H_PX + 'px';
	canvas.setAttribute( 'role', 'img' );
	canvas.setAttribute( 'aria-label', t( 'canvasLabel' ) );
	root.appendChild( canvas );
	var ctx = canvas.getContext( '2d' );

	/* -- speed slider, with the limits marked under it -- */
	var id = 'hw-cannon-' + ( ++uid );
	var row = el( 'div', 'hw-cannon__row' );
	var lab = el( 'label', 'hw-cannon__label', t( 'speed' ) );
	lab.htmlFor = id;
	var track = el( 'div', 'hw-cannon__track' );
	var input = el( 'input', 'hw-cannon__range' );
	input.type = 'range';
	input.id = id;
	input.min = V_MIN;
	input.max = V_MAX;
	input.step = 0.05;
	input.value = state.v;
	var out = el( 'output', 'hw-cannon__out' );
	out.setAttribute( 'for', id );
	var scale = el( 'div', 'hw-cannon__scale' );
	scale.setAttribute( 'aria-hidden', 'true' );
	function pct( v ) { return ( v - V_MIN ) / ( V_MAX - V_MIN ) * 100; }
	function zone( kind, from, to ) {
		var z = el( 'span', 'hw-cannon__zone hw-cannon__zone--' + kind );
		z.style.left = pct( from ) + '%';
		z.style.width = ( pct( to ) - pct( from ) ) + '%';
		scale.appendChild( z );
	}
	function mark( v, text ) {
		var m = el( 'span', 'hw-cannon__mark', fmt( v, 1 ) + ' · ' + text );
		m.style.left = pct( v ) + '%';
		scale.appendChild( m );
	}
	zone( 'fall', V_MIN, vLow );
	zone( 'orbit', vLow, vEsc );
	zone( 'escape', vEsc, V_MAX );
	mark( vCirc, t( 'circular' ) );
	mark( vEsc, t( 'escape' ) );
	track.appendChild( input );
	track.appendChild( scale );
	row.appendChild( lab );
	row.appendChild( track );
	row.appendChild( out );
	root.appendChild( row );

	/* -- presets: set the speed and fire -- */
	var seg = el( 'div', 'hw-cannon__btns hw-cannon__presets' );
	[
		[ 'presetFall', Math.min( 6, vLow * 0.8 ) ],
		[ 'presetCircle', vCirc ],
		[ 'presetEllipse', vCirc * 1.18 ],
		[ 'presetEscape', vEsc * 1.03 ]
	].forEach( function ( p ) {
		var b = el( 'button', 'hw-cannon__btn', t( p[ 0 ] ) );
		b.type = 'button';
		b.addEventListener( 'click', function () {
			setSpeed( p[ 1 ] );
			input.value = p[ 1 ];
			fire();
		} );
		seg.appendChild( b );
	} );
	root.appendChild( seg );

	/* -- stat cards -- */
	var stats = el( 'div', 'hw-cannon__stats' );
	function stat() {
		var c = el( 'div', 'hw-cannon__stat' );
		var s = { label: el( 'span' ), value: el( 'b' ) };
		c.appendChild( s.label );
		c.appendChild( s.value );
		stats.appendChild( c );
		return s;
	}
	var sResult = stat(), sA = stat(), sB = stat();
	sResult.label.textContent = t( 'result' );
	sResult.value.setAttribute( 'aria-live', 'polite' );
	root.appendChild( stats );

	makeFooter( container, t( 'hint' ) );

	/* -- readouts -- */
	function duration( s ) {
		if ( s < 5400 ) { return t( 'minutes', [ fmt( s / 60, 0 ) ] ); }
		if ( s < 172800 ) { return t( 'hours', [ fmt( s / 3600, 1 ) ] ); }
		return t( 'days', [ fmt( s / 86400, 1 ) ] );
	}
	function km( n ) { return fmt( n, 0 ) + ' km'; }
	function setStat( s, label, value ) {
		s.label.textContent = label;
		s.value.textContent = value;
	}

	function showResult() {
		var s = state.shot, over = state.done;
		var kind = s ? s.kind : null;
		var word = 'ready';
		if ( s && !over ) {
			word = 'flying';
		} else if ( s ) {
			word = kind === 'fall' ? 'fell' :
				kind === 'escape' ? 'escaped' :
				kind === 'far' ? 'far' :
				s.circular ? 'orbitCircle' : 'orbitEllipse';
		}
		sResult.value.textContent = t( word );
		sResult.value.className = over && s ? 'hw-cannon__res--' + ( kind === 'far' ? 'orbit' : kind ) : '';

		if ( !over || !s || kind === 'fall' ) {
			setStat( sA, t( 'distance' ), over && s ? km( s.ground ) : '–' );
			setStat( sB, t( 'flightTime' ), over && s ? duration( s.total ) : '–' );
		} else if ( kind === 'escape' ) {
			setStat( sA, t( 'farSpeed' ), fmt( s.vInf, 1 ) + ' km/s' );
			setStat( sB, t( 'period' ), '∞' );
		} else {
			setStat( sA, t( s.circular ? 'altitude' : 'maxAltitude' ), km( s.circular ? height : s.apogee ) );
			setStat( sB, t( 'period' ), duration( s.period ) );
		}
	}

	function setSpeed( v ) {
		state.v = v;
		out.textContent = fmt( v, 2 ) + ' km/s';
	}

	/* -- view: world centre (km) and scale (px per km) -- */
	function targetView() {
		var box = { x0: -R, x1: R, y0: -R, y1: r0 + 0.04 * R };
		if ( state.shot ) {
			state.shot.pts.forEach( function ( p ) {
				box.x0 = Math.min( box.x0, p.x );
				box.x1 = Math.max( box.x1, p.x );
				box.y0 = Math.min( box.y0, p.y );
				box.y1 = Math.max( box.y1, p.y );
			} );
		}
		return {
			cx: ( box.x0 + box.x1 ) / 2,
			cy: ( box.y0 + box.y1 ) / 2,
			s: Math.min( ( W - 40 ) / ( box.x1 - box.x0 ), ( H_PX - 80 ) / ( box.y1 - box.y0 ) )
		};
	}
	var goal = targetView();
	var view = { cx: goal.cx, cy: goal.cy, s: goal.s };
	function easeView( dt ) {
		var k = 1 - Math.exp( -dt * 5 );
		view.cx += ( goal.cx - view.cx ) * k;
		view.cy += ( goal.cy - view.cy ) * k;
		/* scale eased geometrically, so zooming feels even */
		view.s *= Math.pow( goal.s / view.s, k );
	}
	function jumpView() {
		view = { cx: goal.cx, cy: goal.cy, s: goal.s };
	}
	function X( x ) { return W / 2 + ( x - view.cx ) * view.s; }
	function Y( y ) { return H_PX / 2 + 8 - ( y - view.cy ) * view.s; }

	/* -- actions -- */
	function fire() {
		if ( state.shot ) {
			state.ghosts = state.ghosts.filter( function ( g ) {
				return Math.abs( g.v - state.shot.v ) > 0.001;
			} );
			state.ghosts.push( state.shot );
			if ( state.ghosts.length > MAX_GHOSTS ) { state.ghosts.shift(); }
		}
		state.shot = computeShot( r0, state.v );
		state.clock = 0;
		state.done = false;
		goal = targetView();
		if ( anim.reduced ) {
			/* no animation: show the whole path and the result at once */
			state.clock = state.shot.play;
			state.done = true;
			jumpView();
		}
		showResult();
		anim.redraw();
	}

	function clear() {
		state.shot = null;
		state.ghosts = [];
		state.done = false;
		goal = targetView();
		if ( anim.reduced ) { jumpView(); }
		showResult();
		anim.redraw();
	}

	/* -- drawing -- */
	function strokePath( shot, upTo, tip ) {
		var p = shot.pts;
		ctx.beginPath();
		ctx.moveTo( X( p[ 0 ].x ), Y( p[ 0 ].y ) );
		for ( var i = 1; i <= upTo; i++ ) { ctx.lineTo( X( p[ i ].x ), Y( p[ i ].y ) ); }
		if ( tip ) { ctx.lineTo( X( tip.x ), Y( tip.y ) ); }
		ctx.stroke();
	}

	function colorOf( shot, p ) {
		return shot.kind === 'fall' ? p.fall : ( shot.kind === 'escape' ? p.escape : p.orbit );
	}

	function draw() {
		var p = palette();
		var rPx = R * view.s, ex = X( 0 ), ey = Y( 0 );
		ctx.clearRect( 0, 0, W, H_PX );

		/* mountain, to scale */
		var half = Math.max( height * 0.75, 3 / view.s );
		ctx.fillStyle = p.mountain;
		ctx.beginPath();
		ctx.moveTo( X( -half ), Y( R * 0.985 ) );
		ctx.lineTo( X( 0 ), Y( r0 ) );
		ctx.lineTo( X( half ), Y( R * 0.985 ) );
		ctx.fill();

		/* Earth */
		ctx.fillStyle = p.earth;
		ctx.strokeStyle = p.edge;
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.arc( ex, ey, rPx, 0, 2 * Math.PI );
		ctx.fill();
		ctx.stroke();

		ctx.font = '12px sans-serif';
		ctx.textAlign = 'center';
		if ( rPx > 28 ) {
			ctx.fillStyle = p.onEarth;
			ctx.fillText( t( 'earth' ), ex, ey + 4 );
		}

		/* earlier shots */
		state.ghosts.forEach( function ( g ) {
			ctx.globalAlpha = 0.4;
			ctx.strokeStyle = colorOf( g, p );
			ctx.lineWidth = 1.5;
			strokePath( g, g.pts.length - 1 );
			ctx.globalAlpha = 1;
		} );

		/* current shot */
		var s = state.shot, here = null;
		if ( s ) {
			var tt = state.clock / s.play * s.total;
			var lap = s.kind === 'orbit' && tt >= s.total;
			here = at( s, s.kind === 'orbit' ? tt % s.total : tt );
			if ( lap && anim.reduced ) { here = at( s, s.total / 2 ); }
			ctx.strokeStyle = colorOf( s, p );
			ctx.lineWidth = 2;
			if ( lap ) { strokePath( s, s.pts.length - 1 ); } else { strokePath( s, here.i, here ); }

			ctx.fillStyle = p.ball;
			ctx.beginPath();
			ctx.arc( X( here.x ), Y( here.y ), 5, 0, 2 * Math.PI );
			ctx.fill();

			/* arrow: it leaves the picture */
			if ( state.done && ( s.kind === 'escape' || s.kind === 'far' ) ) {
				var q = s.pts[ s.pts.length - 2 ];
				var ang = Math.atan2( Y( here.y ) - Y( q.y ), X( here.x ) - X( q.x ) );
				ctx.save();
				ctx.translate( X( here.x ), Y( here.y ) );
				ctx.rotate( ang );
				ctx.strokeStyle = p.ball;
				ctx.beginPath();
				ctx.moveTo( 8, 0 ); ctx.lineTo( 18, 0 );
				ctx.moveTo( 13, -4 ); ctx.lineTo( 18, 0 ); ctx.lineTo( 13, 4 );
				ctx.stroke();
				ctx.restore();
			}
		}

		/* cannon: fixed size on screen, so it stays visible when zoomed out */
		var gx = X( 0 ), gy = Y( r0 );
		ctx.fillStyle = p.text;
		ctx.fillRect( gx - 5, gy - 5, 15, 5 );
		ctx.beginPath();
		ctx.arc( gx - 2, gy - 1, 3.5, 0, 2 * Math.PI );
		ctx.fill();

		/* captions */
		ctx.fillStyle = p.text;
		ctx.textAlign = 'left';
		ctx.fillText( here ?
			t( 'live', [ fmt( here.v, 1 ), fmt( Math.max( 0, Math.hypot( here.x, here.y ) - R ), 0 ) ] ) :
			t( 'mountain', [ fmt( height, 0 ) ] ), 10, 18 );
	}

	function frame( dt ) {
		if ( dt > 0 ) {
			easeView( dt );
			if ( state.shot ) {
				state.clock += dt;
				if ( !state.done && state.clock >= state.shot.play ) {
					state.done = true;
					showResult();
				}
			}
		}
		draw();
	}

	/* -- events -- */
	fireBtn.el.addEventListener( 'click', fire );
	clearBtn.el.addEventListener( 'click', clear );
	input.addEventListener( 'input', function () { setSpeed( +input.value ); } );

	function resize() {
		var dpr = window.devicePixelRatio || 1;
		W = canvas.clientWidth || W;
		canvas.width = Math.round( W * dpr );
		canvas.height = Math.round( H_PX * dpr );
		ctx.setTransform( dpr, 0, 0, dpr, 0, 0 );
		goal = targetView();
		jumpView();
		anim.redraw();
	}

	setSpeed( state.v );
	showResult();
	anim = animator( canvas, frame );
	new ResizeObserver( resize ).observe( canvas );

	/* dark-mode live update (MediaWiki) */
	var mo = new MutationObserver( function () { anim.redraw(); } );
	mo.observe( document.documentElement, { attributes: true, attributeFilter: [ 'class' ] } );
	mo.observe( document.body, { attributes: true, attributeFilter: [ 'class' ] } );
}

/* ----------------------------------------------------------
 * Initialise all matching containers on the page
 * ---------------------------------------------------------- */
document.querySelectorAll( '.hiruwiki[data-module="newton-cannon"]' ).forEach( buildWidget );

}() );
