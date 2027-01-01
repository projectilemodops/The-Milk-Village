PAGES = [("index.html", "Home"), ("learn.html", "Learn"), ("village.html", "The Village"),
         ("omugwo.html", "Omugwo"), ("antenatal.html", "Antenatal"), ("market.html", "Village Market"),
         ("meeting.html", "First meeting"), ("about.html", "About"), ("danger.html", "Danger signs")]
# top menu order (danger signs stay in the footer, the coral strips and the assistant)
NAV = ["index.html", "learn.html", "village.html", "omugwo.html", "market.html", "meeting.html", "antenatal.html", "about.html"]
DOMAIN = "https://www.themilkvillage.ng"

import sys
LIVE = "--live" in sys.argv
SHORT = {
 "index.html": "A free WhatsApp community for pregnant women and new mums in Nigeria. Clear answers on breastfeeding and newborn care from doctors, and support from mums who understand.",
 "learn.html": "Breastfeeding, newborn care, food for mum, myths and going back to work: what the Milk Village covers, and answers to common questions.",
 "village.html": "How the Milk Village WhatsApp community runs: Morning Gist, The Gate is Open, Village Square, the Friday Milk Village Meeting and house rules.",
 "omugwo.html": "Omugwo by Village Sisters: support for new mums at home. Want to work as a Village Sister, employed or booked by families? Join the waitlist.",
 "market.html": "The Village Market: checked businesses for cleaning, cooked meals, laundry, nannies and mum's health, with member discounts. Join the waitlist.",
 "meeting.html": "Register for the first Milk Village Meeting, a free live session with doctors on your baby's first two weeks.",
 "about.html": "Meet Dr Fikayo, the medical doctor behind the Milk Village, and what the community stands by.",
 "antenatal.html": "Online antenatal sessions with Milk Village doctors: weekly group sessions and one-to-one consultations, booked in the Milk Village app. Join the waitlist.",
 "danger.html": "Danger signs in young babies: the signs that mean going to the hospital or clinic today, and what to do on the way.",
 "404.html": "Page not found.",
}
CUR = {"p": "index.html"}
def head(title, desc):
    short = SHORT.get(CUR["p"], "")
    url = DOMAIN + "/" + ("" if CUR["p"] == "index.html" else CUR["p"][:-5])
    search = "" if LIVE else f'<meta name="claude:search" content="{desc}">\n'
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
{search}<meta name="description" content="{short}">
<link rel="icon" href="symbol.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{short}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{DOMAIN}/p3.jpg">
<meta name="theme-color" content="#0F5C5A">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css?v=9">
</head>
<body>
'''

def header(cur):
    labels = dict(PAGES)
    links = []
    for href in NAV:
        ac = ' aria-current="page"' if href == cur else ""
        links.append(f'<a href="{href}"{ac}>{labels[href]}</a>')
    return f'''<header>
<div class="wrap">
<a class="logo" href="index.html" aria-label="The Milk Village home"><img src="logo.svg" alt="The Milk Village NG"></a>
<nav class="main" id="main-nav" aria-label="Main">
{chr(10).join(links)}
</nav>
<a class="btn c wa hjoin" href="#join">Join the Village</a>
<button class="menu" id="menu-btn" type="button" aria-expanded="false" aria-controls="main-nav"><i aria-hidden="true"></i><span class="lbl">Menu</span></button>
</div>
</header>
'''

def foot():
    links = " ".join(f'<a href="{h}">{l}</a>' for h, l in PAGES)
    return f'''<section class="join" id="join" aria-labelledby="join-h">
<div class="wrap">
<h2 id="join-h">Join the Village</h2>
<p>Free tips every morning, answers every evening, and a place full of women who get it.</p>
<a class="btn c wa" href="#join">Join on WhatsApp</a>
<p class="alt">Or follow us on Instagram: @themilkvillage.ng</p>
</div>
</section>
<footer>
<div class="wrap">
<img src="symbol.svg" alt="The Milk Village symbol">
<nav aria-label="Footer">{links}</nav>
<p>Contact: <a href="mailto:hello@themilkvillage.ng">hello@themilkvillage.ng</a> · Instagram: @themilkvillage.ng</p>
<p class="note">Everything on this site is general health education. It is not a diagnosis and doesn't replace your own doctor, nurse or midwife. © 2027 The Milk Village</p>
</div>
</footer>
<script src="site.js?v=9"></script>
</body>
</html>
'''

def phead(h1, lede, pill=None, cta=None):
    cls = "pill big" if pill == "In the works" else "pill"
    p = f'<span class="{cls}">{pill}</span>\n' if pill else ""
    return f'''<section class="phead">
