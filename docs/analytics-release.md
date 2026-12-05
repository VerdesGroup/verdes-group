# GA4 – Freigabe und Prüfprotokoll
Der Websitebetreiber hat am 05.12.2026 die Veröffentlichung und Aktivierung ausdrücklich freigegeben. LIVE_ENABLED = true in assets/analytics.js. Vorschauen zeigen weiterhin das Banner, schicken aber keine Google-Analytics-Anfragen. Bei Auffälligkeiten die Sperre wieder setzen.

## Umfang und Technik
- GA4 Mess-ID G-YSN7CSTJKN. Direkte gtag.js-Integration mit Ziel-ID statt des ungeprüften GTM-Containers. Die config-Methode ist laut Google für bestehende Integrationen weiterhin unterstützt; vor Freigabe Tag-Ziel und Funktionsfähigkeit prüfen. Keinen weiteren Google-Tag parallel installieren.
- Gemeinsame Seiten, Objektservice und Verkehrsleitung inklusive rumänischer/russischer Sprachversionen. M&V und Bewerbungsseiten ausgeschlossen, auch deren Kontaktlinks auf /kontakt/. Erst nach separat geklärter Verantwortlichkeit erweitern.
- Basismodus: kein Laden vor Zustimmung, bei Ablehnung oder in der Vorschau. Seiten mit URL-Query-Parametern oder Fragmenten werden zunächst nicht gemessen; deshalb werden z. B. manche Kampagnenbesuche fehlen. Keine Werbetracking-Funktionen; nur feste Kategorien in eigenen Events, keine Formularwerte, Telefonnummern, E-Mail-Adressen oder vollständigen Linkziele.
- Cookies _ga und _ga_YSN7CSTJKN max. 180 Tage ohne Verlängerung; lokale Einwilligungsentscheidung 180 Tage gültig. Ablehnung und Zustimmung gleichwertig, Einstellungen im Footer und Datenschutz. Lokaler Widerruf deaktiviert den Tag, entfernt bekannte GA-Cookies und lädt die Seite neu.
- page_view mit content_group/business_area; contact_click mit phone/email/whatsapp (nur Klick, nicht bestätigte Kontaktaufnahme; WhatsApp erst falls Links vorhanden). generate_lead nur bei bestätigter HTTP-Erfolgsantwort für Rückruf Verkehrsleitung und leerem Honeypot. Objektservice hat kein Rückrufformular.

## Anforderungen und verbleibende Prüfungen
- Verantwortlichkeit und Property-Zugriff des Websitebetreibers sowie erforderliche Vereinbarungen mit Ana Verdes bzw. eigenständigen Unternehmen bestätigen. Keine personenbezogenen Reports gemeinsam nutzen ohne geklärte Rechtsgrundlage.
- GA4-Auftragsverarbeitungsbedingungen und Drittlandgarantien prüfen, Datenschutzentwurf rechtlich prüfen. Google Workspace ersetzt nicht die Prüfung von Analytics.
- Google-Signale, personalisierte Werbung, Nutzerbereitgestellte Daten und optionale Datenfreigaben deaktivieren; keine Ads-Zielgruppen oder weitere Tag-Ziele. Granulare Standort-/Gerätedaten reduzieren.
- Datenstream: Optimierte Analysen vollständig abschalten (Formulare, externe Links, Suche etc.). E-Mail-Datenunkenntlichmachung aktiviert lassen. Keine PII in URL, Titel oder Ereignissen; automatische GA4-Ereignisse und Netzwerkpayload überprüfen.
- Aufbewahrung Nutzer-/Ereignisdaten zwei Monate, Zurücksetzen bei neuer Aktivität deaktivieren. Datenschutzerklärung setzt diese Einstellung voraus.
- Benutzerdefinierte ereignisbezogene Dimensionen business_area, contact_method, lead_type; generate_lead als Schlüsselereignis markieren.
- Netlify Deploy Preview am Desktop/Mobilgerät testen: Layout, Navigation, Rückruf, Banner DE/RO/RU, gleichwertige Auswahl und Widerruf.
- Netzwerkprüfung in frischem Browserprofil: keine Google-Requests vor Zustimmung, bei Ablehnung, auf M&V/Bewerbungsseiten und im Preview. Keine GA-Cookies ohne Zustimmung. Ein Mock-Test ist keine vollständige Browserprüfung.
- Aktivierung nach Freigabe kontrolliert testen: ein page_view pro Seitenladung, keine Rohdaten in Events, Fehler/Honeypot erzeugen keinen Lead, Widerruf entfernt Cookies, zweites Tab und Rückwärtsnavigation prüfen. Tag Assistant/GA4 Echtzeit verwenden.
- LIVE_ENABLED erst nach Freigabe auf true, nach main mergen, Netlify-Deployment verifizieren. Bei Problemen Sperre wieder setzen oder Integrationscommit zurücknehmen.

## Quellen
- https://developers.google.com/tag-platform/security/concepts/consent-mode
- https://developers.google.com/analytics/devguides/collection/ga4/reference/config
- https://developers.google.com/tag-platform/security/guides/privacy
- https://support.google.com/analytics/answer/9216061?hl=de
- https://support.google.com/analytics/answer/7667196?hl=de
- https://support.google.com/analytics/answer/12017362?hl=de
- https://www.gesetze-im-internet.de/ttdsg/__25.html
- https://business.safety.google/adsprocessorterms/

## Bestätigter Stand vor Veröffentlichung (05.12.2026)
- Google Analytics eingerichtet; Datenverarbeitungsbedingungen laut Kontoanzeige akzeptiert. Websitebetreiber und primärer Kontakt hinterlegt.
- Optimierte Analysen und Werbepersonalisierung deaktiviert (0 von 307 Regionen); Google-Signale und nutzerbereitgestellte Daten nicht aktiviert; optionale Kontodatenfreigaben deaktiviert. E-Mail-Datenunkenntlichmachung aktiv. Zwei Monate Datenaufbewahrung, deaktivierte detaillierte Standort-/Gerätedatenerfassung und geklärte Zuständigkeit durch Betreiber bestätigt.
- Drei benutzerdefinierte Dimensionen und Schlüsselereignis generate_lead eingerichtet; ohne Standardwert, einmal pro Ereignis.
- 25 simulierte JavaScript-Tests bestanden. Netlify-Vorschau bereit; Banner am Desktop sichtbar, mobile Darstellung sowie Speicherung und Wiederöffnung nach Betreiberangabe in Ordnung. Screenshot des Netzwerkfilters google: 0 von 17 Anforderungen. Das belegt nur den beobachteten Vorschauzeitraum, nicht das Verhalten bei aktiver Live-Messung.
- Ausdrückliche Freigabe erteilt. Noch offen: echte Produktions-Netzwerkprüfung vor Zustimmung, nach Zustimmung, nach Ablehnung/Widerruf; Überprüfung von GA4-Ereignissen und Cookie-Laufzeiten; Bestätigung der tatsächlichen Netlify-Veröffentlichung. Keine unabhängige rechtliche Prüfung oder Garantie der Datenschutzkonformität. Die Bestätigung für Nutzerdatenerhebung im GA4-Menü erst abgeben, wenn deren Aussage zutrifft.
