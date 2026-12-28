---
title: "aic-quotes"
description: "An amazing project, used to locate 'An Inspector Calls' quote! You can do it randomly from the quotes, or specify some filters, like characters or acts! It has a basic website and some documentation too! My devlog from when I was going to ship this project to stardance: I used Flask to make 3 routes, “/”, “/docs” and “/quote”. The quote is the main thing in this project! It starts out with a list of quotes in app.py! This list of quotes has the quotes, character and act attached to it! The route itself normally just randomly chooses a quote. HOWEVER, if you do ?filter you can choose a filter, either character or act! then after filter choose your parameter for that filter, eg: ?filter=character&character=Inspector ! This will then filter the quotes, then from the quote/s that are they, choose one randomly! If there are no quotes, it runs the same error message! They all respond in JSON format! However for / and /docs, use render_template to, guess what, render the templates! I only have two quotes at the moment, adding the rest of the quotes is for future me! The website itself uses a custom font from Google Fonts! At the moment, I have only finished the “/” route, which I still need to style! I haven’t even done the docs page……. The whole site is hosted on Vercel as it is automatic and I can’t be bothered!!!!!!!"
year: 2026
startDate: "2026-11-03"
status: "Completed"
featured: true
category: "Web"

technologies:
  - "Python"
  - "Flask"
  - "Jinja"
  - "HTML"
  - "CSS"

github: "https://github.com/smartsparkcoding/aic-quotes"
live: "https://aic.navaratne.uk/"
image: "/images/projects/aic-quotes/hero.jpg"
screenshots: []
role: "Solo Developer"
---