<div class="wrap">
{p}<h1>{h1}</h1>
<p class="lede">{lede}</p>
{f'<div class="cta" style="margin-top:26px"><a class="btn c" href="#waitlist">{cta}</a></div>' if cta else ''}
</div>
</section>
'''

body = {}

body["index.html"] = ('The Milk Village', 'Home page of The Milk Village, a free WhatsApp community and support group for Nigerian women at every stage of motherhood, from planning a family to raising children, led by a medical doctor. Visitors see a photo collage of mothers and babies, key breastfeeding figures, links to learn, see how the village works and register for the first live meeting, and a preview of the planned paid online antenatal sessions and Milk Village app, Omugwo support, the Village Market, the professionals panel and Ask the village. Cream, deep teal and coral multi-page website.', '''<section class="hero">
<div class="wrap">
<div>
<span class="pill">Free WhatsApp community for Nigerian women</span>
<h1>A village for women, through every stage of motherhood.</h1>
<p class="lede">Planning a family, pregnant, or raising little ones: the Milk Village walks with you. Clear answers from doctors, live meetings where you can ask anything, and support from women who understand.</p>
<div class="cta"><a class="btn c wa" href="#join">Join the Village (free)</a><a class="btn o" href="meeting.html">Register for the first meeting</a></div>
</div>
<figure class="art">
<div class="dot" aria-hidden="true"></div>
<div class="collage">
<img class="a" src="p3.jpg" alt="A mother in a red dress breastfeeding her baby on a sofa">
<img class="b" src="p2.jpg" alt="A mother in a headwrap cuddling her baby wrapped in a soft blanket">
<img class="c" src="p1.jpg" alt="A baby breastfeeding while looking up at the camera">
<img class="d" src="p4.jpg" alt="A mother looking down at her newborn as he feeds">
</div>
<figcaption>Photos: Andrae Ricketts, Eibner Saliba and Luiza Braun on Unsplash</figcaption>
</figure>
</div>
</section>

<section class="gap" aria-labelledby="gap-h">
<div class="wrap">
<h2 id="gap-h">Most women know what is good for them and their babies. Real life gets in the way.</h2>
<div class="stats">
<div class="stat"><b>9 in 10</b><i></i><p>Nigerian mothers breastfeed their babies</p></div>
<div class="stat"><b>36%</b><i></i><p>of babies are put to the breast within an hour of birth</p></div>
<div class="stat"><b>29%</b><i></i><p>get breast milk alone for the first six months</p></div>
</div>
<p style="max-width:40em">Breastfeeding is one example. The same gap shows up before pregnancy, during it and long after the baby comes: family pressure, work, money, no help at home, and advice that sounds right but isn't. That's what we talk about here.</p>
<p style="margin-top:18px"><small>Source: Nigeria Demographic and Health Survey 2023-24, reported by UNICEF Nigeria, August 2025.</small></p>
</div>
</section>

<section aria-labelledby="doors-h">
<div class="wrap">
<h2 id="doors-h">Start here</h2>
<div class="doors">
<a class="door" href="learn.html"><span aria-hidden="true">📚</span><h3>Learn</h3><p>Planning a family, pregnancy, breastfeeding, babies, your own health, and work and money.</p><em>What we cover</em></a>
<a class="door" href="village.html"><span aria-hidden="true">🏡</span><h3>The Village</h3><p>How the WhatsApp group runs, from the 9am Morning Gist to the Friday meeting.</p><em>How it works</em></a>
<a class="door" href="meeting.html"><span aria-hidden="true">📅</span><h3>First meeting</h3><p>"Nobody told me": a free live session with doctors on Saturday 6 February 2027. Bring a sister along.</p><em>Register now</em></a>
</div>
</div>
</section>

<section class="alt-bg" aria-labelledby="soon-h">
<div class="wrap">
<span class="soon">In the works</span>
<h2 id="soon-h">What's next in the village</h2>
<p class="lede">The village is growing. Here's what we're planning for women in 2027. Join a waitlist to help shape it.</p>
<a class="way hot feat" href="antenatal.html"><b>New</b><h3>Antenatal sessions and the Milk Village app</h3><p>Weekly online antenatal sessions with our doctors, and one-to-one consultations you book yourself. You book, pay, meet us and keep your pregnancy record in one app.</p><em>See the plan and join the waitlist</em></a>
<div class="cards4">
<a class="door" href="omugwo.html"><span aria-hidden="true">🤝</span><h3>Omugwo</h3><p>Free pairing with a Village Sister who checks in on you, or book a trained Village Sister to cook, clean and help at home.</p><em>See the plan, or work with us</em></a>
<a class="door" href="market.html"><span aria-hidden="true">🛍️</span><h3>Village Market</h3><p>Checked businesses for cleaning, cooked meals, laundry, nannies and more, with discounts for village members.</p><em>Join the waitlist</em></a>
<div class="door"><span aria-hidden="true">🩺</span><h3>Our professionals</h3><p>Obstetricians, a neonatologist, midwives, nutritionists and physiotherapists taking turns at the Friday Milk Village Meeting.</p><em>Panel announced soon</em></div>
<div class="door"><span aria-hidden="true">💬</span><h3>Ask the village</h3><p>The best answers from Village Square, saved on this site so you can search them any time.</p><em>Opening after launch</em></div>
</div>
</div>
</section>

