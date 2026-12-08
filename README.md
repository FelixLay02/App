Version 1.1.8

Änderungen: Neue Anleitung (aus „Dein_Guide_für_水滴石穿_1.docx“) mit Inhaltsverzeichnis in zwei Spalten, Registerkarte China steht jetzt vor Statistik, Copyright-Hinweis am Seitenende. Davor: Neuer ?-Knopf oben rechts (links neben dem Hell-Dunkel-Schalter) in jeder Registerkarte. Er öffnet die Anleitung im Stil der Website, mit Inhaltsverzeichnis, Bildern und ✕ zum Schließen, und springt automatisch zum Abschnitt der aktuellen Registerkarte. Davor: Strichfolge-Grafik ohne Titel und Bildunterschrift, das Zeichen liegt vollständig im Rahmen; hinter dem Zeichen steht nur das Pinyin der einzelnen Silbe. Davor: Die Strichfolge-Grafik (rechts) wurde bei allen Zeichen durch die freigegebene Vorlage ersetzt (Titel, grüner Rahmen, Hilfslinien, nummerierte Pfeile, Bildunterschrift). Beide Grafiken sind gleich groß. Beim Radikal steht nur noch eine Klammer, z. B. „(außen umschließend)“. Bisherige Änderungen: Die Strichreihenfolge zeigt die freigegebene Querformat-Ansicht mit grünem Rahmen und Hilfslinien. Das Schriftzeichen bleibt in hellem Mint; ausschließlich Zahlen und Richtungspfeile verwenden #86b879. Die SVG-Darstellung bleibt beim Vergrößern scharf. Pfeile und Zahlen werden anhand der tatsächlichen Strich-Mittellinien und ihrer Schreibrichtung gesetzt.

# 水滴石穿 · Step by step · 一步一步来

Allgemeine Chinesisch-Lernplattform (Vokabeltrainer mit Karteikarten und Spaced Repetition). Die App startet ohne fest eingebundene Vokabeln und ohne Bücher. Alle Inhalte legst du selbst an.

Diese Version arbeitet ohne Benutzerkonten und ohne Cloud-Synchronisierung. Lernfortschritt, Vokabeln und Einstellungen werden lokal im Browser gespeichert. Bitte exportiere regelmäßig ein Backup.

## Start

Im App-Ordner im Terminal `python3 -m http.server 8000` ausführen und `http://localhost:8000/` öffnen.

## Vokabeln und Bücher anlegen

- **Hinzufügen → Eigene Vokabel:** einzelne Vokabeln eintragen (standardmäßig im Buch „Zusatz“).
- **Hinzufügen → Eigenes Buch und Lektionen:** eigene Bücher und Lektionen anlegen.
- **Hinzufügen → Excel / CSV importieren:** Excel-Vorlage (`source/Vokabeln_Blanko.xlsx`) oder CSV UTF-8 mit den Spalten `Chinesisch`, `Pinyin`, `Deutsch / Bedeutung`, `Lektion`, `Buch` importieren. Bücher und Lektionen werden dabei automatisch angelegt.

## Funktionen

Karteikarten (Deck „Alle Vokabeln“ und ein Deck je Buch), Vokabelbuch, Strichreihenfolge, ZEW, Lesen (HSK 1–5, je Stufe 2 Texte pro Tag, abgestimmt auf deine aktiven Karteikarten), Statistik mit Streak-Kalender, China (Karte, Feiertage, Dynastien) und Einstellungen.

## Version 1.1.2
- Untertitel: „Step by step · 一步一步来“.
- Neues 加油-Panda-Bild (freigestellt), wenn alle Karteikarten des Tages erledigt sind.
- Feiertage: neuer Einleitungstext („… richten sich nach dem Mondkalender“).
- Lesen: HSK-Felder (HSK 1–5). Nach dem Anklicken erscheinen 2 Tagestexte der Stufe. Je Stufe gibt es 4 Textvorlagen; täglich werden die zwei ausgewählt, die am besten zu den Wörtern der aktiven Karteikarten passen (fällige Wörter zuerst). Zusätzlich werden Wörter aus den Karteikarten in einer Übungszeile eingebunden. Glossar, Wörter anklicken und Fragen zum Text bleiben erhalten.
- Strichreihenfolge: neues Layout (Zeichen, Pinyin, Striche, Radikal mit Position; Animation und Strichfolge-Bild mit Pfeilen nebeneinander; Buttons darunter), hell/dunkel angepasst.

## Version 1.0.0
- Basiert auf dem Funktionsumfang von 难忘中文 v5.9.28, aber ohne Bücher A–D und ohne eingebundene Vokabeln.
- Neuer Name 水滴石穿 mit Untertitel „Step by step · 一步一步来“.
- Eigener Speicherschlüssel im Browser, damit sich die App nicht mit der Version 难忘中文 überschneidet.
