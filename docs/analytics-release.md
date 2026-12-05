# GA4 – Freigabecheckliste (Entwurf)
Nicht nach main mergen oder produktiv veröffentlichen, bevor die folgenden Punkte geprüft und ausdrücklich freigegeben sind. Zusätzliche Sperre: LIVE_ENABLED = false in assets/analytics.js. Vorschauen zeigen das Banner, schicken aber keine Google-Anfragen.

## Umfang und Technik
- GA4 Mess-ID G-YSN7CSTJKN. Direkte gtag.js-Integration mit Ziel-ID statt des ungeprüften GTM-Containers. Die config-Methode ist laut Google für bestehende Integrationen weiterhin unterstützt; vor Freigabe Tag-Ziel und Funktionsfähigkeit prüfen. Keinen weiteren Google-Tag parallel installieren.
- Gemeinsame Seiten, Objektservice und Verkehrsleitung inklusive rumänischer/russischer Sprachversionen. M&V und Bewerbungsseiten ausgeschlossen, auch deren Kontaktlinks auf /kontakt/. Erst nach separat geklärter Verantwortlichkeit erweitern.
- Basismodus: kein Laden vor Zustimmung, bei Ablehnung oder in der Vorschau. Seiten mit URL-Query-Parametern oder Fragmenten werden zunächst nicht gemessen; deshalb werden z. B. manche Kampagnenbesuche fehlen. Keine Werbetracking-Funktionen; nur feste Kategorien in eigenen Events, keine Formularwerte, Telefonnummern, E-Mail-Adressen oder vollständigen Linkziele.
- Cookies _ga und _ga_YSN7CSTJKN max. 180 Tage ohne Verlängerung; lokale Einwilligungsentscheidung 180 Tage gültig. Ablehnung und Zustimmung gleichwertig, Einstellungen im Footer und Datenschutz. Lokaler Widerruf deaktiviert den Tag, entfernt bekannte GA-Cookies und lädt die Seite neu.
- page_view mit content_group/business_area; contact_click mit phone/email/whatsapp (nur Klick, nicht bestätigte Kontaktaufnahme; WhatsApp erst falls Links vorhanden). generate_lead nur bei bestätigter HTTP-Erfolgsantwort für Rückruf Verkehrsleitung und leerem Honeypot. Objektservice hat kein Rückrufformular.

## Vor Freigabe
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

Status: Entwurf. Keine Live-Messung, kein bestätigter Browser-/Netlify-Test und keine Änderung der Analytics-Kontoeinstellungen.