<section class="strip" aria-labelledby="strip-h">
<div class="wrap">
<h2 id="strip-h">Worried about your baby right now?</h2>
<a class="btn" href="danger.html">See the danger signs</a>
</div>
</section>
''')

body["learn.html"] = ('Learn: The Milk Village', 'Learn page of The Milk Village, a breastfeeding and newborn care community for Nigerian mums. It lists the five topics the community covers, with sample questions for each, and answers common questions about joining. Cards and an accordion of questions on a cream, teal and coral page.', phead("What you'll learn in the village", "Clear, evidence-based answers for every stage, explained for real Nigerian homes. Here is what we talk about.") + '''
<section>
<div class="wrap">
<div class="topics" id="topics"></div>
</div>
</section>

<section class="faq alt-bg" aria-labelledby="faq-h">
<div class="wrap">
<h2 id="faq-h">Questions mums ask us</h2>
<div class="list" id="faq"></div>
</div>
</section>
''')

body["village.html"] = ('The Village: The Milk Village', 'The Village page explains how The Milk Village WhatsApp community runs: a daily timetable from the 9am Village Morning Gist to the 8pm Village Square, the Friday Milk Village Meeting, Saturday Village Stories, the weekday themes and the house rules. Timeline and cards on a cream, teal and coral page.', phead("How the village works", "The Milk Village lives on WhatsApp, for women at every stage. It opens at set times, so it stays calm and every question gets answered.") + '''
<section aria-labelledby="day-h">
<div class="wrap">
<h2 id="day-h" style="margin-bottom:32px">A week in the village</h2>
<ol class="steps" id="steps"></ol>
</div>
</section>

<section class="alt-bg" aria-labelledby="gist-h">
<div class="wrap">
<h2 id="gist-h">Morning Gist themes</h2>
<p class="lede">Each weekday morning has its own theme, so you know what's coming.</p>
<div class="week" id="week"></div>
</div>
</section>

<section aria-labelledby="rules-h">
<div class="wrap">
<h2 id="rules-h">House rules</h2>
<ul class="rules">
<li>Be kind. Every woman here is doing her best, whatever stage she is at and whatever choices she makes.</li>
<li>Keep questions to the open hours, so nothing gets missed.</li>
<li>No adverts or selling, including formula, bottles and herbal mixtures.</li>
<li>Keep what mums share in the group private. Don't screenshot or forward it.</li>
<li>We can't diagnose your baby online. If you see a danger sign, go to the hospital first.</li>
<li>Questions that need privacy can go to the admin by direct message.</li>
</ul>
</div>
</section>
''')

body["meeting.html"] = ('First meeting: The Milk Village', 'Registration page for the first Milk Village Meeting, a free live session with a medical doctor on a baby\'s first two weeks. Visitors fill a short form, then join the WhatsApp community and send a Bring a Sister invite link to a friend. Cream, teal and coral page with a form.', phead("Nobody told me", "What every woman should know before, during and after having a baby. The first Milk Village Meeting: free, online, with doctors who answer your questions live.", "Free live session") + '''
<section class="meet" id="register">
<div class="wrap">
<div>
<span class="when">Saturday, 6 February 2027 · online · time shared with everyone who registers</span>
<p>We'll cover:</p>
<ul>
<li><b>Before:</b> getting your body ready for pregnancy, and when to see a doctor if it isn't happening</li>
<li><b>During:</b> a healthy pregnancy, and the warning signs that mean hospital today</li>
<li><b>After:</b> the first weeks with a newborn, what's normal and what isn't</li>
<li><b>You:</b> recovery, your mental health, and why support is not a luxury</li>
</ul>
<p style="margin-top:12px">Planning, pregnant or already a mum: there's a seat for you.</p>
<div class="sis">
<h3>Bring a sister to the village</h3>
<p>Know a woman who should hear this? Register yourself, then send her your own invite link. It opens straight to this form.</p>
</div>
</div>
<div>
<p id="invited" role="status"></p>
<form id="reg" data-form="meeting" novalidate>
<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">

