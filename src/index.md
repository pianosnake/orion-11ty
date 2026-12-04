---
title: Home
pageScripts:
  - /scripts/index.js
templateEngineOverride: njk
---

{% set currentSeason = seasonConcerts[seasonConcerts.length - 1] %}

<section class="home-hero">
	<div class="home-hero-media">
		<slide-show class="home-slideshow">
			<img src="https://res.cloudinary.com/pianosnake/image/upload/c_fill,h_450,w_650/v1781382232/orion-roosevelt_uodxm2.webp" alt="Orion Ensemble performance photo">
			<img src="https://res.cloudinary.com/pianosnake/image/upload/c_fill,h_450,w_650/v1523828064/q4at0rdzilwet8aecpsg.jpg" alt="Orion Ensemble performance photo">
			<img src="https://res.cloudinary.com/pianosnake/image/upload/c_fill,h_450,w_650/v1523828064/ws7htoaktgbv2tkzfyj7.jpg" alt="Orion Ensemble performance photo">
			<img src="https://res.cloudinary.com/pianosnake/image/upload/c_fill,h_450,w_650/v1523828064/tbsa3segapejfh9ygew1.jpg" alt="Orion Ensemble performance photo">
			<img src="https://res.cloudinary.com/pianosnake/image/upload/c_fill,h_450,w_650/v1523828064/qyqb9aw9y64c96j64pwr.jpg" alt="Orion Ensemble performance photo">
			<img src="https://res.cloudinary.com/pianosnake/image/upload/c_fill,h_450,w_650/v1523828064/z7wdpfeyhryfsa6zjv1h.jpg" alt="Orion Ensemble performance photo">
			<img src="https://res.cloudinary.com/pianosnake/image/upload/c_fill,h_450,w_650/v1523828064/bjqhhxkwm0exd8xc4k3w.jpg" alt="Orion Ensemble performance photo">
		</slide-show>

		<music-player class="home-music-player" audio-files='{{ playlist | json | safe }}'></music-player>
	</div>

	<section class="home-welcome">
		<p class="home-eyebrow">Chicago chamber music since 1992</p>
		<h1 class="home-title">Welcome!</h1>
		<div class="home-intro">
			<p class="home-lead">Recognized as one of Chicago’s finest chamber music groups, THE ORION ENSEMBLE has been performing since 1992. With the possibilities inherent in its unique combination of instruments—piano, string trio and clarinet—Orion offers exciting interpretations of standard repertoire, introduces audiences to rarely performed masterpieces and inspires composers with commissions for new works.</p>
			<p>The Orion Ensemble boasts a roster of superb musicians who have performed throughout North America, Europe and Asia, as an ensemble and individually in solo, orchestral and other chamber music roles. In Chicago, Orion has presented a yearly 4 concert series for the past 33 years, and continues to be heard on the broadcast series “Live from WFMT.” Orion has been Artist in Residence at Roosevelt University and the OPUS Music camp, and was Resident Ensemble at the Music Institute of Chicago.</p>
		</div>
	</section>
</section>

<section class="home-quotes">
	<figure class="home-quote">
		<blockquote>One of Chicago’s most vibrant, versatile and distinctive ensembles.</blockquote>
		<figcaption>John von Rhein, <cite>Chicago Tribune</cite></figcaption>
	</figure>
	<figure class="home-quote">
		<blockquote>One of the finest musical groups in Chicago. The members are all extraordinary musicians.</blockquote>
		<figcaption>Joseph Cuniff, <cite>Hyde Park Herald</cite></figcaption>
	</figure>
</section>

<section class="home-cards">
	<a class="home-card" href="/about/">
		<span class="home-card-kicker">The ensemble</span>
		<h2>Meet the musicians</h2>
		<p>Four musicians, one distinctive sound: piano, violin, cello and clarinet, playing together for more than three decades.</p>
		<span class="home-card-link">About Orion →</span>
	</a>
	<a class="home-card" href="/repertoire/">
		<span class="home-card-kicker">The music</span>
		<h2>A remarkably broad repertoire</h2>
		<p>From Mozart, Beethoven and Brahms to William Bolcom, Chick Corea, Paul Schoenfield, Augusta Read Thomas and other living composers.</p>
		<span class="home-card-link">Browse past seasons →</span>
	</a>
	<a class="home-card" href="/contact/">
		<span class="home-card-kicker">Stay in touch</span>
		<h2>Get in touch</h2>
		<p>Questions about concerts, bookings or supporting the ensemble? We’d love to hear from you.</p>
		<span class="home-card-link">Contact us →</span>
	</a>
</section>
