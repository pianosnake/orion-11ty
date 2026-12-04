---
title: Repertoire
templateEngineOverride: njk
---

{% set pastSeasons = seasonConcerts.slice(0, seasonConcerts.length).reverse() %}
{% set concertCount = 0 %}
{% for season in seasonConcerts %}{% set concertCount = concertCount + season.items.length %}{% endfor %}

<header class="repertoire-header">
	<h1>Repertoire</h1>

	<p class="repertoire-lead">The Ensemble programs diverse works ranging from Mozart, Beethoven and Brahms to William Bolcom, Chick Corea, Paul Schoenfield, Augusta Read Thomas and other living composers. Orion's impressive repertoire offers its fortunate audiences a remarkably broad chamber music experience.</p>

	<p>The Ensemble's expansive commitment to chamber music embraces the works of the classical through modern standard repertoire as well as an extensive range of new pieces for piano quartet and clarinet. Orion continues to inspire composers with commissions for new works written especially for its unique combination of instruments.</p>

	<aside class="repertoire-award">
		<span class="repertoire-award-label">Award</span>
		<p>Orion received the 2000 CMA/ASCAP <strong>"Award for Adventurous Programming"</strong> for its cutting-edge performance series "Inside Look at Contemporary Music Initiative."</p>
	</aside>
</header>

<h2 class="repertoire-archive-heading">Past seasons <span>{{ pastSeasons.length }} seasons · {{ concertCount }} programs</span></h2>

<section class="repertoire-grid">
{% for season in pastSeasons %}
	<article class="repertoire-season">
		<header class="repertoire-season-header">
			<span class="repertoire-season-number">Season {{ season.id }}</span>
			<span class="repertoire-season-years">{{ season.seasonTitle | replace(' Season', '') | replace('-', '–') }}</span>
		</header>
		<ol class="repertoire-concerts">
		{% for concert in season.items %}
			{% set composers = concert.program | composerSurnames %}
			<li><a href="/concerts/{{ season.id }}/{{ concert.id }}/">
				<span class="repertoire-concert-title">{{ concert.title }}</span>
				{% if composers.length %}<span class="repertoire-concert-composers">{{ composers | join('&nbsp;· ') | safe }}</span>{% endif %}
			</a></li>
		{% endfor %}
		</ol>
	</article>
{% endfor %}
</section>