<label for="f-name">First name<input id="f-name" name="name" autocomplete="given-name" required></label>
<label for="f-wa">WhatsApp number<input id="f-wa" name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" placeholder="080..." required></label>
<label for="f-email">Email <small>(optional, for your confirmation email)</small><input id="f-email" name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"></label>
<label for="f-stage">Where are you now?<select id="f-stage" name="stage" required><option value="">Choose one</option><option>Planning a family or trying to conceive</option><option>Pregnant</option><option>Mum of a baby under 1</option><option>Mum of older children</option><option>Supporting a woman (partner, family, friend)</option></select></label>
<label for="f-want">What do you most want help with?<select id="f-want" name="want" required><option value="">Choose one</option><option>Planning a pregnancy</option><option>Pregnancy</option><option>Breastfeeding</option><option>Baby and child health</option><option>My own health and wellbeing</option><option>Work, money and help at home</option><option>Something else</option></select></label>
<label for="f-src">How did you hear about us?<select id="f-src" name="source"><option value="">Choose one</option><option>A friend or sister</option><option>Instagram</option><option>WhatsApp</option><option>Clinic or hospital</option><option>Church or mosque</option><option>Other</option></select></label>
<label for="f-sis">Bringing a sister? <small>Her first name (optional)</small><input id="f-sis" name="sister"></label>
<label class="tick" for="f-ok"><input id="f-ok" name="consent" value="yes" type="checkbox" required> I agree for The Milk Village to contact me on WhatsApp about the meeting and the community.</label>
<button class="btn c" type="submit">Register for the meeting</button>
<p class="draft">Draft site: answers are not saved yet.</p>
</form>
<div class="done" id="done" role="status">
<h3>You're registered, <span id="d-name"></span>.</h3>
<p>The meeting link is shared in the village. Join the WhatsApp community now so you don't miss it. If you gave us your email, check your inbox for a confirmation.</p>
<div class="row"><a class="btn c wa" href="#join">Join the Village on WhatsApp</a></div>
<h3 style="font-size:22px;margin:26px 0 8px">Bring a sister</h3>
<p style="margin-bottom:14px">Send her your own invite link. It opens straight to this form.</p>
<div class="row"><a class="btn o" id="wa-inv" href="meeting.html">Send invite on WhatsApp</a><button class="btn o" type="button" id="copy">Copy invite link</button></div>
<p id="copied" style="margin:14px 0 0;font-size:15px"></p>
</div>
</div>
</div>
</section>
''')

body["danger.html"] = ('Danger signs: The Milk Village', 'Danger signs page of The Milk Village listing seven warning signs in young babies that mean going to the hospital or clinic today, and what to do on the way. Numbered cards on a coral page with teal text.', '''<section class="danger" aria-labelledby="danger-h">
<div class="wrap grid">
<div>
<h1 id="danger-h">Danger signs in young babies</h1>
<p class="lead">If your baby shows any one of these signs, go to the hospital or clinic today. Don't wait for a reply online, and don't wait to see if it passes.</p>
<h2 style="font-size:26px;margin-top:36px">What to do</h2>
<ol class="todo">
<li>Go to the nearest hospital or clinic today.</li>
<li>Don't give herbs, glucose water or medicines first.</li>
<li>Keep your baby warm on the way, skin to skin if you can.</li>
<li>Keep breastfeeding on the way if your baby can feed.</li>
</ol>
</div>
<ol class="signs" id="signs"></ol>
</div>
</section>
''')

body["about.html"] = ('About: The Milk Village', 'About page of The Milk Village introducing Dr Fikayo, the medical doctor who leads this breastfeeding and newborn care community for Nigerian mums, and the three things the community stands by. Cream, teal and coral page with a round photo frame.', '''<section class="about" aria-labelledby="about-h">
<div class="wrap">
<div class="photo">Photo of Dr Fikayo goes here</div>
<div>
<span class="pill">About</span>
<h1 id="about-h">Meet Dr Fikayo</h1>
<p>I'm a medical doctor trained at the College of Medicine, University of Lagos. I started the Milk Village because I kept meeting women who were doing their best, before pregnancy, during it and after, and still got stuck. Often it was advice that was out of date or simply wrong. Often it was doing it all alone.</p>
<p>Here, I share what the evidence says, explained for real Nigerian homes. When I don't know something, I'll say so, check, and come back with a proper answer.</p>
</div>
</div>
</section>

