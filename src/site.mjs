// General texts, contact data and legal pages of the AZ Apps Labs website.

export const site = {
  owner: 'Aniruddh Zaveri',
  displayName: 'Aniruddh Zaveri',
  email: 'kontakt@azappslabs.com',
  phone: '+49 179 3719038',
  address: ['Schubertstraße 1', '84034 Landshut', 'Deutschland'],
  year: 2026,
  // Fill in once the domain exists, e.g. 'https://azappslabs.com' and 'azappslabs.com'.
  // Then run `node build.mjs` again: canonical links and a CNAME file for GitHub Pages are added.
  url: 'https://azappslabs.com',
  domain: 'azappslabs.com',
};

export const ui = {
  en: {
    skip: 'Skip to content', navLabel: 'Main', navApps: 'Apps', navAbout: 'About', switchLabel: 'Deutsche Version',
    contact: 'Contact', privacy: 'Privacy', imprint: 'Imprint',
    getOn: 'Get it from', soonOn: 'Coming soon to',
    statusLive: 'Available', statusSoon: 'Coming soon',
    screens: 'Screenshots', screensTitle: 'A look inside', enlarge: 'Enlarge screenshot', close: 'Close',
    features: 'Features', featuresTitle: n => `What ${n} does`,
    good: 'Good to know', pricing: 'Pricing', compareTitle: 'Free vs. Pro', free: 'Free',
    yes: 'included', no: 'not included',
    faqTitle: 'Questions and answers', appPrivacy: n => `Privacy policy of ${n}`, appTerms: n => `Licence terms of ${n} (Windows)`, support: 'Support',
    moreApps: 'More apps', moreTitle: 'Also from AZ Apps Labs',
    home: {
      metaTitle: 'AZ Apps Labs · Calm apps for everyday life',
      metaDescription: 'AZ Apps Labs builds calm apps for Android and Windows: Sofaro, Comet, DeadlineGuard and Stundenwerk. No account, no tracking, no subscription.',
      storyLabel: 'Introduction',
      steps: [
        { label: 'AZ Apps Labs · Landshut, Germany', title: 'Calm apps for <span class="grad">everyday life.</span>',
          text: 'Small, focused apps for Android and Windows that do their job well and stay out of your way.' },
        { label: '01 · Privacy', title: 'Your data stays <span class="grad">on your device.</span>',
          text: 'No account, no ads, no tracking. What you create in our apps stays with you.' },
        { label: '02 · Fair pricing', title: 'No <span class="grad">subscriptions.</span>',
          text: 'Every app is free to use. If you want more, Pro is a one-time purchase.' },
      ],
      cta: 'See the apps', scroll: 'Scroll', hudLeft: 'Sofaro · Comet · DeadlineGuard · Stundenwerk',
      appsLabel: 'The apps', appsTitle: 'Four apps, one idea: calm software.', appsText: 'Choose an app to see what it does, screenshots and prices.',
      principlesLabel: 'Principles', principlesTitle: 'What all our apps have in common',
      principles: [
        { icon: 'noacc', title: 'No account', text: 'Open the app and start. There is nothing to sign up for.' },
        { icon: 'eyeoff', title: 'No tracking', text: 'No ads, no analytics services. Your data stays on your device.' },
        { icon: 'tag', title: 'One-time purchase', text: 'Free to use. Pro unlocks more, once, without a subscription.' },
      ],
      aboutLabel: 'About', aboutTitle: 'A small app studio from Landshut.',
      aboutText: [
        'AZ Apps Labs is the app studio of Aniruddh Zaveri in Landshut, Germany.',
        'Each app starts with a problem from everyday life: watching TV comfortably, getting through the semester, keeping track of deadlines. The goal is always the same: an app that is calm, clear and respects your privacy.',
      ],
      contactTitle: 'Questions or feedback?', contactText: 'Write an email. Every message is read.',
    },
  },
  de: {
    skip: 'Zum Inhalt springen', navLabel: 'Hauptmenü', navApps: 'Apps', navAbout: 'Über uns', switchLabel: 'English version',
    contact: 'Kontakt', privacy: 'Datenschutz', imprint: 'Impressum',
    getOn: 'Laden im', soonOn: 'Bald bei',
    statusLive: 'Verfügbar', statusSoon: 'Bald verfügbar',
    screens: 'Screenshots', screensTitle: 'Ein Blick in die App', enlarge: 'Screenshot vergrößern', close: 'Schließen',
    features: 'Funktionen', featuresTitle: n => `Was ${n} kann`,
    good: 'Gut zu wissen', pricing: 'Preise', compareTitle: 'Kostenlos vs. Pro', free: 'Kostenlos',
    yes: 'enthalten', no: 'nicht enthalten',
    faqTitle: 'Fragen und Antworten', appPrivacy: n => `Datenschutzerklärung von ${n}`, appTerms: n => `Lizenzbedingungen von ${n} (Windows)`, support: 'Support',
    moreApps: 'Weitere Apps', moreTitle: 'Auch von AZ Apps Labs',
    home: {
      metaTitle: 'AZ Apps Labs · Ruhige Apps für den Alltag',
      metaDescription: 'AZ Apps Labs entwickelt ruhige Apps für Android und Windows: Sofaro, Comet, DeadlineGuard und Stundenwerk. Kein Konto, kein Tracking, kein Abo.',
      storyLabel: 'Einleitung',
      steps: [
        { label: 'AZ Apps Labs · Landshut', title: 'Ruhige Apps für <span class="grad">den Alltag.</span>',
          text: 'Kleine, durchdachte Apps für Android und Windows, die ihre Aufgabe gut machen und dir nicht im Weg stehen.' },
        { label: '01 · Datenschutz', title: 'Deine Daten bleiben <span class="grad">auf deinem Gerät.</span>',
          text: 'Kein Konto, keine Werbung, kein Tracking. Was du in unseren Apps anlegst, bleibt bei dir.' },
        { label: '02 · Faire Preise', title: 'Keine <span class="grad">Abos.</span>',
          text: 'Jede App ist kostenlos nutzbar. Wer mehr will, bekommt Pro als Einmalkauf.' },
      ],
      cta: 'Zu den Apps', scroll: 'Scrollen', hudLeft: 'Sofaro · Comet · DeadlineGuard · Stundenwerk',
      appsLabel: 'Die Apps', appsTitle: 'Vier Apps, eine Idee: ruhige Software.', appsText: 'Wähle eine App, um Funktionen, Screenshots und Preise zu sehen.',
      principlesLabel: 'Prinzipien', principlesTitle: 'Was alle unsere Apps gemeinsam haben',
      principles: [
        { icon: 'noacc', title: 'Kein Konto', text: 'App öffnen und loslegen. Es gibt nichts, wofür du dich registrieren musst.' },
        { icon: 'eyeoff', title: 'Kein Tracking', text: 'Keine Werbung, keine Analyse-Dienste. Deine Daten bleiben auf deinem Gerät.' },
        { icon: 'tag', title: 'Einmalkauf', text: 'Kostenlos nutzbar. Pro schaltet mehr frei, einmalig und ohne Abo.' },
      ],
      aboutLabel: 'Über uns', aboutTitle: 'Ein kleines App-Studio aus Landshut.',
      aboutText: [
        'AZ Apps Labs ist das App-Studio von Aniruddh Zaveri in Landshut.',
        'Jede App beginnt mit einem Problem aus dem Alltag: bequem fernsehen, das Semester organisieren, Fristen im Blick behalten. Das Ziel ist immer dasselbe: eine App, die ruhig und klar ist und deine Privatsphäre respektiert.',
      ],
      contactTitle: 'Fragen oder Feedback?', contactText: 'Schreib eine E-Mail. Jede Nachricht wird gelesen.',
    },
  },
};

