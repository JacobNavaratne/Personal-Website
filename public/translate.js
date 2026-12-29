;(function () {
  var LANGUAGES = [
    ['en', 'English'],
    ['es', 'Español'],
    ['fr', 'Français'],
    ['de', 'Deutsch'],
    ['it', 'Italiano'],
    ['pt', 'Português'],
    ['nl', 'Nederlands'],
    ['pl', 'Polski'],
    ['tr', 'Türkçe'],
    ['ru', 'Русский'],
    ['uk', 'Українська'],
    ['ar', 'العربية'],
    ['hi', 'हिन्दी'],
    ['zh-CN', '中文 (简体)'],
    ['ja', '日本語'],
    ['ko', '한국어'],
  ]

  var STORAGE_KEY = 'site-lang'
  var select = document.querySelector('[data-lang-select]')
  if (!select) return

  function getCookieLang() {
    var match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/;]*\/([^;]+)/)
    if (!match) return 'en'
    try {
      return decodeURIComponent(match[1])
    } catch (e) {
      return 'en'
    }
  }

  function getStoredLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) || 'en'
    } catch (e) {
      return 'en'
    }
  }

  function setStoredLang(lang) {
    try {
      if (lang === 'en') localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, lang)
    } catch (e) {}
  }

  function hasOption(lang) {
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].value === lang) return true
    }
    return false
  }

  var cookieLang = getCookieLang()
  var lang = cookieLang !== 'en' ? cookieLang : getStoredLang()
  if (!hasOption(lang)) lang = 'en'
  select.value = lang

  select.addEventListener('change', function () {
    var next = select.value
    if (next === 'en') {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'
      setStoredLang('en')
    } else {
      document.cookie = 'googtrans=/en/' + encodeURIComponent(next) + '; max-age=31536000; path=/; SameSite=Lax'
      setStoredLang(next)
    }
    location.reload()
  })

  if (lang === 'en') return

  window.googleTranslateElementInit = function () {
    new window.google.translate.TranslateElement(
      {
        pageLanguage: 'en',
        includedLanguages: LANGUAGES.map(function (l) {
          return l[0]
        }).join(','),
        autoDisplay: false,
      },
      'google_translate_element',
    )
  }

  var holder = document.createElement('div')
  holder.id = 'google_translate_element'
  holder.setAttribute('aria-hidden', 'true')
  document.body.appendChild(holder)

  var script = document.createElement('script')
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
  script.async = true
  document.head.appendChild(script)
})()