<section class="alt-bg" aria-labelledby="vals-h">
<div class="wrap">
<h2 id="vals-h">What we stand by</h2>
<div class="vals">
<div><h3>Evidence first</h3><p>We follow current guidance and say where it comes from. If the advice changes, we change with it.</p></div>
<div><h3>No judgement</h3><p>Planning, pregnant or a mum of five; breastfeeding, formula or both: every woman is welcome and every question is a fair one.</p></div>
<div><h3>No formula adverts</h3><p>We don't promote formula, bottles or teats. Any paid partnership is clearly labelled.</p></div>
</div>
</div>
</section>
''')

body["omugwo.html"] = ('Omugwo: The Milk Village', 'Omugwo page of The Milk Village, a support programme still in concept, with an open waitlist, with two options: free Village Sister pairing, where a mum a few months ahead checks in weekly, and paid home help, where a trained Village Sister comes to cook, clean, do laundry and help with the baby, priced by services and duration. Includes a waitlist for women who want to work as paid Village Sisters, employed or booked by families. Cream, teal and coral page.', phead("Omugwo, by Village Sisters", "In many Nigerian homes, a mother or aunty comes after the baby arrives to cook, clean and let the new mum rest. Omugwo is our version of that care, for every mum in the village, including mums with no one to come.", "In the works", "Work as a Village Sister") + """
<section aria-labelledby="ways-h">
<div class="wrap">
<p class="concept">Omugwo is a concept we're shaping with mums. The details below are our plan, and they may change as we hear from people on the waitlist.</p>
<h2 id="ways-h">Two ways Omugwo will help</h2>
<div class="ways">
<a class="way" href="#pairing"><b>Free</b><h3>Village Sister pairing</h3><p>A mum a few months ahead of you checks in every week, listens and answers the everyday questions. Support by WhatsApp, for your first three months.</p><em>How pairing works</em></a>
<a class="way hot" href="#booking"><b>Paid</b><h3>Book a Village Sister</h3><p>A trained Village Sister comes to your home to cook, clean, wash and help with the baby, so you can rest and feed. You choose the services and how long you need her.</p><em>How booking works</em></a>
</div>
</div>
</section>

<section class="alt-bg" id="pairing" aria-labelledby="pair-h">
<div class="wrap">
<span class="soon">Free</span>
<h2 id="pair-h">Village Sister pairing</h2>
<ol class="steps" style="margin-top:40px">
<li><div class="t">Step 1</div><h3>Sign up</h3><p>Tell us your due date or your baby's age, and where you live.</p></li>
<li><div class="t">Step 2</div><h3>Meet your Village Sister</h3><p>We pair you with a mum whose baby is a few months older than yours.</p></li>
<li><div class="t">Step 3</div><h3>Weekly check-ins</h3><p>She messages you every week for your first three months, and you can message her too.</p></li>
<li><div class="t">Step 4</div><h3>How are you, Mama?</h3><p>A short weekly question about you, not the baby. A hard week gets a private message from an admin.</p></li>
</ol>
<p class="lede" style="margin-top:28px">Pairing Sisters are village mums with a baby at least six months old. They volunteer, complete a short training with our doctors, know the danger signs, and keep what you share private.</p>
</div>
</section>

<section id="booking" aria-labelledby="book-h">
<div class="wrap">
<span class="soon">Paid</span>
<h2 id="book-h">Book a Village Sister</h2>
<p class="lede">A Village Sister comes to your home and takes care of the house so you can take care of yourself and your baby. You pay for the services you choose and the time you need.</p>
<h3 class="sub">What she can help with</h3>
<div class="svc" id="svc"></div>
<h3 class="sub">How long you can book her</h3>
<div class="dur" id="dur"></div>
<p class="lede">Your price depends on the services you pick and how long you book. Prices will be shared when bookings open, in the WhatsApp village.</p>
</div>
</section>

<section class="alt-bg" aria-labelledby="trust-h">
<div class="wrap two">
<div>
<h2 id="trust-h">Who comes to your home</h2>
<p class="lede">Every paid Village Sister is checked and trained before her first booking. We:</p>
<ol class="todo">
<li>check her ID and home address</li>
<li>speak to a guarantor and two past employers or references</li>
<li>train her in newborn safety: safe sleep, hand washing, cord care and the danger signs</li>
<li>train her to support breastfeeding, never to push bottles or herbal mixtures</li>
</ol>
<p class="lede">After each booking you rate her, and we act on every complaint.</p>
</div>
<div>
<h2>What she won't do</h2>
<ul class="rules one no">
<li>give your baby medicine, herbs, water or glucose</li>
<li>bathe or care for a sick baby in place of a doctor</li>
<li>replace your doctor, nurse or midwife</li>
<li>take your baby out of the house without you</li>
</ul>
<p class="lede">A Village Sister is help at home. If she sees a danger sign, she tells you to go to the hospital straight away.</p>
</div>
</div>
</section>

<section id="waitlist" aria-labelledby="int-h">
<div class="wrap two">
<div>
<span class="soon">Waitlist open</span>
<h2 id="int-h">Work as a Village Sister</h2>
<p class="lede">We're building a team of Village Sisters to help new mums at home. Join the waitlist if you'd like to do this work. There are two ways to work with us:</p>
<div class="routes">
<div><b>Employed</b><p>Work for the Milk Village on a regular schedule. We assign your bookings and pay you directly.</p></div>
<div><b>Booked</b><p>Set your own days and services. Families book you through the Milk Village, and you're paid for each booking.</p></div>
</div>
<p class="lede">If you're shortlisted, we'll ask for a valid ID, a guarantor and two references, and you'll take a short training with our doctors on newborn safety and supporting breastfeeding.</p>
<p class="lede"><b>Are you a mum who wants help at home?</b> Join the WhatsApp village. We'll announce there when bookings open.</p>
<p><a class="btn o wa" href="#join">Join the Village</a></p>
</div>
<div>
<form class="interest" id="om-form" data-form="omugwo" novalidate>
<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">
<label>Full name<input name="name" autocomplete="name" required></label>
<label>WhatsApp number<input name="whatsapp" type="tel" inputmode="tel" placeholder="080..." required></label>
<label>Email <small>(optional, for your confirmation email)</small><input name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"></label>
<label>Area or city<input name="area" placeholder="e.g. Surulere, Lagos" required></label>
<label>How would you like to work?<select name="work" required><option value="">Choose one</option><option>Employed by the Milk Village</option><option>Booked by families</option><option>Either is fine</option></select></label>
<fieldset class="pick">
<legend>Services you can offer</legend>
<div class="checks" id="om-svc"></div>
</fieldset>
<label>When can you work?<select name="availability" required><option value="">Choose one</option><option>Weekdays, daytime</option><option>Weekends</option><option>Live-in</option><option>Flexible</option></select></label>
<label>Experience caring for newborns<select name="experience" required><option value="">Choose one</option><option>None yet, but willing to learn</option><option>Less than 1 year</option><option>1 to 3 years</option><option>More than 3 years</option></select></label>
<p class="sum" id="om-sum" role="status"></p>
<label class="tick"><input type="checkbox" name="consent" value="yes" required> I agree for The Milk Village to contact me on WhatsApp about working as a Village Sister.</label>
<button class="btn c" type="submit">Join the waitlist</button>
<p class="draft">Draft site: answers are not saved yet.</p>
</form>
<div class="done thanks" role="status"><h3>You're on the Village Sister waitlist.</h3><p>Thank you. We'll contact you on WhatsApp as we start building the team.</p></div>
</div>
</div>
</section>
""")

body["market.html"] = ('Village Market: The Milk Village', 'Village Market page of The Milk Village, a directory of checked businesses still in concept, with waitlists for mums and businesses, that help new mums at home, such as cleaning, cooked meals, laundry, nannies and postpartum physio. Explains categories, what is not allowed, how businesses are checked, where listings appear, member discounts, plans for businesses and a business interest form. Cream, teal and coral page.', phead("Village Market", "Checked businesses that make the first months easier: someone to clean, cook, wash or watch the baby while you rest. Every business is checked by our team before it gets in.", "In the works", "Join the Market waitlist") + '''
<section aria-labelledby="cat-h">
<div class="wrap">
<p class="concept">The Village Market is a concept we're shaping with mums and local businesses. The details below are our plan, and they may change as we hear from people on the waitlist.</p>
<h2 id="cat-h">What you'll find</h2>
<div class="cats" id="cats"></div>
</div>
</section>

