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

	<section class="home-season home-season--sidebar">
		<h2>Welcome!</h2>
		<section class="home-intro">
			<p>Recognized as one of Chicago’s finest chamber music groups, THE ORION ENSEMBLE has been performing since 1992. John von Rhein of the Chicago Tribune called Orion “one of Chicago’s most vibrant, versatile and distinctive ensembles.” With the possibilities inherent in its unique combination of instruments—piano, string trio and clarinet—Orion offers exciting interpretations of standard repertoire, introduces audiences to rarely performed masterpieces and inspires composers with commissions for new works. "One of the finest musical groups in Chicago. The members are all extraordinary musicians”. (Joseph Cuniff, Hyde Park Herald)
      <p>The Orion Ensemble boasts a roster of superb musicians who have performed throughout North America, Europe and Asia, as an ensemble and individually in solo, orchestral and other chamber music roles. In Chicago, Orion has presented a yearly 4 concert series for the past 33 years, and continues to be  heard on the broadcast series “Live from WFMT.” Orion has been Artist in Residence at Roosevelt University and the OPUS Music camp, and was Resident Ensemble at the Music Institute of Chicago.
      <p>Orion programs diverse works ranging from Mozart, Beethoven and Brahms to William Bolcom, Chick Corea, Paul Schoenfield, Augusta Read Thomas and other living composers, offering audiences a remarkably broad chamber music experience. Orion’s expansive commitment to chamber music embraces the works of the classical through modern standard repertoire as well as an extensive range of new pieces for piano quartet and clarinet. Orion continues to inspire composers with commissions for new works written especially for its unique combination of instruments.
		</section>
	</section>

 
</section>

<section class="home-story">
	
</section>