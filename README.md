# TRAINER-LAB V0.72.12 – konsolidierter Teststand

37 Übungen, vier aktive Schwerpunkte. Basis V0.72.5c; Regression V0.72.7: 64 identische Pläne. Nur Versionskennzeichnung, Cache-Name und Dokumentation geändert.

## Installation und Abnahme
Nur in einer Umgebung mit geklärten Nutzungsrechten bereitstellen. Alle neun Dateien gemeinsam in das Repository-Hauptverzeichnis übernehmen, einschließlich .nojekyll, recipes.js und topics.js. GitHub Pages über HTTPS öffnen. Vor Update gespeicherte Trainings sichern und Backup exportieren. Kein Update während laufendem Training. Browserdaten nicht löschen.

1. Einstellungen öffnen: Version V0.72.12 kontrollieren.
2. Bibliothek öffnen: 37 Übungen und vier aktive Schwerpunkte kontrollieren.
3. D-Jugend, Passspiel, 12 Spieler, 90 Minuten, halbes Großfeld: Plan erstellen und speichern.
4. Einen älteren gespeicherten Plan öffnen und mit dem Original vergleichen.
5. Nach vollständigem Online-Laden App schließen, Flugmodus aktivieren, erneut öffnen und Plan erstellen.
6. Flugmodus beenden, Updateprüfung und Sprachansage testen. Live-Training starten, pausieren und fortsetzen.
7. Fehler mit Gerät, Version, Schritten und Screenshot dokumentieren.

## Grenzen
Reale externe Dateiladung, Offline-Nutzung, Update und iPhone-Abnahme offen. Vier Kompaktübungen behalten timing=null. Neun vorbereitete Schwerpunkte bleiben deaktiviert. Rechte an Übungen, Medien und Logo nicht abschließend geklärt. Keine öffentliche Freigabe. Produktionswerkzeuge bleiben außerhalb des App-Pakets.

V0.72.9: Mobile Navigation, Checkbox, Eingabefelder und Abstände korrigiert.

V0.72.10: Versionsabfrage wartender Service Worker; identische Version nicht als Update melden. Altversionen ohne Versionsantwort bleiben installierbar.

V0.72.11: Kompakte Trainingsplanung; Materialhinweise innerhalb Platz & Material; individuelle Maße direkt erreichbar.

V0.72.12: Kompakte Planübersicht, Materialzahlen und Phasenlayout.

V0.72.13: Übungskarten: Coaching direkt nach Ablauf, Aufbau/Material aufklappbar, Medienbeschriftungen und Bedienabstände vereinheitlicht.

V0.72.14: Bibliothek – kompakte Themenfilter, Suche, Trefferzahl und Filter zurücksetzen.

V0.72.15: Gespeicherte Pläne und absolvierte Einheiten als kompakte Karten; Anzahl, Mannschaftsbezug und Leerzustände. Service-Worker-Versionsantwort synchronisiert.

V0.72.16a: Startaktion im Lesefluss, Bibliothekszählung und Versionshistorie präzisiert. Grafikfarben unverändert.

V0.72.16b: Sprachcoach beim Ansichtswechsel und beim Start der Einzelanimation stoppen.