<section class="alt-bg" aria-labelledby="out-h">
<div class="wrap two">
<div>
<h2 id="out-h">What you won't find</h2>
<p class="lede">Some products don't belong in a village built around breastfeeding and safe care. We won't list:</p>
<ul class="rules one no">
<li>formula, feeding bottles or teats, in line with the international code on marketing breast-milk substitutes</li>
<li>herbal mixtures, teas or supplements that claim to boost milk or treat illness</li>
<li>anything that promises to cure or treat a baby or a mum</li>
<li>businesses that ask members for payment before any service and give nothing back when it goes wrong</li>
</ul>
</div>
<div>
<h2>The Village approved badge</h2>
<p class="lede">Before a business is listed, our team:</p>
<ol class="todo">
<li>confirms its registration, address and phone number</li>
<li>speaks to at least two past customers</li>
<li>tries the service or product ourselves</li>
<li>gets the owner to agree to the village rules</li>
</ol>
<p class="lede">Businesses are checked again every six months. A business that gets repeated complaints from members is removed.</p>
</div>
</div>
</section>

<section class="alt-bg" aria-labelledby="where-h">
<div class="wrap">
<h2 id="where-h">How the Market will work for mums</h2>
<div class="vals six">
<div><h3>On this website</h3><p>A Market page sorted by need, with each business's area, prices and how to book.</p></div>
<div><h3>In the WhatsApp village</h3><p>One Market post on Saturday mornings with three to five businesses. No selling in the group at any other time.</p></div>
<div><h3>Member discounts</h3><p>Every listed business gives village members a discount or extra, such as a first clean at a lower price.</p></div>
<div><h3>If something goes wrong</h3><p>Tell an admin. We follow it up with the business and use your report when we review the listing.</p></div>
<div><h3>Clearly labelled</h3><p>Paid placements and sponsored meetings are always marked as paid. Any business linked to the Milk Village team says so on its listing.</p></div>
<div><h3>Starting in Lagos</h3><p>The first businesses will be in Lagos. Other cities will follow as the village grows.</p></div>
</div>
</div>
</section>

<section aria-labelledby="biz-h">
<div class="wrap">
<h2 id="biz-h">For businesses</h2>
<p class="lede">Reach pregnant women and new mums at the moment they need you. There are three ways to be part of the Market. Prices will be shared at launch.</p>
<div class="tiers">
<div><b>Listing</b><h3>Village approved</h3><p>Your business on the Market page with the Village approved badge, your area, prices and booking details.</p></div>
<div class="hot"><b>Listing plus</b><h3>Featured</h3><p>Everything in Listing, plus a place in the Saturday Market post in the WhatsApp village.</p></div>
<div><b>Partnership</b><h3>Sponsor</h3><p>Sponsor a Milk Village Meeting on a topic that fits your service, clearly labelled as sponsored.</p></div>
</div>
</div>
</section>

<section id="waitlist" class="alt-bg" aria-labelledby="mint-h">
<div class="wrap two">
<div>
<h2 id="mint-h">Join the Market waitlist</h2>
<p class="lede">Tell us what help you'd look for. The answers decide which businesses we bring in first.</p>
<p class="lede"><a href="#biz-wait" style="color:var(--hl);font-weight:700">Run a business? Join the business waitlist</a></p>
</div>
<div>
<form class="interest" data-form="market-mums" novalidate>
<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">

