const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./leaflet-CIGW-MKW.css","./store-Cy0h2BkX.js","./preload-helper-Ct5FWWRu.js"])))=>i.map(i=>d[i]);
import"./viewer-cWymEqzc.js";import{_ as Ze}from"./preload-helper-Ct5FWWRu.js";/* empty css            */import{b as i,A as u,w as K,D as bt}from"./lit-element-BS0sz3Y2.js";import{a as $,S as s,n as b,v as w,m as N,o as le,p as rn,b as f,s as we,c as Oe,d as sn,z as F,e as Fe,f as ft,g as q,h as $t,i as kt,j as Se}from"./store-Cy0h2BkX.js";import{l as v,m as wt,k as pn,p as ln}from"./anteil-DkJ-PpH8.js";import"./three.core-Dd2BBCN2.js";const Zn=i`<span class="ungeprueft" title="Adresse eingetragen, nicht gegen den Dienst geprüft">ungeprüft</span>`;function qn(e,n="Dienste am Standort"){return i`<ul class="dienste klein" aria-label=${n}>${e.map(t=>i`<li class=${t.art}>
    ${t.url?i`<a href=${t.url} target="_blank" rel="noopener noreferrer">${t.text}</a>`:t.text}
    ${t.status==="ungeprueft"?Zn:u}</li>`)}</ul>`}function vt(e){if(!e?.length)return u;const n=[...new Set(e.map(t=>t.land).filter(t=>t!=="Deutschland"))];return i`<div class="portale" role="note">
    <p class="klein">Kein Datendienst mit Schichtdaten für ${n.length?n.join(", "):"diesen Ort"} – die Bohrungen im Portal ansehen:</p>
    <ul class="dienste klein" aria-label="Portale der Länder">${e.map(t=>i`<li>
      <a href=${t.url} target="_blank" rel="noopener noreferrer">${t.titel}</a> <span class="leise">(${t.land})</span>
      ${t.status==="ungeprueft"?Zn:u}
      ${t.hinweis?i`<div class="leise">${t.hinweis}</div>`:u}</li>`)}</ul>
  </div>`}const qe={ocr:["OCR für Scans","Liest gescannte PDFs und Text, der nur als Linien gezeichnet ist (SHX). Langsamer; bei Vektor-PDFs nicht nötig."],beispiele:["Beispiele","Fertig ausgewertete Gutachten zum Ausprobieren. Echte Daten: Berlin (georeferenziert) und Talheim (ohne Koordinaten). Dazu Standorte ohne Gutachten, die zeigen, was die Länder liefern: Dortmund (NRW, Bohrungen mit Schichtdaten), Karlsruhe (Baden-Württemberg, Schichten oft ohne Petrographie) und Berlin (nur Kopfdaten: Gelände und Gebäude, kein Schichtenmodell). Die Bohrungen fragt der Schritt Lage auf Klick beim Land ab (Netz nötig)."],karte:["Karte","Eine Karte zum Orientieren: ein Klick setzt den Standort; Rechts- und Hochwert in ETRS89/UTM rechnet die App aus (Zone 32 westlich von 12° Ost, sonst 33) und sagt, was die Dienste der Länder dort liefern. Hintergrund basemap.de (amtlich, © GeoBasis-DE / BKG, CC BY 4.0) oder OpenStreetMap. Die Kacheln laden erst beim Öffnen – der Kartenausschnitt geht an diesen Server. Auf wenige Meter genau (Karte in WGS84): für eine Vorerkundung genug."],pruefstand:["Prüfstand","Wie viele Bohrungen und Schichten Sie geprüft haben. Eine Korrektur zählt als geprüft. Der Stand wird beim Einchecken festgehalten."],alle_pruefen:["Alle bestätigen","Bestätigt alle Schichten aller Bohrungen im Modell auf einmal – nur wenn Sie alles mit dem Gutachten verglichen haben. Der Prüfbericht unterscheidet einzeln geprüfte und gesammelt bestätigte Schichten; Schichten ohne Bodenart bleiben offen. Zurücknehmen ist jederzeit möglich."],warnung:["Warnung","Eine Schicht, deren Bodenart nicht erkannt wurde (unklassifiziert). Bodenart wählen, den Vorschlag nach Norm übernehmen oder die Schicht als geprüft markieren."],bodenart:["Bodenart","Klasse für das Modell; Farbe nach DIN 4023 (Kies gelb, Sand orange, Schluff oliv, Ton violett …). Gleiche Bodenarten werden zu Einheiten verbunden."],norm:["Deutung nach Norm","Die Beschreibung aus dem PDF gelesen nach DIN 4023 / DIN EN ISO 14688-1: Hauptanteil, Nebenanteile (schwach ' / stark ¯), Kurzzeichen, Bodengruppe nach DIN 18196 (nur wenn genannt), Konsistenz. Steht auch im IFC (CPset_Bodenansprache)."],vorschlag:["Vorschlag nach Norm","Für eine unklassifizierte Schicht schlägt die Normen-Datenbank eine Bodenart aus der Beschreibung vor. Sie wird nur übernommen, wenn Sie klicken; danach gilt die Schicht als korrigiert."],geprueft:["Geprüft","Haken: Schicht mit dem Gutachten verglichen. Steht im IFC (Geprueft) und im Prüfstand."],tiefe:["Tiefe","Ober- und Unterkante in m unter Geländeoberkante (GOK). Geändertes wird als korrigiert markiert."],gok:["GOK","Ansatzhöhe der Bohrung in m NHN. Aus dem PDF oder hier eingetragen (manuell). Ohne GOK bei allen Bohrungen rechnet das Modell relativ (Gelände = 0 m)."],koordinaten:["Koordinaten","Rechts- und Hochwert der Bohrung; leer lassen, wenn die Lage im Schritt Lage auf dem Plan gesetzt wird."],entfernen:["Entfernen","Die Bohrung kommt nicht ins Modell (sie bleibt in der Liste unter „Entfernt“ und lässt sich wiederherstellen)."],quelle:["Quelle im PDF","Die Seite des Gutachtens, auf der die Bohrung erkannt wurde; der Rahmen zeigt die gewählte Schicht."],lage_art:["Art der Lage","Koordinaten: Bohrungen mit Rechts-/Hochwert (aus dem PDF, eingetragen oder auf dem Lageplan gesetzt). Reihe: ohne Koordinaten nebeneinander mit Abständen bzw. Stationen aus dem Längsschnitt."],unterlage:["Unterlage","Lageplan (Draufsicht) oder Längsschnitt (Seitenansicht) als PDF. Er liegt im Viewer unter den Bohrungen; nach dem Kalibrieren werden die Bohrungen daraufgezogen."],massstab:["Maßstab","Zwei Punkte auf dem Plan anklicken, deren Abstand Sie kennen (Maßstabsleiste, Bemaßung, zwei Bohrungen), und die wahre Länge in m eintragen. Oder den Maßstab 1:n direkt angeben."],bezug:["Bezugspunkt","Ein Punkt im Plan mit bekannter Koordinate (Koordinatenkreuz, Bohrung mit Koordinaten): anklicken und Rechts-/Hochwert eintragen – im Längsschnitt Station und Höhe NHN."],drehung:["Drehung","Winkel, um den der Plan gegen Norden gedreht ist (gegen den Uhrzeigersinn positiv). Nordpfeil nach oben = 0°; Nordpfeil 10° nach links geneigt = 10°."],hoehe:["Höhenmaßstab","Längsschnitte sind oft überhöht (z. B. Länge 1:500, Höhe 1:100). Ohne Angabe gilt der Längenmaßstab."],epsg:["Koordinatensystem (EPSG)","System der Rechts-/Hochwerte aus der Liste wählen: in Deutschland meist ETRS89 / UTM 32N (25832), im Osten 33N (25833), ältere Pläne Gauß-Krüger (Rechtswert 7-stellig, erste Ziffer = Zone); dazu Schweiz und Österreich. Passen die Werte nicht zum System (Ziffernzahl, Zonenkennung), erscheint ein Hinweis. Steht im IFC (IfcMapConversion)."],sperren:["Sperren","Schloss zu: der Plan liegt fest und ändert sich nicht mehr; jetzt die Bohrungen ziehen. Auf dem Lageplan nur in x/y, im Längsschnitt entlang der Station – in der Höhe nur, wenn das PDF keine GOK hat."],deckkraft:["Deckkraft","Wie stark der Plan die Szene überdeckt."],ohne_lage:["Ohne Lage","Bohrungen ohne Koordinaten: anklicken und dann in den gesperrten Plan klicken (Punkte setzen) – oder mit der Maus aus der Liste auf den Plan ziehen."],punkte:["Punkte setzen","Modus an, dann in den gesperrten Lageplan klicken: die gewählte Bohrung bekommt die Lage, danach ist die nächste ohne Lage dran (oder einen Chip anklicken). Mit „freien Punkt“ entsteht ein Punkt ◆, den Sie in der Liste einer Bohrung zuordnen. ✕ löscht einen Punkt bzw. die gesetzte Lage – im Viewer ebenso: Marke anklicken, Entf. Esc beendet den Modus."],reihe:["Reihe","Bohrungen in einer Linie. Abstand zum Vorgänger je Bohrung eintragen (BK1 → BK2 10 m, BK2 → BK3 15 m) oder eine Station; ohne Eintrag gilt der Standardabstand. Reihenfolge mit den Pfeilen."],standardabstand:["Standardabstand","Abstand zwischen Bohrungen, für die nichts eingetragen ist (nur zur Anschauung, im Modell als schematisch markiert)."],abschnitt_m:["Einheiten je Abschnitt entlang der Trasse","Für lange Trassen: eine Einheitenfolge über viele Kilometer zwingt verschiedene Schichtfolgen in eine. Mit dieser Option wird die Trasse entlang ihrer Hauptrichtung in Abschnitte der angegebenen Länge geteilt (mindestens 3 Bohrungen je Abschnitt); die Einheiten werden je Abschnitt korreliert und nur mit dessen Bohrungen interpoliert (Namen „A2 Sand 1“). In den anderen Abschnitten fehlt eine Einheit (Mächtigkeit 0), sie wird dort nie erfunden; an der Grenze zweier Abschnitte springen die Schichten. Ob es hilft, zeigt die Kreuzprobe (Ground Analysis): wechselt die Schichtfolge entlang der Trasse, wird sie besser, bei durchgehender Geologie eher schlechter (weniger Bohrungen je Fläche)."],ags4:["AGS4","Austauschformat der britischen AGS (Version 4.1.1), der offene Weg zu OpenGround, Leapfrog und von dort zu PLAXIS. Exportiert werden geprüfte Bohrungen (Lage, wenn bekannt; GOK in m NHN; Beschreibung im Klartext; Grundwasser: Anschnitt als Wasseranschnitt, Ruhewasser und Stände ohne Art als Tiefenbemerkung) und geprüfte Sondierungen mit Werten (Drucksondierungen nur mit gelesener Einheit). Umlaute werden umschrieben (AGS4 erlaubt nur ASCII)."],boreholeml:["BoreholeML","Austauschformat der Geologischen Dienste der Länder (Version 3.2). Exportiert werden nur vollständig geprüfte Bohrungen mit Lage in ETRS89/UTM und GOK in m NHN; Petrographie, Genese, Konsistenz, Lagerung, Kalk und Feuchte über die amtlichen Codelisten, die Beschreibung aus dem Gutachten im Klartext. Die Organisation steht als Absender in der Datei. Welche Bohrungen ausgelassen wurden und warum, steht oben in der Datei. Umgekehrt lassen sich BoreholeML-Dateien wie ein Gutachten hochladen (Bohrungen der Länder)."],sgd:["Bohrungen der Länder","Bohrungen aus den Datenbanken der Geologischen Dienste um die Mitte des Projekts: Berlin und Brandenburg mit Kopfdaten und dem Schichtenverzeichnis als Grafik, NRW, Baden-Württemberg und Hamburg in BoreholeML mit den freigegebenen Schichtdaten. Abgefragt wird nur auf Klick – die Anfrage sendet die Lage des Projekts an den Dienst. Bohrungen des Gutachtens, die auch beim Land liegen, zeigen die Abweichung von Lage und GOK (Gegenprobe). Übernommene Bohrungen tragen Quelle, Lizenz und Datum, erscheinen als Raute und gehen nicht in den BoreholeML-Export. Für Länder ohne eigenen Dienst zeigen die BGR und Bremen über WMS, wo gebohrt wurde: nur als Hinweis mit Lage, GOK und Teufe, nie im Modell. Länder ohne Datendienst nennt die Abfrage außerdem mit dem Link zu ihrem Portal und der Bohrpunktkarte der BGR („ungeprüft“: Adresse eingetragen, nicht gegen den Dienst getestet). Welches Land: aus den Ländergrenzen (VG2500 des BKG); an einer Grenze beide. Die Adressen pflegt das Werkzeug „Dienste der Länder“ (Menü ⋯)."],gelaende:["Gelände (DGM)","Digitales Geländemodell der Vermessungsverwaltung (Open Data, meist DGM1 mit 1 m Raster) für das Baufeld herunterladen und hier laden: XYZ, ASCII-Raster oder GeoTIFF, mehrere Kacheln auch als ZIP. Die App vergleicht die GOK aus dem PDF mit dem Gelände: liegen alle Bohrungen gleich viel höher oder tiefer, stimmen Lage, EPSG oder Höhenbezug nicht. Fehlende GOK schlägt sie vor – übernommen wird nur auf Klick, markiert als „DGM“ (auch im IFC)."],dgm_land:["DGM vom Land","Holt das DGM1 (1 m) für den Ausschnitt um die Bohrungen plus Rand direkt beim Dienst des Landes (WCS): bisher Brandenburg mit Berlin und NRW. Nur auf Klick – die Anfrage sendet den Ausschnitt an den Dienst. Quelle, Lizenz und Namensnennung bleiben am DGM und gehen ins IFC. Baden-Württemberg liefert über seinen Dienst nur ganze Meter, Bayern hat keinen freien Dienst: dort die DGM1-Kacheln als Datei laden."],gebaeude:["Gebäude (LoD2)","3D-Gebäudemodelle LoD2 der Länder als Umgebung des Baugrundmodells: Berlin, Brandenburg und NRW geben sie als CityGML-Kacheln von 1 × 1 km heraus, in ETRS89/UTM mit Höhen in m NHN – derselbe Rahmen wie das Modell. Nur auf Klick werden die Kacheln um die Bohrungen (plus Rand) geladen; Gebäude, deren Grundriss den Ausschnitt berührt, kommen ins IFC (IfcBuildingElementProxy mit Wänden und Dach, Quelle und Lizenz je Gebäude) und in den Viewer (Knopf „Gebäude“). Bestand, nicht erkundet."],standort:["Standort ohne Gutachten","Ein Projekt an einem Punkt (ETRS89/UTM, aus der Karte oder eingetragen): im Schritt Lage fragt es die Bohrungen der Länder um den Punkt ab, holt das DGM und die Gebäude – ein Lageplan ist nicht nötig, der Punkt ist schon georeferenziert. Übernommene Bohrungen mit Schichtdaten (NRW, Baden-Württemberg) ergeben ein Modell – eine Vorerkundung: Archivdaten unbekannter Güte, ohne Sondierungen, oft alt oder weit weg. Kommt später das Gutachten, entsteht ein neues Projekt, das die Bohrungen der Länder, DGM und Gebäude mitnimmt (gemischt)."],reifegrad:["Reifegrad","Woraus das Modell besteht: Gutachten (nur Bohrungen aus dem PDF), Vorerkundung (nur Bohrungen aus Datenbanken der Länder oder BoreholeML-Dateien) oder gemischt. Er steht in der App, im Viewer, im Prüfbericht und im IFC (CPset_Baugrundmodell.Reifegrad); jede Bohrung trägt ihre Herkunft mit Quelle und Lizenz (CPset_Herkunft)."],bodenkennwerte:["Bodenkennwerte aus dem Gutachten","Die Kennwert-Tabellen des Berichts (Wichte, Wichte unter Auftrieb, Reibungswinkel, Kohäsion, undränierte Kohäsion, Steifemodul) werden beim Extrahieren gelesen: als Tabelle mit Spalten oder als Liste je Schicht/Homogenbereich, nur aus der Textebene (nicht aus Scans). Je Zeile stehen Bezeichnung, Bodengruppen, Seite und die Werte; ein Wert außerhalb der üblichen Spanne trägt ⚑, was keine Zahl ist (z. B. Es = 18√t), bleibt Text. Der Vorschlag ordnet einer Einheit die Zeile zu, deren Bezeichnung den Namen oder die Bodenart der Einheit nennt (sonst die Bodengruppe); passen mehrere gleich gut, gibt es keinen Vorschlag. Übernommen wird erst mit einem Klick, danach je Einheit änderbar. Im IFC trägt die Einheit CPset_Bodenkennwerte_Gutachten mit <Kennwert>_min/_max (Namensregel DAUB Teil 3), Seite und Bezeichnung. Es sind Angaben des Gutachters: GroundTwin setzt keine charakteristischen Werte fest."],homogenbereiche:["Homogenbereiche (VOB/C)","Ein Homogenbereich fasst Boden zusammen, der sich für ein Gewerk gleich verhält; die ATV der VOB/C (z. B. DIN 18300 Erdarbeiten) verlangen je Bereich bestimmte Kennwerte. Dieselbe Einheit kann für verschiedene Gewerke in verschiedenen Bereichen liegen: Gewerk wählen, je Einheit einen Bereich eintragen (gleicher Name = gleicher Bereich, leer = keiner). Die Liste zeigt die Kennwerte, die die ATV verlangt (Matrix nach Abbildung 8, Quelle in docs/28; gegen die geltende ATV prüfen). Im IFC trägt jede Einheit und jede Bodenschicht ein Pset CPset_Homogenbereich_<ATV>; liegt eine Schicht an einer Bohrung in zwei Einheiten, nennt es beide Bereiche. „IFC-Modell: Homogenbereiche“ schreibt das Modell aus den Bereichen (dieselben Körper, je Bereich ein Stratum); Einheiten ohne Bereich bleiben einzeln und markiert. Ohne Zuordnung zeigt der Abschnitt einen Vorschlag für die gewählte ATV: Einheiten, die sich für dieses Gewerk gleich verhalten, in einem Bereich, mit Begründung je Bereich. Wie fein er trennt, folgt aus den Kennwerten der ATV: wenige (z. B. DIN 18300 GK 1, DIN 18320) – nur nichtbindig, bindig, organisch, anthropogen, befestigt (Beton, Asphalt, Pflaster), Fels; sonst dazu die Bodengruppe DIN 18196, wenn mindestens die Hälfte der Schichten sie nennt (sonst die Hauptbodenart); verlangt die ATV Mineralogie oder Abrasivität (z. B. DIN 18312, 18319, 18324) – dazu Steine/Blöcke getrennt. Nicht klassifizierte Einheiten bleiben einzeln. Übernommen wird der Vorschlag erst mit einem Klick und ist danach je Einheit änderbar; zuordnen entscheidet der Planer."],hb_kennwerte:["Kennwerte aus den Beschreibungen","Je Homogenbereich (ohne Zuordnung: je Einheit) steht hier, was die Schichtbeschreibungen der Bohrprofile zu den verlangten Kennwerten sagen: ortsübliche Bezeichnung (Benennung), Konsistenz, Lagerungsdichte, Kalkgehalt, Bodengruppe DIN 18196, Plastizität (aus der Bodengruppe), genannte Steine, Blöcke und organische Anteile – jeweils mit dem Anteil der Schichten, die es nennen (z. B. „steif (5/8)“). Das ist Ansprache, kein Laborwert: Korngrößenverteilung, Massenanteile, Dichte, undrainierte Scherfestigkeit, Wassergehalt, Plastizitäts- und Konsistenzzahl, Durchlässigkeit, Abrasivität stehen nur im Text oder in den Anlagen des Gutachtens und bleiben „offen“. Im IFC stehen die Angaben als Kennwert_… und die offenen als Kennwerte_offen im Pset des Bereichs."],grundwasser:["Grundwasserfläche","Eine Fläche durch die gemessenen Wasserstände der Bohrungen (GOK − Tiefe), mit derselben Interpolation wie das Modell; sie geht nicht ins IFC und ändert das Modell nicht. Trockene Bohrungen („kein Grundwasser“) sind Daten: liegt die Fläche dort über der Endteufe, steht der Widerspruch dabei. Gemeldet werden auch eine Fläche über dem Gelände (gespanntes Wasser oder Stände verschiedener Tage) und mehrere Stände in einer Bohrung (der höchste gilt). Ab vier Ständen zeigt eine Kreuzprobe, wie gut sich der Wasserstand zwischen den Bohrungen vorhersagen lässt. Bohrzeit-Wasserstände sind Momentaufnahmen: kein Bemessungswasserstand."],orientierung:["Orientierung je Einheit","Nur für die implizite Methode (GemPy). Ohne Eingabe folgt die Orientierung einer Unterkante aus ihren Kontakten: Ebene durch die Bohrungen, entlang einer Trasse in Linienrichtung, steiler als 30° oder mit weniger als drei Kontakten horizontal. Ist das Einfallen bekannt (Gutachten, geologische Karte, Aufschluss), hier Fallrichtung (Azimut von Nord im Uhrzeigersinn, 0–360°) und Fallwinkel (0–80°) eingeben; dann gilt die Eingabe, auch in der Kreuzprobe, und Bericht und IFC nennen sie als Quelle „Eingabe“. An den Bohrungen bleibt jede Grenze exakt; passt die Eingabe nicht zu den Kontakten (mehr als 5 cm daneben), gilt für diese Fläche der Spline mit Hinweis. Leere Felder = aus den Kontakten."],gelaende_dgm:["Gelände aus dem DGM","Mit DGM folgt die Oberkante des Modells dem Gelände statt der Interpolation zwischen den GOK. An jeder Bohrung bleibt sie genau auf der GOK; deren Abweichung vom DGM klingt bis zur Reichweite (halber Bohrabstand, höchstens 25 m) ab. Im IFC liegt das Gelände um das Modell als IfcGeographicElement (TERRAIN), im Viewer mit dem Knopf „Gelände“ ein- und ausblendbar. Deckt das DGM das Modellgebiet nicht ganz ab, bleibt die Oberkante aus den GOK (mit Hinweis)."],dgm_epsg:["System der DGM-Datei","XYZ- und ASCII-Dateien enthalten kein Koordinatensystem: das System der Kacheln wählen (meist dasselbe wie das Projekt, z. B. 25832). Ein GeoTIFF bringt es selbst mit."],durchmesser:["Durchmesser","Dicke der Bohrsäulen im Viewer und im IFC (Darstellung, nicht der Bohrdurchmesser im Feld). Automatisch wächst er mit der Modellgröße, damit Säulen auf langen Trassen sichtbar bleiben."],einheiten:["Einheiten","Modelleinheiten verbinden gleiche Bodenarten zwischen den Bohrungen (Sand 1, Kies, Sand 2). Umbenennen oder Bodenarten zusammenlegen (z. B. „Sand, Kies“ als eine Einheit); Reihenfolge von oben nach unten."],analyse:["Ground Analysis","Wie weit trägt das Modell zwischen den Bohrungen? Die Kreuzprobe rechnet das Modell ohne je eine Bohrung und vergleicht seine Vorhersage mit ihr (mittlerer Fehler der Schichtgrenzen, für IDW und Spline). Die Unsicherheit verbindet die Messung der Grenzen (± 0,10 m, Monte Carlo) mit diesem Fehler über den Abstand zur nächsten Bohrung. Liest nur das Modell, ändert nichts. Mindestens 3 Bohrungen."],erkundung:["Erkundungsvorschlag","Punkte, an denen eine weitere Bohrung das Modell am meisten verbessert: wo die Unterkanten am stärksten streuen und wo unklar ist, wie weit eine Einheit reicht (Linse, Rinne). Am Beispiel einer Rinne zwischen den Bohrungen senkten zwei Bohrungen an den vorgeschlagenen Stellen den Fehler stärker als zwei zufällige; eine andere Interpolation half dort nicht (docs/27). Ein Vorschlag, keine Planung."],virtuell:["Virtuelle Bohrung","Was das Modell an einem Punkt erwartet: Einheiten mit Tiefen und der Streuung jeder Unterkante (± σ, 95 % etwa ± 2 σ). Eine Vorhersage aus den Nachbarbohrungen, keine Messung."],methode:["Interpolation","IDW: gewichtetes Mittel der Nachbarbohrungen, ruhig und sicher. Dünnplatten-Spline: glatte Flächen mit Trend, gut bei geneigten Schichten. Implizit (GemPy, wenn installiert): je Fläche ein Skalarfeld in 3D mit einer Orientierung aus den Kontakten (Ebene, sonst horizontal; steht im Bericht); langsamer, exakt an den Bohrungen; eine gefaltete Fläche rechnet der Spline (mit Hinweis). Welche Methode die Bohrungen am besten vorhersagt, zeigt die Ground Analysis."],puffer:["Puffer","Wie weit das Modell über die Bohrungen hinausreicht. Automatisch: halber Bohrabstand (5–100 m)."],raster:["Raster","Maschenweite der Schichtflächen. Automatisch: Gebietsgröße/40, bei großen Modellen gröber (höchstens 30 000 Knoten)."],basis:["Modellbasis","Unterkante des Modells in m NHN. Automatisch: tiefste Endteufe."],gok_relativ:["Fehlende GOK","Hat keine Bohrung eine GOK, rechnet das Modell relativ (Gelände = 0 m) – markiert im IFC."],auto:["Automatisch nachführen","Jede Änderung (Tabelle, Lage, Einheiten) rechnet das Modell sofort neu."],einchecken:["Einchecken","Hält den Prüfstand fest (Zeit, Zähler, Fingerabdruck des Modells, Kommentar). Das exportierte IFC trägt ihn (CPset_Baugrundmodell.Pruefstand)."],tiles3d:["3D Tiles für Cesium","Das Baugrundmodell als 3D Tiles 1.1 (tileset.json und glTF) für CesiumJS, Cesium for Unreal oder QGIS 3D: Baugrundmodell, Gelände und Gebäude je eine Kachel. Jeder Punkt wird exakt aus ETRS89/UTM umgerechnet, die Höhen ellipsoidisch mit dem Quasigeoid GCG2016 des BKG (CC BY 4.0; beim ersten Export einmal 1 MB geladen). ETRS89 ist nicht in WGS84/ITRF überführt (rund 0,9 m). Quellen und Lizenzen stehen in LIESMICH.txt."],groundtunnel:["Weiter in GroundTunnel","GroundModel und GroundTunnel gehören zur Ground Family und teilen das Data Dictionary. Der Knopf packt das Modell als Paket (ground-package/0.1): das IFC, den Prüfbericht und die Bohrungen, Schichten und Sondierungen als Tabellen der Themen Bohrungen, Bohrprofile und Sondierungen. GroundTunnel öffnet sich mit der Adresse des Pakets, prüft es und übernimmt die Tabellen ohne Zuordnung. Jede Schicht trägt ihre Einheit aus dem Modell (Homogenbereich); liegt eine Schicht an einer Bohrung in zwei Einheiten, wird sie an der Fläche geteilt. Mit geht nur, was belegt ist: Koordinaten nur mit EPSG, eine Station nur aus dem Längsschnitt (im Schnitt gesetzt), eine Höhe nur in m NHN. Sonst bleibt das Feld leer, und GroundTunnel nimmt die Lage aus seinem Lageplan oder Längsschnitt. Ungeprüfte Bohrungen gehen mit und bleiben markiert. Das Paket liegt eine Stunde unter einer zufälligen Adresse bereit; als ZIP lässt es sich auch herunterladen und in GroundTunnel hochladen. Die Adresse von GroundTunnel setzt GEO_AGENT_GROUNDTUNNEL (Standard http://localhost:8600)."],bereitschaft:["Bewertbarkeit","Was GroundTwin mit den Daten dieses Projekts bewerten kann. Grundlage ist der Wissenskatalog: jede Regel, Korrelation oder Analyse nennt ihre Eingaben, ihre Quelle und ihre Grenzen. ✓ möglich: alle Eingaben da. ◐ hinweisend: läuft mit angenommenen Eingaben (z. B. Lage in der Reihe) oder nur mit einem Teil der Eingaben (z. B. DAUB-Vorauswahl aus der Ansprache). ✗ blockiert: es fehlt etwas; die Liste darunter sagt, welcher Versuch oder welches Dokument es liefert. Sondierungen zählen nur mit Lage, GOK und Werten. GroundTwin leitet ab; charakteristische Werte legt der Ingenieur fest."],geoldg:["Geologiedatengesetz (GeolDG)","Wer bohrt oder bohren lässt, muss die Untersuchung beim Geologischen Dienst des Landes anzeigen und die Daten übermitteln: Anzeige spätestens zwei Wochen vor Beginn (§ 8), Fachdaten wie das Schichtenverzeichnis spätestens drei Monate nach Abschluss (§ 9), Bewertungsdaten wie Gutachten und räumliche Modelle mit Dokumentation auf Verlangen (§ 10). Die Liste zeigt je Bohrung, was GroundTwin liefert (Lage, GOK, Endteufe, geprüfte Schichten) und was aus dem Bohrprotokoll kommt (Bohrverfahren, Ausbau, Proben, Messungen, Labor). Das Paket enthält BoreholeML, IFC, Prüfbericht, Modelldokumentation und eine Prüfliste zum Ergänzen. Hilfe, keine Rechtsberatung: Form und Weg legt die zuständige Behörde fest."],geoldg_abschluss:["Abschluss der Untersuchung","Die Untersuchung gilt mit Ablauf der Dauer als abgeschlossen, die in der Anzeige angegeben wurde – außer eine Fortdauer wurde rechtzeitig angezeigt (§ 15 Abs. 1). Ab dann laufen drei Monate für die Fachdaten; ist eine Behörde verpflichtet, etwa als Auftraggeber, sechs Monate für die Bewertungsdaten (§ 10 Abs. 2 Satz 2). Die Daten bleiben im Projekt."],export:["Export","IFC 4.3 mit Prüfstand, Bodenansprache je Schicht und Beschreibungen je Einheit; dazu Prüfbericht und die Daten als JSON."],sondierungen:["Sondierungen","Ramm- (DPH, N10 je 10 cm) und Drucksondierungen (CPT, q_c/f_s) aus dem Gutachten. Die Werte bleiben, wie sie im PDF stehen; gescannte Diagramme ohne sichere Achse liefern nur Code und Seite. GOK aus dem PDF oder eingeben, Lage eingeben oder auf dem gesperrten Lageplan setzen."],ueberhoehung:["Überhöhung","Höhen im Viewer mal Faktor, damit dünne Schichten sichtbar werden. Die Koordinaten bleiben echt."]};let T=null,Je=null;function Ge(){T?.remove(),T=null,Je=null}function zt(e,n){e.preventDefault(),e.stopPropagation();const t=e.currentTarget;if(Je===t){Ge();return}Ge();const[a,l]=qe[n];T=document.createElement("div"),T.className="hilfe-blase",T.setAttribute("role","tooltip"),T.innerHTML="<strong></strong><p></p>",T.querySelector("strong").textContent=a,T.querySelector("p").textContent=l,document.body.append(T);const r=t.getBoundingClientRect(),o=T.getBoundingClientRect(),d=Math.min(Math.max(8,r.left+r.width/2-o.width/2),window.innerWidth-o.width-8),h=r.bottom+8+o.height>window.innerHeight?r.top-o.height-8:r.bottom+8;Object.assign(T.style,{left:`${d}px`,top:`${h}px`}),Je=t}document.addEventListener("click",e=>{T&&!T.contains(e.target)&&Ge()});document.addEventListener("keydown",e=>{e.key==="Escape"&&Ge()});const m=e=>i`<button type="button" class="hilfe" title=${qe[e][0]} aria-label=${`Hilfe: ${qe[e][0]}`}
    @click=${n=>zt(n,e)}>?</button>`,Bt="https://sgx.geodatenzentrum.de/wmts_basemapde/tile/1.0.0/de_basemapde_web_raster_farbe/default/GLOBAL_WEBMERCATOR/{z}/{y}/{x}.png",St="https://tile.openstreetmap.org/{z}/{x}/{y}.png",mn=[51.16,10.45];let oe=null;const ve=e=>e.replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]),bn=e=>e.toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1});async function yt(){const[{default:e}]=await Promise.all([Ze(()=>import("./leaflet-src-7ah4FPQk.js").then(n=>n.l),[],import.meta.url),Ze(()=>Promise.resolve({}),__vite__mapDeps([0]),import.meta.url)]);return new Promise(n=>{const t=document.createElement("dialog");t.className="karte-dialog",t.setAttribute("aria-label","Standort auf der Karte wählen"),t.innerHTML=`
      <header><strong>Standort auf der Karte wählen</strong>
        <button type="button" class="symbol schliessen" aria-label="Karte schließen">✕</button></header>
      <div class="karte-flaeche"></div>
      <footer>
        <div class="karte-info klein" aria-live="polite">In die Karte klicken: der Punkt wird der Standort (zum Orientieren,
          auf wenige Meter genau). Mausrad zoomt, Ziehen verschiebt.</div>
        <div class="zeile"><span class="fueller"></span>
          <button type="button" class="abbrechen">Abbrechen</button>
          <button type="button" class="primaer uebernehmen" disabled>Punkt übernehmen</button></div>
      </footer>`,document.body.append(t),t.showModal();const a=t.querySelector(".karte-info"),l=t.querySelector(".uebernehmen"),r=e.map(t.querySelector(".karte-flaeche"),{zoomControl:!0,attributionControl:!0}).setView(oe?[oe.breite,oe.laenge]:mn,oe?.zoom??6),o=new Date().getFullYear(),d=e.tileLayer(Bt,{maxZoom:18,attribution:`© <a href="https://basemap.de" target="_blank" rel="noopener">GeoBasis-DE / BKG (${o})</a> <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>`}).addTo(r),h=e.tileLayer(St,{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap-Mitwirkende</a>'});e.control.layers({"basemap.de (BKG)":d,OpenStreetMap:h},{},{position:"topright"}).addTo(r),e.control.scale({imperial:!1}).addTo(r);const c=e.circleMarker(mn,{radius:8,color:"#10210a",weight:2,fillColor:"#a2c513",fillOpacity:.95});let z=null,g=0;r.on("click",async S=>{const D=++g;c.setLatLng(S.latlng).addTo(r),z=null,l.disabled=!0,a.textContent="wird umgerechnet …";try{const p=await $.standortPunkt(Number(S.latlng.lng.toFixed(7)),Number(S.latlng.lat.toFixed(7)));if(D!==g)return;z=p,l.disabled=!1,a.innerHTML=`<b>Rechtswert ${bn(p.x)} · Hochwert ${bn(p.y)} · EPSG:${p.epsg}</b>
          <ul class="dienste">${p.dienste.map(y=>`<li class="${y.art}">${/^https?:\/\//.test(y.url??"")?`<a href="${ve(y.url)}" target="_blank" rel="noopener noreferrer">${ve(y.text)}</a>`:ve(y.text)}${y.status==="ungeprueft"?' <span class="ungeprueft">ungeprüft</span>':""}</li>`).join("")}</ul>
          <span class="leise">Das Land aus den Ländergrenzen (VG2500 des BKG, auf rund 150 m); Portale als Link.</span>`}catch(p){if(D!==g)return;a.innerHTML=`<span class="warnung">${ve(p.message)}</span>`}});const k=S=>{const D=r.getCenter();oe=S?{laenge:S.laenge,breite:S.breite,zoom:Math.max(r.getZoom(),14)}:{laenge:D.lng,breite:D.lat,zoom:r.getZoom()},r.remove(),t.close(),t.remove(),n(S)};t.querySelector(".schliessen").addEventListener("click",()=>k(null)),t.querySelector(".abbrechen").addEventListener("click",()=>k(null)),l.addEventListener("click",()=>k(z)),t.addEventListener("cancel",S=>{S.preventDefault(),k(null)}),requestAnimationFrame(()=>r.invalidateSize())})}let I=[],Qe=!0,ze=!1;const L={x:"",y:"",epsg:25832,name:""};let se=null;const _t=[[25832,"ETRS89 / UTM 32N"],[25833,"ETRS89 / UTM 33N"],[4647,"ETRS89 / UTM 32N (zE-N)"],[5650,"ETRS89 / UTM 33N (zE-N)"]];async function Jn(e){for(;;){const n=await w(()=>$.auftrag(e));if(!n)return;if(s.auftrag=n,b(),n.fertig){s.auftrag=null;for(const t of n.fehler)N(t,"fehler",1e4);n.projekt?(I=[],await le(n.projekt,"bohrungen")):b();return}await new Promise(t=>setTimeout(t,600))}}const Qn=()=>s.z?.standort?s.sig:"";async function Gt(){if(!I.length)return;const e=await w(()=>$.gutachten(I,Qe&&!!s.info?.ocr,Qn()));e&&await Jn(e.id)}async function xt(){const e=Number(L.x.replace(",",".")),n=Number(L.y.replace(",","."));if(!Number.isFinite(e)||!Number.isFinite(n)||!L.x||!L.y){N("Rechtswert und Hochwert als Zahlen eingeben.","warn");return}const t=await w(()=>$.standort(e,n,L.epsg,L.name),"Standort wird angelegt …");t&&(await le(t.projekt,t.vorhanden?void 0:"lage"),t.vorhanden&&N(`Den Standort gibt es schon: „${s.z?.name}“ geöffnet.`))}async function Dt(){let e=null;try{e=await yt()}catch(n){N(`Karte: ${n.message}`,"fehler",8e3)}e&&(L.x=String(e.x),L.y=String(e.y),L.epsg=e.epsg,se=e.dienste,b())}function Mt(){const e=(t,a,l)=>i`
    <label class="feld"><span>${a}</span><input type="text" inputmode=${t==="name"?"text":"decimal"}
      aria-label=${a} placeholder=${l} .value=${L[t]} @input=${r=>{L[t]=r.target.value,t!=="name"&&se&&(se=null),b()}}></label>`,n=!!(L.x.trim()&&L.y.trim());return i`
    <section class="weg" aria-labelledby="weg-standort">
      <div class="weg-symbol" aria-hidden="true">◎</div>
      <h2 id="weg-standort">Standort</h2>
      <p class="weg-text">Noch kein Gutachten? Ein Punkt auf der Karte genügt: Bohrungen der Länder rund um den Punkt –
        eine <b>Vorerkundung</b>, kein Ersatz für das Gutachten. ${m("standort")}</p>
      <button class=${n?"":"primaer gross-knopf"} @click=${Dt}>🗺 Auf der Karte wählen</button>
      ${n?i`<div class="punkt-wahl">
        <p class="klein"><b>${L.x} / ${L.y}</b> · EPSG:${L.epsg}</p>
        ${se?qn(se):u}
        ${e("name","Name (frei)","z. B. Marl Nord")}
        <button class="primaer gross-knopf" @click=${xt}>Projekt am Standort anlegen →</button>
      </div>`:u}
      <details class="still">
        <summary>Koordinaten eingeben</summary>
        <div class="raster-2">
          ${e("x","Rechtswert","z. B. 368130")}
          ${e("y","Hochwert","z. B. 5724400")}
          <label class="feld"><span>System</span>
            <select aria-label="System des Standorts" @change=${t=>{L.epsg=Number(t.target.value),se=null,b()}}>
              ${_t.map(([t,a])=>i`<option value=${t} ?selected=${L.epsg===t}>${t} · ${a}</option>`)}
            </select></label>
        </div>
        <p class="leise klein">ETRS89/UTM, nur Deutschland. ${m("karte")}</p>
      </details>
    </section>`}async function Xe(e){const n=await w(()=>$.beispiel(e),"Beispiel wird geöffnet …");n?.projekt?await le(n.projekt,n.schritt??"bohrungen"):n?.auftrag&&await Jn(n.auftrag)}function fn(e){I=[...e??[]].filter(n=>/\.(pdf|json|xml)$/i.test(n.name)),e?.length&&!I.length&&N("Bitte PDF-Dateien wählen (oder eine Extraktion als JSON, Bohrungen als BoreholeML).","warn"),b()}async function Lt(e,n){confirm(`Projekt „${n}“ mit allen Korrekturen löschen? Auch die hier abgelegte Kopie des Gutachtens und die Seitenbilder werden gelöscht, wenn kein anderes Projekt sie nutzt. Ihre eigene Datei bleibt unberührt.`)&&(await w(()=>$.loeschen(e)),await rn())}function Et(){const e=s.auftrag,n=!!s.info?.ocr;return i`
    <section class="weg" aria-labelledby="weg-gutachten">
      <div class="weg-symbol" aria-hidden="true">⇪</div>
      <h2 id="weg-gutachten">Gutachten</h2>
      <p class="weg-text">Das Bodengutachten als PDF – Vektor oder Scan. Die Bohrungen werden erkannt; Sie prüfen sie,
        sehen sie in 3D und vergleichen sie mit den Bohrungen der Länder.</p>
      ${Qn()?i`<p class="hinweis-standort">Zum Standort <b>${s.z.name}</b>: Bohrungen der Länder (mit Prüfstand),
        DGM und Gebäude kommen in das neue Projekt mit – es ist dann <b>gemischt</b>, beide Quellen bleiben getrennt.</p>`:u}
      ${e?i`
        <div class="fortschritt-karte" aria-live="polite">
          <div class="kreisel klein"></div>
          <div>
            <strong>${e.stand.datei||e.dateien[0]}</strong>
            <span class="leise">Datei ${e.stand.nr}/${e.stand.dateien||e.dateien.length}
              ${e.stand.seiten?i` · Seite ${e.stand.seite}/${e.stand.seiten}${e.stand.klasse?` · ${e.stand.klasse}`:""}`:" · wird geöffnet …"}</span>
            <progress max=${e.stand.seiten||1} value=${e.stand.seite}></progress>
          </div>
        </div>`:i`
        <label class=${`ablage ${ze?"ueber":""} ${I.length?"bereit":""}`}
          @dragover=${t=>{t.preventDefault(),ze=!0,b()}}
          @dragleave=${()=>{ze=!1,b()}}
          @drop=${t=>{t.preventDefault(),ze=!1,fn(t.dataTransfer?.files)}}>
          <input type="file" accept=".pdf,application/pdf,.json,application/json,.xml,application/xml,text/xml" multiple @change=${t=>fn(t.target.files)}>
          <strong>${I.length?I.map(t=>t.name).join(", "):"PDF hierher ziehen oder klicken"}</strong>
          <span class="leise klein">${I.length?`${I.length} Datei(en) bereit`:"mehrere Dateien möglich (z. B. Anlagen 2–4)"}</span>
        </label>
        <button class="primaer gross-knopf" ?disabled=${!I.length} @click=${Gt}>Auswerten →</button>
        <details class="still">
          <summary>Optionen</summary>
          <div class="zeile">
            <label class="schalter" title=${n?"":"nicht installiert: pip install -r requirements-ocr.txt"}>
              <input type="checkbox" .checked=${Qe&&n} ?disabled=${!n} @change=${t=>{Qe=t.target.checked}}>
              OCR für Scans ${n?"":"(nicht installiert)"}
            </label>${m("ocr")}
          </div>
          <p class="leise klein">Auch eine Extraktion als JSON oder Bohrungen als BoreholeML (XML) lassen sich laden.</p>
        </details>`}
    </section>`}const $n=5;function kn(e){return e.map(n=>i`
    <tr>
      <td><button class="link" @click=${()=>le(n.signatur)}>${n.name}</button>${n.standort?i` <span class="abzeichen vorerkundung" title="Standort ohne Gutachten">Standort</span>`:u}
        <div class="leise klein">${n.dokumente.join(", ")}</div></td>
      <td class="zahl" title=${n.fremd?`davon ${n.fremd} aus den Datenbanken der Länder`:""}>${n.bohrungen}</td>
      <td class="zahl">${n.geprueft}${n.eincheckungen?i` · <span title="eingecheckt">✓${n.eincheckungen}</span>`:u}</td>
      <td class="leise klein">${n.geaendert}</td>
      <td><button class="symbol" title="Projekt löschen" aria-label="Projekt löschen" @click=${()=>Lt(n.signatur,n.name)}>🗑</button></td>
    </tr>`)}function Nt(){if(!s.projekte.length)return u;const e=i`<thead><tr><th>Projekt</th><th>Bohrungen</th><th>geprüft</th><th>geändert</th><th></th></tr></thead>`,n=s.projekte.slice($n);return i`
    <section class="zuletzt">
      <h3>Zuletzt bearbeitet</h3>
      <table class="tabelle kompakt">${e}<tbody>${kn(s.projekte.slice(0,$n))}</tbody></table>
      ${n.length?i`<details class="still"><summary>Alle ${s.projekte.length} Projekte</summary>
        <table class="tabelle kompakt">${e}<tbody>${kn(n)}</tbody></table></details>`:u}
    </section>`}function At(){const e=s.info?.hauptbeispiel;return e?i`
    <section class="hauptbeispiel">
      <div>
        <h3>Beispielvortrieb der Ground Family</h3>
        <p class="leise">16 Bohrungen entlang eines erfundenen Vortriebs: hier das Baugrundmodell, in GroundTunnel die
          Ringe und die Daten der Maschine, in GroundML das daraus Gelernte – dasselbe Beispiel in allen drei Apps; der
          Schalter oben wechselt mit ihm.</p>
      </div>
      <button class="primaer" ?disabled=${!!s.auftrag} @click=${()=>Xe(e.name)}>Beispiel öffnen</button>
    </section>`:u}function Pt(){const e=s.auftrag,n=s.info?.beispiele??[];return i`
    <details class="still beispiele">
      <summary>Beispiele ausprobieren</summary>
      <div class="zwei-spalten">
        <div>
          <h4 class="klein">Gutachten ${m("beispiele")}</h4>
          <ul class="auswahl-liste">
            ${n.filter(t=>!t.standort).map(t=>i`
              <li><button class="link" ?disabled=${!!e} @click=${()=>Xe(t.name)}>${t.titel}</button></li>`)}
          </ul>
        </div>
        <div>
          <h4 class="klein">Standort <span class="leise">(Bohrungen der Länder: Abfrage im Schritt Lage, mit Netz)</span></h4>
          <ul class="auswahl-liste">
            ${n.filter(t=>t.standort).map(t=>i`
              <li><button class="link" ?disabled=${!!e} @click=${()=>Xe(t.name)}>${t.titel}</button></li>`)}
          </ul>
        </div>
      </div>
    </details>`}function Kt(){return i`
    <div class="seite-mitte start">
      <header class="start-titel">
        <h1>Baugrund verstehen.</h1>
        <p>Bohrungen aus dem Gutachten oder vom Standort – geprüft, in 3D, im Vergleich mit den Bohrungen der Länder.</p>
      </header>
      <div class="wege">
        ${Et()}
        ${Mt()}
      </div>
      ${At()}
      ${Nt()}
      ${Pt()}
      ${s.info?i`<p class="leise klein impressum">GroundModel ${s.info.version} · Ground Family ·
        <a href="dienste.html" target="_blank" rel="noopener">Dienste der Länder</a> ·
        <a href="viewer.html" target="_blank" rel="noopener">Viewer allein</a> · freie Software unter
        <a href=${`${s.info.quellcode}/blob/main/LICENSE`} target="_blank" rel="noopener">${s.info.lizenz}</a> ·
        <a href=${s.info.quellcode} target="_blank" rel="noopener">Quellcode</a><br>Die App extrahiert und schlägt vor;
        die Interpretation und Freigabe bleibt beim Geotechniker.</p>`:u}
    </div>`}const Be="Deutschland · ETRS89 / UTM (amtlich)",ne="Deutschland · Gauß-Krüger (alt)",xe=[{code:25832,name:"ETRS89 / UTM Zone 32N",gruppe:Be,e:[22e4,101e4],n:[503e4,614e4],hinweis:"Rechtswert 6-stellig, die meisten Länder"},{code:25833,name:"ETRS89 / UTM Zone 33N",gruppe:Be,e:[15e4,7e5],n:[509e4,613e4],hinweis:"Rechtswert 6-stellig, Osten (Berlin, Brandenburg, Sachsen, MV)"},{code:4647,name:"ETRS89 / UTM 32N mit Zone (32…)",gruppe:Be,e:[3223e4,33e6],n:[52e5,614e4],hinweis:"Rechtswert 8-stellig, beginnt mit 32"},{code:5650,name:"ETRS89 / UTM 33N mit Zone (33…)",gruppe:Be,e:[3315e4,3354e4],n:[52e5,613e4],hinweis:"Rechtswert 8-stellig, beginnt mit 33"},{code:31466,name:"DHDN / Gauß-Krüger Zone 2",gruppe:ne,e:[23e5,27e5],n:[52e5,613e4],hinweis:"Rechtswert 7-stellig, beginnt mit 2"},{code:31467,name:"DHDN / Gauß-Krüger Zone 3",gruppe:ne,e:[33e5,37e5],n:[52e5,613e4],hinweis:"Rechtswert 7-stellig, beginnt mit 3"},{code:31468,name:"DHDN / Gauß-Krüger Zone 4",gruppe:ne,e:[43e5,47e5],n:[52e5,613e4],hinweis:"Rechtswert 7-stellig, beginnt mit 4"},{code:31469,name:"DHDN / Gauß-Krüger Zone 5",gruppe:ne,e:[531e4,57e5],n:[52e5,613e4],hinweis:"Rechtswert 7-stellig, beginnt mit 5"},{code:2398,name:"Krassowski (42/83) / Gauß-Krüger Zone 4",gruppe:ne,e:[43e5,47e5],n:[52e5,613e4],hinweis:"neue Länder vor ETRS89, Rechtswert beginnt mit 4"},{code:2399,name:"Krassowski (42/83) / Gauß-Krüger Zone 5",gruppe:ne,e:[53e5,57e5],n:[52e5,613e4],hinweis:"neue Länder vor ETRS89, Rechtswert beginnt mit 5"},{code:3068,name:"DHDN / Soldner Berlin",gruppe:"Deutschland · andere",e:[-4e4,9e4],n:[-4e4,8e4],hinweis:"Berlin, alte Katasterkoordinaten (5-stellig)"},{code:2056,name:"CH1903+ / LV95",gruppe:"Schweiz",e:[245e4,287e4],n:[103e4,134e4],hinweis:"E 2 xxx xxx, N 1 xxx xxx"},{code:21781,name:"CH1903 / LV03",gruppe:"Schweiz",e:[45e4,87e4],n:[3e4,34e4],hinweis:"Y 6-stellig, X 5–6-stellig (alt)"},{code:31254,name:"MGI / Austria GK West",gruppe:"Österreich",e:[-11e4,17e4],n:[11e4,34e4],hinweis:"Rechtswert um 0 (±), Hochwert ohne 5 000 000"},{code:31255,name:"MGI / Austria GK Central",gruppe:"Österreich",e:[-16e4,17e4],n:[9e4,46e4],hinweis:"Rechtswert um 0 (±), Hochwert ohne 5 000 000"},{code:31256,name:"MGI / Austria GK East",gruppe:"Österreich",e:[-16e4,1e5],n:[1e5,48e4],hinweis:"Rechtswert um 0 (±), Hochwert ohne 5 000 000"},{code:31257,name:"MGI / Austria GK M28 (BMN)",gruppe:"Österreich",e:[4e4,32e4],n:[11e4,34e4],hinweis:"Bundesmeldenetz West"},{code:31258,name:"MGI / Austria GK M31 (BMN)",gruppe:"Österreich",e:[29e4,62e4],n:[9e4,46e4],hinweis:"Bundesmeldenetz Mitte"},{code:31259,name:"MGI / Austria GK M34 (BMN)",gruppe:"Österreich",e:[59e4,85e4],n:[1e5,48e4],hinweis:"Bundesmeldenetz Ost"},{code:32632,name:"WGS 84 / UTM Zone 32N",gruppe:"GPS (WGS 84)",e:[22e4,101e4],n:[503e4,614e4],hinweis:"wie ETRS89 / UTM 32N (Abweichung < 1 m)"},{code:32633,name:"WGS 84 / UTM Zone 33N",gruppe:"GPS (WGS 84)",e:[15e4,7e5],n:[509e4,613e4],hinweis:"wie ETRS89 / UTM 33N (Abweichung < 1 m)"}],Tt=new Map(xe.map(e=>[e.code,e]));function on(e){return e?Tt.get(e)??null:null}function un(e){if(!e)return"ohne System (lokal)";const n=on(e);return n?`EPSG ${e} · ${n.name}`:`EPSG ${e} (nicht in der Liste)`}const Xn=(e,n,t)=>n>=e.e[0]&&n<=e.e[1]&&t>=e.n[0]&&t<=e.n[1];function jt(e,n){return e===null||n===null||!Number.isFinite(e)||!Number.isFinite(n)?[]:xe.filter(t=>t.gruppe!=="GPS (WGS 84)"&&Xn(t,e,n))}function Yn(e,n,t){if(n===null||t===null||!Number.isFinite(n)||!Number.isFinite(t))return null;const a=jt(n,t),l=a.slice(0,3).map(o=>`${o.code} (${o.name})`).join(", ");if(!e)return a.length?{ok:!1,text:`Kein System gewählt – die Werte passen zu ${l}.`}:null;const r=on(e);return r?Xn(r,n,t)?{ok:!0,text:`passt zu EPSG ${e} (${r.hinweis})`}:{ok:!1,text:a.length?`Rechts-/Hochwert passen nicht zu EPSG ${e} (${r.hinweis}), aber zu ${l}.`:"Rechts-/Hochwert passen zu keinem System der Liste – Ziffern prüfen (z. B. fehlende Zonenkennung)."}:{ok:!1,text:`EPSG ${e} ist nicht in der Liste – bitte prüfen.`}}function cn(e,n,t="Koordinatensystem"){const a=[...new Set(xe.map(r=>r.gruppe))],l=e!==null&&!on(e);return i`
    <select class="epsg" aria-label=${t} title=${un(e)}
      @change=${r=>{const o=r.target.value;n(o===""?null:Number(o))}}>
      <option value="" .selected=${e===null}>– ohne (lokal) –</option>
      ${l?i`<option value=${String(e)} .selected=${!0}>EPSG ${e} – nicht in der Liste ⚠</option>`:u}
      ${a.map(r=>i`
        <optgroup label=${r}>
          ${xe.filter(o=>o.gruppe===r).map(o=>i`
            <option value=${String(o.code)} .selected=${o.code===e}>${o.code} · ${o.name}</option>`)}
        </optgroup>`)}
    </select>`}const me=(e,n=2)=>e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n});function et(e){for(const n of[.5,1,2,5,10,20,50,100])if(e/n<=12)return n;return 200}function Ot(e,n){const t=Math.max(1,...e.map(c=>c.bis)),a=12,l=(n.hoehe-a-14)/t,r=34,o=46,d=et(t),h=[];for(let c=0;c<=t+1e-9;c+=d)h.push(c);return i`<svg class="saeule" viewBox="0 0 150 ${n.hoehe}" width="150" height=${n.hoehe} role="img" aria-label="Bohrsäule">
    <defs>
      <pattern id="schraffur-warn" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill="#e6e6e6"></rect><line x1="0" y1="0" x2="0" y2="6" stroke="#f0a33a" stroke-width="3"></line>
      </pattern>
    </defs>
    ${h.map(c=>K`
      <line x1=${r-5} x2=${r} y1=${a+c*l} y2=${a+c*l} class="achse"></line>
      <text x=${r-7} y=${a+c*l+3} class="achse-text" text-anchor="end">${me(c,d<1?1:0)}</text>`)}
    <line x1=${r} x2=${r} y1=${a} y2=${a+t*l} class="achse"></line>
    ${e.map(c=>K`
      <g class=${`schicht ${c.k===n.gewaehlt?"gewaehlt":""} ${c.warn?"warn":""}`} @click=${()=>n.waehlen?.(c.k)}>
        <title>${c.titel}</title>
        <rect x=${r+4} y=${a+c.von*l} width=${o} height=${Math.max(1,(c.bis-c.von)*l)}
          fill=${c.warn?"url(#schraffur-warn)":c.farbe}></rect>
        ${c.geprueft?K`<text x=${r+o+9} y=${a+(c.von+c.bis)/2*l+4} class="haken">✓</text>`:u}
        ${(c.bis-c.von)*l>11?K`<text x=${r+o+22} y=${a+c.bis*l-2} class="tiefe">${me(c.bis)}</text>`:u}
      </g>`)}
  </svg>`}function Ft(e,n){const t=[...e.bohrungen].sort((p,y)=>p.x-y.x||p.y-y.y);if(!t.length)return u;const a=new Map(e.einheiten.map(p=>[p.name,p.farbe])),l=Math.max(...t.map(p=>p.gok)),r=Math.min(...t.map(p=>p.endteufe_nhn)),o=p=>Math.min(p.endteufe_nhn,...p.einheiten.filter(y=>y.status==="vorhanden").map(y=>y.uk_modell)),d=22,h=44,c=Math.max(38,Math.min(70,900/t.length)),z=h+t.length*c+10,g=(n.hoehe-d-10)/Math.max(1,l-r),k=p=>d+(l-p)*g,S=et(l-r),D=[];for(let p=Math.ceil(r/S)*S;p<=l+1e-9;p+=S)D.push(p);return i`<svg class="einheitenprofil" viewBox="0 0 ${z} ${n.hoehe}" width=${z} height=${n.hoehe} role="img"
      aria-label="Einheiten je Bohrung">
    <defs><pattern id="schraffur-endteufe" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#14171c" fill-opacity="0.35"></rect><line x1="0" y1="0" x2="0" y2="6" stroke="#14171c" stroke-width="3"></line>
    </pattern></defs>
    ${D.map(p=>K`
      <line x1=${h-4} x2=${z} y1=${k(p)} y2=${k(p)} class="raster"></line>
      <text x=${h-6} y=${k(p)+3} class="achse-text" text-anchor="end">${me(p,S<1?1:0)}</text>`)}
    ${t.map((p,y)=>{const j=h+y*c+c*.2,R=c*.6;return K`
        <text x=${j+R/2} y=${d-8} class="code" text-anchor="middle">${p.code}</text>
        ${p.einheiten.filter(G=>G.status==="vorhanden"&&G.ok_modell-G.uk_modell>.001).map(G=>K`
          <rect x=${j} y=${k(G.ok_modell)} width=${R} height=${Math.max(.8,(G.ok_modell-G.uk_modell)*g)}
            fill=${a.get(G.einheit)??"#ccc"} class=${`einheit ${n.gewaehlt===G.einheit?"gewaehlt":""}`}
            @click=${()=>n.waehlen?.(G.einheit)}>
            <title>${p.code}: ${G.einheit} ${me(G.ok_modell)} bis ${me(G.uk_modell)} m NHN</title>
          </rect>`)}
        ${p.endteufe_nhn-o(p)>.01?K`<rect x=${j} y=${k(p.endteufe_nhn)} width=${R} height=${(p.endteufe_nhn-o(p))*g}
          fill="url(#schraffur-endteufe)" class="extrapoliert"></rect>`:u}
        <line x1=${j-3} x2=${j+R+3} y1=${k(p.endteufe_nhn)} y2=${k(p.endteufe_nhn)} class="endteufe"></line>`})}
  </svg>`}let De="";const Me=new Map;let Le=null,Re="",V=.5;const Ee=(e,n=2)=>e==null?"":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n}),Rt=()=>(s.z?.sondierungen??[]).find(e=>e.id===De)??null;async function Ht(e){De=e,s.bid="",b(),await dn(e,!0)}async function dn(e,n=!1){if(!s.sig||!n&&Me.has(e))return;const t=await w(()=>$.sondierung(s.sig,e));t&&(Me.set(e,t),b())}function ue(e,n,t){return Me.delete(e.id),f([{op:"sondierung",sondierung:e.id,feld:n,wert:t}]).then(()=>dn(e.id,!0))}function It(e){return e.entfernt?i`<span class="zeichen raus" title="nicht im Projekt">–</span>`:e.werte_n?e.geprueft?i`<span class="zeichen ok" title="geprüft">✓</span>`:i`<span class="zeichen" title="noch zu prüfen">○</span>`:i`<span class="zeichen warn" title="ohne Werte (nur Code und Seite gelesen)">⚠</span>`}function Vt(){const e=s.z?.sondierungen??[];if(!e.length)return u;const[n,t]=s.z.pruefstand.sondierungen??[0,0];return i`
    <h4 class="sondierungen-kopf">Sondierungen <span class="leise klein">${n}/${t} geprüft</span> ${m("sondierungen")}</h4>
    <ul class="bliste" role="listbox" aria-label="Sondierungen">
      ${e.map(a=>i`
        <li role="option" aria-selected=${String(a.id===De)} class=${`${a.id===De?"aktiv":""} ${a.entfernt?"raus":""}`}
          @click=${()=>Ht(a.id)}>
          ${It(a)}
          <span class="name">${a.code}</span>
          <span class="wert klein">${a.art}${a.werte_n?` · ${a.werte_n}`:""}</span>
        </li>`)}
    </ul>`}function Wt(e){const n=e[2];return n&&typeof n=="object"?[Number(e[0]),Number(e[1]),n.wert,n.zensiert]:[Number(e[0]),Number(e[1]),n==null?null:Number(n),!1]}function Ut(e,n){const o=e.art.toUpperCase().startsWith("DP")||e.art.toUpperCase()==="SRS",d=Math.max(e.endtiefe??0,...n.werte.map(p=>Number(o?p[1]:p[0])||0),1),h=p=>22+p/d*392;if(o){const p=n.werte.map(Wt),[y,j]=Object.entries(n.einheiten)[0]??["N10","Schläge/10 cm"],R=Math.ceil(Math.max(10,...p.map(M=>M[2]??0))/10)*10,G=M=>34+M/R*258,pt=p.map(([M,H,X])=>X===null?"":`M${G(X)},${h(M)} V${h(H)}`).join(" "),mt=p.slice(1).map(([M,,H],X)=>H===null||p[X][2]===null?"":`M${G(p[X][2])},${h(M)} H${G(H)}`).join(" ");return K`<svg class="sondierung-kurve" viewBox=${"0 0 300 420"} role="img" aria-label=${`${e.code}: ${y} über der Tiefe`}>
      ${Array.from({length:R/(R>60?20:10)+1},(M,H)=>H*(R>60?20:10)).map(M=>K`
        <line x1=${G(M)} x2=${G(M)} y1=${22} y2=${414} class="gitter"/>
        <text x=${G(M)} y=${16} text-anchor="middle">${M}</text>`)}
      ${Array.from({length:Math.floor(d)+1},(M,H)=>K`<text x=${30} y=${h(H)+3} text-anchor="end">${H}</text>`)}
      <path d=${`${pt} ${mt}`} class="treppe"/>
      ${p.filter(M=>M[3]).map(([M,H,X])=>K`<text x=${G(X??0)+3} y=${(h(M)+h(H))/2+3} class="zensiert">&gt;</text>`)}
      <text x=${34} y=${418} class="achse">${y} [${j}] · Tiefe [m]</text>
    </svg>`}const c=n.werte.map(p=>[Number(p[0]),p[1]===null?null:Number(p[1]),p[2]===null||p[2]===void 0?null:Number(p[2])]),z=Math.max(1,...c.map(p=>p[1]??0)),g=Math.max(1,...c.map(p=>p[2]??0)),k=p=>34+p/z*258,S=p=>34+p/g*258,D=(p,y)=>c.filter(j=>j[y]!==null).map((j,R)=>`${R?"L":"M"}${p(j[y])},${h(j[0])}`).join(" ");return K`<svg class="sondierung-kurve" viewBox=${"0 0 300 420"} role="img" aria-label=${`${e.code}: q_c über der Tiefe`}>
    ${Array.from({length:Math.floor(d)+1},(p,y)=>K`<text x=${30} y=${h(y)+3} text-anchor="end">${y}</text>`)}
    <path d=${D(k,1)} class="qc"/><path d=${D(S,2)} class="fs"/>
    <text x=${34} y=${16} class="achse">q_c bis ${Ee(z,1)}</text>
    <text x=${292} y=${16} text-anchor="end" class="achse fs">f_s bis ${Ee(g,1)}</text>
  </svg>`}function te(e,n,t=u){return i`<label class="feld"><span>${e}</span>${n}${t}</label>`}async function Ct(e){if(e.seite===null||!s.z?.dokumente[e.dokument_index]?.pdf)return;const n=`${s.sig}/${e.dokument_index}/${e.seite}`;if(Le?.schluessel===n||Re===n)return;Re=n;const t=await w(()=>$.seite(s.sig,e.dokument_index,e.seite-1));Re="",t&&(Le={schluessel:n,daten:t},b())}function Zt(e,n){Ct(e);const t=Le?.schluessel===`${s.sig}/${e.dokument_index}/${e.seite}`?Le.daten:null,a=n?.beleg?.bbox;return i`
    <aside class="quelle-spalte">
      <div class="saeule-rahmen">${n?Ut(e,n):i`<p class="leise klein">Werte werden geladen …</p>`}</div>
      ${!s.z?.dokumente[e.dokument_index]?.pdf||e.seite===null?u:i`<div class="pdf-rahmen">
        <div class="pdf-kopf"><b>Quelle im PDF</b> <span class="leise klein">S. ${e.seite}</span>
          <span class="fueller"></span>
          <button class="symbol" title="kleiner" @click=${()=>{V=Math.max(.25,V/1.4),b()}}>−</button>
          <button class="symbol" title="größer" @click=${()=>{V=Math.min(1.5,V*1.4),b()}}>+</button>
        </div>
        ${t?i`
          <div class="pdf-seite">
            <div class="pdf-flaeche" style=${`width:${t.breite_pt*t.px_je_pt*V}px;height:${t.hoehe_pt*t.px_je_pt*V}px`}>
              <img src=${t.url} alt=${`Seite ${e.seite}`} draggable="false">
              ${a&&a.length===4?i`<div class="bbox saeule-bbox" style=${`left:${a[0]*t.px_je_pt*V}px;top:${a[1]*t.px_je_pt*V}px;width:${(a[2]-a[0])*t.px_je_pt*V}px;height:${(a[3]-a[1])*t.px_je_pt*V}px`}></div>`:u}
            </div>
          </div>`:i`<p class="leise klein">Seite wird geladen …</p>`}
      </div>`}
    </aside>`}function qt(){const e=Rt();if(!e)return null;const n=Me.get(e.id);n||dn(e.id);const t=(a,l,r)=>i`<input type="number" step=${r}
    .value=${v(l===null?"":String(l))} @change=${o=>ue(e,a,o.target.value.trim()||null)}>`;return i`
    <section class="bohrung-detail sondierung-detail">
      <div class="kopfzeile">
        <h3>${e.code} <span class="leise klein">${e.art} · ${e.form}${e.seite?` · S. ${e.seite}`:""} · ${e.dokument}</span></h3>
      </div>
      <div class="felder">
        ${te("GOK [m NHN]",t("gok",e.gok,"0.01"),i`<span class="leise klein">${e.gok_quelle}</span>`)}
        ${te("Endtiefe [m]",i`<output>${Ee(e.endtiefe)}</output>`,i`<span class="leise klein">${e.endtiefe_aus}</span>`)}
        ${te("Rechtswert",t("x",e.x,"0.01"))}
        ${te("Hochwert",t("y",e.y,"0.01"),e.lage_aus?i`<span class="leise klein">${e.lage_aus}</span>`:u)}
        ${te("Werte",i`<output>${e.werte_n}${e.n10_max!==null?` · N10 max ${e.n10_max}`:""}${e.zensiert?` · ${e.zensiert} über der Achse`:""}</output>`)}
        ${te("Quelle",i`<output>${e.quelle}${e.konfidenz!==null?` · Konfidenz ${Ee(e.konfidenz)}`:""}</output>`)}
      </div>
      ${e.hinweise.length?i`<p class="hinweise">ℹ ${e.hinweise.join(" · ")}</p>`:u}
      <p class="klein leise">Lage: Rechts-/Hochwert eingeben oder im Schritt Lage einen Punkt auf dem gesperrten Plan setzen.
        Die Werte bleiben, wie sie im PDF stehen.</p>
      <div class="detail-fuss">
        <button class="primaer" ?disabled=${e.geprueft||e.entfernt} @click=${()=>ue(e,"geprueft",!0)}>✓ Geprüft</button>
        <button class="leise-knopf" ?disabled=${!e.geprueft} @click=${()=>ue(e,"geprueft",!1)}>Prüfung zurücknehmen</button>
        <span class="fueller"></span>
        ${e.entfernt?i`<button @click=${()=>ue(e,"modell",!0)}>wiederherstellen</button>`:i`<button class="gefahr" @click=${()=>ue(e,"modell",!1)}>🗑 Aus dem Projekt entfernen</button>`}
      </div>
    </section>
    ${Zt(e,n)}`}const Ne=(e,n=2)=>e==null?"":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n}),Ye=e=>{const n=e.target.value.trim().replace(",",".");return n===""?null:Number(n)},Jt=[["boden","Böden"],["organisch","Organisch"],["geologisch","Geologische Benennung"],["fels","Fels"],["anthropogen","Anthropogen"],["unbekannt","Nicht klassifiziert"]];let Ae=null,He="",W=.5,wn=!1;function nt(){return s.z?.plausibilitaet??[]}function tt(e){return nt().find(n=>n.id===e)?.befunde??[]}function Pe(e){const n=we(),t=n.findIndex(l=>l.id===s.bid),a=n[Math.min(n.length-1,Math.max(0,t+e))];a&&Oe(a.id)}function it(){const e=we(),n=sn(e.findIndex(t=>t.id===s.bid));n&&Oe(n)}async function at(){const e=s.bid;if(!await f([{op:"bohrung_pruefen",id:e,wert:!0}],{leise:!0}))return;const n=sn(we().findIndex(t=>t.id===e));n&&n!==e&&await Oe(n)}async function vn(e){const n=s.z.pruefstand,t=e?`Alle Schichten aller ${n.bohrungen[1]} Bohrungen gesammelt bestätigen? Der Prüfbericht weist sie als „gesammelt bestätigt“ aus. Schichten ohne Bodenart bleiben offen.`:"Die Prüfung aller Bohrungen zurücknehmen?";confirm(t)&&await f([{op:"alle_pruefen",wert:e}])}window.addEventListener("keydown",e=>{if(s.schritt!=="bohrungen"||e.ctrlKey||e.metaKey||e.altKey||e.target?.closest?.("input, select, textarea, [contenteditable]"))return;const t=e.key.toLowerCase();if(e.key==="ArrowDown"||t==="j")Pe(1);else if(e.key==="ArrowUp"||t==="k")Pe(-1);else if(t==="n")it();else if(t==="g")at();else return;e.preventDefault()});async function Qt(e,n){const t=Number(e.id.split(":")[0]),a=(n[0]?.quelle.seite??e.seite)-1,l=`${s.sig}/${t}/${a}`;if(Ae?.schluessel===l||He===l||!s.z?.dokumente[t]?.pdf)return;He=l;const r=await w(()=>$.seite(s.sig,t,a));He="",r&&(Ae={schluessel:l,daten:r},b())}function Xt(e){return e.entfernt?i`<span class="zeichen raus" title="nicht im Modell">–</span>`:e.offen>0?i`<span class="zeichen warn" title=${`${e.offen} Schicht(en) nicht klassifiziert`}>⚠</span>`:e.schichten_n&&e.schichten_geprueft===e.schichten_n?i`<span class="zeichen ok" title="alle Schichten geprüft">✓</span>`:i`<span class="zeichen" title="noch zu prüfen">○</span>`}function Yt(e){const n=tt(e.id);if(!n.length)return u;const t=n.some(l=>l.stufe==="warnung"),a=n.map(l=>`${l.stufe==="warnung"?"Warnung":"Hinweis"}: ${l.text}`).join(`
`);return i`<span class=${`klein ${t?"warn":"leise"}`} title=${a}>${t?"⚠":"ℹ"}\u00a0${n.length}</span>`}function ei(e){const n=tt(e.id);if(!n.length)return u;const t=n.filter(r=>r.stufe==="warnung").length,a=n.filter(r=>r.stufe==="hinweis").length,l=[t?`${t} Warnung(en)`:"",a?`${a} Hinweis(e)`:""].filter(Boolean).join(", ");return i`
    <details class="still" ?open=${t>0}>
      <summary class=${t?"warn":""}>${t?"⚠":"ℹ"} Plausibilität (${n.length}): ${l}</summary>
      <ul class="dienste klein">
        ${n.map(r=>i`
          <li class=${r.stufe==="warnung"?"warn":"leise"}>
            ${r.stufe==="warnung"?"⚠ Warnung":"ℹ Hinweis"}: ${r.text}
          </li>`)}
      </ul>
    </details>`}function zn(){const e=s.z.bohrungen,n=we(),t=e.filter(a=>a.entfernt);return i`
    <aside class="bohrliste-app">
      <input class="suche" type="search" placeholder="Bohrung suchen …" .value=${s.filter}
        @input=${a=>{s.filter=a.target.value,b()}}>
      <ul class="bliste" role="listbox" aria-label="Bohrungen">
        ${n.map(a=>i`
          <li role="option" aria-selected=${String(a.id===s.bid)} class=${a.id===s.bid?"aktiv":""}
            @click=${()=>Oe(a.id)}>
            ${Xt(a)}
            <span class="name">${a.code} ${Yt(a)}</span>
            <span class="wert">${a.schichten_geprueft}/${a.schichten_n}</span>
            <button class="symbol leise-knopf" title="Aus dem Modell entfernen" aria-label=${`${a.code} entfernen`}
              @click=${l=>{l.stopPropagation(),f([{op:"entfernen",id:a.id}])}}>🗑</button>
          </li>`)}
      </ul>
      ${t.length?i`
        <details class="entfernt" ?open=${wn} @toggle=${a=>{wn=a.target.open}}>
          <summary>Entfernt / nicht im Modell (${t.length}) ${m("entfernen")}</summary>
          <ul class="bliste">
            ${t.map(a=>i`
              <li class="raus">
                <span class="name">${a.code}</span>
                <span class="wert klein">${a.doppelt_in?"doppelt":a.schichten_n?"":"ohne Schichten"}</span>
                <button class="link klein" ?disabled=${!a.schichten_n} @click=${()=>f([{op:"wiederherstellen",id:a.id}])}>wiederherstellen</button>
              </li>`)}
          </ul>
        </details>`:u}
      ${Vt()}
      <p class="leise klein tasten">↑/↓ blättern · N nächste offene · G alle Schichten geprüft und weiter</p>
    </aside>`}function Bn(){const e=s.z.pruefstand,[n,t]=e.bohrungen,[a,l]=e.schichten,r=nt().flatMap(h=>h.befunde),o=r.filter(h=>h.stufe==="warnung").length,d=r.filter(h=>h.stufe==="hinweis").length;return i`
    <div class="pruefleiste">
      ${s.z.lesefehler.map(h=>i`<p class="warn klein lesefehler">⚠ ${h}</p>`)}
      <div class="balken"><span>Bohrungen geprüft <b>${n}/${t}</b></span><progress max=${t||1} value=${n}></progress></div>
      <div class="balken"><span>Schichten geprüft <b>${a}/${l}</b></span><progress max=${l||1} value=${a}></progress></div>
      <span class=${`plakette ${e.unklassifiziert_offen?"warn":"ok"}`}>
        ${e.unklassifiziert_offen?`⚠ ${e.unklassifiziert_offen} Schicht(en) nicht klassifiziert`:"✓ keine offenen Warnungen"}</span>
      ${m("warnung")}
      <span class=${`klein ${o?"warn":"leise"}`}>Plausibilität: ${o} Warnungen, ${d} Hinweise</span>
      <span class="fueller"></span>
      ${m("pruefstand")}
      <button @click=${()=>vn(!0)} ?disabled=${n===t&&a===l}>✓ Alle Bohrungen bestätigen</button>
      <button class="leise-knopf" @click=${()=>vn(!1)} ?disabled=${!a}>Zurücknehmen</button>
      ${m("alle_pruefen")}
    </div>`}function Y(e,n,t){return i`<label class="feld"><span>${e}${t?m(t):u}</span>${n}</label>`}function ni(e){const n=Yn(e.epsg,e.x,e.y);return n&&!n.ok?i`<p class="hinweise warn">⚠ ${n.text}</p>`:u}function ti(e){const n=we(),t=n.findIndex(l=>l.id===e.id),a=l=>r=>f([{op:"bohrung",id:e.id,feld:l,wert:Ye(r)}]);return i`
    <div class="detail-kopf">
      <div class="titelzeile">
        <h2>${e.code}</h2>
        <span class="leise">${e.dokument} · Seite ${e.seite}${e.doppelt_in?` · doppelt (auch in ${e.doppelt_in})`:""}</span>
        <span class="fueller"></span>
        <button title="Vorherige Bohrung (↑)" ?disabled=${t<=0} @click=${()=>Pe(-1)}>↑ Vorherige</button>
        <button title="Nächste Bohrung (↓)" ?disabled=${t>=n.length-1} @click=${()=>Pe(1)}>↓ Nächste</button>
        <button title="Nächste Bohrung mit offenen Schichten (N)" ?disabled=${!sn(t)} @click=${it}>⚠ Nächste offene</button>
      </div>
      <div class="felder">
        ${Y("GOK [m NHN]",i`<input type="number" step="0.01" .value=${v(e.gok===null?"":String(e.gok))}
            placeholder="unbekannt" @change=${a("gok")}>
            <small class=${e.gok_quelle==="manuell"||e.gok_quelle==="DGM"?"manuell":"leise"}>${e.gok_quelle||"fehlt"}</small>`,"gok")}
        ${Y("Endteufe [m]",i`<output>${Ne(e.endteufe)}</output>`)}
        ${Y("Rechtswert",i`<input type="number" step="0.01" .value=${v(e.x===null?"":String(e.x))} @change=${a("x")}>`,"koordinaten")}
        ${Y("Hochwert",i`<input type="number" step="0.01" .value=${v(e.y===null?"":String(e.y))} @change=${a("y")}>`)}
        ${Y("Koordinatensystem (EPSG)",cn(e.epsg,l=>f([{op:"bohrung",id:e.id,feld:"epsg",wert:l}])),"epsg")}
        ${Y("Ø Säule [m]",i`<input type="number" step="0.1" min="0" class="kurz" placeholder=${`auto ${Ne(s.z.durchmesser??s.z.durchmesser_auto,1)}`}
            .value=${v(e.durchmesser===null?"":String(e.durchmesser))} @change=${a("durchmesser")}>`,"durchmesser")}
        ${Y("Grundwasser",i`<output>${e.grundwasser||"–"}</output>`)}
      </div>
      ${ni(e)}
      ${ei(e)}
      ${e.hinweise.length?i`<p class="hinweise">ℹ ${e.hinweise.join(" · ")}</p>`:u}
    </div>`}function ii(e,n){const t=s.z.klassen,a=t.some(l=>l.klasse===n.bodenart);return i`
    <span class="farbfeld" style=${`background:${n.farbe}`}></span>
    <select aria-label="Bodenart" @change=${l=>f([{op:"schicht",id:e.id,k:n.k,feld:"bodenart",wert:l.target.value}])}>
      ${a?u:i`<option .selected=${!0} value=${n.bodenart}>${n.bodenart}</option>`}
      ${Jt.map(([l,r])=>i`
        <optgroup label=${r}>
          ${t.filter(o=>o.art===l).map(o=>i`
            <option value=${o.klasse} .selected=${o.klasse===n.bodenart}>${o.name}${o.din4023?` (${o.din4023})`:""}</option>`)}
        </optgroup>`)}
    </select>`}function ai(e,n){return i`
    <table class="tabelle schichten">
      <thead><tr>
        <th title="geprüft">✓ ${m("geprueft")}</th><th>von [m] ${m("tiefe")}</th><th>bis [m]</th>
        <th>Bodenart ${m("bodenart")}</th><th>Beschreibung (PDF)</th><th>nach Norm ${m("norm")}</th>
      </tr></thead>
      <tbody>
        ${n.map(t=>i`
          <tr class=${[t.offen?"warn":"",t.korrigiert?"korrigiert":"",t.k===s.k?"gewaehlt":""].join(" ")}
            @click=${()=>{s.k=t.k,b()}}>
            <td><input type="checkbox" .checked=${v(t.geprueft)} aria-label="geprüft"
              @change=${a=>f([{op:"schicht",id:e.id,k:t.k,feld:"geprueft",wert:a.target.checked}],{leise:!0})}></td>
            <td><input type="number" step="0.01" min="0" class="tief" .value=${v(String(t.von))}
              @change=${a=>f([{op:"schicht",id:e.id,k:t.k,feld:"oben",wert:Ye(a)}])}></td>
            <td><input type="number" step="0.01" min="0" class="tief" .value=${v(String(t.bis))}
              @change=${a=>f([{op:"schicht",id:e.id,k:t.k,feld:"unten",wert:Ye(a)}])}></td>
            <td class="bodenart">${ii(e,t)}
              ${t.offen?i`<div class="warnung">⚠ nicht klassifiziert</div>`:u}
              ${t.korrigiert?i`<div class="leise klein">korrigiert</div>`:u}</td>
            <td class="beschreibung">${t.beschreibung||i`<span class="leise">– keine Beschreibung –</span>`}
              ${t.hinweise.length?i`<div class="leise klein">${t.hinweise.join(" · ")}</div>`:u}</td>
            <td class="norm">
              ${t.norm.benennung?i`<div>${t.norm.benennung}</div>`:u}
              ${t.norm.din4023?i`<code title="Kurzzeichen nach DIN 4023">${t.norm.din4023}</code>`:u}
              ${t.norm.bodengruppe?i` <code title="Bodengruppe nach DIN 18196">${t.norm.bodengruppe}</code>`:u}
              ${[t.norm.konsistenz,t.norm.lagerung,t.norm.kalk,t.norm.bodenfarbe].filter(Boolean).length?i`<div class="leise klein">${[t.norm.konsistenz,t.norm.lagerung,t.norm.kalk,t.norm.bodenfarbe].filter(Boolean).join(" · ")}</div>`:u}
              ${t.norm.hinweise.length?i`<div class="klein hinweis-norm" title=${t.norm.hinweise.join(`
`)}>ℹ ${t.norm.hinweise[0]}${t.norm.hinweise.length>1?` (+${t.norm.hinweise.length-1})`:""}</div>`:u}
              ${t.vorschlag?i`
                <button class="vorschlag" @click=${a=>{a.stopPropagation(),f([{op:"vorschlag",id:e.id,k:t.k}])}}
                  title=${`Vorschlag nach Norm: ${t.vorschlag.benennung}${t.vorschlag.sicher?"":" (unsicher)"}`}>
                  → ${t.vorschlag.klasse} übernehmen</button>${m("vorschlag")}`:u}
            </td>
          </tr>`)}
      </tbody>
    </table>`}function ri(e,n){Qt(e,n);const t=Number(e.id.split(":")[0]),a=!!s.z.dokumente[t]?.pdf,l=Ae?.schluessel===`${s.sig}/${t}/${(n[0]?.quelle.seite??e.seite)-1}`?Ae.daten:null,r=n.find(c=>c.k===s.k)??null,o=(c,z)=>{if(!c||!l)return u;const g=l.px_je_pt*W;return i`<div class=${`bbox ${z}`} style=${`left:${c[0]*g}px;top:${c[1]*g}px;width:${(c[2]-c[0])*g}px;height:${(c[3]-c[1])*g}px`}></div>`},d=n.map(c=>c.quelle.bbox).filter(c=>!!c&&c.length===4),h=d.length?[Math.min(...d.map(c=>c[0])),Math.min(...d.map(c=>c[1])),Math.max(...d.map(c=>c[2])),Math.max(...d.map(c=>c[3]))]:null;return i`
    <aside class="quelle-spalte">
      <div class="saeule-rahmen">
        ${Ot(n.map(c=>({k:c.k,von:c.von,bis:c.bis,farbe:c.farbe,warn:c.offen,geprueft:c.geprueft,titel:`${Ne(c.von)}–${Ne(c.bis)} m: ${c.bodenart}${c.beschreibung?` – ${c.beschreibung}`:""}`})),{hoehe:420,gewaehlt:s.k,waehlen:c=>{s.k=c,b()}})}
      </div>
      ${a?i`<div class="pdf-rahmen">
        <div class="pdf-kopf"><b>Quelle im PDF</b> ${m("quelle")}
          <span class="fueller"></span>
          ${a?i`<button class="symbol" title="kleiner" @click=${()=>{W=Math.max(.25,W/1.4),b()}}>−</button>
            <button class="symbol" title="größer" @click=${()=>{W=Math.min(1.5,W*1.4),b()}}>+</button>`:u}
        </div>
        ${l?i`
          ${si(h,l.px_je_pt*W)}
          <div class="pdf-seite">
            <div class="pdf-flaeche" style=${`width:${l.breite_pt*l.px_je_pt*W}px;height:${l.hoehe_pt*l.px_je_pt*W}px`}>
              <img src=${l.url} alt=${`Seite ${l.seite+1}`} draggable="false">
              ${o(h,"saeule-bbox")}
              ${o(r?.quelle.bbox,"schicht-bbox")}
            </div>
          </div>`:i`<p class="leise klein">Seite wird geladen …</p>`}
      </div>`:u}
    </aside>`}let Sn="";function si(e,n){const t=`${s.bid}/${W}`;return!e||Sn===t?u:(requestAnimationFrame(()=>{const a=document.querySelector(".pdf-seite");a&&(a.scrollLeft=Math.max(0,e[0]*n-a.clientWidth/3),a.scrollTop=Math.max(0,e[1]*n-40),Sn=t)}),u)}function li(){const e=s.z,n=s.details.get(s.bid),t=e.bohrungen.find(o=>o.id===s.bid),a=t?Number(t.id.split(":")[0]):0,l=!e.dokumente[a]?.pdf,r=s.bid?null:qt();return r?i`<div class="schritt-bohrungen">${Bn()}${zn()}${r}</div>`:i`
    <div class=${`schritt-bohrungen ${l?"ohne-pdf":""}`}>
      ${Bn()}
      ${zn()}
      <section class="bohrung-detail">
        ${t?i`
          ${ti(t)}
          ${n?i`
            ${ai(t,n.schichten)}
            <div class="detail-fuss">
              <button class="primaer" title="Alle Schichten dieser Bohrung als geprüft markieren und zur nächsten offenen (G)"
                @click=${at}>✓ Alle Schichten geprüft – weiter</button>
              <button class="leise-knopf" ?disabled=${!t.schichten_geprueft}
                @click=${()=>f([{op:"bohrung_pruefen",id:t.id,wert:!1}])}>Prüfung zurücknehmen</button>
              <span class="fueller"></span>
              <button class="gefahr" @click=${()=>f([{op:"entfernen",id:t.id}])}>🗑 Aus dem Modell entfernen</button>
            </div>`:i`<p class="leise">Schichten werden geladen …</p>`}`:i`<p class="leise">Links eine Bohrung wählen.</p>`}
      </section>
      ${t&&n?ri(t,n.schichten):i`<aside class="quelle-spalte"></aside>`}
    </div>`}const _=(e,n=2)=>e==null||!Number.isFinite(e)?"":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n}),P=e=>{const n=e.target.value.trim().replace(",",".");return n===""?null:Number(n)};let B=null,Ke="",de="plan",be,en=250,nn=100,tn=100;const Q=new Set;function yn(e){const n=e.unterlage;return n?`${n.sha}/${n.seite}/${n.art}/${JSON.stringify(n.kalibrierung)}`:""}function rt(e){const n=e.unterlage;if(!n)return B=null;if(B&&B.schluessel===yn(e))return B;const t=n.kalibrierung,a=o=>o&&!("n"in o)?o:null,l=a(t?.massstab),r=a(t?.hoehe);return B={schluessel:yn(e),massArt:t?.massstab&&"n"in t.massstab?"n":"strecke",p1:l?{u:l.u1,v:l.v1}:null,p2:l?{u:l.u2,v:l.v2}:null,meter:l?.meter??null,n:t?.massstab&&"n"in t.massstab?t.massstab.n:null,hoeheArt:t?.hoehe?"n"in t.hoehe?"n":"strecke":"gleich",h1:r?{u:r.u1,v:r.v1}:null,h2:r?{u:r.u2,v:r.v2}:null,hoeheMeter:r?.meter??null,hoeheN:t?.hoehe&&"n"in t.hoehe?t.hoehe.n:null,bezug:t?.bezug?{u:t.bezug.u,v:t.bezug.v}:null,x:t?.bezug?.x??null,y:t?.bezug?.y??null,drehung:t?.drehung??0,epsg:t?.epsg??e.viewer.epsg??null},B}function hn(e,n=!1){const t=B,a=e.unterlage;if(!t||!a)return null;let l=null;if(t.massArt==="n"&&t.n&&t.n>0&&(l={n:t.n}),t.massArt==="strecke"&&t.p1&&t.p2&&t.meter&&t.meter>0&&(l={u1:t.p1.u,v1:t.p1.v,u2:t.p2.u,v2:t.p2.v,meter:t.meter}),!l||!t.bezug||t.x===null||t.y===null)return null;let r=null;return a.art==="schnitt"&&t.hoeheArt==="n"&&t.hoeheN&&t.hoeheN>0&&(r={n:t.hoeheN}),a.art==="schnitt"&&t.hoeheArt==="strecke"&&t.h1&&t.h2&&t.hoeheMeter&&t.hoeheMeter>0&&(r={u1:t.h1.u,v1:t.h1.v,u2:t.h2.u,v2:t.h2.v,meter:t.hoeheMeter}),{massstab:l,hoehe:r,bezug:{...t.bezug,x:t.x,y:t.y},drehung:a.art==="plan"?t.drehung:0,epsg:a.art==="plan"?t.epsg:null,gesperrt:n}}function A(){const e=s.z;s.entwurf=hn(e);const n=s.viewer;n&&B&&(n.editor.hilfsmarken({strecke:B.massArt==="strecke"?[B.p1,B.p2]:[],hoehe:B.hoeheArt==="strecke"?[B.h1,B.h2]:[],bezug:B.bezug}),s.entwurf&&n.editor.vorschau(s.entwurf)),b()}async function oi(e){const n=s.viewer;if(!n||!B)return;Ke=e,b();const t=await n.editor.bildpunktWaehlen();if(Ke="",!t||!B||s.z?.unterlage?.kalibrierung?.gesperrt){b();return}B[e]=t,A()}async function _n(e){s.viewer?.editor.waehlenAbbrechen();const n=hn(s.z,e);if(!n){N("Für die Kalibrierung fehlen Maßstab oder Bezugspunkt.","warn");return}await f([{op:"kalibrierung",wert:n}])&&(s.entwurf=null,N(e?"Plan kalibriert und gesperrt – jetzt die Bohrungen ziehen.":"Kalibrierung übernommen.","ok"),await s.viewer?.ansicht(s.z?.unterlage?.art==="schnitt"?"sued":"oben"))}async function ui(e){const n=s.z.unterlage;n?.kalibrierung&&await f([{op:"kalibrierung",wert:{...n.kalibrierung,gesperrt:e}}])}async function ci(e){const n=e.target,t=n.files?.[0];if(n.value="",!t)return;const a=await w(()=>$.unterlage(s.sig,t,de,0),"Unterlage wird gelesen …");a&&(F(a),s.entwurf=null,b(),await Fe(),await s.viewer?.lageModus(!0),await s.viewer?.ansicht(a.unterlage?.art==="schnitt"?"sued":"oben"))}async function Gn(e,n){const t=await w(()=>$.unterlageSeite(s.sig,e,n),"Seite wird gelesen …");t&&(F(t),s.entwurf=null,b(),await Fe(),await s.viewer?.ansicht(n==="schnitt"?"sued":"oben"))}async function di(){if(!confirm("Unterlage mit ihrer Kalibrierung entfernen? Gesetzte Bohrungen behalten ihre Lage."))return;const e=await w(()=>$.unterlageEntfernen(s.sig));e&&(F(e),s.entwurf=null,b(),await Fe())}const U=(e,n,t=!0)=>i`<details class="abschnitt" ?open=${t}><summary>${e}</summary><div class="abschnitt-inhalt">${n}</div></details>`;function ce(e,n,t,a){return i`<button class=${`punkt ${Ke===n?"aktiv":""} ${t?"gesetzt":""}`} ?disabled=${a}
    @click=${()=>oi(n)}>${Ke===n?"… im Plan klicken":t?`${e} ✓`:e}</button>`}function hi(e){const n=Yn(e.epsg,e.x,e.y);return n?i`<p class=${`klein ${n.ok?"ok":"warn"}`}>${n.ok?"✓":"⚠"} ${n.text}</p>`:u}function gi(e){const n=e.unterlage,t=rt(e),a=!!n.kalibrierung?.gesperrt,l=n.art==="plan",r=t.p1&&t.p2?Math.hypot(t.p2.u-t.p1.u,t.p2.v-t.p1.v):null,o=hn(e),d=o?wt(o.massstab,n.mm_pro_px):null,h=e.viewer.bohrungen.filter(c=>c.x!==null&&(l?!/Plan|Viewer/.test(c.quelle):c.gok_bekannt));return i`
    <p class=${`status ${n.kalibrierung?a?"ok":"":"warn"}`}>
      ${n.kalibrierung?i`${a?"🔒 gesperrt · ":""}${pn(n)}${l?` · ${un(n.kalibrierung.epsg)}`:""}`:"nicht kalibriert"}
      ${s.entwurf&&JSON.stringify({...s.entwurf,gesperrt:!1})!==JSON.stringify({...n.kalibrierung??{},gesperrt:!1})?i`<br><span class="leise">Vorschau: ${pn(n,s.entwurf)} (noch nicht übernommen)</span>`:u}
    </p>
    ${a?i`
      <p class="leise klein">Der Plan liegt fest. ${l?"Bohrungen unten mit „Punkte setzen“ in den Plan klicken oder im Viewer ziehen – nur in x/y":"Bohrungen im Viewer ziehen – entlang der Station; die Höhe nur ohne GOK aus dem PDF"}.</p>
      <button @click=${()=>ui(!1)}>🔓 Entsperren (neu kalibrieren)</button>`:i`
      <fieldset class="gruppe">
        <legend>1 · Maßstab ${m("massstab")}</legend>
        <div class="umschalter">
          <label><input type="radio" name="massart" .checked=${t.massArt==="strecke"} @change=${()=>{t.massArt="strecke",A()}}> Strecke messen</label>
          <label><input type="radio" name="massart" .checked=${t.massArt==="n"} @change=${()=>{t.massArt="n",A()}}> 1:n eingeben</label>
        </div>
        ${t.massArt==="strecke"?i`
          <div class="zeile">${ce("Punkt 1","p1",t.p1,!1)}${ce("Punkt 2","p2",t.p2,!1)}</div>
          <div class="zeile">
            <span class="leise klein">${r?`gemessen ${_(r,0)} px`:"zwei Punkte anklicken"}</span>
            <label class="inline">wahre Länge <input type="number" step="0.01" min="0" class="kurz" .value=${v(t.meter===null?"":String(t.meter))}
              @input=${c=>{t.meter=P(c),A()}}> m</label>
          </div>`:i`
          <label class="inline">Maßstab 1: <input type="number" step="1" min="1" class="kurz" .value=${v(t.n===null?"":String(t.n))}
            @input=${c=>{t.n=P(c),A()}}></label>`}
        ${d?i`<p class="leise klein">ergibt 1:${Math.round(d).toLocaleString("de-DE")}</p>`:u}
      </fieldset>
      ${l?u:i`
        <fieldset class="gruppe">
          <legend>Höhenmaßstab ${m("hoehe")}</legend>
          <div class="umschalter">
            <label><input type="radio" name="hoeheart" .checked=${t.hoeheArt==="gleich"} @change=${()=>{t.hoeheArt="gleich",A()}}> wie Länge</label>
            <label><input type="radio" name="hoeheart" .checked=${t.hoeheArt==="n"} @change=${()=>{t.hoeheArt="n",A()}}> 1:n</label>
            <label><input type="radio" name="hoeheart" .checked=${t.hoeheArt==="strecke"} @change=${()=>{t.hoeheArt="strecke",A()}}> messen</label>
          </div>
          ${t.hoeheArt==="n"?i`<label class="inline">Höhe 1: <input type="number" step="1" min="1" class="kurz"
              .value=${v(t.hoeheN===null?"":String(t.hoeheN))} @input=${c=>{t.hoeheN=P(c),A()}}></label>`:u}
          ${t.hoeheArt==="strecke"?i`
            <div class="zeile">${ce("Höhe oben","h1",t.h1,!1)}${ce("Höhe unten","h2",t.h2,!1)}</div>
            <label class="inline">Höhenunterschied <input type="number" step="0.01" min="0" class="kurz"
              .value=${v(t.hoeheMeter===null?"":String(t.hoeheMeter))} @input=${c=>{t.hoeheMeter=P(c),A()}}> m</label>`:u}
        </fieldset>`}
      <fieldset class="gruppe">
        <legend>2 · Bezugspunkt ${m("bezug")}</legend>
        <div class="zeile">${ce("Punkt im Plan wählen","bezug",t.bezug,!1)}</div>
        <div class="zeile">
          <label class="feld schmal"><span>${l?"Rechtswert":"Station [m]"}</span>
            <input type="number" step="0.01" .value=${v(t.x===null?"":String(t.x))} @input=${c=>{t.x=P(c),A()}}></label>
          <label class="feld schmal"><span>${l?"Hochwert":"Höhe [m NHN]"}</span>
            <input type="number" step="0.01" .value=${v(t.y===null?"":String(t.y))} @input=${c=>{t.y=P(c),A()}}></label>
        </div>
        ${l?i`
          <label class="feld breit"><span>Koordinatensystem (EPSG) ${m("epsg")}</span>
            ${cn(t.epsg,c=>{t.epsg=c,A()})}</label>
          ${hi(t)}`:u}
        ${h.length?i`
          <label class="inline klein">oder von Bohrung
            <select @change=${c=>{const z=e.viewer.bohrungen.find(g=>g.id===c.target.value);z&&(t.x=z.x,t.y=l?z.y:z.gok,A())}}>
              <option value="">–</option>
              ${h.map(c=>i`<option value=${c.id}>${c.code}</option>`)}
            </select></label>`:u}
      </fieldset>
      ${l?i`
        <fieldset class="gruppe">
          <legend>3 · Drehung ${m("drehung")}</legend>
          <div class="zeile">
            <label class="inline"><input type="number" step="0.1" class="kurz" .value=${v(String(t.drehung))}
              @input=${c=>{t.drehung=P(c)??0,A()}}> ° gegen den Uhrzeigersinn</label>
          </div>
        </fieldset>`:u}
      <div class="zeile knopfzeile">
        <button ?disabled=${!o} @click=${()=>_n(!1)}>Übernehmen</button>
        <button class="primaer" ?disabled=${!o} @click=${()=>_n(!0)}>🔒 Übernehmen und sperren</button>
        ${m("sperren")}
      </div>
      ${n.kalibrierung?i`<button class="link klein" @click=${()=>f([{op:"kalibrierung",wert:null}])}>Kalibrierung zurücksetzen</button>`:u}`}`}function pi(e){const n=e.unterlage;return n?i`
    <p><b>${n.name}</b> <span class="leise">· ${n.art==="plan"?"Lageplan":"Längsschnitt"}</span></p>
    <div class="zeile">
      ${(n.seiten??1)>1?i`<label class="inline">Seite <select @change=${t=>Gn(Number(t.target.value),n.art)}>
          ${Array.from({length:n.seiten},(t,a)=>i`<option value=${a} .selected=${a===n.seite}>${a+1}</option>`)}
        </select></label>`:u}
      <label class="inline">Ansicht <select @change=${t=>Gn(n.seite,t.target.value)}>
        <option value="plan" .selected=${n.art==="plan"}>Lageplan</option>
        <option value="schnitt" .selected=${n.art==="schnitt"}>Längsschnitt</option>
      </select></label>
    </div>
    <label class="inline">Deckkraft ${m("deckkraft")}
      <input type="range" min="0.1" max="1" step="0.05" .value=${String(s.viewer?.editor.deckkraft??.85)}
        @input=${t=>{s.viewer&&(s.viewer.editor.deckkraft=Number(t.target.value),s.viewer.editor.bildSichtbarkeit())}}></label>
    <button class="link klein" @click=${di}>Unterlage entfernen</button>`:i`
      <p class="leise klein">Lageplan (von oben) oder Längsschnitt (von der Seite) als PDF – er liegt im Viewer unter den Bohrungen.</p>
      <div class="umschalter">
        <label><input type="radio" name="neueart" .checked=${de==="plan"} @change=${()=>{de="plan"}}> Lageplan</label>
        <label><input type="radio" name="neueart" .checked=${de==="schnitt"} @change=${()=>{de="schnitt"}}> Längsschnitt</label>
      </div>
      <label class="datei-knopf"><input type="file" accept=".pdf,application/pdf" @change=${ci}>PDF wählen …</label>`}function mi(e){const n=e.unterlage,t=!n||!!n.kalibrierung?.gesperrt,a=e.viewer.bohrungen.filter(o=>o.x===null),l=e.lage_modus==="reihe",r=!l&&n?.art==="plan"&&!!n.kalibrierung?.gesperrt;return i`
    ${t?u:i`<p class="warnung">Erst kalibrieren und sperren (🔒) – dann Punkte setzen oder Bohrungen ziehen.</p>`}
    ${r?$i(e):u}
    ${a.length?i`
      <p class="klein">Ohne Lage (${a.length}) – ${r?"anklicken = als Nächste setzen, oder":""} in den Viewer ziehen
        ${m("ohne_lage")}</p>
      <div class="parkplatz">
        ${a.map(o=>i`<span class=${`park ${t?"":"gesperrt"} ${s.punktModus&&s.naechste===o.id?"aktiv":""}`}
          title=${r?"Klick: als nächste Bohrung setzen · Ziehen: direkt in den Viewer":"In den Viewer ziehen"}
          @pointerdown=${d=>s.viewer?.editor.ziehenStart(d,o.id,!0)}
          @click=${()=>{r&&Te(!0,o.id)}}>${o.code}</span>`)}
      </div>`:i`<p class="leise klein">Alle Bohrungen im Modell haben eine Lage.</p>`}
    ${r?ki(e):u}
    ${l?u:fi(e)}
    ${l?wi(e):u}`}function bi(e){const n=e.viewer.sondierungen??[];return n.length?i`<optgroup label="Sondierungen">${n.map(t=>i`<option value=${`S|${t.id}`}>${t.code}${t.x===null?"":" (ersetzen)"}</option>`)}</optgroup>`:u}function fi(e){const n=e.viewer.sondierungen??[];if(!n.length)return u;const t=n.filter(a=>a.x!==null);return i`<p class="klein">Sondierungen: ${t.length}/${n.length} mit Lage ${m("sondierungen")}
    ${n.length>t.length?i`<span class="leise">– ohne: ${n.filter(a=>a.x===null).map(a=>a.code).join(", ")}
      (Punkt auf dem gesperrten Plan setzen und hier zuordnen, oder Rechts-/Hochwert im Schritt Bohrungen)</span>`:u}</p>`}function Te(e,n){s.punktModus=e,n!==void 0?s.naechste=n:e&&!s.naechste&&(s.naechste=ft()),s.viewer?.editor.punktModusSetzen(e),b()}function $i(e){const n=e.viewer.bohrungen.filter(a=>a.x===null),t=e.viewer.bohrungen.filter(a=>a.x!==null);return i`
    <div class="zeile">
      <button class=${s.punktModus?"primaer":""} @click=${()=>Te(!s.punktModus)}>
        ${s.punktModus?"● Punkte setzen – Klick in den Plan":"＋ Punkte im Plan setzen"}</button>
      ${s.punktModus?i`<button class="leise-knopf" @click=${()=>Te(!1)}>Fertig (Esc)</button>`:u}
      ${m("punkte")}
    </div>
    ${s.punktModus?i`
      <label class="feld breit"><span>Nächster Klick setzt</span>
        <select class="naechste" @change=${a=>{s.naechste=a.target.value,b()}}>
          <option value="" .selected=${!s.naechste}>– freien Punkt (später zuordnen) –</option>
          ${n.length?i`<optgroup label="Ohne Lage">
            ${n.map(a=>i`<option value=${a.id} .selected=${s.naechste===a.id}>${a.code}</option>`)}</optgroup>`:u}
          ${t.length?i`<optgroup label="Mit Lage (neu setzen)">
            ${t.map(a=>i`<option value=${a.id} .selected=${s.naechste===a.id}>${a.code}</option>`)}</optgroup>`:u}
        </select></label>
      <p class="leise klein">Danach ist automatisch die nächste Bohrung ohne Lage dran.</p>`:u}`}function ki(e){const n=e.viewer.bohrungen.filter(r=>r.x!==null&&/Plan|Viewer/.test(r.quelle)),t=e.viewer.bohrungen,a=t.filter(r=>r.x===null);if(!n.length&&!e.punkte.length)return u;const l=(r,o)=>i`<span class="leise klein">R ${_(r)}<br>H ${_(o)}</span>`;return i`
    <p class="klein">Gesetzte Punkte (${n.length+e.punkte.length})</p>
    <table class="tabelle kompakt punkte">
      <tbody>
        ${e.punkte.map(r=>i`
          <tr class=${`frei ${s.viewer?.editor.punktGewaehlt===r.id?"gewaehlt":""}`}>
            <td><button class="link" title="Im Viewer wählen" @click=${()=>{s.viewer?.editor.punktWaehlen(r.id),b()}}>◆ ${r.id}</button></td>
            <td>${l(r.x,r.y)}</td>
            <td><select aria-label=${`${r.id} zuordnen`} @change=${o=>{const d=o.target.value;d.startsWith("S|")?f([{op:"punkt_zuordnen",punkt:r.id,sondierung:d.slice(2)}]):d&&f([{op:"punkt_zuordnen",punkt:r.id,bohrung:d}])}}>
              <option value="" selected>– Bohrung zuordnen –</option>
              ${bi(e)}
              ${a.length?i`<optgroup label="Ohne Lage">${a.map(o=>i`<option value=${o.id}>${o.code}</option>`)}</optgroup>`:u}
              <optgroup label="Mit Lage (ersetzen)">${t.filter(o=>o.x!==null).map(o=>i`<option value=${o.id}>${o.code}</option>`)}</optgroup>
            </select></td>
            <td><button class="symbol" title="Punkt löschen" @click=${()=>f([{op:"punkt_loeschen",punkt:r.id}])}>✕</button></td>
          </tr>`)}
        ${n.map(r=>i`
          <tr class=${s.viewer?.editor.ausgewaehlt===r.id?"gewaehlt":""}>
            <td><button class="link" title="Im Viewer wählen" @click=${()=>{s.viewer?.nadelWaehlen(r.id),b()}}>● ${r.code}</button></td>
            <td>${l(r.x,r.y)}</td>
            <td><select aria-label=${`${r.code} umhängen`} @change=${o=>{const d=o.target.value;d==="-"?f([{op:"lage_loesen",id:r.id}]):d&&d!==r.id&&f([{op:"lage_umhaengen",id:r.id,nach:d}])}}>
              <option value=${r.id} selected>${r.code}</option>
              <option value="-">– Zuordnung lösen (freier Punkt) –</option>
              ${a.length?i`<optgroup label="Andere Bohrung (ohne Lage)">${a.map(o=>i`<option value=${o.id}>${o.code}</option>`)}</optgroup>`:u}
            </select></td>
            <td><button class="symbol" title="Lage entfernen (Bohrung wieder ohne Lage)" @click=${()=>f([{op:"lage_entfernen",id:r.id}])}>✕</button></td>
          </tr>`)}
      </tbody>
    </table>`}function wi(e){const n=e.reihe.map(a=>a.id),t=(a,l)=>{const r=[...n],[o]=r.splice(a,1);r.splice(Math.max(0,Math.min(r.length,a+l)),0,o),f([{op:"reihe",reihenfolge:r}],{leise:!0})};return i`
    <div class="zeile">
      <label class="inline">Standardabstand ${m("standardabstand")}
        <input type="number" step="1" min="1" class="kurz" .value=${v(String(e.reihe_standard))}
          @change=${a=>f([{op:"reihe",standard:P(a)}])}> m</label>
    </div>
    <table class="tabelle kompakt reihe">
      <thead><tr><th></th><th>Bohrung</th><th>Abstand [m] ${m("reihe")}</th><th>Station [m]</th></tr></thead>
      <tbody>
        ${e.reihe.map((a,l)=>i`
          <tr>
            <td class="pfeile"><button class="symbol" ?disabled=${l===0} title="nach vorn" @click=${()=>t(l,-1)}>▲</button><button class="symbol"
              ?disabled=${l===n.length-1} title="nach hinten" @click=${()=>t(l,1)}>▼</button></td>
            <td>${a.code}</td>
            <td><input type="number" step="0.1" min="0" class="kurz" ?disabled=${l===0} .value=${v(a.abstand===null?"":String(a.abstand))}
              @change=${r=>f([{op:"reihe",abstand:{[a.id]:P(r)}}],{leise:!0})}></td>
            <td><input type="number" step="0.1" class="kurz" .value=${v(String(a.station))} title=${a.quelle_text}
              @change=${r=>f([{op:"reihe",station:{[a.id]:P(r)}}],{leise:!0})}></td>
          </tr>`)}
      </tbody>
    </table>`}async function vi(e){const n=e.target,t=[...n.files??[]];if(n.value="",!t.length)return;const a=be===void 0?s.z?.viewer.epsg??null:be,l=await w(()=>$.dgm(s.sig,t,a),"DGM wird gelesen …");if(l){F(l),b();const r=l.gelaende?.pruefung?.warnungen.length??0;N(r?"DGM geladen – Hinweise zum Vergleich beachten.":"DGM geladen.",r?"warn":"ok")}}async function zi(){const e=await w(()=>$.dgmAbruf(s.sig,nn),"DGM wird beim Land abgerufen …");if(e){F(e),b();const n=e.gelaende?.pruefung?.warnungen.length??0;N(n?"DGM vom Land geladen – Hinweise zum Vergleich beachten.":"DGM vom Land geladen.",n?"warn":"ok")}}function xn(e){return e.lage_modus!=="koordinaten"?u:i`
    <div class="zeile">
      <label class="inline">Rand <input type="number" min="0" max="1000" step="25" class="kurz" aria-label="Rand um die Bohrungen"
        .value=${v(String(nn))} @change=${n=>{nn=P(n)??100}}> m</label>
      <button @click=${zi} title="Sendet den Ausschnitt um die Bohrungen an den Dienst des Landes">
        DGM vom Land abrufen</button>${m("dgm_land")}
    </div>
    <p class="leise klein">Brandenburg mit Berlin und NRW (DGM1, WCS). Sendet den Ausschnitt um die Bohrungen an den Dienst.</p>`}async function Bi(){if(!confirm("DGM aus dem Projekt entfernen? Übernommene GOK bleiben (Quelle DGM)."))return;const e=await w(()=>$.dgmEntfernen(s.sig));e&&(F(e),b())}const Ie={ok:["✓","ok"],abweichung:["⚠ weicht ab","warn"],ohne_gok:["GOK fehlt",""],aus_dgm:["aus dem DGM","leise"],ausserhalb:["außerhalb","leise"],ohne_lage:["ohne Lage","leise"],anderes_system:["anderes EPSG","warn"]},Dn=e=>e===null?"":Math.abs(e)<.005?_(0):`${e>0?"+":""}${_(e)}`;function Si(e){const n=e.gelaende,t=h=>i`<label class="datei-knopf"><input type="file" multiple aria-label="DGM-Dateien"
    accept=".xyz,.txt,.csv,.asc,.tif,.tiff,.zip,.gz" @change=${vi}>${h}</label>`,a=be===void 0?e.viewer.epsg??null:be,l=i`<label class="feld breit"><span>System der Datei (XYZ, ASCII) ${m("dgm_epsg")}</span>
    ${cn(a,h=>{be=h,b()},"System der DGM-Datei")}</label>`;if(!n)return i`
      <p class="leise klein">DGM-Kachel(n) des Landes (Open Data, z. B. DGM1) als XYZ, ASCII-Raster oder GeoTIFF, auch als
        ZIP – Höhen in m NHN. Damit prüft die App die GOK, schlägt fehlende vor und legt das Gelände ins Modell.</p>
      ${xn(e)}
      ${l}
      ${t("DGM-Dateien wählen …")}`;const r=n.info,o=n.pruefung,d=r.quelle;return i`
    <p><b>${r.name}</b><br><span class="leise klein">${un(r.epsg)} · Raster ${_(r.dx,1)} m ·
      ${r.spalten.toLocaleString("de-DE")} × ${r.zeilen.toLocaleString("de-DE")} · ${_(r.zmin,1)} – ${_(r.zmax,1)} m NHN</span></p>
    ${d?i`<p class="leise klein">${d.anbieter} · <a href=${d.beleg} target="_blank" rel="noopener">${d.lizenz}</a> ·
      ${d.namensnennung} · abgerufen ${d.abgerufen}</p>`:u}
    ${n.fehler?i`<p class="warnung klein">${n.fehler}</p>`:u}
    ${o?i`
      <table class="tabelle kompakt gelaende">
        <thead><tr><th>Bohrung</th><th class="zahl">GOK</th><th class="zahl">DGM</th><th class="zahl">Δ [m]</th><th></th></tr></thead>
        <tbody>
          ${o.zeilen.map(h=>i`
            <tr class=${Ie[h.status][1]}>
              <td><button class="link" title="Im Viewer wählen" @click=${()=>{s.viewer?.nadelWaehlen(h.id),b()}}>${h.code}</button></td>
              <td class="zahl">${_(h.gok)}</td>
              <td class="zahl">${_(h.dgm)}</td>
              <td class="zahl">${Dn(h.differenz)}</td>
              <td class=${`klein ${Ie[h.status][1]}`}>${h.status==="ohne_gok"?i`<button class="klein" title="GOK aus dem DGM übernehmen (Quelle DGM)"
                    @click=${()=>f([{op:"gok_aus_dgm",ids:[h.id]}])}>übernehmen</button>`:Ie[h.status][0]}</td>
            </tr>`)}
        </tbody>
      </table>
      ${o.verglichen?i`<p class="leise klein">${o.verglichen} verglichen · Median ${Dn(o.median)} m ·
        größte Abweichung ${_(o.max)} m (unauffällig bis ${_(o.toleranz,1)} m)</p>`:u}
      ${o.warnungen.map(h=>i`<p class="warnung klein">⚠ ${h}</p>`)}
      ${o.vorschlaege>1?i`<button @click=${()=>f([{op:"gok_aus_dgm"}])}>
        Alle ${o.vorschlaege} fehlenden GOK aus dem DGM übernehmen</button>`:u}`:u}
    ${xn(e)}
    ${l}
    <div class="zeile">${t("Andere DGM-Dateien …")}
      <button class="link klein" @click=${Bi}>DGM entfernen</button></div>`}async function yi(){const e=await w(()=>$.sgdAbfrage(s.sig,en),"Dienste der Länder werden abgefragt …");if(!e?.sgd)return;F(e),Q.clear(),b();const n=e.sgd;N(`${n.treffer.length} Bohrungen der Länder im Umkreis von ${_(n.radius,0)} m`+(n.fehler.length?` – ${n.fehler.length} Meldung(en) der Dienste`:""),n.fehler.length?"warn":"ok")}async function _i(){const e=[...Q].map(t=>({dienst:t.slice(0,t.indexOf("/")),id:t.slice(t.indexOf("/")+1)})),n=await w(()=>$.sgdUebernehmen(s.sig,e),"Schichtdaten werden beim Land geholt …");if(n){F(n.zustand),Q.clear();for(const t of n.meldungen)N(t,"ok");await Fe(),b()}}function Gi(e){const n=e.treffer.filter(r=>!r.uebernehmbar&&!r.uebernommen&&!r.gutachten);if(!n.length)return u;const t=r=>e.quellen.find(o=>o.dienst===r)?.land??r,a=r=>{const o=n.filter(d=>d.schichten===r);return o.length?`${o.length} (${[...new Set(o.map(d=>t(d.dienst)))].join(", ")})`:""},l=[a("grafik")&&`${a("grafik")} nur mit Kopfdaten: das Land gibt das Schichtenverzeichnis nur als Bild heraus (Profil ↗), nicht als Daten`,a("portal")&&`${a("portal")} nur als Hinweis: das Schichtenverzeichnis liegt beim Land, der Dienst nennt nur die Kopfdaten`,a("keine")&&`${a("keine")} ohne Schichtenverzeichnis`,a("ohne Petrographie")&&`${a("ohne Petrographie")} mit Schichten ohne Petrographie`].filter(Boolean);return i`<p class="leise klein sgd-warum">Nicht übernehmbar: ${l.join("; ")}. Ohne Schichten entsteht kein Modell –
    sie zu erfinden wäre falsch. Lage, GOK und Teufe sehen Sie hier; die Schichten im Profil des Landes. Übernehmbar sind
    Bohrungen mit Schichtdaten in BoreholeML (NRW, Baden-Württemberg, Hamburg).</p>`}function xi(e){return e.gutachten?i`<span class="ok" title="Dieselbe Bohrung im Gutachten">= ${e.gutachten}</span>`:e.uebernommen?i`<span class="ok">✓ im Projekt</span>`:e.schichten==="boreholeml"?i`${e.schichten_n} Schichten`:e.schichten==="grafik"&&e.profil?i`<a href=${e.profil} target="_blank" rel="noopener">Profil ↗</a>`:e.schichten==="portal"?i`<span class="leise" title="Nur ein Hinweis: das Schichtenverzeichnis liegt beim Land, nicht in diesem Dienst">beim Land</span>`:i`<span class="leise">${e.schichten==="ohne Petrographie"?"ohne Petrographie":"keine Schichten"}</span>`}async function Di(){const e=await w(()=>$.gebaeudeAbruf(s.sig,tn),"Gebäude werden beim Land abgerufen …");e&&(F(e),b(),N(`${e.gebaeude?.anzahl??0} Gebäude geladen – im Modell als Umgebung.`,"ok"))}async function Mi(){const e=await w(()=>$.gebaeudeEntfernen(s.sig));e&&(F(e),b())}function Li(e){if(e.lage_modus!=="koordinaten")return i`<p class="leise klein">Nur mit Lage nach Koordinaten.</p>`;const n=e.gebaeude,t=i`
    <div class="zeile">
      <label class="inline">Rand <input type="number" min="0" max="1000" step="25" class="kurz" aria-label="Rand der Gebäude"
        .value=${v(String(tn))} @change=${l=>{tn=P(l)??100}}> m</label>
      <button @click=${Di} title="Lädt die Kacheln (1 × 1 km) um die Bohrungen beim Land">
        ${n?"Gebäude neu abrufen":"Gebäude vom Land abrufen"}</button>${m("gebaeude")}
    </div>`;if(!n)return i`
      <p class="leise klein">3D-Gebäudemodelle LoD2 von Berlin, Brandenburg und NRW (CityGML, m NHN) als Umgebung im Modell und
        im IFC. Lädt die Kacheln von 1 × 1 km um die Bohrungen – das verrät die Lage des Projekts auf etwa 1 km.</p>
      ${t}`;const a=n.quelle;return i`
    <p><b>${n.anzahl.toLocaleString("de-DE")} Gebäude</b> · ${n.flaechen.toLocaleString("de-DE")} Flächen ·
      ${a.kacheln} Kachel${a.kacheln===1?"":"n"} <span class="leise klein">· abgerufen ${a.abgerufen}</span></p>
    ${a.dienste.map(l=>i`<p class="leise klein">${l.anbieter} · <a href=${l.beleg} target="_blank" rel="noopener">${l.lizenz}</a> ·
      ${l.namensnennung}</p>`)}
    ${a.ohne_kachel.length?i`<p class="leise klein">ohne Kachel beim Land: ${a.ohne_kachel.join(", ")}</p>`:u}
    ${a.fehler.map(l=>i`<p class="warnung klein">⚠ ${l}</p>`)}
    ${n.hinweis?i`<p class="warnung klein">⚠ ${n.hinweis}</p>`:u}
    <p class="leise klein">Im Viewer mit dem Knopf „Gebäude“ ein- und ausblendbar.</p>
    ${t}
    <button class="link klein" @click=${Mi}>Gebäude entfernen</button>`}function Ei(e){if(e.lage_modus==="reihe")return i`<p class="leise klein">Nur mit Lage nach Koordinaten.</p>`;const n=e.sgd,t=i`
    <p class="leise klein">Bohrungen aus den Datenbanken der Geologischen Dienste um die Mitte des Projekts.
      <b>Die Abfrage sendet die Lage des Projekts an den Dienst des Landes.</b></p>
    <div class="zeile">
      <label class="inline">Umkreis <input type="number" min="10" max="2000" step="50" class="kurz" aria-label="Umkreis der Abfrage"
        .value=${v(String(en))} @change=${d=>{en=P(d)??250}}> m</label>
      <button @click=${yi}>${n?"Neu abfragen":"Abfragen"}</button>
    </div>`;if(!n)return t;const a=n.gegenprobe,l=a.anzahl>0&&(a.lage_max??0)<=1&&(a.gok_max??0)<=.5,r=n.treffer.slice(0,60),o=n.treffer.filter(d=>d.uebernehmbar).length;return i`
    ${t}
    <p class="klein">${n.treffer.length} Bohrungen im Umkreis von ${_(n.radius,0)} m · ${n.zeit}</p>
    ${a.anzahl?i`<p class=${`klein ${l?"ok":"warnung"}`}>${l?"✓":"⚠"} ${a.anzahl} Bohrungen des Gutachtens auch
      beim Land: Lage ≤ ${_(a.lage_max)} m${a.gok_max!==null?i`, GOK ≤ ${_(a.gok_max)} m`:u}${l?"":" – Lage und GOK prüfen"}</p>`:u}
    ${n.fehler.map(d=>i`<p class="warnung klein">${d.dienst}: ${d.fehler}</p>`)}
    ${vt(n.portale)}
    ${r.length?i`
      <table class="tabelle kompakt sgd">
        <thead><tr><th></th><th>Bohrung</th><th class="zahl">Abstand</th><th class="zahl">GOK</th><th class="zahl">Teufe</th><th>Schichten</th></tr></thead>
        <tbody>
          ${r.map(d=>{const h=`${d.dienst}/${d.id}`;return i`<tr class=${d.gutachten?"doppelt":""}>
              <td>${d.uebernehmbar?i`<input type="checkbox" aria-label=${`${d.name} übernehmen`} .checked=${Q.has(h)}
                @change=${c=>{c.target.checked?Q.add(h):Q.delete(h),b()}}>`:u}</td>
              <td title=${`${d.dienst} · ID ${d.id}${d.datum?` · ${d.datum}`:""}`}>${d.name}</td>
              <td class="zahl">${_(d.abstand,0)}</td>
              <td class="zahl">${_(d.gok)}</td>
              <td class="zahl">${_(d.teufe,1)}</td>
              <td class="klein">${xi(d)}</td>
            </tr>`})}
        </tbody>
      </table>
      ${n.treffer.length>r.length?i`<p class="leise klein">… und ${n.treffer.length-r.length} weitere (Umkreis verkleinern)</p>`:u}`:u}
    ${o?i`<button class="primaer" ?disabled=${!Q.size} @click=${_i}>
      Ausgewählte übernehmen (${Q.size})</button>
      <p class="leise klein">Nur Bohrungen mit Schichtdaten in BoreholeML (NRW, Baden-Württemberg, Hamburg); sie kommen mit Quelle und Lizenz ins Projekt.</p>`:u}
    ${Gi(n)}
    ${n.quellen.map(d=>i`<p class="leise klein">Quelle: ${d.namensnennung} · <a href=${d.beleg} target="_blank" rel="noopener">Dienst</a></p>`)}
    <button class="link klein" @click=${async()=>{const d=await w(()=>$.sgdVerwerfen(s.sig));d&&(F(d),b())}}>Abfrage verwerfen</button>`}function Ni(e){const n=s.viewer;n&&(!e.unterlage||e.unterlage.kalibrierung?.gesperrt||!B?n.editor.hilfsmarken({}):n.editor.hilfsmarken({strecke:B.massArt==="strecke"?[B.p1,B.p2]:[],hoehe:B.hoeheArt==="strecke"?[B.h1,B.h2]:[],bezug:B.bezug}))}let Mn=!1;function Ai(e){const n=e.standort;return U(i`Standort ${m("standort")}`,i`
    <p class="klein"><b>${_(n.x,1)} / ${_(n.y,1)}</b> · EPSG:${n.epsg}</p>
    <p class="leise klein">Georeferenziert über den Punkt: kein Lageplan, keine Kalibrierung – die Bohrungen der Länder
      kommen mit ihren Koordinaten. Ein Gutachten dazu (Schritt Start) wird ein neues Projekt mit Lageplan.</p>
    ${qn(n.dienste)}`)}let Ln=!1;function Pi(e){const n=e.viewer.bohrungen.length,t=e.viewer.bohrungen.filter(a=>a.x===null).length;return e.standort?i`<p class="stand-satz ok">Standort ${Math.round(e.standort.x)} / ${Math.round(e.standort.y)} · EPSG:${e.standort.epsg}
      ${n?i` · ${n} Bohrungen der Länder`:i` · <span class="leise">Bohrungen der Länder unten abfragen</span>`}</p>`:n?t?i`<p class="stand-satz warn">${t} von ${n} Bohrungen ohne Lage – auf dem Plan setzen oder Koordinaten eingeben</p>`:i`<p class="stand-satz ok">✓ Alle ${n} Bohrungen haben eine Lage${e.lage_modus==="reihe"?" (Reihe)":""}
      – jetzt mit den Bohrungen der Länder vergleichen</p>`:u}function Ki(){const e=s.z;rt(e),Ni(e);const n=e.lage_modus!=="reihe"&&e.unterlage?.art==="plan"&&!!e.unterlage.kalibrierung?.gesperrt;s.punktModus&&!n&&(s.punktModus=!1),s.viewer?.editor.punktModusSetzen(s.punktModus),Mn||(Mn=!0,window.addEventListener("keydown",r=>{r.key==="Escape"&&s.schritt==="lage"&&s.punktModus&&Te(!1)}));const t=e.viewer.bohrungen.length>0&&e.viewer.bohrungen.every(r=>r.x!==null),a=e.lage_modus==="koordinaten"&&t&&!e.unterlage,l=Ln||!!(e.gelaende||e.gebaeude);return i`
    <div class="app-panel links">
      ${Pi(e)}
      ${e.standort?Ai(e):i`
        ${U(i`Lage der Bohrungen ${m("lage_art")}`,i`
          <div class="umschalter">
            <label><input type="radio" name="lagemodus" .checked=${e.lage_modus==="koordinaten"}
              @change=${()=>f([{op:"lage_modus",wert:"koordinaten"}])}> Koordinaten (Lageplan)</label>
            <label><input type="radio" name="lagemodus" .checked=${e.lage_modus==="reihe"}
              @change=${()=>f([{op:"lage_modus",wert:"reihe"}])}> Reihe (Längsschnitt)</label>
          </div>`)}
        ${U(i`Unterlage ${m("unterlage")}`,pi(e),!a)}
        ${e.unterlage?U(i`Kalibrieren`,gi(e)):u}
        ${U(i`Bohrungen setzen`,mi(e),!a)}`}
      ${U(i`Vergleich mit Bohrungen der Länder${e.sgd?.gegenprobe.anzahl?" ✓":""} ${m("sgd")}`,Ei(e))}
      <details class="erweitert" ?open=${l}
        @toggle=${r=>{Ln=r.target.open}}>
        <summary>Erweitert <span class="leise klein">Gelände · Gebäude · Darstellung</span></summary>
        ${U(i`Gelände (DGM)${e.gelaende?.pruefung?.warnungen.length?" ⚠":e.gelaende?" ✓":""} ${m("gelaende")}`,Si(e),!!e.gelaende)}
        ${U(i`Gebäude (LoD2)${e.gebaeude?" ✓":""} ${m("gebaeude")}`,Li(e),!!e.gebaeude)}
        ${U(i`Darstellung`,i`
          <label class="inline">Ø Bohrsäulen ${m("durchmesser")}
            <input type="number" step="0.1" min="0" class="kurz" placeholder=${`auto ${_(e.durchmesser_auto,1)}`}
              .value=${v(e.durchmesser===null?"":String(e.durchmesser))}
              @change=${r=>f([{op:"durchmesser",wert:P(r)}])}> m</label>
          <p class="leise klein">Je Bohrung im Schritt Bohrungen (Ø Säule). Leer = automatisch nach Modellgröße.</p>`,!1)}
      </details>
      ${e.hinweise.length?i`<div class="hinweisliste">${e.hinweise.map(r=>i`<p class="klein">ℹ ${r}</p>`)}</div>`:u}
    </div>`}const E=(e,n=2)=>e==null?"–":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n}),st={idw:"IDW",tps:"Dünnplatten-Spline",implizit:"implizit (GemPy)"};let ye=null,lt="",En=!1,Z={x:"",y:""},gn=null;async function Ti(){const e=s.sig;if(!e)return;const n=await w(()=>$.analyse(e,100),"Kreuzprobe und Unsicherheit werden gerechnet …");n&&(ye=n,lt=s.modell?.schluessel??"",gn=null,n.mitte&&!Z.x&&(Z={x:String(n.mitte[0]),y:String(n.mitte[1])}),b())}async function ot(){const e=s.sig,n=Number(Z.x.replace(",",".")),t=Number(Z.y.replace(",","."));if(!e||!Number.isFinite(n)||!Number.isFinite(t))return;const a=await w(()=>$.analysePunkt(e,n,t),"Virtuelle Bohrung …");a&&(gn=a,b())}function ji(e){const n=e.kreuzprobe;return i`
    <table class="tabelle kompakt">
      <thead><tr><th>Methode</th><th title="mittlerer Fehler der Schichtgrenzen an der weggelassenen Bohrung">mittl. Fehler [m]</th>
        <th>max. [m]</th><th>Grenzen</th></tr></thead>
      <tbody>${Object.entries(n.methoden).map(([t,a])=>i`
        <tr class=${t===n.methode_modell?"gewaehlt":""}>
          <td>${st[t]??t}${t===n.methode_modell?i` <span class="leise klein">(Modell)</span>`:u}${t===n.beste?i` <b title="sagt die Bohrungen am besten voraus">★</b>`:u}</td>
          <td class="zahl">${E(a.gesamt.mae)}</td><td class="zahl">${E(a.gesamt.max)}</td><td class="zahl">${a.gesamt.n}</td>
        </tr>`)}</tbody>
    </table>`}function Oi(e){const n=e.unsicherheit,t=e.kreuzprobe.methoden[e.kreuzprobe.methode_modell],a=s.modell?.bericht,l=a?.pruefungen.lage_aussage??"",r=o=>{const d=a?.einheiten.find(h=>h.name===o);return d&&d.volumen_unter_endteufe_m3>0?i`<br><span class="leise" title="davon unter der Endteufe der Bohrungen extrapoliert">▨ ${ln(d.volumen_unter_endteufe_m3/d.volumen_m3)}</span>`:u};return i`
    <table class="tabelle kompakt">
      <thead><tr><th>Einheit</th>
        <th title="mittlerer Fehler der Unterkante in der Kreuzprobe">Kreuzprobe [m]</th>
        <th title="Streuung der Unterkante im Mittel über die Fläche (± σ)">σ Unterkante [m]</th>
        <th title="95 % der Fläche liegen darunter">σ 95 % [m]</th>
        <th title="falsch als vorhanden / fehlend vorhergesagt">Ausdehnung</th>
        <th title="Volumen mit 5 %- und 95 %-Wert aus der Messung der Grenzen">Volumen [m³]</th>
        <th title="größte Abweichung der Unterkante zur anderen Interpolation">anders interpoliert [m]</th></tr></thead>
      <tbody>${n.einheiten.map((o,d)=>{const h=t?.einheiten[d],c=h?h.praesenz.falsch_vorhanden+h.praesenz.falsch_fehlend:0;return i`<tr>
          <td>${o.name}</td>
          <td class="zahl">${h?.n?E(h.mae):i`<span class="leise">–</span>`}</td>
          <td class="zahl">${o.unterkante_bezifferbar?E(o.sigma_mittel_m):i`<span class="leise" title="keine Bohrung erreicht die Unterkante">offen</span>`}</td>
          <td class="zahl">${o.unterkante_bezifferbar?E(o.sigma_p95_m):"–"}</td>
          <td class="zahl ${c?"warn":""}">${c?`${c} ×`:"✓"}</td>
          <td class="zahl klein">${l?i`<span class="leise" title=${l}>–</span>`:i`${Math.round(o.volumen_m3.modell).toLocaleString("de-DE")}${o.volumen_m3.p5!==null?i`<br><span class="leise">${Math.round(o.volumen_m3.p5).toLocaleString("de-DE")}–${Math.round(o.volumen_m3.p95).toLocaleString("de-DE")}</span>`:u}${r(o.name)}`}</td>
          <td class="zahl">${E(o.methoden_differenz_m.max)}</td>
        </tr>`})}</tbody>
    </table>`}function Fi(e){const n=e.vorschlaege??[];return n.length?i`
    <h4>Wo die nächste Bohrung am meisten bringt ${m("erkundung")}</h4>
    <table class="tabelle kompakt vorschlag">
      <thead><tr><th>#</th><th>Rechtswert</th><th>Hochwert</th><th>Grund</th><th title="nächste vorhandene Bohrung">Abstand [m]</th><th></th></tr></thead>
      <tbody>${n.map((t,a)=>i`<tr>
        <td>${a+1}</td><td class="zahl">${E(t.x,1)}</td><td class="zahl">${E(t.y,1)}</td><td class="klein">${t.grund}</td>
        <td class="zahl">${E(t.abstand_naechste_bohrung_m,0)}</td>
        <td><button class="link" @click=${()=>{Z={x:String(t.x),y:String(t.y)},ot()}}>virtuell bohren</button></td></tr>`)}</tbody>
    </table>
    <p class="leise klein">Ein Vorschlag aus der Unsicherheit des Modells – Zugang, Leitungen und Baufeld kennt es nicht.</p>`:u}function Ri(e){const n=gn;return i`
    <h4>Virtuelle Bohrung ${m("virtuell")}</h4>
    <div class="zeile knopfzeile">
      <label class="inline">Rechtswert <input class="mittel" .value=${Z.x} @input=${t=>{Z.x=t.target.value}}></label>
      <label class="inline">Hochwert <input class="mittel" .value=${Z.y} @input=${t=>{Z.y=t.target.value}}></label>
      <button @click=${ot}>Bohren</button>
    </div>
    <p class="leise klein">Im System der Bohrungen${e.epsg?` (EPSG ${e.epsg})`:""}; vorbelegt mit der Mitte des Modells.</p>
    ${n?.fehler?i`<p class="warn">${n.fehler}</p>`:u}
    ${n&&!n.fehler?i`
      <p class="klein">GOK ${E(n.gok_nhn)} m NHN · ${E(n.abstand_m,1)} m von ${n.naechste_bohrung} · <span class="leise">${n.herkunft}</span></p>
      <table class="tabelle kompakt virtuell">
        <thead><tr><th>Tiefe [m]</th><th>Einheit</th><th>Unterkante [m NHN]</th><th>± σ [m]</th><th>95 % [m NHN]</th></tr></thead>
        <tbody>${n.schichten.map(t=>i`<tr>
          <td class="zahl">${E(t.tiefe_oben_m)}–${E(t.tiefe_unten_m)}</td><td>${t.einheit}</td>
          <td class="zahl">${E(t.unten_nhn)}${t.unterkante_offen?i` <span class="leise klein">offen</span>`:u}</td>
          <td class="zahl">${E(t.sigma_unten_m)}</td>
          <td class="zahl klein">${t.unten_95_nhn?`${E(t.unten_95_nhn[0])} … ${E(t.unten_95_nhn[1])}`:"–"}</td></tr>`)}</tbody>
      </table>
      ${n.hinweise.map(t=>i`<p class="leise klein">${t}</p>`)}`:u}`}function Hi(){const e=s.modell;if(!e?.bericht)return u;const n=ye&&lt===e.schluessel?ye:null,t=ye&&!n,a=n;return i`
    <details class="erweitert karte analyse" ?open=${En||!!a}
      @toggle=${l=>{En=l.target.open}}>
      <summary>Ground Analysis ${m("analyse")} <span class="leise klein">Kreuzprobe · Unsicherheit · virtuelle Bohrung</span></summary>
      <div class="zeile knopfzeile">
        <button class=${a?"":"primaer"} @click=${Ti}>${a?"Neu rechnen":"Analyse rechnen"}</button>
        ${t?i`<span class="warn klein">Das Modell hat sich geändert – neu rechnen.</span>`:u}
      </div>
      ${a?.fehler?i`<p class="warn">${a.fehler}</p>`:u}
      ${a&&!a.fehler?i`
        <h4>Kreuzprobe <span class="leise klein">(${a.kreuzprobe.bohrungen} Bohrungen, je eine weggelassen)</span></h4>
        ${ji(a)}
        ${[...a.kreuzprobe.hinweise,...a.unsicherheit.hinweise].map(l=>i`<p class="hinweis klein">⚑ ${l}</p>`)}
        <h4>Unsicherheit je Einheit <span class="leise klein">(${a.unsicherheit.laeufe} Läufe, ${st[a.unsicherheit.methode]??a.unsicherheit.methode})</span></h4>
        ${Oi(a)}
        <details class="klein"><summary class="leise">Annahmen</summary>
          <ul>${a.unsicherheit.annahmen.map(l=>i`<li>${l}</li>`)}</ul></details>
        ${Fi(a)}
        ${Ri(a)}`:u}
    </details>`}let he=0,ee="",ut="";const Ve=e=>e.replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]);async function Ii(){const e=s.sig;if(!e||!s.viewer)return;const n=await w(()=>$.analyseFlaeche(e,he),"Unsicherheit wird gerechnet …");if(n){if(n.fehler){s.viewer.meldung(n.fehler,6e3);return}s.viewer.unsicherheit({name:n.name,punkte:n.punkte,dreiecke:n.dreiecke,sigma:n.sigma,sigma_max:n.sigma_max}),ee=n.name,ut=s.modell?.schluessel??"",n.hinweis&&s.viewer.meldung(n.hinweis,6e3),b()}}function Vi(){s.viewer?.unsicherheit(null),ee="",b()}let fe=null,ct="";async function Wi(){const e=s.sig;if(!e||!s.viewer)return;const n=await w(()=>$.analyseGrundwasser(e),"Grundwasserfläche …");if(n){if(n.fehler){s.viewer.meldung(n.fehler,6e3);return}fe=n,ct=s.modell?.schluessel??"",s.viewer.grundwasser(n.flaeche??null),n.flaeche||s.viewer.meldung(n.hinweise?.[0]??"keine Grundwasserfläche",6e3),b()}}function Ui(){s.viewer?.grundwasser(null),fe=null,b()}function Ci(){fe&&ct!==(s.modell?.schluessel??"")&&(s.viewer?.grundwasser(null),fe=null);const e=fe,n=(t,a=2)=>t.toLocaleString("de-DE",{minimumFractionDigits:a,maximumFractionDigits:a});return i`
    <div class="zeile">
      <button @click=${Wi}>Grundwasserfläche zeigen</button>${m("grundwasser")}
      ${e?i`<button class="link" @click=${Ui}>Grundwasser ausblenden</button>`:u}
    </div>
    ${e?i`<div class="klein grundwasser">
      <p>${e.gemessen} gemessene${e.trocken?`, ${e.trocken} trockene`:""} von ${e.staende?.length??0} Bohrungen
        ${e.flaeche?i` · ${n(e.flaeche.z_min)} bis ${n(e.flaeche.z_max)} m NHN`:u}
        ${e.kreuzprobe?i` · Kreuzprobe ⌀ ${n(e.kreuzprobe.mae_m)} m, max. ${n(e.kreuzprobe.max_m)} m`:u}</p>
      ${(e.aus_dem_text??[]).length?i`<p>Im Text des Gutachtens (nicht in der Fläche):
        ${e.aus_dem_text.map((t,a)=>i`${a?" · ":""}<span title=${t.evidence}>${t.kind} ${n(t.nhn)} m NHN
          (S. ${t.page+1})</span>`)}</p>`:u}
      ${(e.hinweise??[]).length?i`<ul class="hinweise">${e.hinweise.map(t=>i`<li>${t}</li>`)}</ul>`:u}
    </div>`:u}`}async function Zi(){const e=s.sig,n=s.viewer;if(!e||!n)return;const t=await n.punktWaehlen();if(!t)return;const a=await w(()=>$.analysePunkt(e,t.e,t.n),"Virtuelle Bohrung …");if(!a)return;if(a.fehler){n.meldung(a.fehler,6e3);return}const l=(o,d=2)=>o==null?"–":o.toLocaleString("de-DE",{minimumFractionDigits:d,maximumFractionDigits:d}),r=a.schichten.map(o=>`<tr><td>${l(o.tiefe_oben_m)}–${l(o.tiefe_unten_m)} m</td><td>${Ve(o.einheit)}</td>
    <td>${o.sigma_unten_m===null?o.unterkante_offen?"offen":"–":`± ${l(o.sigma_unten_m)} m`}</td></tr>`).join("");n.tafel("Virtuelle Bohrung",`<p>${l(a.x,1)} / ${l(a.y,1)} · GOK ${l(a.gok_nhn)} m NHN · ${l(a.abstand_m,1)} m von ${Ve(a.naechste_bohrung??"")}</p>
    <table><tr><th>Tiefe</th><th>Einheit</th><th>Unterkante</th></tr>${r}</table>
    <p><i>${Ve(a.herkunft??"")}</i></p>`)}function qi(){const e=s.modell?.bericht;return!e||s.modell?.fehler?u:(he>=e.einheiten.length&&(he=0),ee&&ut!==(s.modell?.schluessel??"")&&(s.viewer?.unsicherheit(null),ee=""),i`
    <section class="abschnitt-flach analyse-viewer">
      <h3>Ground Analysis im Viewer ${m("analyse")}</h3>
      <div class="zeile">
        <select @change=${n=>{he=Number(n.target.value)}}>
          ${e.einheiten.map((n,t)=>i`<option value=${t} .selected=${t===he}>${n.name}</option>`)}
        </select>
        <button @click=${Ii}>Unsicherheit zeigen</button>
        ${ee?i`<button class="link" @click=${Vi}>Unsicherheit ausblenden</button>`:u}
      </div>
      ${ee?i`<p class="leise klein">Gezeigt: Unterkante ${ee}, gefärbt nach σ (grün sicher, rot unsicher).</p>`:u}
      <div class="zeile"><button @click=${Zi}>Virtuelle Bohrung: Punkt im Viewer wählen</button>${m("virtuell")}</div>
      ${Ci()}
    </section>`)}const Ji={wichte:"γ [kN/m³]",wichte_auftrieb:"γ′ [kN/m³]",reibungswinkel:"φ′ [°]",kohaesion:"c′ [kN/m²]",kohaesion_undrainiert:"cu [kN/m²]",steifemodul:"Es [MN/m²]"},Qi={wassergehalt:"w",wassergehalt_korrigiert:"w (korr.)",fliessgrenze:"wL",ausrollgrenze:"wP",plastizitaetszahl:"IP",konsistenzzahl:"IC",gluehverlust:"Vgl",kalkgehalt:"VCa",trockendichte:"ρd",proctordichte:"ρPr",optimaler_wassergehalt:"wPr",cbr:"CBR",kf:"kf",ton:"T",schluff:"U",sand:"S",kies:"G"};let _e=null,Nn="",An=null;async function Xi(){const e=s.sig;if(!e)return;const n=`${e}|${s.modell?.schluessel??""}|${JSON.stringify(s.z?.bodenkennwerte??{})}`;Nn!==n&&(Nn=n,_e=await w(()=>$.bodenkennwerte(e))??null,b())}function Pn(e){return f([{op:"bodenkennwerte",zuordnung:e}])}const $e=e=>e.toLocaleString("de-DE",{maximumFractionDigits:2});function Kn(e){return Object.entries(e).map(([n,t])=>i`<span class="kw" title=${t.text}>${Ji[n]??n}
    ${t.min!==void 0?t.min===t.max?$e(t.min):`${$e(t.min)}–${$e(t.max)}`:t.text}${t.hinweis?" ⚑":""}</span>`)}function Yi(){if(!s.modell?.bericht)return u;Xi();const e=_e&&!_e.fehler?_e:null;if(!e||!e.zeilen.length&&!e.labor?.proben)return u;const n=s.z?.bodenkennwerte??{},t=An??Object.keys(n).length>0,a=Object.fromEntries(Object.entries(e.vorschlag).filter(([,r])=>r.ref).map(([r,o])=>[r,o.ref])),l=r=>e.zeilen.find(o=>o.ref===r);return i`
    <details class="erweitert karte bodenkennwerte" .open=${v(t)}
      @toggle=${r=>{An=r.target.open,b()}}>
      <summary>Bodenkennwerte aus dem Gutachten <span class="leise klein">${e.zeilen.length} Zeilen${e.labor?.proben?`, ${e.labor.proben} Laborproben`:""}${Object.keys(n).length?`, ${Object.keys(n).length} zugeordnet`:""}</span></summary>
      <p class="klein leise">Werte des Gutachters (Tabelle im Bericht), nicht von GroundTwin festgelegt.
        ${m("bodenkennwerte")}</p>
      ${!Object.keys(n).length&&Object.keys(a).length?i`
        <div class="hb-vorschlag"><p class="klein"><b>Vorschlag</b></p>
          <table class="tabelle kompakt"><tbody>${e.einheiten.map(r=>i`<tr><td><b>${r}</b></td>
            <td>${e.vorschlag[r]?.ref?l(e.vorschlag[r].ref)?.bezeichnung||"(ohne Bezeichnung)":"–"}</td>
            <td class="leise klein">${e.vorschlag[r]?.grund??""}</td></tr>`)}</tbody></table>
          <button @click=${()=>Pn(a)}>Vorschlag übernehmen</button>
        </div>`:u}
      ${e.zeilen.length?i`<table class="tabelle kompakt">
        <thead><tr><th>Einheit</th><th>Zeile im Gutachten</th></tr></thead>
        <tbody>${e.einheiten.map(r=>i`<tr><td>${r}</td><td>
          <select @change=${o=>{const d=o.target.value,h={...n};d?h[r]=d:delete h[r],Pn(Object.keys(h).length?h:null)}}>
            <option value="" .selected=${!n[r]}>– keine –</option>
            ${e.zeilen.map(o=>i`<option value=${o.ref} .selected=${n[r]===o.ref}>
              S. ${o.seite+1}: ${(o.bezeichnung||"(ohne Bezeichnung)").slice(0,60)}</option>`)}
          </select>
          ${n[r]&&l(n[r])?i`<div class="klein">${Kn(l(n[r]).werte)}</div>`:u}
        </td></tr>`)}</tbody>
      </table>`:u}
      ${e.labor?.proben?i`<h4 class="klein">Laborwerte (${e.labor.proben} Proben aus den Anlagen, gemessen)</h4>
        <table class="tabelle kompakt"><tbody>${Object.entries(e.labor.je_einheit).map(([r,o])=>i`<tr>
          <td>${r}</td><td>${Object.entries(o).map(([d,h])=>i`<span class="kw">${Qi[d]??d} ${h.text}</span>`)}</td>
        </tr>`)}</tbody></table>
        ${e.labor.ohne_schicht.length?i`<p class="klein warn">An keiner Schicht des Modells:
          ${e.labor.ohne_schicht.map(r=>`${r.bohrungen.join("+")} ${$e(r.von)}–${$e(r.bis)} m`).join("; ")}</p>`:u}`:u}
      ${e.zeilen.length?i`<details class="klein"><summary>Alle Zeilen aus dem Gutachten</summary>
        <table class="tabelle kompakt"><tbody>${e.zeilen.map(r=>i`<tr>
          <td class="leise">S. ${r.seite+1}</td><td>${r.bezeichnung||"(ohne Bezeichnung)"}</td>
          <td>${Kn(r.werte)}${r.hinweise.length?i`<div class="leise">⚑ ${r.hinweise.join("; ")}</div>`:u}</td>
        </tr>`)}</tbody></table>
      </details>`:u}
    </details>`}let C=null,We=!1,x="DIN 18300",Ue=null;async function Tn(){C||We||(We=!0,C=await w(()=>$.homogenbereicheDaten())??null,We=!1,b())}let J=null,an="";async function jn(){const e=s.sig;if(!e)return;const n=`${x}|${s.modell?.schluessel??""}`;an!==n&&(an=n,J=await w(()=>$.hbVorschlag(e,x))??null,b())}let ge=null,On="";async function ea(){const e=s.sig;if(!e)return;const n=`${x}|${s.modell?.schluessel??""}|${JSON.stringify(s.z?.homogenbereiche?.[x]??{})}`;On!==n&&(On=n,ge=await w(()=>$.hbKennwerte(e,x))??null,b())}function ie(e){return f([{op:"homogenbereiche",atv:x,zuordnung:e}])}function na(){const e=s.modell?.bericht;if(!e)return u;const n=s.z?.homogenbereiche??{},t=n[x]??{},a=e.einheiten.map(g=>g.name),l=Ue??Object.keys(n).length>0;l&&Tn();const r=C?C.kennwerte.filter(g=>C.matrix[x]?.[g.nr]):[],o=[];for(const g of a){const k=t[g];if(!k)continue;let S=o.find(D=>D.name===k);S||o.push(S={name:k,einheiten:[]}),S.einheiten.push(g)}l&&!Object.keys(t).length&&jn();const d=J&&!J.fehler&&J.atv===x?J:null;l&&ea();const h=ge&&!ge.fehler&&ge.atv===x?ge:null,c=Object.keys(t).filter(g=>!a.includes(g)),z=a.filter(g=>!t[g]);return i`
    <details class="erweitert karte homogenbereiche" .open=${v(l)}
      @toggle=${g=>{Ue=g.target.open,Ue&&Tn()}}>
      <summary>Homogenbereiche (VOB/C) <span class="leise klein">${Object.keys(n).length?Object.keys(n).join(", "):"Einheiten je Gewerk zuordnen"}</span></summary>
      <div class="einstellung">
        <span>Gewerk (ATV) ${m("homogenbereiche")}</span>
        <select @change=${g=>{x=g.target.value,J=null,b()}}>
          ${(C?.atv??[{code:"DIN 18300",gewerk:"Erdarbeiten"}]).map(g=>i`
            <option value=${g.code} .selected=${g.code===x}>${g.code} ${g.gewerk}${n[g.code]?" ✓":""}</option>`)}
        </select>
      </div>
      ${(()=>{const g=C?.atv.find(k=>k.code===x);return g?g.geprueft?i`<p class="leise klein">Kennwerte gegen den Volltext ${x}:${g.geprueft.ausgabe} geprüft.</p>`:i`<p class="klein warn">Kennwerte von ${x} nur aus der Abbildung der Matrix gelesen, nicht gegen den
              Volltext der ATV geprüft.</p>`:u})()}
      ${d?.gutachten&&!Object.keys(t).length?i`
        <div class="hb-vorschlag">
          <p class="klein"><b>Bereiche des Gutachtens für ${x}</b></p>
          <table class="tabelle kompakt">
            <tbody>${d.gutachten.bereiche.map(g=>i`<tr><td><b>${g.name}</b> ${g.titel}
              <div class="leise klein">${g.bodengruppen.join(", ")}${g.seite!==void 0?` · S. ${g.seite+1}`:""}</div></td>
              <td>${g.einheiten.length?g.einheiten.join(", "):i`<span class="warn">keine Einheit des Modells</span>`}</td>
              <td class="leise klein">${g.einheiten.length?g.grund:""}</td></tr>`)}</tbody>
          </table>
          ${d.gutachten.einheiten_ohne_bereich.length?i`<p class="klein warn">Ohne Bereich des Gutachtens:
            ${d.gutachten.einheiten_ohne_bereich.map(g=>`${g.einheit} (${g.grund})`).join("; ")}</p>`:u}
          <button @click=${()=>ie(d.gutachten.zuordnung)}>Bereiche des Gutachtens übernehmen</button>
          <span class="leise klein">danach je Einheit änderbar</span>
        </div>`:u}
      ${d&&!Object.keys(t).length?i`
        <div class="hb-vorschlag">
          <p class="klein"><b>${d.gutachten?"Eigener Vorschlag":"Vorschlag"} für ${x}</b> <span class="leise">(${d.stufe}: ${d.regel})</span></p>
          <table class="tabelle kompakt">
            <tbody>${d.bereiche.map(g=>i`<tr><td><b>${g.name}</b></td><td>${g.einheiten.join(", ")}</td>
              <td class="leise klein">${g.grund}</td></tr>`)}</tbody>
          </table>
          <button @click=${()=>ie(d.zuordnung)}>Vorschlag übernehmen</button>
          <span class="leise klein">danach je Einheit änderbar</span>
        </div>`:u}
      <table class="tabelle kompakt hb-zuordnung">
        <thead><tr><th>Einheit</th><th>Homogenbereich</th></tr></thead>
        <tbody>${e.einheiten.map(g=>i`<tr>
          <td><span class="farbfeld" style=${`background:${g.farbe}`}></span> ${g.name}</td>
          <td><input class="kurz" list="hb-namen" placeholder="–" .value=${v(t[g.name]??"")}
            @change=${k=>{const S=k.target.value.trim(),D={...t};S?D[g.name]=S:delete D[g.name],ie(Object.keys(D).length?D:null)}}></td></tr>`)}</tbody>
      </table>
      <datalist id="hb-namen">${o.map(g=>i`<option value=${g.name}></option>`)}</datalist>
      <div class="zeile knopfzeile">
        <button class="link" @click=${()=>ie(Object.fromEntries(a.map((g,k)=>[g,`B${k+1}`])))}
          title="Je Einheit ein eigener Bereich (B1, B2, … von oben); zusammenfassen durch gleiche Namen">Vorschlag: je Einheit ein Bereich</button>
        <button class="link" @click=${async()=>{an="",await jn(),J?.zuordnung&&await ie(J.zuordnung)}}
          title="Einheiten, die sich für dieses Gewerk gleich verhalten, in einem Bereich (Begründung oben, wenn noch nichts zugeordnet ist)">Vorschlag für ${x}</button>
        ${Object.keys(t).length?i`<button class="link" @click=${()=>ie(null)}>Zuordnung ${x} löschen</button>`:u}
      </div>
      ${c.length?i`<p class="warn klein">Zugeordnet, aber nicht mehr im Modell: ${c.join(", ")}</p>`:u}
      ${o.length?i`
        <p class="klein">${o.map(g=>i`<b>${g.name}</b>: ${g.einheiten.join(", ")}<br>`)}
          ${z.length?i`<span class="warn">ohne Bereich: ${z.join(", ")}</span>`:u}</p>`:u}
      ${r.length?i`
        <h4>Kennwerte für ${x} (${r.length})</h4>
        <ul class="klein hb-kennwerte">${r.map(g=>{const k=C.matrix[x][g.nr];return i`<li>${g.nr} ${g.name}${k!=="erforderlich"?i` <span class="leise">(${k})</span>`:u}</li>`})}</ul>
        <p class="leise klein">Quelle der Matrix: ${C.quelle}</p>`:u}
      ${h?i`
        <h4>Aus den Beschreibungen ${m("hb_kennwerte")}</h4>
        ${h.bereiche.map(g=>i`
          <details class="hb-werte">
            <summary><b>${g.name}</b>${g.ohne_bereich?i` <span class="leise">(ohne Bereich)</span>`:u}
              <span class="leise klein">${g.einheiten.join(", ")} · ${g.belegt} von ${g.verlangt} Kennwerten angesprochen ·
                ${g.schichten} Schichten</span></summary>
            <table class="tabelle kompakt">
              <tbody>${g.kennwerte.map(k=>i`<tr>
                <td>${k.nr} ${k.name}</td>
                <td class=${k.wert?"":"leise"}>${k.wert??"offen – nicht im Extrakt"}</td></tr>`)}</tbody>
            </table>
          </details>`)}
        ${h.sondierung_hinweise?.length?i`<ul class="klein warnung hb-sondierung">${h.sondierung_hinweise.map(g=>i`<li>${g}</li>`)}</ul>`:u}
        <p class="leise klein">Ansprache aus den Schichtbeschreibungen mit dem Anteil der Schichten; Laborwerte und
          Sondierungen (N10, q_c je Bereich, nur mit Lage und GOK) als Messwerte, nicht eingestuft. Offene Kennwerte
          stehen im Text oder in den Anlagen des Gutachtens. Das IFC trägt beides je Bereich.</p>`:u}
      <div class="einstellung">
        <span>IFC-Modell</span>
        <label class="inline"><input type="radio" name="hb-modell" .checked=${!s.z?.hb_modell}
          @change=${()=>f([{op:"hb_modell",wert:null}])}> Einheiten</label>
        ${Object.keys(n).map(g=>i`<label class="inline"><input type="radio" name="hb-modell"
          .checked=${s.z?.hb_modell===g} @change=${()=>f([{op:"hb_modell",wert:g}])}>
          Homogenbereiche ${g}</label>`)}
      </div>
      <p class="leise klein">Mit Einheiten trägt jede Einheit und jede Bodenschicht der Bohrsäulen ein Pset je ATV
        (CPset_Homogenbereich_…). Mit Homogenbereichen besteht das Modell aus den Bereichen (gleiche Körper, je Bereich
        zusammengefasst).</p>
    </details>`}const O=(e,n=1)=>e==null?"–":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n});let ae="",Ce=null,Fn="",Rn=!1;function ta(e){return!e||e.quelle!=="DGM"?"aus den GOK der Bohrungen":`aus dem DGM (an den Bohrungen auf die GOK, GOK − DGM bis ${O(Number(e.gok_minus_dgm_max_m),2)} m)`}function ia(){const e=s.z.einstellungen,n=(o,d)=>f([{op:"einstellungen",[o]:d}]),t=(o,d,h,c,z)=>{const g=e[o];return i`
      <div class="einstellung">
        <label class="inline"><input type="checkbox" .checked=${g===null} @change=${k=>n(o,k.target.checked?null:c)}> ${d} automatisch</label>${m(z)}
        ${g===null?u:i`<input type="number" step="any" class="kurz" .value=${v(String(g))}
          @change=${k=>n(o,Number(k.target.value))}> ${h}`}
      </div>`},a=s.modell?.bericht?.parameter??{},l=e.methode!=="idw"||e.puffer!==null||e.raster!==null||e.basis!==null||!e.gok_relativ||!e.gelaende_dgm||!!e.abschnitt_m,r=a.abschnitte;return i`
    <details class="erweitert karte" ?open=${Rn||l}
      @toggle=${o=>{Rn=o.target.open}}>
      <summary>Erweitert <span class="leise klein">Interpolation · Puffer · Raster · Basis · Gelände · Trasse</span></summary>
      <div class="einstellung">
        <span>Interpolation ${m("methode")}</span>
        <label class="inline"><input type="radio" name="methode" .checked=${e.methode==="idw"} @change=${()=>n("methode","idw")}> IDW</label>
        <label class="inline"><input type="radio" name="methode" .checked=${e.methode==="tps"} @change=${()=>n("methode","tps")}> Dünnplatten-Spline</label>
        <label class="inline" title=${s.info?.implizit?"GemPy: je Fläche ein Skalarfeld, Orientierung aus den Kontakten (docs/27)":"GemPy ist auf diesem Server nicht installiert (requirements-analyse.txt)"}><input
          type="radio" name="methode" ?disabled=${!s.info?.implizit&&e.methode!=="implizit"} .checked=${e.methode==="implizit"}
          @change=${()=>n("methode","implizit")}> Implizit (GemPy)</label>
      </div>
      ${e.methode==="implizit"?aa():u}
      ${t("puffer","Puffer","m",Number(a.puffer_m??20),"puffer")}
      ${t("raster","Raster","m",Number(a.raster_m??5),"raster")}
      ${t("basis","Modellbasis","m NHN",Math.floor(Number(a.basis_nhn??0)),"basis")}
      <div class="einstellung">
        <label class="inline"><input type="checkbox" .checked=${e.gok_relativ} @change=${o=>n("gok_relativ",o.target.checked)}> fehlende GOK: Gelände = 0 m</label>${m("gok_relativ")}
      </div>
      ${s.z.gelaende?i`<div class="einstellung">
        <label class="inline"><input type="checkbox" .checked=${e.gelaende_dgm} @change=${o=>n("gelaende_dgm",o.target.checked)}> Gelände aus dem DGM</label>${m("gelaende_dgm")}
      </div>`:u}
      <div class="einstellung">
        <label class="inline"><input type="checkbox" .checked=${!!e.abschnitt_m} @change=${o=>n("abschnitt_m",o.target.checked?1e3:null)}> Einheiten je Abschnitt entlang der Trasse</label>${m("abschnitt_m")}
        ${e.abschnitt_m?i`<input type="number" step="100" min="200" class="kurz" .value=${v(String(e.abschnitt_m))}
          @change=${o=>n("abschnitt_m",Number(o.target.value))}> m`:u}
      </div>
      ${r?.length?i`<p class="leise klein">Abschnitte: ${r.map(o=>`${o.name} ${O(o.von_m,0)}–${O(o.bis_m,0)} m (${o.bohrungen.length})`).join(" · ")}</p>`:u}
      ${a.raster_m!==void 0?i`<p class="leise klein">gerechnet: Puffer ${O(Number(a.puffer_m),0)} m · Raster ${O(Number(a.raster_m))} m ·
        Basis ${O(Number(a.basis_nhn),2)} m NHN · Fläche ${O(Number(a.flaeche_m2)/1e4,2)} ha ·
        Gelände ${ta(a.gelaende)}</p>`:u}
    </details>`}function aa(){const e=s.modell?.bericht,n=e?.parameter?.orientierung??[];if(!e||!n.length)return i`<p class="leise klein">Orientierung je Einheit: nach dem Rechnen hier eingebbar.</p>`;const t={...s.z.einstellungen.orientierung??{}},a=(r,o,d)=>{const h=t[r]??{fallrichtung:NaN,fallwinkel:NaN},c=d.trim()===""?NaN:Number(d.replace(",",".")),z={...h,[o]:c};if(Number.isNaN(z.fallrichtung)&&Number.isNaN(z.fallwinkel))delete t[r];else if(Number.isNaN(z.fallrichtung)||Number.isNaN(z.fallwinkel)){t[r]=z;return}else t[r]=z;const g=Object.fromEntries(Object.entries(t).filter(([,k])=>!Number.isNaN(k.fallrichtung)&&!Number.isNaN(k.fallwinkel)));f([{op:"einstellungen",orientierung:Object.keys(g).length?g:null}])},l=(r,o,d,h)=>i`
    <input type="number" step="any" min="0" max=${o==="fallwinkel"?80:360} class="kurz" title=${h}
      placeholder="–" .value=${v(d===void 0||Number.isNaN(d)?"":String(d))}
      @change=${c=>a(r,o,c.target.value)}>`;return i`
    <div class="einstellung">
      <span>Orientierung je Einheit ${m("orientierung")}</span>
      <table class="klein orientierung">
        <thead><tr><th>Einheit</th><th>berechnet</th><th>Fallrichtung °</th><th>Fallwinkel °</th></tr></thead>
        <tbody>${n.map(r=>i`<tr>
          <td>${r.einheit}</td>
          <td class="leise">${r.quelle==="Eingabe"?"Eingabe":r.fallen_grad===null?r.quelle:`${O(r.fallen_grad,1)}°${r.fallrichtung_grad!=null?` nach ${O(r.fallrichtung_grad,0)}°`:""} (${r.quelle})`}</td>
          <td>${l(r.einheit,"fallrichtung",t[r.einheit]?.fallrichtung,"Fallrichtung: Azimut von Nord im Uhrzeigersinn")}</td>
          <td>${l(r.einheit,"fallwinkel",t[r.einheit]?.fallwinkel,"Fallwinkel gegen die Horizontale, 0–80°")}</td>
        </tr>`)}</tbody>
      </table>
    </div>`}function ra(){const e=s.modell?.bericht;if(!e)return u;const n=s.z.vorgabe??e.vorlage_einheiten,t=JSON.stringify(n);(!Ce||Fn!==t)&&(Ce=n.map(r=>({name:r.name,bodenarten:r.bodenarten.join(", ")})),Fn=t);const a=Ce,l=()=>f([{op:"vorgabe",wert:a.filter(r=>r.name.trim()).map(r=>({name:r.name.trim(),bodenarten:r.bodenarten.split(",").map(o=>o.trim()).filter(Boolean)}))}]);return i`
    <section class="karte">
      <h3>Einheiten festlegen ${m("einheiten")}</h3>
      <p class="leise klein">${s.z.vorgabe?"Vorgegeben (eigene Einheiten).":"Automatisch korreliert – hier umbenennen oder Bodenarten zusammenlegen."}</p>
      <table class="tabelle kompakt vorgabe">
        <colgroup><col class="pfeil"><col><col><col class="weg"></colgroup>
        <thead><tr><th></th><th>Einheit</th><th>Bodenarten (mit Komma)</th><th></th></tr></thead>
        <tbody>
          ${a.map((r,o)=>i`
            <tr>
              <td class="pfeile"><button class="symbol" ?disabled=${o===0} @click=${()=>{a.splice(o-1,0,...a.splice(o,1)),b()}}>▲</button><button
                class="symbol" ?disabled=${o===a.length-1} @click=${()=>{a.splice(o+1,0,...a.splice(o,1)),b()}}>▼</button></td>
              <td><input .value=${v(r.name)} @input=${d=>{r.name=d.target.value}}></td>
              <td><input .value=${v(r.bodenarten)} @input=${d=>{r.bodenarten=d.target.value}}></td>
              <td><button class="symbol" title="Zeile löschen" @click=${()=>{a.splice(o,1),b()}}>✕</button></td>
            </tr>`)}
        </tbody>
      </table>
      <div class="zeile knopfzeile">
        <button class="link" @click=${()=>{a.push({name:"",bodenarten:""}),b()}}>+ Zeile</button>
        <span class="fueller"></span>
        <button ?disabled=${!s.z.vorgabe} @click=${()=>f([{op:"vorgabe",wert:null}])}>Automatisch korrelieren</button>
        <button class="primaer" @click=${l}>Mit diesen Einheiten rechnen</button>
      </div>
    </section>`}function sa(){const e=s.modell,n=e?.bericht,t=n?.pruefungen.lage_aussage??"",a=n?.einheiten.find(l=>l.name===ae);return i`
    <div class="schritt-einheiten">
      <div class="spalte">
        ${ra()}
        ${na()}
        ${Yi()}
        ${ia()}
      </div>
      <div class="spalte breit">
        ${s.rechnet?i`<div class="karte"><div class="kreisel klein"></div> Modell wird gerechnet …</div>`:u}
        ${e?.fehler?i`<div class="karte warnung">Noch kein Modell: ${e.fehler}
          <button class="link" @click=${()=>q("lage")}>→ Lage setzen</button></div>`:u}
        ${n?i`
          <section class="karte">
            <h3>Einheiten (${n.einheiten.length})</h3>
            <table class="tabelle einheiten">
              <thead><tr><th></th><th>Einheit</th><th>Bodenarten</th><th>Volumen [m³]</th>
                <th title="Anteil des Volumens unter der Endteufe der Bohrungen: extrapoliert, keine Bohrung hat ihn erreicht">▨ unter Endteufe</th><th>max. Mächtigkeit [m]</th>
                <th title="in Bohrungen vorhanden / fehlt / unter der Endteufe">✓ / – / ?</th><th>Hinweise</th></tr></thead>
              <tbody>
                ${n.einheiten.map(l=>i`
                  <tr class=${l.name===ae?"gewaehlt":""} @click=${()=>{ae=ae===l.name?"":l.name,b()}}>
                    <td><span class="farbfeld" style=${`background:${l.farbe}`}></span></td>
                    <td><b>${l.name}</b></td>
                    <td>${l.bodenarten.join(", ")}</td>
                    <td class="zahl">${t?i`<span class="leise">–</span>`:Math.round(l.volumen_m3).toLocaleString("de-DE")}</td>
                    <td class="zahl">${l.volumen_m3>0?ln(l.volumen_unter_endteufe_m3/l.volumen_m3):"–"}</td>
                    <td class="zahl">${O(l.maechtigkeit_max_m,2)}</td>
                    <td class="zahl">${l.bohrungen.vorhanden.length} / ${l.bohrungen.fehlt.length} / ${l.bohrungen.unbekannt.length}</td>
                    <td class="klein">${l.hinweise.join("; ")}</td>
                  </tr>`)}
              </tbody>
            </table>
            ${t?i`<p class="klein warn">${t}. Darum steht hier kein Volumen.</p>`:u}
          </section>
          <section class="karte profil-karte">
            <h3>Einheiten je Bohrung <span class="leise klein">(m NHN, Klick wählt die Einheit)</span></h3>
            <p class="klein leise profil-legende"><i class="strich"></i>Endteufe der Bohrung · <i class="muster"></i>darunter extrapoliert: keine Bohrung an dieser Stelle hat es erreicht</p>
            <div class="profil-scroll">${Ft(n,{hoehe:380,gewaehlt:ae,waehlen:l=>{ae=l,b()}})}</div>
          </section>
          ${a?i`
            <section class="karte">
              <h3><span class="farbfeld" style=${`background:${a.farbe}`}></span> ${a.name}: Beschreibungen aus dem PDF</h3>
              <table class="tabelle kompakt">
                <thead><tr><th>Bohrung</th><th>Tiefe [m]</th><th>Bodenart</th><th>Beschreibung</th></tr></thead>
                <tbody>${a.schichten.map(l=>i`
                  <tr><td>${l.bohrung}</td><td class="zahl">${O(l.von,2)}–${O(l.bis,2)}</td><td>${l.bodenart??"unklassifiziert"}</td>
                    <td>${l.beschreibung||i`<span class="leise">–</span>`}</td></tr>`)}</tbody>
              </table>
            </section>`:u}
          ${Hi()}`:u}
      </div>
    </div>`}let je="";async function la(){const e=await w(()=>$.einchecken(s.sig,je));e&&(F(e.zustand),je="",N(`Eingecheckt: v${e.eintrag.nr} · ${e.eintrag.stand.bohrungen[0]}/${e.eintrag.stand.bohrungen[1]} Bohrungen geprüft`,"ok"),b())}let dt=null;async function oa(){const e=window.open("","_blank"),n=await w(()=>$.uebergabe(s.sig),"Paket für GroundTunnel wird gepackt …");if(!n){e?.close();return}dt=n,e?e.location.href=n.ziel:window.location.href=n.ziel,N(`An GroundTunnel übergeben: ${n.uebersicht.bohrungen} Bohrungen, ${n.uebersicht.schichten} Schichten, ${n.uebersicht.sondierungen} Sondierungen`,"ok"),b()}function ua(){const e=s.z.pruefstand,n=dt?.uebersicht,t=e.bohrungen[1]-e.bohrungen[0];return i`
    <section class="abschnitt-flach familie-weiter">
      <h3><span class="familie-zeichen">⛏</span> Weiter in GroundTunnel ${m("groundtunnel")}</h3>
      <p class="klein leise">Bohrungen, Schichten mit ihrer Einheit, Sondierungen und das IFC gehen als Paket der Ground
        Family an den Vortrieb: GroundTunnel übernimmt sie als Eingaben (Bohrungen, Bohrprofile, Sondierungen).</p>
      ${t>0?i`<p class="klein warn">${t} von ${e.bohrungen[1]} Bohrungen ungeprüft: sie gehen mit
        und bleiben in GroundTunnel markiert.</p>`:u}
      <div class="zeile">
        <button class="primaer" ?disabled=${s.rechnet||!!s.modell?.fehler} @click=${oa}>In GroundTunnel öffnen →</button>
        <a class="knopf" href=${$.exportUrl(s.sig,"groundpackage")} download>Paket (ZIP)</a>
      </div>
      ${n?i`<p class="klein ok">Übergeben: ${n.bohrungen} Bohrungen (${n.lage.koordinaten} mit Koordinaten${n.lage.station?`, ${n.lage.station} mit Station`:""}${n.lage.keine?`, ${n.lage.keine} ohne Lage`:""}),
        ${n.schichten} Schichten, ${n.sondierungen} Sondierungen${n.crs?` · ${n.crs}`:""}</p>
        ${n.hinweise.length?i`<ul class="klein leise hinweisliste">${n.hinweise.map(a=>i`<li>${a}</li>`)}</ul>`:u}`:u}
    </section>`}const ht=new Set([25831,25832,25833,4647,5650]);let pe=(()=>{try{return localStorage.getItem("groundtwin.organisation")??""}catch{return""}})();function ca(){const e=s.z,n=e.bohrungen.filter(l=>l.modell),t=n.filter(l=>l.schichten_n>0&&l.schichten_geprueft===l.schichten_n&&l.x!==null&&l.y!==null&&l.epsg!==null&&ht.has(l.epsg)&&l.gok!==null&&e.lage_modus==="koordinaten"),a=`${$.exportUrl(s.sig,"boreholeml")}?organisation=${encodeURIComponent(pe)}`;return i`
    <label class="feld breit"><span>Organisation (Absender) ${m("boreholeml")}</span>
      <input type="text" aria-label="Organisation für BoreholeML" placeholder="z. B. Ingenieurbüro …" .value=${pe}
        @input=${l=>{pe=l.target.value;try{localStorage.setItem("groundtwin.organisation",pe)}catch{}b()}}></label>
    ${t.length?i`<a class="knopf" href=${a} download>Bohrungen für den Geologischen Dienst (BoreholeML 3.2)</a>`:i`<span class="knopf aus" title="Erst alle Schichten prüfen; Lage in ETRS89/UTM und GOK nötig">Bohrungen für den Geologischen Dienst (BoreholeML 3.2)</span>`}
    <p class="leise klein">${t.length} von ${n.length} Bohrungen exportierbar (vollständig geprüft, ETRS89/UTM, GOK).</p>`}let ke=!1;async function da(){if(!ke){ke=!0,b();try{const e=await fetch($.exportUrl(s.sig,"3dtiles"));if(!e.ok){const a=await e.text();let l=a;try{l=JSON.parse(a).detail??a}catch{}N(`3D Tiles: ${l}`,"fehler",1e4);return}const n=/filename\*=UTF-8''([^;]+)/.exec(e.headers.get("content-disposition")??"")?.[1],t=document.createElement("a");t.href=URL.createObjectURL(await e.blob()),t.download=n?decodeURIComponent(n):"baugrundmodell_3dtiles.zip",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e4),N("3D Tiles exportiert (tileset.json + GLB, Höhen ellipsoidisch mit GCG2016).","ok")}finally{ke=!1,b()}}}function ha(){const e=s.z;return e.lage_modus==="koordinaten"&&e.viewer.epsg!==null&&ht.has(e.viewer.epsg)?i`<button class="knopf" ?disabled=${ke} @click=${da}>${ke?"3D Tiles werden erstellt …":"Baugrundmodell für Cesium (3D Tiles, ZIP)"}</button>${m("tiles3d")}`:i`<span class="knopf aus" title="Nur mit Lage nach Koordinaten in ETRS89/UTM">Baugrundmodell für Cesium (3D Tiles, ZIP)</span>`}const ga={anzeige:"Anzeige",fachdaten:"Fachdaten",bewertungsdaten:"Bewertungsdaten"},pa=e=>e.split("-").reverse().join(".");function ma(e){return!e.bis||e.tage===null?e.regel:`bis ${pa(e.bis)} (${e.tage>0?`noch ${e.tage} Tage`:e.tage===0?"heute":"verstrichen"})`}function ba(){const e=s.z.geoldg,n=e.zusammenfassung,t=(r,o)=>f([{op:"geoldg",[r]:o}],{leise:!0}),a=`${$.exportUrl(s.sig,"geoldg")}?organisation=${encodeURIComponent(pe)}`,l=e.punkte.filter(r=>r.quelle==="protokoll").map(r=>r.titel.replace(/, falls durchgeführt$/,""));return i`
    <section class="abschnitt-flach geoldg">
      <h3>Geologischer Dienst (GeolDG) ${m("geoldg")}</h3>
      <div class="zeile">
        <label class="inline">Beginn <input type="date" aria-label="Beginn der Untersuchung" .value=${e.angaben.beginn}
          @change=${r=>t("beginn",r.target.value)}></label>
        <label class="inline">Abschluss <input type="date" aria-label="Abschluss der Untersuchung" .value=${e.angaben.abschluss}
          @change=${r=>t("abschluss",r.target.value)}></label>${m("geoldg_abschluss")}
      </div>
      <label class="inline"><input type="checkbox" aria-label="Auftraggeber ist eine Behörde" .checked=${e.angaben.behoerde}
        @change=${r=>t("behoerde",r.target.checked)}> Auftraggeber ist eine Behörde</label>
      <ul class="fristen">${e.fristen.map(r=>i`
        <li class=${r.tage!==null&&r.tage<0?"warn":""} data-frist=${r.id}><b>${ga[r.id]}</b>
          <a href=${r.url} target="_blank" rel="noopener">${r.beleg}</a>: ${ma(r)}</li>`)}</ul>
      ${e.vorerkundung?i`
        <p class="klein">Noch keine eigene Bohrung: die geplante Erkundung spätestens zwei Wochen vor Beginn anzeigen
          (<a href=${e.anzeige_inhalt.url} target="_blank" rel="noopener">§ 8</a>). ${e.anzeige_inhalt.aus_der_app}</p>`:n.eigene?i`
        <p class="klein geoldg-stand">${n.eigene} eigene Bohrungen: für <b>${n.bereit}</b> liefert GroundTwin Lage, GOK, Endteufe
          und das geprüfte Schichtenverzeichnis, <b>${n.boreholeml}</b> davon im BoreholeML.${n.fremd?` ${n.fremd} Bohrungen der Länder liegen dem Land schon vor.`:""}</p>
        ${n.offen.length?i`<details class="protokoll"><summary class="warnung">⚠ ${n.offen.length} Bohrung(en) offen</summary>
          <ul>${n.offen.map(r=>i`<li><b>${r.code}</b>: ${r.was}</li>`)}</ul></details>`:u}
        <p class="klein leise">Aus dem Bohrprotokoll ergänzen (Spalten in pruefliste.csv): ${l.join(" · ")}.</p>
        <a class="knopf" href=${a} download>Paket für den Geologischen Dienst (ZIP)</a>`:u}
      <p class="leise klein">${e.quelle.hinweis}</p>
    </section>`}const Hn={moeglich:["✓","möglich"],hinweisend:["◐","hinweisend"],blockiert:["✗","blockiert"]};function fa(){const e=s.z.bereitschaft;if(!e)return u;const n=e.zusammenfassung,t=a=>a.map(l=>l.name).join(", ");return i`
    <section class="abschnitt-flach bereitschaft">
      <h3>Bewertbarkeit ${m("bereitschaft")}</h3>
      <p class="klein bereitschaft-stand"><b>${n.moeglich}</b> möglich · <b>${n.hinweisend}</b> hinweisend ·
        <b>${n.blockiert}</b> blockiert, aus ${e.verfuegbar.length} Grundgrößen dieses Projekts.</p>
      <ul class="bereitschaft-liste">${e.eintraege.map(a=>i`
        <li class=${`stand-${a.status}`} data-eintrag=${a.id} title=${`${a.quelle}${a.quelle_gelesen?"":" (Quelle nicht gelesen)"}`}>
          <span aria-label=${Hn[a.status][1]}>${Hn[a.status][0]}</span> ${a.titel}${a.abdeckung?i` <span class="leise">(${a.abdeckung})</span>`:u}
          ${a.fehlt.length?i`<div class="klein leise">fehlt: ${t(a.fehlt)}</div>`:u}
          ${a.angenommen.length?i`<div class="klein leise">angenommen: ${t(a.angenommen)}</div>`:u}
        </li>`)}</ul>
      ${e.fehlend.length?i`<details class="protokoll"><summary>Was fehlt und wer es liefert (${e.fehlend.length})</summary>
        <ul>${e.fehlend.map(a=>i`<li><b>${a.name}</b>${a.eingabe?" (Eingabe)":""}: ${a.liefert||"–"}
          <span class="leise klein">– gebraucht für ${a.benoetigt_fuer.length}${a.schaltet_frei.length?`, schaltet allein frei: ${a.schaltet_frei.length}`:""}</span></li>`)}</ul></details>`:u}
      ${e.ungenutzt.length?i`<p class="klein leise">Vorhanden, aber noch ohne Bewertung: ${t(e.ungenutzt)}.</p>`:u}
      <p class="leise klein">GroundTwin leitet ab; charakteristische Werte legt der Ingenieur fest.</p>
    </section>`}let In=!1;function $a(){const e=s.z,n=s.modell,t=n?.bericht,a=e.pruefstand,l=e.eincheckungen[e.eincheckungen.length-1],r=[["ifc","Baugrundmodell (IFC 4.3)"],["pruefbericht","Prüfbericht (zum Drucken)"]],o=[["bericht","Modellbericht (JSON)"],["einheiten","Einheiten-Vorlage (JSON)"],["extraktion","Extraktion (JSON)"],["eingabe","Modell-Eingabe mit Korrekturen (JSON)"],["projekt","Projektstand (JSON)"],["agsi","Informationspaket AGSi (ZIP)"],["ags4","Bohrungen und Sondierungen AGS4 (für OpenGround, Leapfrog, PLAXIS)"]],d=In||!!(e.geoldg?.angaben.beginn||e.geoldg?.angaben.abschluss);return i`
    <div class="app-panel rechts">
      <section class="abschnitt-flach">
        <h3>Modell</h3>
        ${e.reifegrad.stufe!=="Gutachten"?i`<p class=${`reife ${e.reifegrad.stufe==="Vorerkundung"?"vorerkundung":"gemischt"}`}>
          <b>${e.reifegrad.stufe}</b> – ${e.reifegrad.stufe==="Vorerkundung"?"Bohrungen aus Datenbanken der Länder, kein Gutachten: eine erste Vorstellung für die Planung der Erkundung.":Object.entries(e.reifegrad.anzahl).map(([h,c])=>`${c} ${h}`).join(", ")+": Bohrungen ohne Gutachten sind nicht gegen ein PDF geprüft."}
          ${m("reifegrad")}</p>`:u}
        ${s.rechnet?i`<p><span class="kreisel klein"></span> wird gerechnet …</p>`:u}
        ${n?.fehler?i`<p class="warnung">Noch kein Modell: ${n.fehler}</p>
          <button class="link" @click=${()=>q("lage")}>→ Lage setzen</button>`:u}
        ${t?i`
          <ul class="kennzahlen">
            <li><b>${t.einheiten.length}</b> Einheiten</li>
            <li><b>${t.bohrungen.length}</b> Bohrungen im Modell</li>
            <li class=${t.epsg?"":"warn"}>${t.epsg?`EPSG:${t.epsg}`:"lokales System"}</li>
            <li class=${t.pruefungen.alle_koerper_geschlossen?"ok":"warn"}>${t.pruefungen.alle_koerper_geschlossen?"Körper geschlossen":"Körper offen"}</li>
            ${t.pruefungen.max_abweichung_an_bohrungen_m<.01?i`<li title="Folge der Interpolation, kein Maß für die Genauigkeit dazwischen; das misst die Kreuzprobe der Ground Analysis.">Modell geht durch die Bohrungen</li>`:i`<li class="warn">Abweichung an Bohrungen ${t.pruefungen.max_abweichung_an_bohrungen_m.toFixed(3)} m</li>`}
            ${t.pruefungen.anteil_unter_endteufe>0?i`<li class="warn">▨ ${ln(t.pruefungen.anteil_unter_endteufe)} unter der Endteufe extrapoliert</li>`:u}
            ${t.pruefungen.lage_aussage?i`<li class="warn">${t.pruefungen.lage_aussage}</li>`:u}
          </ul>`:u}
        <div class="zeile">
          <label class="inline"><input type="checkbox" .checked=${e.auto} @change=${h=>f([{op:"auto",wert:h.target.checked}],{leise:!0})}>
            automatisch nachführen</label>${m("auto")}
          <span class="fueller"></span>
          <button ?disabled=${s.rechnet} @click=${()=>$t()}>Neu rechnen</button>
        </div>
      </section>

      <section class="abschnitt-flach">
        <h3>Prüfstand ${m("pruefstand")}</h3>
        <div class="balken"><span>Bohrungen <b>${a.bohrungen[0]}/${a.bohrungen[1]}</b></span><progress max=${a.bohrungen[1]||1} value=${a.bohrungen[0]}></progress></div>
        <div class="balken"><span>Schichten <b>${a.schichten[0]}/${a.schichten[1]}</b></span><progress max=${a.schichten[1]||1} value=${a.schichten[0]}></progress></div>
        <p class="klein">${a.unklassifiziert_offen?i`<span class="warnung">⚠ ${a.unklassifiziert_offen} Schicht(en) nicht klassifiziert</span>
          <button class="link" @click=${()=>q("bohrungen")}>prüfen</button>`:i`<span class="ok">✓ keine offenen Warnungen</span>`}
          · ${a.korrigiert} korrigiert · ${a.manuelle_lage} Lagen manuell · ${a.entfernt} entfernt</p>
        <p class=${`klein ${l&&!e.seit_einchecken_geaendert?"ok":"warn"}`}>
          ${l?`Eingecheckt: ${e.eingecheckt}${e.seit_einchecken_geaendert?" · seitdem geändert":""}`:"noch nicht eingecheckt"}</p>
        <div class="zeile">
          <input class="breit" placeholder="Kommentar (z. B. BK1–BK5 mit Anlage 2 verglichen)" .value=${je}
            @input=${h=>{je=h.target.value}}>
        </div>
        <div class="zeile"><button class="primaer" @click=${la}>✓ Stand einchecken</button>${m("einchecken")}</div>
        ${e.eincheckungen.length?i`
          <details class="protokoll"><summary>Protokoll (${e.eincheckungen.length})</summary>
            <ul>${[...e.eincheckungen].reverse().map(h=>i`
              <li><b>v${h.nr}</b> ${h.zeit} · ${h.stand.bohrungen[0]}/${h.stand.bohrungen[1]} Bohrungen, ${h.stand.schichten[0]}/${h.stand.schichten[1]} Schichten
                ${h.kommentar?i`<div class="leise klein">${h.kommentar}</div>`:u}</li>`)}</ul>
          </details>`:u}
      </section>

      ${ua()}

      <section class="abschnitt-flach">
        <h3>Export ${m("export")}</h3>
        <div class="export-liste">
          ${r.map(([h,c])=>i`<a class=${`knopf ${h==="ifc"?"primaer":""}`} href=${$.exportUrl(s.sig,h)}
            download>${c}</a>`)}
        </div>
      </section>

      <details class="erweitert" ?open=${d}
        @toggle=${h=>{In=h.target.open}}>
        <summary>Erweitert <span class="leise klein">Exporte · Cesium · BoreholeML · GeolDG · Bewertbarkeit · Ground Analysis · Darstellung</span></summary>
        <section class="abschnitt-flach">
          <h3>Weitere Exporte</h3>
          <div class="export-liste">
            ${o.map(([h,c])=>i`<a class="knopf" href=${$.exportUrl(s.sig,h)} download>${c}</a>${h==="ags4"?m("ags4"):u}`)}
            ${ha()}
            ${ca()}
          </div>
        </section>
        ${ba()}
        ${fa()}
        ${qi()}
        <section class="abschnitt-flach">
          <h3>Darstellung</h3>
          <label class="inline">Überhöhung ${m("ueberhoehung")}
            <select @change=${async h=>{const c=Number(h.target.value);await s.viewer?.ueberhoehen(c),await f([{op:"ueberhoehung",wert:c}],{leise:!0})}}>
              ${[1,2,5,10,20].map(h=>i`<option value=${h} .selected=${e.ueberhoehung===h}>${h}×</option>`)}
            </select></label>
        </section>
      </details>

      ${n&&(n.hinweise.length||n.nicht_im_modell.length)?i`
        <section class="abschnitt-flach">
          <h3>Hinweise</h3>
          ${n.nicht_im_modell.length?i`<p class="klein"><b>Nicht im Modell:</b> ${n.nicht_im_modell.map(h=>`${h.code} (${h.grund})`).join(", ")}</p>`:u}
          ${n.hinweise.map(h=>i`<p class="klein">ℹ ${h}</p>`)}
        </section>`:u}
    </div>`}const Vn={gutachten:"",bohrungen:"Weiter: Lage",lage:"Weiter: Einheiten",einheiten:"Weiter: Modell",modell:""};function ka(e){const n=s.z;if(!n)return"";const t=n.pruefstand;return e==="gutachten"?"ok":e==="bohrungen"?t.unklassifiziert_offen?"warn":t.bohrungen[0]===t.bohrungen[1]&&t.bohrungen[1]?"ok":"":e==="lage"?n.viewer.bohrungen.filter(l=>l.x===null).length?"warn":"ok":e==="einheiten"||e==="modell"?s.modell?.fehler?"warn":s.modell?.bericht?"ok":"":""}function Wn(e){const n=s.info?.hauptbeispiel;return n?.sig&&s.sig===n.sig?`${e}/?beispiel=${encodeURIComponent(n.name)}`:e}function wa(){const e=s.z;return i`
    <header class="kopf">
      <div class="marke" @click=${()=>q("gutachten")} title="Start">
        <span class="logo">⛰</span>
        <span><b>GroundModel</b> · Baugrundmodell</span>
      </div>
      <nav class="schritte" aria-label="Schritte">
        ${Se.map(n=>{const t=n.id!=="gutachten"&&!e,a=ka(n.id);return i`
            <button class=${`schritt-knopf ${s.schritt===n.id?"aktiv":""} ${a}`} ?disabled=${t}
              aria-current=${s.schritt===n.id?"step":"false"} @click=${()=>q(n.id)} title=${n.kurz}>
              <span class="nr">${a==="ok"&&s.schritt!==n.id?"✓":a==="warn"?"!":n.nr}</span>
              <span class="titel">${n.titel}</span>
            </button>`})}
      </nav>
      <nav class="familie" aria-label="Ground Family">
        <span class="familie-app aktiv" title="Baugrundmodell aus dem Gutachten (diese App)">⛰ <span class="familie-name">GroundModel</span></span>
        <a class="familie-app" href=${Wn(s.info?.groundtunnel??"http://localhost:8600")} target="_blank" rel="noopener"
          title="GroundTunnel: Vortrieb entlang der Achse (Ringtabelle, Bohrungsfenster). Das Modell übergibt der Schritt Modell.">⛏ <span class="familie-name">GroundTunnel</span> ↗</a>
        <a class="familie-app" href=${Wn(s.info?.groundml??"http://localhost:8700")} target="_blank" rel="noopener"
          title="GroundML: Baugrund aus Maschinendaten, geprüft an den Bohrungen (Seite im Stil von Orange). Das Paket kommt aus GroundTunnel.">◆ <span class="familie-name">GroundML</span> ↗</a>
      </nav>
      <div class="projekt">
        ${e&&e.reifegrad.stufe!=="Gutachten"?i`<span class=${`abzeichen ${e.reifegrad.stufe==="Vorerkundung"?"vorerkundung":"gemischt"}`}
          title=${e.reifegrad.stufe==="Vorerkundung"?"Bohrungen aus Datenbanken der Länder, kein Gutachten":"Gutachten und Bohrungen der Länder"}>${e.reifegrad.stufe}</span>`:u}
        ${e?i`<span class="projektname" title=${e.dokumente.map(n=>n.datei).join(", ")}>${e.name}</span>
          <details class="menue">
            <summary title="Projekt">⋯</summary>
            <div class="menue-inhalt" @click=${va}>
              <button @click=${()=>q("gutachten")}>Anderes Projekt öffnen</button>
              <button @click=${za}>Alle Korrekturen verwerfen …</button>
              <a href="viewer.html" target="_blank" rel="noopener">Viewer allein öffnen</a>
              <a href="dienste.html" target="_blank" rel="noopener">Dienste der Länder (Werkzeug)</a>
              ${s.info?i`<a href=${s.info.quellcode} target="_blank" rel="noopener">Quellcode (${s.info.lizenz})</a>`:u}
            </div>
          </details>`:u}
      </div>
    </header>`}function va(e){e.currentTarget.closest("details")?.removeAttribute("open")}document.addEventListener("click",e=>{for(const n of document.querySelectorAll("details.menue[open]"))n.contains(e.target)||n.removeAttribute("open")});async function za(){if(!s.sig||!confirm("Alle Korrekturen, Lagen, Prüfhaken und Eincheckungen dieses Projekts verwerfen – auch übernommene Bohrungen der Länder, DGM und Gebäude? Der Name bleibt."))return;const e=await w(()=>$.zuruecksetzen(s.sig));e&&await le(s.sig,e.standort?"lage":"bohrungen")}function Ba(){if(s.schritt==="gutachten")return u;const e=Se.findIndex(l=>l.id===s.schritt),n=Se[e-1],t=Se[e+1],a=s.z?.pruefstand;return i`
    <footer class="fuss">
      ${n?i`<button @click=${()=>q(n.id)}>← ${n.titel}</button>`:u}
      <span class="fuss-status">${a?`${a.bohrungen[0]}/${a.bohrungen[1]} Bohrungen · ${a.schichten[0]}/${a.schichten[1]} Schichten geprüft`:""}
        ${a?.unklassifiziert_offen?i` · <span class="warnung">⚠ ${a.unklassifiziert_offen} nicht klassifiziert</span>`:u}</span>
      <span class="fueller"></span>
      ${t&&Vn[s.schritt]?i`<button class="primaer" @click=${()=>q(t.id)}>${Vn[s.schritt]} →</button>`:u}
    </footer>`}function Sa(){return s.schritt==="gutachten"||!s.z?Kt():s.schritt==="bohrungen"?li():s.schritt==="lage"?Ki():s.schritt==="einheiten"?sa():$a()}function ya(){return i`
    ${wa()}
    <main class=${`inhalt schritt-${s.schritt}`}>
      <section id="schritt" class="schritt">${Sa()}</section>
    </main>
    ${Ba()}
    <div class="meldungen" aria-live="polite">
      ${s.meldungen.map(e=>i`<div class=${`meldung ${e.art}`}>${e.text}</div>`)}
    </div>
    ${s.beschaeftigt?i`<div class="beschaeftigt"><div class="kreisel"></div><span>${s.beschaeftigt}</span></div>`:u}`}const Un=document.getElementById("app");let re=null;function _a(){bt(ya(),Un);const e=Un.querySelector("main");re||(re=document.createElement("div"),re.id="buehne",re.className="buehne"),re.parentElement!==e&&e.append(re),document.body.dataset.schritt=s.schritt}kt(_a);async function gt(){const[e,n,t]=location.hash.replace(/^#\/?/,"").split("/").map(decodeURIComponent);if(e&&e!==s.sig){if(await le(e,n||void 0),t&&s.schritt==="bohrungen"){const{bohrungWaehlen:a}=await Ze(async()=>{const{bohrungWaehlen:l}=await import("./store-Cy0h2BkX.js").then(r=>r.k);return{bohrungWaehlen:l}},__vite__mapDeps([1,2]),import.meta.url);await a(t)}}else e||await q("gutachten")}window.addEventListener("hashchange",()=>void gt());s.info=await w(()=>$.info())??null;b();await rn();const Cn=new URLSearchParams(location.search).get("beispiel");if(Cn){history.replaceState(null,"",location.pathname+location.hash);const e=await w(()=>$.beispiel(Cn),"Beispiel wird geöffnet …");e?.projekt&&(await rn(),location.hash=`#/${e.projekt}${e.schritt?`/${e.schritt}`:""}`)}await gt();window.app=s;