const addr = site.address.join('<br>');
const appLinks = `<ul>
          <li>Sofaro: <a href="https://azappslabs.com/apps/sofaro/privacy/">azappslabs.com/apps/sofaro/privacy/</a></li>
          <li>Comet: <a href="https://azappslabs.com/apps/comet/privacy/">azappslabs.com/apps/comet/privacy/</a></li>
          <li>DeadlineGuard: <a href="https://azappslabs.com/apps/deadlineguard/privacy/">azappslabs.com/apps/deadlineguard/privacy/</a></li>
          <li>Stundenwerk: <a href="https://azappslabs.com/apps/stundenwerk/privacy/">azappslabs.com/apps/stundenwerk/privacy/</a></li>
        </ul>`;

export const legal = {
  imprint: {
    de: {
      title: 'Impressum',
      html: `
        <p class="mono" lang="en">Legal notice according to German law</p>
        <h2>Angaben gemäß § 5 DDG</h2>
        <div class="box"><address>
          ${site.owner}<br>
          AZ Apps Labs<br>
          ${addr}
        </address></div>
        <h2>Kontakt</h2>
        <p>Telefon: <a href="tel:${site.phone.replace(/\s/g, '')}">${site.phone}</a><br>
        E-Mail: <a href="mailto:${site.email}">${site.email}</a></p>
        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p>${site.owner}, Anschrift wie oben</p>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
        <h2>Haftung für Links</h2>
        <p>Diese Website enthält Links zu externen Websites (z. B. App-Stores). Auf deren Inhalte haben wir keinen Einfluss; für sie ist der jeweilige Anbieter verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entfernen wir entsprechende Links umgehend.</p>`,
    },
  },
  privacy: {
    de: {
      title: 'Datenschutzerklärung',
      html: `
        <p>Diese Datenschutzerklärung gilt für die Website von AZ Apps Labs. Für die einzelnen Apps gelten eigene Datenschutzerklärungen (siehe unten).</p>
        <h2>1. Verantwortlicher</h2>
        <div class="box"><address>${site.owner}<br>AZ Apps Labs<br>${addr}<br>
        E-Mail: <a href="mailto:${site.email}">${site.email}</a> · Telefon: ${site.phone}</address></div>
        <h2>2. Überblick</h2>
        <p>Diese Website ist eine reine Informationsseite. Wir setzen keine Cookies, verwenden keine Analyse- oder Tracking-Dienste und binden keine Inhalte von Drittanbietern ein. Schriftarten und alle Programmbibliotheken werden direkt von dieser Website geladen.</p>
        <h2>3. Hosting (GitHub Pages)</h2>
        <p>Die Website wird bei GitHub Pages gehostet, einem Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf der Website verarbeitet GitHub technisch notwendige Daten, insbesondere die IP-Adresse, Datum und Uhrzeit des Zugriffs, die aufgerufene Adresse sowie Browser- und Betriebssysteminformationen, um die Website auszuliefern und die Sicherheit des Dienstes zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der sicheren und zuverlässigen Bereitstellung der Website. Dabei können Daten in die USA übermittelt werden. Die Übermittlung erfolgt auf Grundlage der von GitHub vorgesehenen Garantien (EU-US Data Privacy Framework bzw. EU-Standardvertragsklauseln). Weitere Informationen: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">GitHub General Privacy Statement</a>.</p>
        <h2>4. Speicherung der Spracheinstellung</h2>
        <p>Wenn du die Sprache der Website wechselst, wird deine Auswahl im lokalen Speicher deines Browsers (localStorage) abgelegt, damit die Website beim nächsten Besuch in dieser Sprache erscheint. Diese Information verlässt dein Gerät nicht und wird nicht an uns übertragen. Die Speicherung ist für die von dir gewünschte Funktion erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst sie jederzeit über die Einstellungen deines Browsers löschen.</p>
        <h2>5. Kontakt per E-Mail</h2>
        <p>Wenn du uns per E-Mail kontaktierst, verarbeiten wir deine E-Mail-Adresse und den Inhalt deiner Nachricht, um deine Anfrage zu beantworten (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Für E-Mails nutzen wir Gmail der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Wir löschen deine Daten, sobald sie für die Bearbeitung nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.</p>
        <h2>6. Links zu App-Stores</h2>
        <p>Die Website verlinkt auf Google Play und den Microsoft Store. Erst wenn du einen solchen Link anklickst, wirst du zum jeweiligen Anbieter weitergeleitet; dort gilt dessen Datenschutzerklärung.</p>
        <h2>7. Datenschutzerklärungen der Apps</h2>
        ${appLinks}
        <h2>8. Deine Rechte</h2>
        <p>Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21). Wende dich dazu an die oben genannte Adresse.</p>
        <p>Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach.</p>
        <p class="small-print">Stand: Dezember ${site.year}</p>`,
    },
    en: {
      title: 'Privacy policy',
      html: `
        <p>This privacy policy applies to the AZ Apps Labs website. Each app has its own privacy policy (see below). The <a href="../de/datenschutz/">German version</a> is legally binding.</p>
        <h2>1. Controller</h2>
        <div class="box"><address>${site.owner}<br>AZ Apps Labs<br>${addr.replace('Deutschland', 'Germany')}<br>
        Email: <a href="mailto:${site.email}">${site.email}</a> · Phone: ${site.phone}</address></div>
        <h2>2. Overview</h2>
        <p>This website is purely informational. We do not set cookies, do not use analytics or tracking services and do not embed third-party content. Fonts and all code libraries are loaded directly from this website.</p>
        <h2>3. Hosting (GitHub Pages)</h2>
        <p>The website is hosted on GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. When you visit the website, GitHub processes technically necessary data, in particular your IP address, date and time of access, the requested address and browser and operating system information, in order to deliver the website and keep the service secure. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest is the secure and reliable provision of the website. Data may be transferred to the USA on the basis of the safeguards provided by GitHub (EU-US Data Privacy Framework or EU Standard Contractual Clauses). More information: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">GitHub General Privacy Statement</a>.</p>
        <h2>4. Language setting</h2>
        <p>If you switch the language of the website, your choice is stored in your browser's local storage (localStorage) so that the website appears in that language next time. This information does not leave your device and is not sent to us. Storing it is required for the function you requested (Section 25(2) no. 2 TDDDG). You can delete it at any time in your browser settings.</p>
        <h2>5. Contact by email</h2>
        <p>If you contact us by email, we process your email address and the content of your message to answer your request (Art. 6(1)(b) or (f) GDPR). We use Gmail by Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland, for email. We delete your data once it is no longer needed and no statutory retention obligations apply.</p>
        <h2>6. Links to app stores</h2>
        <p>The website links to Google Play and the Microsoft Store. Only when you click such a link are you taken to the respective provider, whose privacy policy then applies.</p>
        <h2>7. Privacy policies of the apps</h2>
        ${appLinks}
        <h2>8. Your rights</h2>
        <p>You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and to object to processing based on Art. 6(1)(f) GDPR (Art. 21). Please contact us at the address above.</p>
        <p>You can also lodge a complaint with a data protection supervisory authority, for example the Bavarian State Office for Data Protection Supervision (BayLDA), Promenade 18, 91522 Ansbach, Germany.</p>
        <p class="small-print">Last updated: December ${site.year}</p>`,
    },
  },
};