<label>First name<input name="name" autocomplete="given-name" required></label>
<label>WhatsApp number<input name="whatsapp" type="tel" inputmode="tel" placeholder="080..." required></label>
<label>Email <small>(optional, for your confirmation email)</small><input name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"></label>
<label>Area or city<input name="area" placeholder="e.g. Ikeja, Lagos" required></label>
<fieldset class="pick"><legend>What would you look for?</legend><div class="checks" id="mk-need"></div></fieldset>
<label class="tick"><input type="checkbox" name="consent" value="yes" required> I agree for The Milk Village to contact me on WhatsApp about the Village Market waitlist.</label>
<button class="btn c" type="submit">Join the waitlist</button>
<p class="draft">Draft site: answers are not saved yet.</p>
</form>
<div class="done thanks" role="status"><h3>You're on the waitlist.</h3><p>We'll message you as the Market takes shape.</p><a class="btn c wa" href="#join">Join the Village</a></div>
</div>
</div>
</section>

<section id="biz-wait" aria-labelledby="bint-h">
<div class="wrap two">
<div>
<h2 id="bint-h">Business waitlist</h2>
<p class="lede">Want your business in the Market? Tell us about it. We'll contact you before launch to start the checks.</p>
</div>
<div>
<form class="interest" data-form="market-business" novalidate>
<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">

<label>Business name<input name="business" required></label>
<label>Your name<input name="name" autocomplete="name" required></label>
<label>WhatsApp number<input name="whatsapp" type="tel" inputmode="tel" placeholder="080..." required></label>
<label>Email <small>(optional, for your confirmation email)</small><input name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"></label>
<label>What do you offer?<select name="category" required><option value="">Choose one</option><option>Home help</option><option>Food</option><option>Baby care</option><option>Mum's health</option><option>Something else</option></select></label>
<label>Area or city<input name="area" placeholder="e.g. Yaba, Lagos" required></label>
<label class="tick"><input type="checkbox" name="consent" value="yes" required> I agree for The Milk Village to contact me about the Village Market.</label>
<button class="btn c" type="submit">Join the business waitlist</button>
<p class="draft">Draft site: answers are not saved yet.</p>
</form>
<div class="done thanks" role="status"><h3>You're on the business waitlist.</h3><p>We'll be in touch before the Market opens.</p></div>
</div>
</div>
</section>
''')

body["antenatal.html"] = ('Antenatal sessions: The Milk Village', 'Antenatal page of The Milk Village, a paid service still in concept with an open waitlist: weekly online antenatal group sessions for pregnant women and one-to-one consultations with a doctor or midwife, booked and held in a planned Milk Village web app where women keep a pregnancy record with blood pressure, weight, symptoms, baby movements and clinic results. Explains that sessions add to hospital antenatal care and do not replace it. Cream, teal and coral page.', '''<section class="phead">
<div class="wrap">
<span class="pill big">In the works</span>
<h1>Antenatal sessions with the Milk Village</h1>
<p class="lede">Clinic visits are short and the queue is long, and questions come up between visits. Our online antenatal sessions give you time with a doctor every week, from home, in a group or one-to-one.</p>
<div class="cta" style="margin-top:26px"><a class="btn c" href="#waitlist">Join the waitlist</a><a class="btn o" href="#app">See the Milk Village app</a></div>
</div>
</section>

<section aria-labelledby="ways-h">
<div class="wrap">
<p class="concept">Antenatal sessions and the app are a concept we're shaping with mums. The details below are our plan, and they may change as we hear from women on the waitlist.</p>
<h2 id="ways-h">Two ways to see us</h2>
<div class="ways">
<a class="way" href="#group"><b>Paid, weekly</b><h3>Antenatal group session</h3><p>A set time each week for pregnant women. A doctor talks through that week's topic, then answers your questions. Small groups, so everyone gets a turn.</p><em>How group sessions work</em></a>
<a class="way hot" href="#one"><b>Paid, when you book</b><h3>One-to-one consultation</h3><p>A private video consultation with a Milk Village doctor or midwife about your own pregnancy. Bring your partner if you like.</p><em>How booking works</em></a>
</div>
</div>
</section>

<section class="alt-bg" id="group" aria-labelledby="grp-h">
<div class="wrap">
<span class="soon">Weekly</span>
<h2 id="grp-h">Antenatal group sessions</h2>
<ol class="steps" style="margin-top:40px">
<li><div class="t">Step 1</div><h3>Sign up</h3><p>Create your account in the Milk Village app and add your due date.</p></li>
<li><div class="t">Step 2</div><h3>Join a group</h3><p>We place you with women at a similar stage of pregnancy.</p></li>
<li><div class="t">Step 3</div><h3>Meet every week</h3><p>A short talk from a doctor on that week's topic, then open questions.</p></li>
<li><div class="t">Step 4</div><h3>Keep your notes</h3><p>Each session's key points are saved in your app to read again.</p></li>
</ol>
<p class="lede" style="margin-top:28px">You'll pay monthly, or once for your whole pregnancy. Prices will be shared when sessions open, in the WhatsApp village.</p>
</div>
</section>

