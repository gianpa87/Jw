# Studio Personale – Prototyp

## Schnellstart

1. ZIP-Datei entpacken.
2. `index.html` doppelt anklicken.
3. Eine neue Vorbereitung anlegen.
4. Publikationstext für die persönliche Vorbereitung einfügen.
5. Textstelle im Eingabefeld markieren und eine Farbe wählen.
6. Notizen, Kommentare, Tags und Checkboxes ergänzen.
7. Unter „JW Library“ die vorbereiteten Inhalte kopieren.

Die Daten bleiben im lokalen Browser-Speicher. Unter „Daten & Backup“ regelmäßig eine Studio-Personale-Sicherung exportieren.

## Als App installieren

Für die Installation als Progressive Web App muss der Ordner über HTTPS oder einen lokalen Webserver geöffnet werden. Auf einem Mac oder PC mit Python:

```bash
cd studio-personale-app
python3 -m http.server 8080
```

Danach im Browser `http://localhost:8080` öffnen und die Browser-Funktion „App installieren“ beziehungsweise „Zum Home-Bildschirm“ verwenden.

## Umfang dieser Version

- Dashboard und mehrere Studienbereiche
- allgemeines Farbsystem und getrenntes Mutig-Buch-Farbsystem
- exakte Textauswahl und Markierungsvorschau
- deutsche und italienische JW-Library-Notizfelder
- vorhandenes Tag-Inventar mit maximal drei Tags
- Checkboxes, Kommentare und Wiederholungstrainer
- JSON-Export und -Import der eigenen App-Daten
- lokale Speicherung ohne Server

Der automatische JW-Library-Backup-Merger ist nicht aktiviert. Die App verändert keine JWPUB-Dateien und keine JW-Library-Sicherungen.