V0.72.16e: Einheitliche Farblegende, orange Hütchen (#f59e0b). Mannschaftszuordnung und Bewegungsdaten unverändert.

V0.72.16f: Hauptgrafik je regulärer Trainingsphase; Feldaufteilung und weitere Gruppengrößen aufklappbar. Stationsübersichten bleiben erhalten.

V0.72.17: Konsolidierter Smartphone-Teststand; Versionsnummern synchronisiert, doppelte Medienbereinigung entfernt. Geräteabhängige Abnahme offen.

V0.72.18: Automatische Aktivierung bekannter Updates nur ohne Live-Training, Plan oder bearbeitete Eingaben; manuelle Installation bleibt verfügbar.

V0.72.19: getrennte Ansichten Planen und Vorbereiten, direkter Live-Start und Rücknavigation.

V0.72.20: Grafische Schwerpunktauswahl, nummerierte Planungsabschnitte; Generator unverändert.

V0.72.21: Nummerierte Phasenübersicht mit Dauer, Materialkennzahlen und Startaktion nach der Übersicht.

V0.72.22: Nummerierte Ablaufkarten, kompakte Materialzeile, Coaching-Hervorhebung und verständlichere Medienaktionen. Vollständige Regeln bleiben verfügbar.

### V0.72.23
Live-Ansicht: kontrastreicher Timer, kompakte Bedienung, Coachingfokus und aufklappbare Zeitaufteilung.

V0.72.24: Grafische Bibliothekskarten, kompakte Suche und Trefferzahl; interne Variantenanalyse ausgeblendet.

V0.72.25: Smart Coach sichtbar, Schwerpunktbalken bei vorhandenen Einheiten, Entwicklungsdetails optional, Empfehlung führt zur Planung.

## V0.72.26
Einstellungen in vier Gruppen gegliedert; bestehende Funktionen und Speicherstruktur unverändert.

V0.72.27b: Phasenraster korrigiert, Trainingsstart oben und unten, sekundäre Aktionen zurückgenommen.

V0.72.27d.1: Vier kompakte Medienprofile in recipes.js zentralisiert; Joker-Varianten erhalten.

V0.72.27f: Bei unlesbarer Abschlusshistorie veraltete Anzeige leeren; Speicherdaten unverändert.

V0.72.27g.1: Update-Neuladen bei zwischenzeitlicher Interaktion zurückstellen; kein automatischer Wiederholungsversuch desselben Workers.

V0.72.27h.1: Übungsdetails zusammengefasst, doppelte Bibliotheksgrafik entfernt, Mindesthöhe für Buttons und Summary 44px.

V0.72.27j.1: Einheitliche Mindesthöhe 44px für Buttons und Summary, auch in verschachtelten Bereichen.

V0.72.27j.2: Bibliotheksdetails und fachliche Prüfung erst beim Öffnen erzeugen; Inhalte und Filter bleiben erhalten.

V0.72.27j.3: Live-Timer kompakter, Zeitaufteilung in Optionen, Coaching bei der Übung, nächste Phase als sticky Bedienleiste.

## V0.73.09a - private development build
75 draft records in recipeDatabase.drafts; existing exercises unchanged. Media paths are references only. Do not deploy publicly: review and rights unresolved.

V0.73.09b: 375 lokale Entwurfsmedien, Offline-Precache und Sprachadapter. Keine Generatorfreigabe. Nicht öffentlich bereitstellen.

V0.73.09c: interne Entwurfsauswahl nach Haupt-/Nebenschwerpunkt, Alter, Phase, Gruppengröße inklusive TW/Zuspieler und Feldmaßen. Material nur nach expliziter Bestätigung je Übung. Keine automatische Gruppenteilung oder Freigabe; bestehender Generator unverändert.

V0.73.09d: Torschuss-Vorschau mit gruppenbezogener Kandidatenauswahl; keine Freigabe, keine vollständige Planung.

V0.73.09e: Bibliothek mit gesperrten Medienentwürfen; nicht veröffentlichen.

V0.73.09f: conservative draft organisation preview; one coach per group, 3 m planning margins, no confirmed keepers in UI, no release or material quantity validation.

V0.73.09g: Vorläufige Materialrichtwerte und Rollenaufteilung; unbekannte Bestände bleiben offen. Keine Freigabe.

V0.73.09h: Vorschau für zwei unterschiedliche Stationen, feste Gruppen, gemeinsame Materialprüfung. Keine Freigabe.

V0.73.09i.2: Vierphasige interne Trainingsvorschau; Lücken sichtbar, keine Freigabe. Materialmaximum über zeitlich getrennte Phasen.

V0.73.09i.2: Phasenbezogene Vorschau, Abschlussspiel statt nicht belegter Abschlussphase, begrenzte Rückwärtssuche. Keine Freigabe.

V0.73.09i.2: internal preview permits up to two adjacent identical low-risk groups per coach; no release.

V0.73.09i.4: gemeinsame interne Vorschau; Altbestand via Adapter, Pilotübungen nur explizit, keine Freigabe.

V0.73.09i.4: Phasendiagnose und konservative Mehrfachbetreuung auch für bestehende Passspiel-Datensätze. Keine Freigabe.

V0.73.09i.5: Vorschau mit zwei Trainerblöcken und bis zu vier Feldern; feste Gruppen, keine Freigabe.

V0.73.09i.6: Editable internal preview; manual changes session-only and unverified.

V0.73.09i.7: Einzelstationen in der internen Vorschau ersetzen und zurücksetzen. Manuelle Änderungen sind nicht organisationsgeprüft und nicht persistent.

V0.73.09i.8: Manuelle Stationsaufteilung, Spielerzahlen, Entfernen und Zurücksetzen; nur Vorschau, keine automatische Freigabe.

V0.73.09j: interne Vorschau mit wählbaren Übungsrunden und Wechselzeit; keine Live-Timer-Anbindung.

V0.73.09j.1: Interner Stationstimer mit Pause, Reset und Wechselansagen. Keine Freigabe.

V0.73.09k: separate private Torschuss preparation screen; regular generator unchanged. Drafts remain blocked.

V0.73.09k.1: Ein lokaler Testplan speicherbar, getrennt von regulären Plänen. Kein Backup-Export; erneutes Speichern ersetzt den Testplan.

V0.73.09k.2: Durchgaengiger Testtraining-Timer; keine Freigabe.

V0.73.10a.1: Timer-Steuervariable vor Navigation initialisiert.

V0.73.10a.3: Altersnormalisierung, phasenbezogene Spielform-Auswahl, explizite Torhüterzahl. Testplanung, keine Freigabe.

V0.73.10c.1: Kompakte, standardmäßig geschlossene Trainingsphasen in der Torschuss-Testplanung.

V0.73.10c.2: station timer presentation aligned with regular live view; timing logic unchanged.

V0.73.10c.3: subgroup suggestions for empty phases; manual allocation required.

V0.73.10: private smartphone test build; timer preview uses positive-duration steps only; single-step timer explicitly labelled. Rights and device testing pending.

V0.73.12i.2: 75 Coaching- und Organisationshinweise aktualisiert, 14 Kurzabläufe angepasst. Medien und Rechte offen; interner Entwurf.

V0.73.12i.2: six static SVG corrections; animation alignment pending.

V0.73.12i.3: 20 animation frames synchronized with selected static graphic corrections. Internal draft.

V0.73.12i.4: 17 Sprachcoach-Texte angepasst; TA-014 Schrittregel im Kurzablauf vereinheitlicht. Interner Entwurf, keine öffentliche Freigabe.

V0.73.12j.2: TA-018 jump diagram and frames; TA-018/030 focus tags; related variants metadata (not selection logic). Internal draft.

V0.73.12j.3: Rollballspiel TA-044: Handrollen und Stillstand mit Ball in Sprachcoach und Medienbeschriftung präzisiert. Entwurfsstatus unverändert.

V0.73.13: Kontrollierter interner Smartphone-Test. App- und Worker-Version synchronisiert. Keine oeffentliche Freigabe.

## V0.74.00 – Beta-Kandidat
Versionsanzeigen synchronisiert. 75 neue Übungen bleiben Entwürfe; keine Rechtefreigabe. Öffentliche Bereitstellung erst nach eigener Rechteentscheidung. Historische Hinweise gelten für die jeweiligen Entwicklungsstände.

V0.74.01: Bibliotheksvorschau ohne Legende, Live-Aktionen und Versionshistorie korrigiert.

V0.74.02: Fixed bottom navigation, four equal tabs, safe-area spacing.

V0.74.03: Consolidated bottom navigation CSS; no training logic changes.

V0.74.04: Bereinigung redundanter Basis-CSS-Regeln und alter Sticky-Plan-Regeln.

V0.74.06: Torschuss in Schwerpunktauswahl, gemeinsamer Startbutton; Entwurfsstatus unverändert.

V0.74.08: Exercise layout CSS consolidation, explicit field counts, organisation collapsed.

V0.74.10: Abschlusskarte für reguläres Live-Training, geplante Dauer, Spieler, Phasen und freiwillige Bewertung.

V0.74.11: Bibliotheks-CSS konsolidiert, alte ungenutzte Darstellung entfernt, Organisation in Details.

V0.74.12: Compact history; hide empty development and zero-count chart entries.

V0.74.13: Einstellungen, Versionshistorie und App-Bestätigungsdialoge.

V0.74.14: identical top-level CSS declarations removed; responsive rules retained.

V0.74.20: Konsolidierter Smartphone-Teststand auf Basis V0.74.19. Nur Versionsverwaltung und Dokumentation angepasst. Entwurfsstatus und Rechteprüfung unverändert.