<section id="one" aria-labelledby="one-h">
<div class="wrap two">
<div>
<span class="soon">When you book</span>
<h2 id="one-h">One-to-one consultations</h2>
<p class="lede">Pick a time that suits you in the app, pay, and join the video call from the app at your time. Your doctor reads your pregnancy record before you meet, so you don't start from the beginning.</p>
<p class="lede">Good for a specific worry, a second opinion on what you were told at clinic, or a plan for birth and breastfeeding.</p>
</div>
<div>
<h2>What an online session can't do</h2>
<ul class="rules one no">
<li>examine you or your baby</li>
<li>do scans, blood tests or urine tests</li>
<li>replace your hospital antenatal visits</li>
<li>handle an emergency</li>
</ul>
<p class="lede">Keep going to your clinic. Our sessions sit alongside your hospital care, and we'll always tell you when you need to be seen in person.</p>
</div>
</div>
</section>

<section class="alt-bg" id="app" aria-labelledby="app-h">
<div class="wrap">
<span class="soon">Coming with the sessions</span>
<h2 id="app-h">The Milk Village app</h2>
<p class="lede">One place for your pregnancy. You book, pay and meet us in the app, and your antenatal record stays with you between sessions.</p>
<div class="svc" id="app-feat"></div>
</div>
</section>

<section class="strip" aria-labelledby="strip-h">
<div class="wrap">
<h2 id="strip-h">Bleeding, a bad headache, or your baby moving less?</h2>
<a class="btn" href="danger.html">See the danger signs</a>
</div>
</section>

<section id="waitlist" aria-labelledby="wl-h">
<div class="wrap two">
<div>
<span class="soon">Waitlist open</span>
<h2 id="wl-h">Join the antenatal waitlist</h2>
<p class="lede">Tell us a little about you, and we'll message you when the first sessions open. Your answers also help us set the times and prices.</p>
<p class="lede">Please don't send medical details here. We'll ask for those in the app, once your account is set up and you've agreed to how we keep them.</p>
<p class="lede"><b>Not pregnant yet, or already a mum?</b> The WhatsApp village is free and open to you now.</p>
<p><a class="btn o wa" href="#join">Join the Village</a></p>
</div>
<div>
<form class="interest" id="an-form" data-form="antenatal" novalidate>
<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">
<label>Full name<input name="name" autocomplete="name" required></label>
<label>WhatsApp number<input name="whatsapp" type="tel" inputmode="tel" placeholder="080..." required></label>
<label>Email <small>(optional, for your confirmation email)</small><input name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"></label>
<label>Area or city<input name="area" placeholder="e.g. Yaba, Lagos" required></label>
<label>Where are you now?<select name="stage" required><option value="">Choose one</option><option>Pregnant, first 3 months</option><option>Pregnant, 4 to 6 months</option><option>Pregnant, 7 to 9 months</option><option>Planning to get pregnant</option><option>Asking for someone else</option></select></label>
<label>Which would you use?<select name="service" required><option value="">Choose one</option><option>Weekly group sessions</option><option>One-to-one consultations</option><option>Both</option></select></label>
<label>Best time for a weekly session<select name="time" required><option value="">Choose one</option><option>Weekday evening</option><option>Weekday lunchtime</option><option>Saturday morning</option><option>Sunday afternoon</option></select></label>
<label>What would you pay a month for weekly group sessions?<select name="price" required><option value="">Choose one</option><option>Under ₦5,000</option><option>₦5,000 to ₦10,000</option><option>₦10,000 to ₦20,000</option><option>More than ₦20,000</option><option>Not sure yet</option></select></label>
<label class="tick"><input type="checkbox" name="consent" value="yes" required> I agree for The Milk Village to contact me on WhatsApp about antenatal sessions.</label>
<button class="btn c" type="submit">Join the waitlist</button>
<p class="draft">Draft site: answers are not saved yet.</p>
</form>
<div class="done thanks" role="status"><h3>You're on the antenatal waitlist.</h3><p>Thank you. We'll message you on WhatsApp when the first sessions open.</p></div>
</div>
</div>
</section>
''')

body["404.html"] = ('Page not found: The Milk Village', 'Not found page.', phead("We can't find that page", "The link may be old or mistyped. Try the home page, or check the danger signs if you're worried about your baby.") + '''
<section><div class="wrap cta"><a class="btn c" href="index.html">Go to the home page</a><a class="btn o" href="danger.html">See the danger signs</a></div></section>
''')
for href in [h for h, _ in PAGES] + ["404.html"]:
    CUR["p"] = href
    title, desc, main = body[href]
    html = head(title, desc) + header(href) + "<main>\n" + main + "</main>\n" + foot()
    if LIVE:
        import re as _re
        html = _re.sub(r'href="index\.html(#[\w-]*)?"', lambda m: 'href="/' + (m.group(1) or '') + '"', html)
        html = _re.sub(r'href="([a-z0-9-]+)\.html(#[\w-]*)?"', lambda m: 'href="/' + m.group(1) + (m.group(2) or '') + '"', html)
        html = html.replace('href="style.css', 'href="/style.css').replace('src="site.js', 'src="/site.js').replace('src="logo.svg"', 'src="/logo.svg"').replace('src="symbol.svg"', 'src="/symbol.svg"').replace('href="symbol.svg"', 'href="/symbol.svg"')
        html = _re.sub(r'src="(p[1-4]\.jpg)"', r'src="/\1"', html)
    open(href, "w").write(html)
print("built")
