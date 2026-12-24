const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./leaflet-CIGW-MKW.css","./store-DVqTi6Rp.js","./preload-helper-Ct5FWWRu.js"])))=>i.map(i=>d[i]);
import"./viewer-CWdmcgdM.js";import{_ as Ze}from"./preload-helper-Ct5FWWRu.js";/* empty css            */import{b as a,A as u,w as T,D as mt}from"./lit-element-BS0sz3Y2.js";import{a as k,S as s,n as m,v,m as N,o as le,p as rn,b,s as we,c as Oe,d as sn,z as O,e as Fe,f as bt,g as Z,h as $t,i as ft,j as Se}from"./store-DVqTi6Rp.js";import{l as z,m as kt,k as gn}from"./lage-B6_kyRwu.js";import"./three.core-Dd2BBCN2.js";const Cn=a`<span class="ungeprueft" title="Adresse eingetragen, nicht gegen den Dienst geprüft">ungeprüft</span>`;function Zn(e,n="Dienste am Standort"){return a`<ul class="dienste klein" aria-label=${n}>${e.map(t=>a`<li class=${t.art}>
    ${t.url?a`<a href=${t.url} target="_blank" rel="noopener noreferrer">${t.text}</a>`:t.text}
    ${t.status==="ungeprueft"?Cn:u}</li>`)}</ul>`}function wt(e){if(!e?.length)return u;const n=[...new Set(e.map(t=>t.land).filter(t=>t!=="Deutschland"))];return a`<div class="portale" role="note">
    <p class="klein">Kein Datendienst mit Schichtdaten für ${n.length?n.join(", "):"diesen Ort"} – die Bohrungen im Portal ansehen:</p>
    <ul class="dienste klein" aria-label="Portale der Länder">${e.map(t=>a`<li>
      <a href=${t.url} target="_blank" rel="noopener noreferrer">${t.titel}</a> <span class="leise">(${t.land})</span>
      ${t.status==="ungeprueft"?Cn:u}
      ${t.hinweis?a`<div class="leise">${t.hinweis}</div>`:u}</li>`)}</ul>
  </div>`}const qe={ocr:["OCR für Scans","Liest gescannte PDFs und Text, der nur als Linien gezeichnet ist (SHX). Langsamer; bei Vektor-PDFs nicht nötig."],beispiele:["Beispiele","Fertig ausgewertete Gutachten zum Ausprobieren. Echte Daten: Berlin (georeferenziert) und Talheim (ohne Koordinaten). Dazu Standorte ohne Gutachten, die zeigen, was die Länder liefern: Dortmund (NRW, Bohrungen mit Schichtdaten), Karlsruhe (Baden-Württemberg, Schichten oft ohne Petrographie) und Berlin (nur Kopfdaten: Gelände und Gebäude, kein Schichtenmodell). Die Bohrungen fragt der Schritt Lage auf Klick beim Land ab (Netz nötig)."],karte:["Karte","Eine Karte zum Orientieren: ein Klick setzt den Standort; Rechts- und Hochwert in ETRS89/UTM rechnet die App aus (Zone 32 westlich von 12° Ost, sonst 33) und sagt, was die Dienste der Länder dort liefern. Hintergrund basemap.de (amtlich, © GeoBasis-DE / BKG, CC BY 4.0) oder OpenStreetMap. Die Kacheln laden erst beim Öffnen – der Kartenausschnitt geht an diesen Server. Auf wenige Meter genau (Karte in WGS84): für eine Vorerkundung genug."],pruefstand:["Prüfstand","Wie viele Bohrungen und Schichten Sie geprüft haben. Eine Korrektur zählt als geprüft. Der Stand wird beim Einchecken festgehalten."],alle_pruefen:["Alle bestätigen","Bestätigt alle Schichten aller Bohrungen im Modell auf einmal – nur wenn Sie alles mit dem Gutachten verglichen haben. Der Prüfbericht unterscheidet einzeln geprüfte und gesammelt bestätigte Schichten; Schichten ohne Bodenart bleiben offen. Zurücknehmen ist jederzeit möglich."],warnung:["Warnung","Eine Schicht, deren Bodenart nicht erkannt wurde (unklassifiziert). Bodenart wählen, den Vorschlag nach Norm übernehmen oder die Schicht als geprüft markieren."],bodenart:["Bodenart","Klasse für das Modell; Farbe nach DIN 4023 (Kies gelb, Sand orange, Schluff oliv, Ton violett …). Gleiche Bodenarten werden zu Einheiten verbunden."],norm:["Deutung nach Norm","Die Beschreibung aus dem PDF gelesen nach DIN 4023 / DIN EN ISO 14688-1: Hauptanteil, Nebenanteile (schwach ' / stark ¯), Kurzzeichen, Bodengruppe nach DIN 18196 (nur wenn genannt), Konsistenz. Steht auch im IFC (CPset_Bodenansprache)."],vorschlag:["Vorschlag nach Norm","Für eine unklassifizierte Schicht schlägt die Normen-Datenbank eine Bodenart aus der Beschreibung vor. Sie wird nur übernommen, wenn Sie klicken; danach gilt die Schicht als korrigiert."],geprueft:["Geprüft","Haken: Schicht mit dem Gutachten verglichen. Steht im IFC (Geprueft) und im Prüfstand."],tiefe:["Tiefe","Ober- und Unterkante in m unter Geländeoberkante (GOK). Geändertes wird als korrigiert markiert."],gok:["GOK","Ansatzhöhe der Bohrung in m NHN. Aus dem PDF oder hier eingetragen (manuell). Ohne GOK bei allen Bohrungen rechnet das Modell relativ (Gelände = 0 m)."],koordinaten:["Koordinaten","Rechts- und Hochwert der Bohrung; leer lassen, wenn die Lage im Schritt Lage auf dem Plan gesetzt wird."],entfernen:["Entfernen","Die Bohrung kommt nicht ins Modell (sie bleibt in der Liste unter „Entfernt“ und lässt sich wiederherstellen)."],quelle:["Quelle im PDF","Die Seite des Gutachtens, auf der die Bohrung erkannt wurde; der Rahmen zeigt die gewählte Schicht."],lage_art:["Art der Lage","Koordinaten: Bohrungen mit Rechts-/Hochwert (aus dem PDF, eingetragen oder auf dem Lageplan gesetzt). Reihe: ohne Koordinaten nebeneinander mit Abständen bzw. Stationen aus dem Längsschnitt."],unterlage:["Unterlage","Lageplan (Draufsicht) oder Längsschnitt (Seitenansicht) als PDF. Er liegt im Viewer unter den Bohrungen; nach dem Kalibrieren werden die Bohrungen daraufgezogen."],massstab:["Maßstab","Zwei Punkte auf dem Plan anklicken, deren Abstand Sie kennen (Maßstabsleiste, Bemaßung, zwei Bohrungen), und die wahre Länge in m eintragen. Oder den Maßstab 1:n direkt angeben."],bezug:["Bezugspunkt","Ein Punkt im Plan mit bekannter Koordinate (Koordinatenkreuz, Bohrung mit Koordinaten): anklicken und Rechts-/Hochwert eintragen – im Längsschnitt Station und Höhe NHN."],drehung:["Drehung","Winkel, um den der Plan gegen Norden gedreht ist (gegen den Uhrzeigersinn positiv). Nordpfeil nach oben = 0°; Nordpfeil 10° nach links geneigt = 10°."],hoehe:["Höhenmaßstab","Längsschnitte sind oft überhöht (z. B. Länge 1:500, Höhe 1:100). Ohne Angabe gilt der Längenmaßstab."],epsg:["Koordinatensystem (EPSG)","System der Rechts-/Hochwerte aus der Liste wählen: in Deutschland meist ETRS89 / UTM 32N (25832), im Osten 33N (25833), ältere Pläne Gauß-Krüger (Rechtswert 7-stellig, erste Ziffer = Zone); dazu Schweiz und Österreich. Passen die Werte nicht zum System (Ziffernzahl, Zonenkennung), erscheint ein Hinweis. Steht im IFC (IfcMapConversion)."],sperren:["Sperren","Schloss zu: der Plan liegt fest und ändert sich nicht mehr; jetzt die Bohrungen ziehen. Auf dem Lageplan nur in x/y, im Längsschnitt entlang der Station – in der Höhe nur, wenn das PDF keine GOK hat."],deckkraft:["Deckkraft","Wie stark der Plan die Szene überdeckt."],ohne_lage:["Ohne Lage","Bohrungen ohne Koordinaten: anklicken und dann in den gesperrten Plan klicken (Punkte setzen) – oder mit der Maus aus der Liste auf den Plan ziehen."],punkte:["Punkte setzen","Modus an, dann in den gesperrten Lageplan klicken: die gewählte Bohrung bekommt die Lage, danach ist die nächste ohne Lage dran (oder einen Chip anklicken). Mit „freien Punkt“ entsteht ein Punkt ◆, den Sie in der Liste einer Bohrung zuordnen. ✕ löscht einen Punkt bzw. die gesetzte Lage – im Viewer ebenso: Marke anklicken, Entf. Esc beendet den Modus."],reihe:["Reihe","Bohrungen in einer Linie. Abstand zum Vorgänger je Bohrung eintragen (BK1 → BK2 10 m, BK2 → BK3 15 m) oder eine Station; ohne Eintrag gilt der Standardabstand. Reihenfolge mit den Pfeilen."],standardabstand:["Standardabstand","Abstand zwischen Bohrungen, für die nichts eingetragen ist (nur zur Anschauung, im Modell als schematisch markiert)."],abschnitt_m:["Einheiten je Abschnitt entlang der Trasse","Für lange Trassen: eine Einheitenfolge über viele Kilometer zwingt verschiedene Schichtfolgen in eine. Mit dieser Option wird die Trasse entlang ihrer Hauptrichtung in Abschnitte der angegebenen Länge geteilt (mindestens 3 Bohrungen je Abschnitt); die Einheiten werden je Abschnitt korreliert und nur mit dessen Bohrungen interpoliert (Namen „A2 Sand 1“). In den anderen Abschnitten fehlt eine Einheit (Mächtigkeit 0), sie wird dort nie erfunden; an der Grenze zweier Abschnitte springen die Schichten. Ob es hilft, zeigt die Kreuzprobe (Ground Analysis): wechselt die Schichtfolge entlang der Trasse, wird sie besser, bei durchgehender Geologie eher schlechter (weniger Bohrungen je Fläche)."],ags4:["AGS4","Austauschformat der britischen AGS (Version 4.1.1), der offene Weg zu OpenGround, Leapfrog und von dort zu PLAXIS. Exportiert werden geprüfte Bohrungen (Lage, wenn bekannt; GOK in m NHN; Beschreibung im Klartext; Grundwasser: Anschnitt als Wasseranschnitt, Ruhewasser und Stände ohne Art als Tiefenbemerkung) und geprüfte Sondierungen mit Werten (Drucksondierungen nur mit gelesener Einheit). Umlaute werden umschrieben (AGS4 erlaubt nur ASCII)."],boreholeml:["BoreholeML","Austauschformat der Geologischen Dienste der Länder (Version 3.2). Exportiert werden nur vollständig geprüfte Bohrungen mit Lage in ETRS89/UTM und GOK in m NHN; Petrographie, Genese, Konsistenz, Lagerung, Kalk und Feuchte über die amtlichen Codelisten, die Beschreibung aus dem Gutachten im Klartext. Die Organisation steht als Absender in der Datei. Welche Bohrungen ausgelassen wurden und warum, steht oben in der Datei. Umgekehrt lassen sich BoreholeML-Dateien wie ein Gutachten hochladen (Bohrungen der Länder)."],sgd:["Bohrungen der Länder","Bohrungen aus den Datenbanken der Geologischen Dienste um die Mitte des Projekts: Berlin und Brandenburg mit Kopfdaten und dem Schichtenverzeichnis als Grafik, NRW, Baden-Württemberg und Hamburg in BoreholeML mit den freigegebenen Schichtdaten. Abgefragt wird nur auf Klick – die Anfrage sendet die Lage des Projekts an den Dienst. Bohrungen des Gutachtens, die auch beim Land liegen, zeigen die Abweichung von Lage und GOK (Gegenprobe). Übernommene Bohrungen tragen Quelle, Lizenz und Datum, erscheinen als Raute und gehen nicht in den BoreholeML-Export. Für Länder ohne eigenen Dienst zeigen die BGR und Bremen über WMS, wo gebohrt wurde: nur als Hinweis mit Lage, GOK und Teufe, nie im Modell. Länder ohne Datendienst nennt die Abfrage außerdem mit dem Link zu ihrem Portal und der Bohrpunktkarte der BGR („ungeprüft“: Adresse eingetragen, nicht gegen den Dienst getestet). Welches Land: aus den Ländergrenzen (VG2500 des BKG); an einer Grenze beide. Die Adressen pflegt das Werkzeug „Dienste der Länder“ (Menü ⋯)."],gelaende:["Gelände (DGM)","Digitales Geländemodell der Vermessungsverwaltung (Open Data, meist DGM1 mit 1 m Raster) für das Baufeld herunterladen und hier laden: XYZ, ASCII-Raster oder GeoTIFF, mehrere Kacheln auch als ZIP. Die App vergleicht die GOK aus dem PDF mit dem Gelände: liegen alle Bohrungen gleich viel höher oder tiefer, stimmen Lage, EPSG oder Höhenbezug nicht. Fehlende GOK schlägt sie vor – übernommen wird nur auf Klick, markiert als „DGM“ (auch im IFC)."],dgm_land:["DGM vom Land","Holt das DGM1 (1 m) für den Ausschnitt um die Bohrungen plus Rand direkt beim Dienst des Landes (WCS): bisher Brandenburg mit Berlin und NRW. Nur auf Klick – die Anfrage sendet den Ausschnitt an den Dienst. Quelle, Lizenz und Namensnennung bleiben am DGM und gehen ins IFC. Baden-Württemberg liefert über seinen Dienst nur ganze Meter, Bayern hat keinen freien Dienst: dort die DGM1-Kacheln als Datei laden."],gebaeude:["Gebäude (LoD2)","3D-Gebäudemodelle LoD2 der Länder als Umgebung des Baugrundmodells: Berlin, Brandenburg und NRW geben sie als CityGML-Kacheln von 1 × 1 km heraus, in ETRS89/UTM mit Höhen in m NHN – derselbe Rahmen wie das Modell. Nur auf Klick werden die Kacheln um die Bohrungen (plus Rand) geladen; Gebäude, deren Grundriss den Ausschnitt berührt, kommen ins IFC (IfcBuildingElementProxy mit Wänden und Dach, Quelle und Lizenz je Gebäude) und in den Viewer (Knopf „Gebäude“). Bestand, nicht erkundet."],standort:["Standort ohne Gutachten","Ein Projekt an einem Punkt (ETRS89/UTM, aus der Karte oder eingetragen): im Schritt Lage fragt es die Bohrungen der Länder um den Punkt ab, holt das DGM und die Gebäude – ein Lageplan ist nicht nötig, der Punkt ist schon georeferenziert. Übernommene Bohrungen mit Schichtdaten (NRW, Baden-Württemberg) ergeben ein Modell – eine Vorerkundung: Archivdaten unbekannter Güte, ohne Sondierungen, oft alt oder weit weg. Kommt später das Gutachten, entsteht ein neues Projekt, das die Bohrungen der Länder, DGM und Gebäude mitnimmt (gemischt)."],reifegrad:["Reifegrad","Woraus das Modell besteht: Gutachten (nur Bohrungen aus dem PDF), Vorerkundung (nur Bohrungen aus Datenbanken der Länder oder BoreholeML-Dateien) oder gemischt. Er steht in der App, im Viewer, im Prüfbericht und im IFC (CPset_Baugrundmodell.Reifegrad); jede Bohrung trägt ihre Herkunft mit Quelle und Lizenz (CPset_Herkunft)."],bodenkennwerte:["Bodenkennwerte aus dem Gutachten","Die Kennwert-Tabellen des Berichts (Wichte, Wichte unter Auftrieb, Reibungswinkel, Kohäsion, undränierte Kohäsion, Steifemodul) werden beim Extrahieren gelesen: als Tabelle mit Spalten oder als Liste je Schicht/Homogenbereich, nur aus der Textebene (nicht aus Scans). Je Zeile stehen Bezeichnung, Bodengruppen, Seite und die Werte; ein Wert außerhalb der üblichen Spanne trägt ⚑, was keine Zahl ist (z. B. Es = 18√t), bleibt Text. Der Vorschlag ordnet einer Einheit die Zeile zu, deren Bezeichnung den Namen oder die Bodenart der Einheit nennt (sonst die Bodengruppe); passen mehrere gleich gut, gibt es keinen Vorschlag. Übernommen wird erst mit einem Klick, danach je Einheit änderbar. Im IFC trägt die Einheit CPset_Bodenkennwerte_Gutachten mit <Kennwert>_min/_max (Namensregel DAUB Teil 3), Seite und Bezeichnung. Es sind Angaben des Gutachters: GroundTwin setzt keine charakteristischen Werte fest."],homogenbereiche:["Homogenbereiche (VOB/C)","Ein Homogenbereich fasst Boden zusammen, der sich für ein Gewerk gleich verhält; die ATV der VOB/C (z. B. DIN 18300 Erdarbeiten) verlangen je Bereich bestimmte Kennwerte. Dieselbe Einheit kann für verschiedene Gewerke in verschiedenen Bereichen liegen: Gewerk wählen, je Einheit einen Bereich eintragen (gleicher Name = gleicher Bereich, leer = keiner). Die Liste zeigt die Kennwerte, die die ATV verlangt (Matrix nach Abbildung 8, Quelle in docs/28; gegen die geltende ATV prüfen). Im IFC trägt jede Einheit und jede Bodenschicht ein Pset CPset_Homogenbereich_<ATV>; liegt eine Schicht an einer Bohrung in zwei Einheiten, nennt es beide Bereiche. „IFC-Modell: Homogenbereiche“ schreibt das Modell aus den Bereichen (dieselben Körper, je Bereich ein Stratum); Einheiten ohne Bereich bleiben einzeln und markiert. Ohne Zuordnung zeigt der Abschnitt einen Vorschlag für die gewählte ATV: Einheiten, die sich für dieses Gewerk gleich verhalten, in einem Bereich, mit Begründung je Bereich. Wie fein er trennt, folgt aus den Kennwerten der ATV: wenige (z. B. DIN 18300 GK 1, DIN 18320) – nur nichtbindig, bindig, organisch, anthropogen, befestigt (Beton, Asphalt, Pflaster), Fels; sonst dazu die Bodengruppe DIN 18196, wenn mindestens die Hälfte der Schichten sie nennt (sonst die Hauptbodenart); verlangt die ATV Mineralogie oder Abrasivität (z. B. DIN 18312, 18319, 18324) – dazu Steine/Blöcke getrennt. Nicht klassifizierte Einheiten bleiben einzeln. Übernommen wird der Vorschlag erst mit einem Klick und ist danach je Einheit änderbar; zuordnen entscheidet der Planer."],hb_kennwerte:["Kennwerte aus den Beschreibungen","Je Homogenbereich (ohne Zuordnung: je Einheit) steht hier, was die Schichtbeschreibungen der Bohrprofile zu den verlangten Kennwerten sagen: ortsübliche Bezeichnung (Benennung), Konsistenz, Lagerungsdichte, Kalkgehalt, Bodengruppe DIN 18196, Plastizität (aus der Bodengruppe), genannte Steine, Blöcke und organische Anteile – jeweils mit dem Anteil der Schichten, die es nennen (z. B. „steif (5/8)“). Das ist Ansprache, kein Laborwert: Korngrößenverteilung, Massenanteile, Dichte, undrainierte Scherfestigkeit, Wassergehalt, Plastizitäts- und Konsistenzzahl, Durchlässigkeit, Abrasivität stehen nur im Text oder in den Anlagen des Gutachtens und bleiben „offen“. Im IFC stehen die Angaben als Kennwert_… und die offenen als Kennwerte_offen im Pset des Bereichs."],grundwasser:["Grundwasserfläche","Eine Fläche durch die gemessenen Wasserstände der Bohrungen (GOK − Tiefe), mit derselben Interpolation wie das Modell; sie geht nicht ins IFC und ändert das Modell nicht. Trockene Bohrungen („kein Grundwasser“) sind Daten: liegt die Fläche dort über der Endteufe, steht der Widerspruch dabei. Gemeldet werden auch eine Fläche über dem Gelände (gespanntes Wasser oder Stände verschiedener Tage) und mehrere Stände in einer Bohrung (der höchste gilt). Ab vier Ständen zeigt eine Kreuzprobe, wie gut sich der Wasserstand zwischen den Bohrungen vorhersagen lässt. Bohrzeit-Wasserstände sind Momentaufnahmen: kein Bemessungswasserstand."],orientierung:["Orientierung je Einheit","Nur für die implizite Methode (GemPy). Ohne Eingabe folgt die Orientierung einer Unterkante aus ihren Kontakten: Ebene durch die Bohrungen, entlang einer Trasse in Linienrichtung, steiler als 30° oder mit weniger als drei Kontakten horizontal. Ist das Einfallen bekannt (Gutachten, geologische Karte, Aufschluss), hier Fallrichtung (Azimut von Nord im Uhrzeigersinn, 0–360°) und Fallwinkel (0–80°) eingeben; dann gilt die Eingabe, auch in der Kreuzprobe, und Bericht und IFC nennen sie als Quelle „Eingabe“. An den Bohrungen bleibt jede Grenze exakt; passt die Eingabe nicht zu den Kontakten (mehr als 5 cm daneben), gilt für diese Fläche der Spline mit Hinweis. Leere Felder = aus den Kontakten."],gelaende_dgm:["Gelände aus dem DGM","Mit DGM folgt die Oberkante des Modells dem Gelände statt der Interpolation zwischen den GOK. An jeder Bohrung bleibt sie genau auf der GOK; deren Abweichung vom DGM klingt bis zur Reichweite (halber Bohrabstand, höchstens 25 m) ab. Im IFC liegt das Gelände um das Modell als IfcGeographicElement (TERRAIN), im Viewer mit dem Knopf „Gelände“ ein- und ausblendbar. Deckt das DGM das Modellgebiet nicht ganz ab, bleibt die Oberkante aus den GOK (mit Hinweis)."],dgm_epsg:["System der DGM-Datei","XYZ- und ASCII-Dateien enthalten kein Koordinatensystem: das System der Kacheln wählen (meist dasselbe wie das Projekt, z. B. 25832). Ein GeoTIFF bringt es selbst mit."],durchmesser:["Durchmesser","Dicke der Bohrsäulen im Viewer und im IFC (Darstellung, nicht der Bohrdurchmesser im Feld). Automatisch wächst er mit der Modellgröße, damit Säulen auf langen Trassen sichtbar bleiben."],einheiten:["Einheiten","Modelleinheiten verbinden gleiche Bodenarten zwischen den Bohrungen (Sand 1, Kies, Sand 2). Umbenennen oder Bodenarten zusammenlegen (z. B. „Sand, Kies“ als eine Einheit); Reihenfolge von oben nach unten."],analyse:["Ground Analysis","Wie weit trägt das Modell zwischen den Bohrungen? Die Kreuzprobe rechnet das Modell ohne je eine Bohrung und vergleicht seine Vorhersage mit ihr (mittlerer Fehler der Schichtgrenzen, für IDW und Spline). Die Unsicherheit verbindet die Messung der Grenzen (± 0,10 m, Monte Carlo) mit diesem Fehler über den Abstand zur nächsten Bohrung. Liest nur das Modell, ändert nichts. Mindestens 3 Bohrungen."],erkundung:["Erkundungsvorschlag","Punkte, an denen eine weitere Bohrung das Modell am meisten verbessert: wo die Unterkanten am stärksten streuen und wo unklar ist, wie weit eine Einheit reicht (Linse, Rinne). Am Beispiel einer Rinne zwischen den Bohrungen senkten zwei Bohrungen an den vorgeschlagenen Stellen den Fehler stärker als zwei zufällige; eine andere Interpolation half dort nicht (docs/27). Ein Vorschlag, keine Planung."],virtuell:["Virtuelle Bohrung","Was das Modell an einem Punkt erwartet: Einheiten mit Tiefen und der Streuung jeder Unterkante (± σ, 95 % etwa ± 2 σ). Eine Vorhersage aus den Nachbarbohrungen, keine Messung."],methode:["Interpolation","IDW: gewichtetes Mittel der Nachbarbohrungen, ruhig und sicher. Dünnplatten-Spline: glatte Flächen mit Trend, gut bei geneigten Schichten. Implizit (GemPy, wenn installiert): je Fläche ein Skalarfeld in 3D mit einer Orientierung aus den Kontakten (Ebene, sonst horizontal; steht im Bericht); langsamer, exakt an den Bohrungen; eine gefaltete Fläche rechnet der Spline (mit Hinweis). Welche Methode die Bohrungen am besten vorhersagt, zeigt die Ground Analysis."],puffer:["Puffer","Wie weit das Modell über die Bohrungen hinausreicht. Automatisch: halber Bohrabstand (5–100 m)."],raster:["Raster","Maschenweite der Schichtflächen. Automatisch: Gebietsgröße/40, bei großen Modellen gröber (höchstens 30 000 Knoten)."],basis:["Modellbasis","Unterkante des Modells in m NHN. Automatisch: tiefste Endteufe."],gok_relativ:["Fehlende GOK","Hat keine Bohrung eine GOK, rechnet das Modell relativ (Gelände = 0 m) – markiert im IFC."],auto:["Automatisch nachführen","Jede Änderung (Tabelle, Lage, Einheiten) rechnet das Modell sofort neu."],einchecken:["Einchecken","Hält den Prüfstand fest (Zeit, Zähler, Fingerabdruck des Modells, Kommentar). Das exportierte IFC trägt ihn (CPset_Baugrundmodell.Pruefstand)."],tiles3d:["3D Tiles für Cesium","Das Baugrundmodell als 3D Tiles 1.1 (tileset.json und glTF) für CesiumJS, Cesium for Unreal oder QGIS 3D: Baugrundmodell, Gelände und Gebäude je eine Kachel. Jeder Punkt wird exakt aus ETRS89/UTM umgerechnet, die Höhen ellipsoidisch mit dem Quasigeoid GCG2016 des BKG (CC BY 4.0; beim ersten Export einmal 1 MB geladen). ETRS89 ist nicht in WGS84/ITRF überführt (rund 0,9 m). Quellen und Lizenzen stehen in LIESMICH.txt."],groundtunnel:["Weiter in GroundTunnel","GroundModel und GroundTunnel gehören zur Ground Family und teilen das Data Dictionary. Der Knopf packt das Modell als Paket (ground-package/0.1): das IFC, den Prüfbericht und die Bohrungen, Schichten und Sondierungen als Tabellen der Themen Bohrungen, Bohrprofile und Sondierungen. GroundTunnel öffnet sich mit der Adresse des Pakets, prüft es und übernimmt die Tabellen ohne Zuordnung. Jede Schicht trägt ihre Einheit aus dem Modell (Homogenbereich); liegt eine Schicht an einer Bohrung in zwei Einheiten, wird sie an der Fläche geteilt. Mit geht nur, was belegt ist: Koordinaten nur mit EPSG, eine Station nur aus dem Längsschnitt (im Schnitt gesetzt), eine Höhe nur in m NHN. Sonst bleibt das Feld leer, und GroundTunnel nimmt die Lage aus seinem Lageplan oder Längsschnitt. Ungeprüfte Bohrungen gehen mit und bleiben markiert. Das Paket liegt eine Stunde unter einer zufälligen Adresse bereit; als ZIP lässt es sich auch herunterladen und in GroundTunnel hochladen. Die Adresse von GroundTunnel setzt GEO_AGENT_GROUNDTUNNEL (Standard http://localhost:8600)."],bereitschaft:["Bewertbarkeit","Was GroundTwin mit den Daten dieses Projekts bewerten kann. Grundlage ist der Wissenskatalog: jede Regel, Korrelation oder Analyse nennt ihre Eingaben, ihre Quelle und ihre Grenzen. ✓ möglich: alle Eingaben da. ◐ hinweisend: läuft mit angenommenen Eingaben (z. B. Lage in der Reihe) oder nur mit einem Teil der Eingaben (z. B. DAUB-Vorauswahl aus der Ansprache). ✗ blockiert: es fehlt etwas; die Liste darunter sagt, welcher Versuch oder welches Dokument es liefert. Sondierungen zählen nur mit Lage, GOK und Werten. GroundTwin leitet ab; charakteristische Werte legt der Ingenieur fest."],geoldg:["Geologiedatengesetz (GeolDG)","Wer bohrt oder bohren lässt, muss die Untersuchung beim Geologischen Dienst des Landes anzeigen und die Daten übermitteln: Anzeige spätestens zwei Wochen vor Beginn (§ 8), Fachdaten wie das Schichtenverzeichnis spätestens drei Monate nach Abschluss (§ 9), Bewertungsdaten wie Gutachten und räumliche Modelle mit Dokumentation auf Verlangen (§ 10). Die Liste zeigt je Bohrung, was GroundTwin liefert (Lage, GOK, Endteufe, geprüfte Schichten) und was aus dem Bohrprotokoll kommt (Bohrverfahren, Ausbau, Proben, Messungen, Labor). Das Paket enthält BoreholeML, IFC, Prüfbericht, Modelldokumentation und eine Prüfliste zum Ergänzen. Hilfe, keine Rechtsberatung: Form und Weg legt die zuständige Behörde fest."],geoldg_abschluss:["Abschluss der Untersuchung","Die Untersuchung gilt mit Ablauf der Dauer als abgeschlossen, die in der Anzeige angegeben wurde – außer eine Fortdauer wurde rechtzeitig angezeigt (§ 15 Abs. 1). Ab dann laufen drei Monate für die Fachdaten; ist eine Behörde verpflichtet, etwa als Auftraggeber, sechs Monate für die Bewertungsdaten (§ 10 Abs. 2 Satz 2). Die Daten bleiben im Projekt."],export:["Export","IFC 4.3 mit Prüfstand, Bodenansprache je Schicht und Beschreibungen je Einheit; dazu Prüfbericht und die Daten als JSON."],sondierungen:["Sondierungen","Ramm- (DPH, N10 je 10 cm) und Drucksondierungen (CPT, q_c/f_s) aus dem Gutachten. Die Werte bleiben, wie sie im PDF stehen; gescannte Diagramme ohne sichere Achse liefern nur Code und Seite. GOK aus dem PDF oder eingeben, Lage eingeben oder auf dem gesperrten Lageplan setzen."],ueberhoehung:["Überhöhung","Höhen im Viewer mal Faktor, damit dünne Schichten sichtbar werden. Die Koordinaten bleiben echt."]};let K=null,Je=null;function _e(){K?.remove(),K=null,Je=null}function vt(e,n){e.preventDefault(),e.stopPropagation();const t=e.currentTarget;if(Je===t){_e();return}_e();const[i,l]=qe[n];K=document.createElement("div"),K.className="hilfe-blase",K.setAttribute("role","tooltip"),K.innerHTML="<strong></strong><p></p>",K.querySelector("strong").textContent=i,K.querySelector("p").textContent=l,document.body.append(K);const r=t.getBoundingClientRect(),o=K.getBoundingClientRect(),d=Math.min(Math.max(8,r.left+r.width/2-o.width/2),window.innerWidth-o.width-8),h=r.bottom+8+o.height>window.innerHeight?r.top-o.height-8:r.bottom+8;Object.assign(K.style,{left:`${d}px`,top:`${h}px`}),Je=t}document.addEventListener("click",e=>{K&&!K.contains(e.target)&&_e()});document.addEventListener("keydown",e=>{e.key==="Escape"&&_e()});const p=e=>a`<button type="button" class="hilfe" title=${qe[e][0]} aria-label=${`Hilfe: ${qe[e][0]}`}
    @click=${n=>vt(n,e)}>?</button>`,zt="https://sgx.geodatenzentrum.de/wmts_basemapde/tile/1.0.0/de_basemapde_web_raster_farbe/default/GLOBAL_WEBMERCATOR/{z}/{y}/{x}.png",Bt="https://tile.openstreetmap.org/{z}/{x}/{y}.png",pn=[51.16,10.45];let oe=null;const ve=e=>e.replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]),mn=e=>e.toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1});async function St(){const[{default:e}]=await Promise.all([Ze(()=>import("./leaflet-src-7ah4FPQk.js").then(n=>n.l),[],import.meta.url),Ze(()=>Promise.resolve({}),__vite__mapDeps([0]),import.meta.url)]);return new Promise(n=>{const t=document.createElement("dialog");t.className="karte-dialog",t.setAttribute("aria-label","Standort auf der Karte wählen"),t.innerHTML=`
      <header><strong>Standort auf der Karte wählen</strong>
        <button type="button" class="symbol schliessen" aria-label="Karte schließen">✕</button></header>
      <div class="karte-flaeche"></div>
      <footer>
        <div class="karte-info klein" aria-live="polite">In die Karte klicken: der Punkt wird der Standort (zum Orientieren,
          auf wenige Meter genau). Mausrad zoomt, Ziehen verschiebt.</div>
        <div class="zeile"><span class="fueller"></span>
          <button type="button" class="abbrechen">Abbrechen</button>
          <button type="button" class="primaer uebernehmen" disabled>Punkt übernehmen</button></div>
      </footer>`,document.body.append(t),t.showModal();const i=t.querySelector(".karte-info"),l=t.querySelector(".uebernehmen"),r=e.map(t.querySelector(".karte-flaeche"),{zoomControl:!0,attributionControl:!0}).setView(oe?[oe.breite,oe.laenge]:pn,oe?.zoom??6),o=new Date().getFullYear(),d=e.tileLayer(zt,{maxZoom:18,attribution:`© <a href="https://basemap.de" target="_blank" rel="noopener">GeoBasis-DE / BKG (${o})</a> <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>`}).addTo(r),h=e.tileLayer(Bt,{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap-Mitwirkende</a>'});e.control.layers({"basemap.de (BKG)":d,OpenStreetMap:h},{},{position:"topright"}).addTo(r),e.control.scale({imperial:!1}).addTo(r);const c=e.circleMarker(pn,{radius:8,color:"#10210a",weight:2,fillColor:"#a2c513",fillOpacity:.95});let B=null,g=0;r.on("click",async y=>{const $=++g;c.setLatLng(y.latlng).addTo(r),B=null,l.disabled=!0,i.textContent="wird umgerechnet …";try{const f=await k.standortPunkt(Number(y.latlng.lng.toFixed(7)),Number(y.latlng.lat.toFixed(7)));if($!==g)return;B=f,l.disabled=!1,i.innerHTML=`<b>Rechtswert ${mn(f.x)} · Hochwert ${mn(f.y)} · EPSG:${f.epsg}</b>
          <ul class="dienste">${f.dienste.map(x=>`<li class="${x.art}">${/^https?:\/\//.test(x.url??"")?`<a href="${ve(x.url)}" target="_blank" rel="noopener noreferrer">${ve(x.text)}</a>`:ve(x.text)}${x.status==="ungeprueft"?' <span class="ungeprueft">ungeprüft</span>':""}</li>`).join("")}</ul>
          <span class="leise">Das Land aus den Ländergrenzen (VG2500 des BKG, auf rund 150 m); Portale als Link.</span>`}catch(f){if($!==g)return;i.innerHTML=`<span class="warnung">${ve(f.message)}</span>`}});const w=y=>{const $=r.getCenter();oe=y?{laenge:y.laenge,breite:y.breite,zoom:Math.max(r.getZoom(),14)}:{laenge:$.lng,breite:$.lat,zoom:r.getZoom()},r.remove(),t.close(),t.remove(),n(y)};t.querySelector(".schliessen").addEventListener("click",()=>w(null)),t.querySelector(".abbrechen").addEventListener("click",()=>w(null)),l.addEventListener("click",()=>w(B)),t.addEventListener("cancel",y=>{y.preventDefault(),w(null)}),requestAnimationFrame(()=>r.invalidateSize())})}let R=[],Qe=!0,ze=!1;const L={x:"",y:"",epsg:25832,name:""};let se=null;const yt=[[25832,"ETRS89 / UTM 32N"],[25833,"ETRS89 / UTM 33N"],[4647,"ETRS89 / UTM 32N (zE-N)"],[5650,"ETRS89 / UTM 33N (zE-N)"]];async function qn(e){for(;;){const n=await v(()=>k.auftrag(e));if(!n)return;if(s.auftrag=n,m(),n.fertig){s.auftrag=null;for(const t of n.fehler)N(t,"fehler",1e4);n.projekt?(R=[],await le(n.projekt,"bohrungen")):m();return}await new Promise(t=>setTimeout(t,600))}}const Jn=()=>s.z?.standort?s.sig:"";async function Gt(){if(!R.length)return;const e=await v(()=>k.gutachten(R,Qe&&!!s.info?.ocr,Jn()));e&&await qn(e.id)}async function _t(){const e=Number(L.x.replace(",",".")),n=Number(L.y.replace(",","."));if(!Number.isFinite(e)||!Number.isFinite(n)||!L.x||!L.y){N("Rechtswert und Hochwert als Zahlen eingeben.","warn");return}const t=await v(()=>k.standort(e,n,L.epsg,L.name),"Standort wird angelegt …");t&&(await le(t.projekt,t.vorhanden?void 0:"lage"),t.vorhanden&&N(`Den Standort gibt es schon: „${s.z?.name}“ geöffnet.`))}async function xt(){let e=null;try{e=await St()}catch(n){N(`Karte: ${n.message}`,"fehler",8e3)}e&&(L.x=String(e.x),L.y=String(e.y),L.epsg=e.epsg,se=e.dienste,m())}function Dt(){const e=(t,i,l)=>a`
    <label class="feld"><span>${i}</span><input type="text" inputmode=${t==="name"?"text":"decimal"}
      aria-label=${i} placeholder=${l} .value=${L[t]} @input=${r=>{L[t]=r.target.value,t!=="name"&&se&&(se=null),m()}}></label>`,n=!!(L.x.trim()&&L.y.trim());return a`
    <section class="weg" aria-labelledby="weg-standort">
      <div class="weg-symbol" aria-hidden="true">◎</div>
      <h2 id="weg-standort">Standort</h2>
      <p class="weg-text">Noch kein Gutachten? Ein Punkt auf der Karte genügt: Bohrungen der Länder rund um den Punkt –
        eine <b>Vorerkundung</b>, kein Ersatz für das Gutachten. ${p("standort")}</p>
      <button class=${n?"":"primaer gross-knopf"} @click=${xt}>🗺 Auf der Karte wählen</button>
      ${n?a`<div class="punkt-wahl">
        <p class="klein"><b>${L.x} / ${L.y}</b> · EPSG:${L.epsg}</p>
        ${se?Zn(se):u}
        ${e("name","Name (frei)","z. B. Marl Nord")}
        <button class="primaer gross-knopf" @click=${_t}>Projekt am Standort anlegen →</button>
      </div>`:u}
      <details class="still">
        <summary>Koordinaten eingeben</summary>
        <div class="raster-2">
          ${e("x","Rechtswert","z. B. 368130")}
          ${e("y","Hochwert","z. B. 5724400")}
          <label class="feld"><span>System</span>
            <select aria-label="System des Standorts" @change=${t=>{L.epsg=Number(t.target.value),se=null,m()}}>
              ${yt.map(([t,i])=>a`<option value=${t} ?selected=${L.epsg===t}>${t} · ${i}</option>`)}
            </select></label>
        </div>
        <p class="leise klein">ETRS89/UTM, nur Deutschland. ${p("karte")}</p>
      </details>
    </section>`}async function Xe(e){const n=await v(()=>k.beispiel(e),"Beispiel wird geöffnet …");n?.projekt?await le(n.projekt,n.schritt??"bohrungen"):n?.auftrag&&await qn(n.auftrag)}function bn(e){R=[...e??[]].filter(n=>/\.(pdf|json|xml)$/i.test(n.name)),e?.length&&!R.length&&N("Bitte PDF-Dateien wählen (oder eine Extraktion als JSON, Bohrungen als BoreholeML).","warn"),m()}async function Mt(e,n){confirm(`Projekt „${n}“ mit allen Korrekturen löschen? Auch die hier abgelegte Kopie des Gutachtens und die Seitenbilder werden gelöscht, wenn kein anderes Projekt sie nutzt. Ihre eigene Datei bleibt unberührt.`)&&(await v(()=>k.loeschen(e)),await rn())}function Lt(){const e=s.auftrag,n=!!s.info?.ocr;return a`
    <section class="weg" aria-labelledby="weg-gutachten">
      <div class="weg-symbol" aria-hidden="true">⇪</div>
      <h2 id="weg-gutachten">Gutachten</h2>
      <p class="weg-text">Das Bodengutachten als PDF – Vektor oder Scan. Die Bohrungen werden erkannt; Sie prüfen sie,
        sehen sie in 3D und vergleichen sie mit den Bohrungen der Länder.</p>
      ${Jn()?a`<p class="hinweis-standort">Zum Standort <b>${s.z.name}</b>: Bohrungen der Länder (mit Prüfstand),
        DGM und Gebäude kommen in das neue Projekt mit – es ist dann <b>gemischt</b>, beide Quellen bleiben getrennt.</p>`:u}
      ${e?a`
        <div class="fortschritt-karte" aria-live="polite">
          <div class="kreisel klein"></div>
          <div>
            <strong>${e.stand.datei||e.dateien[0]}</strong>
            <span class="leise">Datei ${e.stand.nr}/${e.stand.dateien||e.dateien.length}
              ${e.stand.seiten?a` · Seite ${e.stand.seite}/${e.stand.seiten}${e.stand.klasse?` · ${e.stand.klasse}`:""}`:" · wird geöffnet …"}</span>
            <progress max=${e.stand.seiten||1} value=${e.stand.seite}></progress>
          </div>
        </div>`:a`
        <label class=${`ablage ${ze?"ueber":""} ${R.length?"bereit":""}`}
          @dragover=${t=>{t.preventDefault(),ze=!0,m()}}
          @dragleave=${()=>{ze=!1,m()}}
          @drop=${t=>{t.preventDefault(),ze=!1,bn(t.dataTransfer?.files)}}>
          <input type="file" accept=".pdf,application/pdf,.json,application/json,.xml,application/xml,text/xml" multiple @change=${t=>bn(t.target.files)}>
          <strong>${R.length?R.map(t=>t.name).join(", "):"PDF hierher ziehen oder klicken"}</strong>
          <span class="leise klein">${R.length?`${R.length} Datei(en) bereit`:"mehrere Dateien möglich (z. B. Anlagen 2–4)"}</span>
        </label>
        <button class="primaer gross-knopf" ?disabled=${!R.length} @click=${Gt}>Auswerten →</button>
        <details class="still">
          <summary>Optionen</summary>
          <div class="zeile">
            <label class="schalter" title=${n?"":"nicht installiert: pip install -r requirements-ocr.txt"}>
              <input type="checkbox" .checked=${Qe&&n} ?disabled=${!n} @change=${t=>{Qe=t.target.checked}}>
              OCR für Scans ${n?"":"(nicht installiert)"}
            </label>${p("ocr")}
          </div>
          <p class="leise klein">Auch eine Extraktion als JSON oder Bohrungen als BoreholeML (XML) lassen sich laden.</p>
        </details>`}
    </section>`}const $n=5;function fn(e){return e.map(n=>a`
    <tr>
      <td><button class="link" @click=${()=>le(n.signatur)}>${n.name}</button>${n.standort?a` <span class="abzeichen vorerkundung" title="Standort ohne Gutachten">Standort</span>`:u}
        <div class="leise klein">${n.dokumente.join(", ")}</div></td>
      <td class="zahl" title=${n.fremd?`davon ${n.fremd} aus den Datenbanken der Länder`:""}>${n.bohrungen}</td>
      <td class="zahl">${n.geprueft}${n.eincheckungen?a` · <span title="eingecheckt">✓${n.eincheckungen}</span>`:u}</td>
      <td class="leise klein">${n.geaendert}</td>
      <td><button class="symbol" title="Projekt löschen" aria-label="Projekt löschen" @click=${()=>Mt(n.signatur,n.name)}>🗑</button></td>
    </tr>`)}function Et(){if(!s.projekte.length)return u;const e=a`<thead><tr><th>Projekt</th><th>Bohrungen</th><th>geprüft</th><th>geändert</th><th></th></tr></thead>`,n=s.projekte.slice($n);return a`
    <section class="zuletzt">
      <h3>Zuletzt bearbeitet</h3>
      <table class="tabelle kompakt">${e}<tbody>${fn(s.projekte.slice(0,$n))}</tbody></table>
      ${n.length?a`<details class="still"><summary>Alle ${s.projekte.length} Projekte</summary>
        <table class="tabelle kompakt">${e}<tbody>${fn(n)}</tbody></table></details>`:u}
    </section>`}function Nt(){const e=s.info?.hauptbeispiel;return e?a`
    <section class="hauptbeispiel">
      <div>
        <h3>Beispielvortrieb der Ground Family</h3>
        <p class="leise">16 Bohrungen entlang eines erfundenen Vortriebs: hier das Baugrundmodell, in GroundTunnel die
          Ringe und die Daten der Maschine, in GroundML das daraus Gelernte – dasselbe Beispiel in allen drei Apps; der
          Schalter oben wechselt mit ihm.</p>
      </div>
      <button class="primaer" ?disabled=${!!s.auftrag} @click=${()=>Xe(e.name)}>Beispiel öffnen</button>
    </section>`:u}function At(){const e=s.auftrag,n=s.info?.beispiele??[];return a`
    <details class="still beispiele">
      <summary>Beispiele ausprobieren</summary>
      <div class="zwei-spalten">
        <div>
          <h4 class="klein">Gutachten ${p("beispiele")}</h4>
          <ul class="auswahl-liste">
            ${n.filter(t=>!t.standort).map(t=>a`
              <li><button class="link" ?disabled=${!!e} @click=${()=>Xe(t.name)}>${t.titel}</button></li>`)}
          </ul>
        </div>
        <div>
          <h4 class="klein">Standort <span class="leise">(Bohrungen der Länder: Abfrage im Schritt Lage, mit Netz)</span></h4>
          <ul class="auswahl-liste">
            ${n.filter(t=>t.standort).map(t=>a`
              <li><button class="link" ?disabled=${!!e} @click=${()=>Xe(t.name)}>${t.titel}</button></li>`)}
          </ul>
        </div>
      </div>
    </details>`}function Pt(){return a`
    <div class="seite-mitte start">
      <header class="start-titel">
        <h1>Baugrund verstehen.</h1>
        <p>Bohrungen aus dem Gutachten oder vom Standort – geprüft, in 3D, im Vergleich mit den Bohrungen der Länder.</p>
      </header>
      <div class="wege">
        ${Lt()}
        ${Dt()}
      </div>
      ${Nt()}
      ${Et()}
      ${At()}
      ${s.info?a`<p class="leise klein impressum">GroundModel ${s.info.version} · Ground Family ·
        <a href="dienste.html" target="_blank" rel="noopener">Dienste der Länder</a> ·
        <a href="viewer.html" target="_blank" rel="noopener">Viewer allein</a> · freie Software unter
        <a href=${`${s.info.quellcode}/blob/main/LICENSE`} target="_blank" rel="noopener">${s.info.lizenz}</a> ·
        <a href=${s.info.quellcode} target="_blank" rel="noopener">Quellcode</a><br>Die App extrahiert und schlägt vor;
        die Interpretation und Freigabe bleibt beim Geotechniker.</p>`:u}
    </div>`}const Be="Deutschland · ETRS89 / UTM (amtlich)",ne="Deutschland · Gauß-Krüger (alt)",xe=[{code:25832,name:"ETRS89 / UTM Zone 32N",gruppe:Be,e:[22e4,101e4],n:[503e4,614e4],hinweis:"Rechtswert 6-stellig, die meisten Länder"},{code:25833,name:"ETRS89 / UTM Zone 33N",gruppe:Be,e:[15e4,7e5],n:[509e4,613e4],hinweis:"Rechtswert 6-stellig, Osten (Berlin, Brandenburg, Sachsen, MV)"},{code:4647,name:"ETRS89 / UTM 32N mit Zone (32…)",gruppe:Be,e:[3223e4,33e6],n:[52e5,614e4],hinweis:"Rechtswert 8-stellig, beginnt mit 32"},{code:5650,name:"ETRS89 / UTM 33N mit Zone (33…)",gruppe:Be,e:[3315e4,3354e4],n:[52e5,613e4],hinweis:"Rechtswert 8-stellig, beginnt mit 33"},{code:31466,name:"DHDN / Gauß-Krüger Zone 2",gruppe:ne,e:[23e5,27e5],n:[52e5,613e4],hinweis:"Rechtswert 7-stellig, beginnt mit 2"},{code:31467,name:"DHDN / Gauß-Krüger Zone 3",gruppe:ne,e:[33e5,37e5],n:[52e5,613e4],hinweis:"Rechtswert 7-stellig, beginnt mit 3"},{code:31468,name:"DHDN / Gauß-Krüger Zone 4",gruppe:ne,e:[43e5,47e5],n:[52e5,613e4],hinweis:"Rechtswert 7-stellig, beginnt mit 4"},{code:31469,name:"DHDN / Gauß-Krüger Zone 5",gruppe:ne,e:[531e4,57e5],n:[52e5,613e4],hinweis:"Rechtswert 7-stellig, beginnt mit 5"},{code:2398,name:"Krassowski (42/83) / Gauß-Krüger Zone 4",gruppe:ne,e:[43e5,47e5],n:[52e5,613e4],hinweis:"neue Länder vor ETRS89, Rechtswert beginnt mit 4"},{code:2399,name:"Krassowski (42/83) / Gauß-Krüger Zone 5",gruppe:ne,e:[53e5,57e5],n:[52e5,613e4],hinweis:"neue Länder vor ETRS89, Rechtswert beginnt mit 5"},{code:3068,name:"DHDN / Soldner Berlin",gruppe:"Deutschland · andere",e:[-4e4,9e4],n:[-4e4,8e4],hinweis:"Berlin, alte Katasterkoordinaten (5-stellig)"},{code:2056,name:"CH1903+ / LV95",gruppe:"Schweiz",e:[245e4,287e4],n:[103e4,134e4],hinweis:"E 2 xxx xxx, N 1 xxx xxx"},{code:21781,name:"CH1903 / LV03",gruppe:"Schweiz",e:[45e4,87e4],n:[3e4,34e4],hinweis:"Y 6-stellig, X 5–6-stellig (alt)"},{code:31254,name:"MGI / Austria GK West",gruppe:"Österreich",e:[-11e4,17e4],n:[11e4,34e4],hinweis:"Rechtswert um 0 (±), Hochwert ohne 5 000 000"},{code:31255,name:"MGI / Austria GK Central",gruppe:"Österreich",e:[-16e4,17e4],n:[9e4,46e4],hinweis:"Rechtswert um 0 (±), Hochwert ohne 5 000 000"},{code:31256,name:"MGI / Austria GK East",gruppe:"Österreich",e:[-16e4,1e5],n:[1e5,48e4],hinweis:"Rechtswert um 0 (±), Hochwert ohne 5 000 000"},{code:31257,name:"MGI / Austria GK M28 (BMN)",gruppe:"Österreich",e:[4e4,32e4],n:[11e4,34e4],hinweis:"Bundesmeldenetz West"},{code:31258,name:"MGI / Austria GK M31 (BMN)",gruppe:"Österreich",e:[29e4,62e4],n:[9e4,46e4],hinweis:"Bundesmeldenetz Mitte"},{code:31259,name:"MGI / Austria GK M34 (BMN)",gruppe:"Österreich",e:[59e4,85e4],n:[1e5,48e4],hinweis:"Bundesmeldenetz Ost"},{code:32632,name:"WGS 84 / UTM Zone 32N",gruppe:"GPS (WGS 84)",e:[22e4,101e4],n:[503e4,614e4],hinweis:"wie ETRS89 / UTM 32N (Abweichung < 1 m)"},{code:32633,name:"WGS 84 / UTM Zone 33N",gruppe:"GPS (WGS 84)",e:[15e4,7e5],n:[509e4,613e4],hinweis:"wie ETRS89 / UTM 33N (Abweichung < 1 m)"}],Kt=new Map(xe.map(e=>[e.code,e]));function ln(e){return e?Kt.get(e)??null:null}function on(e){if(!e)return"ohne System (lokal)";const n=ln(e);return n?`EPSG ${e} · ${n.name}`:`EPSG ${e} (nicht in der Liste)`}const Qn=(e,n,t)=>n>=e.e[0]&&n<=e.e[1]&&t>=e.n[0]&&t<=e.n[1];function Tt(e,n){return e===null||n===null||!Number.isFinite(e)||!Number.isFinite(n)?[]:xe.filter(t=>t.gruppe!=="GPS (WGS 84)"&&Qn(t,e,n))}function Xn(e,n,t){if(n===null||t===null||!Number.isFinite(n)||!Number.isFinite(t))return null;const i=Tt(n,t),l=i.slice(0,3).map(o=>`${o.code} (${o.name})`).join(", ");if(!e)return i.length?{ok:!1,text:`Kein System gewählt – die Werte passen zu ${l}.`}:null;const r=ln(e);return r?Qn(r,n,t)?{ok:!0,text:`passt zu EPSG ${e} (${r.hinweis})`}:{ok:!1,text:i.length?`Rechts-/Hochwert passen nicht zu EPSG ${e} (${r.hinweis}), aber zu ${l}.`:"Rechts-/Hochwert passen zu keinem System der Liste – Ziffern prüfen (z. B. fehlende Zonenkennung)."}:{ok:!1,text:`EPSG ${e} ist nicht in der Liste – bitte prüfen.`}}function un(e,n,t="Koordinatensystem"){const i=[...new Set(xe.map(r=>r.gruppe))],l=e!==null&&!ln(e);return a`
    <select class="epsg" aria-label=${t} title=${on(e)}
      @change=${r=>{const o=r.target.value;n(o===""?null:Number(o))}}>
      <option value="" .selected=${e===null}>– ohne (lokal) –</option>
      ${l?a`<option value=${String(e)} .selected=${!0}>EPSG ${e} – nicht in der Liste ⚠</option>`:u}
      ${i.map(r=>a`
        <optgroup label=${r}>
          ${xe.filter(o=>o.gruppe===r).map(o=>a`
            <option value=${String(o.code)} .selected=${o.code===e}>${o.code} · ${o.name}</option>`)}
        </optgroup>`)}
    </select>`}const me=(e,n=2)=>e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n});function Yn(e){for(const n of[.5,1,2,5,10,20,50,100])if(e/n<=12)return n;return 200}function jt(e,n){const t=Math.max(1,...e.map(c=>c.bis)),i=12,l=(n.hoehe-i-14)/t,r=34,o=46,d=Yn(t),h=[];for(let c=0;c<=t+1e-9;c+=d)h.push(c);return a`<svg class="saeule" viewBox="0 0 150 ${n.hoehe}" width="150" height=${n.hoehe} role="img" aria-label="Bohrsäule">
    <defs>
      <pattern id="schraffur-warn" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill="#e6e6e6"></rect><line x1="0" y1="0" x2="0" y2="6" stroke="#f0a33a" stroke-width="3"></line>
      </pattern>
    </defs>
    ${h.map(c=>T`
      <line x1=${r-5} x2=${r} y1=${i+c*l} y2=${i+c*l} class="achse"></line>
      <text x=${r-7} y=${i+c*l+3} class="achse-text" text-anchor="end">${me(c,d<1?1:0)}</text>`)}
    <line x1=${r} x2=${r} y1=${i} y2=${i+t*l} class="achse"></line>
    ${e.map(c=>T`
      <g class=${`schicht ${c.k===n.gewaehlt?"gewaehlt":""} ${c.warn?"warn":""}`} @click=${()=>n.waehlen?.(c.k)}>
        <title>${c.titel}</title>
        <rect x=${r+4} y=${i+c.von*l} width=${o} height=${Math.max(1,(c.bis-c.von)*l)}
          fill=${c.warn?"url(#schraffur-warn)":c.farbe}></rect>
        ${c.geprueft?T`<text x=${r+o+9} y=${i+(c.von+c.bis)/2*l+4} class="haken">✓</text>`:u}
        ${(c.bis-c.von)*l>11?T`<text x=${r+o+22} y=${i+c.bis*l-2} class="tiefe">${me(c.bis)}</text>`:u}
      </g>`)}
  </svg>`}function Ot(e,n){const t=[...e.bohrungen].sort(($,f)=>$.x-f.x||$.y-f.y);if(!t.length)return u;const i=new Map(e.einheiten.map($=>[$.name,$.farbe])),l=Math.max(...t.map($=>$.gok)),r=Math.min(...t.map($=>$.endteufe_nhn)),o=22,d=44,h=Math.max(38,Math.min(70,900/t.length)),c=d+t.length*h+10,B=(n.hoehe-o-10)/Math.max(1,l-r),g=$=>o+(l-$)*B,w=Yn(l-r),y=[];for(let $=Math.ceil(r/w)*w;$<=l+1e-9;$+=w)y.push($);return a`<svg class="einheitenprofil" viewBox="0 0 ${c} ${n.hoehe}" width=${c} height=${n.hoehe} role="img"
      aria-label="Einheiten je Bohrung">
    ${y.map($=>T`
      <line x1=${d-4} x2=${c} y1=${g($)} y2=${g($)} class="raster"></line>
      <text x=${d-6} y=${g($)+3} class="achse-text" text-anchor="end">${me($,w<1?1:0)}</text>`)}
    ${t.map(($,f)=>{const x=d+f*h+h*.2,H=h*.6;return T`
        <text x=${x+H/2} y=${o-8} class="code" text-anchor="middle">${$.code}</text>
        ${$.einheiten.filter(D=>D.status==="vorhanden"&&D.ok_modell-D.uk_modell>.001).map(D=>T`
          <rect x=${x} y=${g(D.ok_modell)} width=${H} height=${Math.max(.8,(D.ok_modell-D.uk_modell)*B)}
            fill=${i.get(D.einheit)??"#ccc"} class=${`einheit ${n.gewaehlt===D.einheit?"gewaehlt":""}`}
            @click=${()=>n.waehlen?.(D.einheit)}>
            <title>${$.code}: ${D.einheit} ${me(D.ok_modell)} bis ${me(D.uk_modell)} m NHN</title>
          </rect>`)}
        <line x1=${x-3} x2=${x+H+3} y1=${g($.endteufe_nhn)} y2=${g($.endteufe_nhn)} class="endteufe"></line>`})}
  </svg>`}let De="";const Me=new Map;let Le=null,Re="",I=.5;const Ee=(e,n=2)=>e==null?"":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n}),Ft=()=>(s.z?.sondierungen??[]).find(e=>e.id===De)??null;async function Rt(e){De=e,s.bid="",m(),await cn(e,!0)}async function cn(e,n=!1){if(!s.sig||!n&&Me.has(e))return;const t=await v(()=>k.sondierung(s.sig,e));t&&(Me.set(e,t),m())}function ue(e,n,t){return Me.delete(e.id),b([{op:"sondierung",sondierung:e.id,feld:n,wert:t}]).then(()=>cn(e.id,!0))}function Ht(e){return e.entfernt?a`<span class="zeichen raus" title="nicht im Projekt">–</span>`:e.werte_n?e.geprueft?a`<span class="zeichen ok" title="geprüft">✓</span>`:a`<span class="zeichen" title="noch zu prüfen">○</span>`:a`<span class="zeichen warn" title="ohne Werte (nur Code und Seite gelesen)">⚠</span>`}function It(){const e=s.z?.sondierungen??[];if(!e.length)return u;const[n,t]=s.z.pruefstand.sondierungen??[0,0];return a`
    <h4 class="sondierungen-kopf">Sondierungen <span class="leise klein">${n}/${t} geprüft</span> ${p("sondierungen")}</h4>
    <ul class="bliste" role="listbox" aria-label="Sondierungen">
      ${e.map(i=>a`
        <li role="option" aria-selected=${String(i.id===De)} class=${`${i.id===De?"aktiv":""} ${i.entfernt?"raus":""}`}
          @click=${()=>Rt(i.id)}>
          ${Ht(i)}
          <span class="name">${i.code}</span>
          <span class="wert klein">${i.art}${i.werte_n?` · ${i.werte_n}`:""}</span>
        </li>`)}
    </ul>`}function Vt(e){const n=e[2];return n&&typeof n=="object"?[Number(e[0]),Number(e[1]),n.wert,n.zensiert]:[Number(e[0]),Number(e[1]),n==null?null:Number(n),!1]}function Wt(e,n){const o=e.art.toUpperCase().startsWith("DP")||e.art.toUpperCase()==="SRS",d=Math.max(e.endtiefe??0,...n.werte.map(f=>Number(o?f[1]:f[0])||0),1),h=f=>22+f/d*392;if(o){const f=n.werte.map(Vt),[x,H]=Object.entries(n.einheiten)[0]??["N10","Schläge/10 cm"],D=Math.ceil(Math.max(10,...f.map(M=>M[2]??0))/10)*10,Q=M=>34+M/D*258,gt=f.map(([M,F,X])=>X===null?"":`M${Q(X)},${h(M)} V${h(F)}`).join(" "),pt=f.slice(1).map(([M,,F],X)=>F===null||f[X][2]===null?"":`M${Q(f[X][2])},${h(M)} H${Q(F)}`).join(" ");return T`<svg class="sondierung-kurve" viewBox=${"0 0 300 420"} role="img" aria-label=${`${e.code}: ${x} über der Tiefe`}>
      ${Array.from({length:D/(D>60?20:10)+1},(M,F)=>F*(D>60?20:10)).map(M=>T`
        <line x1=${Q(M)} x2=${Q(M)} y1=${22} y2=${414} class="gitter"/>
        <text x=${Q(M)} y=${16} text-anchor="middle">${M}</text>`)}
      ${Array.from({length:Math.floor(d)+1},(M,F)=>T`<text x=${30} y=${h(F)+3} text-anchor="end">${F}</text>`)}
      <path d=${`${gt} ${pt}`} class="treppe"/>
      ${f.filter(M=>M[3]).map(([M,F,X])=>T`<text x=${Q(X??0)+3} y=${(h(M)+h(F))/2+3} class="zensiert">&gt;</text>`)}
      <text x=${34} y=${418} class="achse">${x} [${H}] · Tiefe [m]</text>
    </svg>`}const c=n.werte.map(f=>[Number(f[0]),f[1]===null?null:Number(f[1]),f[2]===null||f[2]===void 0?null:Number(f[2])]),B=Math.max(1,...c.map(f=>f[1]??0)),g=Math.max(1,...c.map(f=>f[2]??0)),w=f=>34+f/B*258,y=f=>34+f/g*258,$=(f,x)=>c.filter(H=>H[x]!==null).map((H,D)=>`${D?"L":"M"}${f(H[x])},${h(H[0])}`).join(" ");return T`<svg class="sondierung-kurve" viewBox=${"0 0 300 420"} role="img" aria-label=${`${e.code}: q_c über der Tiefe`}>
    ${Array.from({length:Math.floor(d)+1},(f,x)=>T`<text x=${30} y=${h(x)+3} text-anchor="end">${x}</text>`)}
    <path d=${$(w,1)} class="qc"/><path d=${$(y,2)} class="fs"/>
    <text x=${34} y=${16} class="achse">q_c bis ${Ee(B,1)}</text>
    <text x=${292} y=${16} text-anchor="end" class="achse fs">f_s bis ${Ee(g,1)}</text>
  </svg>`}function te(e,n,t=u){return a`<label class="feld"><span>${e}</span>${n}${t}</label>`}async function Ut(e){if(e.seite===null||!s.z?.dokumente[e.dokument_index]?.pdf)return;const n=`${s.sig}/${e.dokument_index}/${e.seite}`;if(Le?.schluessel===n||Re===n)return;Re=n;const t=await v(()=>k.seite(s.sig,e.dokument_index,e.seite-1));Re="",t&&(Le={schluessel:n,daten:t},m())}function Ct(e,n){Ut(e);const t=Le?.schluessel===`${s.sig}/${e.dokument_index}/${e.seite}`?Le.daten:null,i=n?.beleg?.bbox;return a`
    <aside class="quelle-spalte">
      <div class="saeule-rahmen">${n?Wt(e,n):a`<p class="leise klein">Werte werden geladen …</p>`}</div>
      ${!s.z?.dokumente[e.dokument_index]?.pdf||e.seite===null?u:a`<div class="pdf-rahmen">
        <div class="pdf-kopf"><b>Quelle im PDF</b> <span class="leise klein">S. ${e.seite}</span>
          <span class="fueller"></span>
          <button class="symbol" title="kleiner" @click=${()=>{I=Math.max(.25,I/1.4),m()}}>−</button>
          <button class="symbol" title="größer" @click=${()=>{I=Math.min(1.5,I*1.4),m()}}>+</button>
        </div>
        ${t?a`
          <div class="pdf-seite">
            <div class="pdf-flaeche" style=${`width:${t.breite_pt*t.px_je_pt*I}px;height:${t.hoehe_pt*t.px_je_pt*I}px`}>
              <img src=${t.url} alt=${`Seite ${e.seite}`} draggable="false">
              ${i&&i.length===4?a`<div class="bbox saeule-bbox" style=${`left:${i[0]*t.px_je_pt*I}px;top:${i[1]*t.px_je_pt*I}px;width:${(i[2]-i[0])*t.px_je_pt*I}px;height:${(i[3]-i[1])*t.px_je_pt*I}px`}></div>`:u}
            </div>
          </div>`:a`<p class="leise klein">Seite wird geladen …</p>`}
      </div>`}
    </aside>`}function Zt(){const e=Ft();if(!e)return null;const n=Me.get(e.id);n||cn(e.id);const t=(i,l,r)=>a`<input type="number" step=${r}
    .value=${z(l===null?"":String(l))} @change=${o=>ue(e,i,o.target.value.trim()||null)}>`;return a`
    <section class="bohrung-detail sondierung-detail">
      <div class="kopfzeile">
        <h3>${e.code} <span class="leise klein">${e.art} · ${e.form}${e.seite?` · S. ${e.seite}`:""} · ${e.dokument}</span></h3>
      </div>
      <div class="felder">
        ${te("GOK [m NHN]",t("gok",e.gok,"0.01"),a`<span class="leise klein">${e.gok_quelle}</span>`)}
        ${te("Endtiefe [m]",a`<output>${Ee(e.endtiefe)}</output>`,a`<span class="leise klein">${e.endtiefe_aus}</span>`)}
        ${te("Rechtswert",t("x",e.x,"0.01"))}
        ${te("Hochwert",t("y",e.y,"0.01"),e.lage_aus?a`<span class="leise klein">${e.lage_aus}</span>`:u)}
        ${te("Werte",a`<output>${e.werte_n}${e.n10_max!==null?` · N10 max ${e.n10_max}`:""}${e.zensiert?` · ${e.zensiert} über der Achse`:""}</output>`)}
        ${te("Quelle",a`<output>${e.quelle}${e.konfidenz!==null?` · Konfidenz ${Ee(e.konfidenz)}`:""}</output>`)}
      </div>
      ${e.hinweise.length?a`<p class="hinweise">ℹ ${e.hinweise.join(" · ")}</p>`:u}
      <p class="klein leise">Lage: Rechts-/Hochwert eingeben oder im Schritt Lage einen Punkt auf dem gesperrten Plan setzen.
        Die Werte bleiben, wie sie im PDF stehen.</p>
      <div class="detail-fuss">
        <button class="primaer" ?disabled=${e.geprueft||e.entfernt} @click=${()=>ue(e,"geprueft",!0)}>✓ Geprüft</button>
        <button class="leise-knopf" ?disabled=${!e.geprueft} @click=${()=>ue(e,"geprueft",!1)}>Prüfung zurücknehmen</button>
        <span class="fueller"></span>
        ${e.entfernt?a`<button @click=${()=>ue(e,"modell",!0)}>wiederherstellen</button>`:a`<button class="gefahr" @click=${()=>ue(e,"modell",!1)}>🗑 Aus dem Projekt entfernen</button>`}
      </div>
    </section>
    ${Ct(e,n)}`}const Ne=(e,n=2)=>e==null?"":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n}),Ye=e=>{const n=e.target.value.trim().replace(",",".");return n===""?null:Number(n)},qt=[["boden","Böden"],["organisch","Organisch"],["geologisch","Geologische Benennung"],["fels","Fels"],["anthropogen","Anthropogen"],["unbekannt","Nicht klassifiziert"]];let Ae=null,He="",V=.5,kn=!1;function et(){return s.z?.plausibilitaet??[]}function nt(e){return et().find(n=>n.id===e)?.befunde??[]}function Pe(e){const n=we(),t=n.findIndex(l=>l.id===s.bid),i=n[Math.min(n.length-1,Math.max(0,t+e))];i&&Oe(i.id)}function tt(){const e=we(),n=sn(e.findIndex(t=>t.id===s.bid));n&&Oe(n)}async function it(){const e=s.bid;if(!await b([{op:"bohrung_pruefen",id:e,wert:!0}],{leise:!0}))return;const n=sn(we().findIndex(t=>t.id===e));n&&n!==e&&await Oe(n)}async function wn(e){const n=s.z.pruefstand,t=e?`Alle Schichten aller ${n.bohrungen[1]} Bohrungen gesammelt bestätigen? Der Prüfbericht weist sie als „gesammelt bestätigt“ aus. Schichten ohne Bodenart bleiben offen.`:"Die Prüfung aller Bohrungen zurücknehmen?";confirm(t)&&await b([{op:"alle_pruefen",wert:e}])}window.addEventListener("keydown",e=>{if(s.schritt!=="bohrungen"||e.ctrlKey||e.metaKey||e.altKey||e.target?.closest?.("input, select, textarea, [contenteditable]"))return;const t=e.key.toLowerCase();if(e.key==="ArrowDown"||t==="j")Pe(1);else if(e.key==="ArrowUp"||t==="k")Pe(-1);else if(t==="n")tt();else if(t==="g")it();else return;e.preventDefault()});async function Jt(e,n){const t=Number(e.id.split(":")[0]),i=(n[0]?.quelle.seite??e.seite)-1,l=`${s.sig}/${t}/${i}`;if(Ae?.schluessel===l||He===l||!s.z?.dokumente[t]?.pdf)return;He=l;const r=await v(()=>k.seite(s.sig,t,i));He="",r&&(Ae={schluessel:l,daten:r},m())}function Qt(e){return e.entfernt?a`<span class="zeichen raus" title="nicht im Modell">–</span>`:e.offen>0?a`<span class="zeichen warn" title=${`${e.offen} Schicht(en) nicht klassifiziert`}>⚠</span>`:e.schichten_n&&e.schichten_geprueft===e.schichten_n?a`<span class="zeichen ok" title="alle Schichten geprüft">✓</span>`:a`<span class="zeichen" title="noch zu prüfen">○</span>`}function Xt(e){const n=nt(e.id);if(!n.length)return u;const t=n.some(l=>l.stufe==="warnung"),i=n.map(l=>`${l.stufe==="warnung"?"Warnung":"Hinweis"}: ${l.text}`).join(`
`);return a`<span class=${`klein ${t?"warn":"leise"}`} title=${i}>${t?"⚠":"ℹ"}\u00a0${n.length}</span>`}function Yt(e){const n=nt(e.id);if(!n.length)return u;const t=n.filter(r=>r.stufe==="warnung").length,i=n.filter(r=>r.stufe==="hinweis").length,l=[t?`${t} Warnung(en)`:"",i?`${i} Hinweis(e)`:""].filter(Boolean).join(", ");return a`
    <details class="still" ?open=${t>0}>
      <summary class=${t?"warn":""}>${t?"⚠":"ℹ"} Plausibilität (${n.length}): ${l}</summary>
      <ul class="dienste klein">
        ${n.map(r=>a`
          <li class=${r.stufe==="warnung"?"warn":"leise"}>
            ${r.stufe==="warnung"?"⚠ Warnung":"ℹ Hinweis"}: ${r.text}
          </li>`)}
      </ul>
    </details>`}function vn(){const e=s.z.bohrungen,n=we(),t=e.filter(i=>i.entfernt);return a`
    <aside class="bohrliste-app">
      <input class="suche" type="search" placeholder="Bohrung suchen …" .value=${s.filter}
        @input=${i=>{s.filter=i.target.value,m()}}>
      <ul class="bliste" role="listbox" aria-label="Bohrungen">
        ${n.map(i=>a`
          <li role="option" aria-selected=${String(i.id===s.bid)} class=${i.id===s.bid?"aktiv":""}
            @click=${()=>Oe(i.id)}>
            ${Qt(i)}
            <span class="name">${i.code} ${Xt(i)}</span>
            <span class="wert">${i.schichten_geprueft}/${i.schichten_n}</span>
            <button class="symbol leise-knopf" title="Aus dem Modell entfernen" aria-label=${`${i.code} entfernen`}
              @click=${l=>{l.stopPropagation(),b([{op:"entfernen",id:i.id}])}}>🗑</button>
          </li>`)}
      </ul>
      ${t.length?a`
        <details class="entfernt" ?open=${kn} @toggle=${i=>{kn=i.target.open}}>
          <summary>Entfernt / nicht im Modell (${t.length}) ${p("entfernen")}</summary>
          <ul class="bliste">
            ${t.map(i=>a`
              <li class="raus">
                <span class="name">${i.code}</span>
                <span class="wert klein">${i.doppelt_in?"doppelt":i.schichten_n?"":"ohne Schichten"}</span>
                <button class="link klein" ?disabled=${!i.schichten_n} @click=${()=>b([{op:"wiederherstellen",id:i.id}])}>wiederherstellen</button>
              </li>`)}
          </ul>
        </details>`:u}
      ${It()}
      <p class="leise klein tasten">↑/↓ blättern · N nächste offene · G alle Schichten geprüft und weiter</p>
    </aside>`}function zn(){const e=s.z.pruefstand,[n,t]=e.bohrungen,[i,l]=e.schichten,r=et().flatMap(h=>h.befunde),o=r.filter(h=>h.stufe==="warnung").length,d=r.filter(h=>h.stufe==="hinweis").length;return a`
    <div class="pruefleiste">
      ${s.z.lesefehler.map(h=>a`<p class="warn klein lesefehler">⚠ ${h}</p>`)}
      <div class="balken"><span>Bohrungen geprüft <b>${n}/${t}</b></span><progress max=${t||1} value=${n}></progress></div>
      <div class="balken"><span>Schichten geprüft <b>${i}/${l}</b></span><progress max=${l||1} value=${i}></progress></div>
      <span class=${`plakette ${e.unklassifiziert_offen?"warn":"ok"}`}>
        ${e.unklassifiziert_offen?`⚠ ${e.unklassifiziert_offen} Schicht(en) nicht klassifiziert`:"✓ keine offenen Warnungen"}</span>
      ${p("warnung")}
      <span class=${`klein ${o?"warn":"leise"}`}>Plausibilität: ${o} Warnungen, ${d} Hinweise</span>
      <span class="fueller"></span>
      ${p("pruefstand")}
      <button @click=${()=>wn(!0)} ?disabled=${n===t&&i===l}>✓ Alle Bohrungen bestätigen</button>
      <button class="leise-knopf" @click=${()=>wn(!1)} ?disabled=${!i}>Zurücknehmen</button>
      ${p("alle_pruefen")}
    </div>`}function Y(e,n,t){return a`<label class="feld"><span>${e}${t?p(t):u}</span>${n}</label>`}function ei(e){const n=Xn(e.epsg,e.x,e.y);return n&&!n.ok?a`<p class="hinweise warn">⚠ ${n.text}</p>`:u}function ni(e){const n=we(),t=n.findIndex(l=>l.id===e.id),i=l=>r=>b([{op:"bohrung",id:e.id,feld:l,wert:Ye(r)}]);return a`
    <div class="detail-kopf">
      <div class="titelzeile">
        <h2>${e.code}</h2>
        <span class="leise">${e.dokument} · Seite ${e.seite}${e.doppelt_in?` · doppelt (auch in ${e.doppelt_in})`:""}</span>
        <span class="fueller"></span>
        <button title="Vorherige Bohrung (↑)" ?disabled=${t<=0} @click=${()=>Pe(-1)}>↑ Vorherige</button>
        <button title="Nächste Bohrung (↓)" ?disabled=${t>=n.length-1} @click=${()=>Pe(1)}>↓ Nächste</button>
        <button title="Nächste Bohrung mit offenen Schichten (N)" ?disabled=${!sn(t)} @click=${tt}>⚠ Nächste offene</button>
      </div>
      <div class="felder">
        ${Y("GOK [m NHN]",a`<input type="number" step="0.01" .value=${z(e.gok===null?"":String(e.gok))}
            placeholder="unbekannt" @change=${i("gok")}>
            <small class=${e.gok_quelle==="manuell"||e.gok_quelle==="DGM"?"manuell":"leise"}>${e.gok_quelle||"fehlt"}</small>`,"gok")}
        ${Y("Endteufe [m]",a`<output>${Ne(e.endteufe)}</output>`)}
        ${Y("Rechtswert",a`<input type="number" step="0.01" .value=${z(e.x===null?"":String(e.x))} @change=${i("x")}>`,"koordinaten")}
        ${Y("Hochwert",a`<input type="number" step="0.01" .value=${z(e.y===null?"":String(e.y))} @change=${i("y")}>`)}
        ${Y("Koordinatensystem (EPSG)",un(e.epsg,l=>b([{op:"bohrung",id:e.id,feld:"epsg",wert:l}])),"epsg")}
        ${Y("Ø Säule [m]",a`<input type="number" step="0.1" min="0" class="kurz" placeholder=${`auto ${Ne(s.z.durchmesser??s.z.durchmesser_auto,1)}`}
            .value=${z(e.durchmesser===null?"":String(e.durchmesser))} @change=${i("durchmesser")}>`,"durchmesser")}
        ${Y("Grundwasser",a`<output>${e.grundwasser||"–"}</output>`)}
      </div>
      ${ei(e)}
      ${Yt(e)}
      ${e.hinweise.length?a`<p class="hinweise">ℹ ${e.hinweise.join(" · ")}</p>`:u}
    </div>`}function ti(e,n){const t=s.z.klassen,i=t.some(l=>l.klasse===n.bodenart);return a`
    <span class="farbfeld" style=${`background:${n.farbe}`}></span>
    <select aria-label="Bodenart" @change=${l=>b([{op:"schicht",id:e.id,k:n.k,feld:"bodenart",wert:l.target.value}])}>
      ${i?u:a`<option .selected=${!0} value=${n.bodenart}>${n.bodenart}</option>`}
      ${qt.map(([l,r])=>a`
        <optgroup label=${r}>
          ${t.filter(o=>o.art===l).map(o=>a`
            <option value=${o.klasse} .selected=${o.klasse===n.bodenart}>${o.name}${o.din4023?` (${o.din4023})`:""}</option>`)}
        </optgroup>`)}
    </select>`}function ii(e,n){return a`
    <table class="tabelle schichten">
      <thead><tr>
        <th title="geprüft">✓ ${p("geprueft")}</th><th>von [m] ${p("tiefe")}</th><th>bis [m]</th>
        <th>Bodenart ${p("bodenart")}</th><th>Beschreibung (PDF)</th><th>nach Norm ${p("norm")}</th>
      </tr></thead>
      <tbody>
        ${n.map(t=>a`
          <tr class=${[t.offen?"warn":"",t.korrigiert?"korrigiert":"",t.k===s.k?"gewaehlt":""].join(" ")}
            @click=${()=>{s.k=t.k,m()}}>
            <td><input type="checkbox" .checked=${z(t.geprueft)} aria-label="geprüft"
              @change=${i=>b([{op:"schicht",id:e.id,k:t.k,feld:"geprueft",wert:i.target.checked}],{leise:!0})}></td>
            <td><input type="number" step="0.01" min="0" class="tief" .value=${z(String(t.von))}
              @change=${i=>b([{op:"schicht",id:e.id,k:t.k,feld:"oben",wert:Ye(i)}])}></td>
            <td><input type="number" step="0.01" min="0" class="tief" .value=${z(String(t.bis))}
              @change=${i=>b([{op:"schicht",id:e.id,k:t.k,feld:"unten",wert:Ye(i)}])}></td>
            <td class="bodenart">${ti(e,t)}
              ${t.offen?a`<div class="warnung">⚠ nicht klassifiziert</div>`:u}
              ${t.korrigiert?a`<div class="leise klein">korrigiert</div>`:u}</td>
            <td class="beschreibung">${t.beschreibung||a`<span class="leise">– keine Beschreibung –</span>`}
              ${t.hinweise.length?a`<div class="leise klein">${t.hinweise.join(" · ")}</div>`:u}</td>
            <td class="norm">
              ${t.norm.benennung?a`<div>${t.norm.benennung}</div>`:u}
              ${t.norm.din4023?a`<code title="Kurzzeichen nach DIN 4023">${t.norm.din4023}</code>`:u}
              ${t.norm.bodengruppe?a` <code title="Bodengruppe nach DIN 18196">${t.norm.bodengruppe}</code>`:u}
              ${[t.norm.konsistenz,t.norm.lagerung,t.norm.kalk,t.norm.bodenfarbe].filter(Boolean).length?a`<div class="leise klein">${[t.norm.konsistenz,t.norm.lagerung,t.norm.kalk,t.norm.bodenfarbe].filter(Boolean).join(" · ")}</div>`:u}
              ${t.norm.hinweise.length?a`<div class="klein hinweis-norm" title=${t.norm.hinweise.join(`
`)}>ℹ ${t.norm.hinweise[0]}${t.norm.hinweise.length>1?` (+${t.norm.hinweise.length-1})`:""}</div>`:u}
              ${t.vorschlag?a`
                <button class="vorschlag" @click=${i=>{i.stopPropagation(),b([{op:"vorschlag",id:e.id,k:t.k}])}}
                  title=${`Vorschlag nach Norm: ${t.vorschlag.benennung}${t.vorschlag.sicher?"":" (unsicher)"}`}>
                  → ${t.vorschlag.klasse} übernehmen</button>${p("vorschlag")}`:u}
            </td>
          </tr>`)}
      </tbody>
    </table>`}function ai(e,n){Jt(e,n);const t=Number(e.id.split(":")[0]),i=!!s.z.dokumente[t]?.pdf,l=Ae?.schluessel===`${s.sig}/${t}/${(n[0]?.quelle.seite??e.seite)-1}`?Ae.daten:null,r=n.find(c=>c.k===s.k)??null,o=(c,B)=>{if(!c||!l)return u;const g=l.px_je_pt*V;return a`<div class=${`bbox ${B}`} style=${`left:${c[0]*g}px;top:${c[1]*g}px;width:${(c[2]-c[0])*g}px;height:${(c[3]-c[1])*g}px`}></div>`},d=n.map(c=>c.quelle.bbox).filter(c=>!!c&&c.length===4),h=d.length?[Math.min(...d.map(c=>c[0])),Math.min(...d.map(c=>c[1])),Math.max(...d.map(c=>c[2])),Math.max(...d.map(c=>c[3]))]:null;return a`
    <aside class="quelle-spalte">
      <div class="saeule-rahmen">
        ${jt(n.map(c=>({k:c.k,von:c.von,bis:c.bis,farbe:c.farbe,warn:c.offen,geprueft:c.geprueft,titel:`${Ne(c.von)}–${Ne(c.bis)} m: ${c.bodenart}${c.beschreibung?` – ${c.beschreibung}`:""}`})),{hoehe:420,gewaehlt:s.k,waehlen:c=>{s.k=c,m()}})}
      </div>
      ${i?a`<div class="pdf-rahmen">
        <div class="pdf-kopf"><b>Quelle im PDF</b> ${p("quelle")}
          <span class="fueller"></span>
          ${i?a`<button class="symbol" title="kleiner" @click=${()=>{V=Math.max(.25,V/1.4),m()}}>−</button>
            <button class="symbol" title="größer" @click=${()=>{V=Math.min(1.5,V*1.4),m()}}>+</button>`:u}
        </div>
        ${l?a`
          ${ri(h,l.px_je_pt*V)}
          <div class="pdf-seite">
            <div class="pdf-flaeche" style=${`width:${l.breite_pt*l.px_je_pt*V}px;height:${l.hoehe_pt*l.px_je_pt*V}px`}>
              <img src=${l.url} alt=${`Seite ${l.seite+1}`} draggable="false">
              ${o(h,"saeule-bbox")}
              ${o(r?.quelle.bbox,"schicht-bbox")}
            </div>
          </div>`:a`<p class="leise klein">Seite wird geladen …</p>`}
      </div>`:u}
    </aside>`}let Bn="";function ri(e,n){const t=`${s.bid}/${V}`;return!e||Bn===t?u:(requestAnimationFrame(()=>{const i=document.querySelector(".pdf-seite");i&&(i.scrollLeft=Math.max(0,e[0]*n-i.clientWidth/3),i.scrollTop=Math.max(0,e[1]*n-40),Bn=t)}),u)}function si(){const e=s.z,n=s.details.get(s.bid),t=e.bohrungen.find(o=>o.id===s.bid),i=t?Number(t.id.split(":")[0]):0,l=!e.dokumente[i]?.pdf,r=s.bid?null:Zt();return r?a`<div class="schritt-bohrungen">${zn()}${vn()}${r}</div>`:a`
    <div class=${`schritt-bohrungen ${l?"ohne-pdf":""}`}>
      ${zn()}
      ${vn()}
      <section class="bohrung-detail">
        ${t?a`
          ${ni(t)}
          ${n?a`
            ${ii(t,n.schichten)}
            <div class="detail-fuss">
              <button class="primaer" title="Alle Schichten dieser Bohrung als geprüft markieren und zur nächsten offenen (G)"
                @click=${it}>✓ Alle Schichten geprüft – weiter</button>
              <button class="leise-knopf" ?disabled=${!t.schichten_geprueft}
                @click=${()=>b([{op:"bohrung_pruefen",id:t.id,wert:!1}])}>Prüfung zurücknehmen</button>
              <span class="fueller"></span>
              <button class="gefahr" @click=${()=>b([{op:"entfernen",id:t.id}])}>🗑 Aus dem Modell entfernen</button>
            </div>`:a`<p class="leise">Schichten werden geladen …</p>`}`:a`<p class="leise">Links eine Bohrung wählen.</p>`}
      </section>
      ${t&&n?ai(t,n.schichten):a`<aside class="quelle-spalte"></aside>`}
    </div>`}const G=(e,n=2)=>e==null||!Number.isFinite(e)?"":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n}),P=e=>{const n=e.target.value.trim().replace(",",".");return n===""?null:Number(n)};let S=null,Ke="",de="plan",be,en=250,nn=100,tn=100;const J=new Set;function Sn(e){const n=e.unterlage;return n?`${n.sha}/${n.seite}/${n.art}/${JSON.stringify(n.kalibrierung)}`:""}function at(e){const n=e.unterlage;if(!n)return S=null;if(S&&S.schluessel===Sn(e))return S;const t=n.kalibrierung,i=o=>o&&!("n"in o)?o:null,l=i(t?.massstab),r=i(t?.hoehe);return S={schluessel:Sn(e),massArt:t?.massstab&&"n"in t.massstab?"n":"strecke",p1:l?{u:l.u1,v:l.v1}:null,p2:l?{u:l.u2,v:l.v2}:null,meter:l?.meter??null,n:t?.massstab&&"n"in t.massstab?t.massstab.n:null,hoeheArt:t?.hoehe?"n"in t.hoehe?"n":"strecke":"gleich",h1:r?{u:r.u1,v:r.v1}:null,h2:r?{u:r.u2,v:r.v2}:null,hoeheMeter:r?.meter??null,hoeheN:t?.hoehe&&"n"in t.hoehe?t.hoehe.n:null,bezug:t?.bezug?{u:t.bezug.u,v:t.bezug.v}:null,x:t?.bezug?.x??null,y:t?.bezug?.y??null,drehung:t?.drehung??0,epsg:t?.epsg??e.viewer.epsg??null},S}function dn(e,n=!1){const t=S,i=e.unterlage;if(!t||!i)return null;let l=null;if(t.massArt==="n"&&t.n&&t.n>0&&(l={n:t.n}),t.massArt==="strecke"&&t.p1&&t.p2&&t.meter&&t.meter>0&&(l={u1:t.p1.u,v1:t.p1.v,u2:t.p2.u,v2:t.p2.v,meter:t.meter}),!l||!t.bezug||t.x===null||t.y===null)return null;let r=null;return i.art==="schnitt"&&t.hoeheArt==="n"&&t.hoeheN&&t.hoeheN>0&&(r={n:t.hoeheN}),i.art==="schnitt"&&t.hoeheArt==="strecke"&&t.h1&&t.h2&&t.hoeheMeter&&t.hoeheMeter>0&&(r={u1:t.h1.u,v1:t.h1.v,u2:t.h2.u,v2:t.h2.v,meter:t.hoeheMeter}),{massstab:l,hoehe:r,bezug:{...t.bezug,x:t.x,y:t.y},drehung:i.art==="plan"?t.drehung:0,epsg:i.art==="plan"?t.epsg:null,gesperrt:n}}function A(){const e=s.z;s.entwurf=dn(e);const n=s.viewer;n&&S&&(n.editor.hilfsmarken({strecke:S.massArt==="strecke"?[S.p1,S.p2]:[],hoehe:S.hoeheArt==="strecke"?[S.h1,S.h2]:[],bezug:S.bezug}),s.entwurf&&n.editor.vorschau(s.entwurf)),m()}async function li(e){const n=s.viewer;if(!n||!S)return;Ke=e,m();const t=await n.editor.bildpunktWaehlen();if(Ke="",!t||!S||s.z?.unterlage?.kalibrierung?.gesperrt){m();return}S[e]=t,A()}async function yn(e){s.viewer?.editor.waehlenAbbrechen();const n=dn(s.z,e);if(!n){N("Für die Kalibrierung fehlen Maßstab oder Bezugspunkt.","warn");return}await b([{op:"kalibrierung",wert:n}])&&(s.entwurf=null,N(e?"Plan kalibriert und gesperrt – jetzt die Bohrungen ziehen.":"Kalibrierung übernommen.","ok"),await s.viewer?.ansicht(s.z?.unterlage?.art==="schnitt"?"sued":"oben"))}async function oi(e){const n=s.z.unterlage;n?.kalibrierung&&await b([{op:"kalibrierung",wert:{...n.kalibrierung,gesperrt:e}}])}async function ui(e){const n=e.target,t=n.files?.[0];if(n.value="",!t)return;const i=await v(()=>k.unterlage(s.sig,t,de,0),"Unterlage wird gelesen …");i&&(O(i),s.entwurf=null,m(),await Fe(),await s.viewer?.lageModus(!0),await s.viewer?.ansicht(i.unterlage?.art==="schnitt"?"sued":"oben"))}async function Gn(e,n){const t=await v(()=>k.unterlageSeite(s.sig,e,n),"Seite wird gelesen …");t&&(O(t),s.entwurf=null,m(),await Fe(),await s.viewer?.ansicht(n==="schnitt"?"sued":"oben"))}async function ci(){if(!confirm("Unterlage mit ihrer Kalibrierung entfernen? Gesetzte Bohrungen behalten ihre Lage."))return;const e=await v(()=>k.unterlageEntfernen(s.sig));e&&(O(e),s.entwurf=null,m(),await Fe())}const W=(e,n,t=!0)=>a`<details class="abschnitt" ?open=${t}><summary>${e}</summary><div class="abschnitt-inhalt">${n}</div></details>`;function ce(e,n,t,i){return a`<button class=${`punkt ${Ke===n?"aktiv":""} ${t?"gesetzt":""}`} ?disabled=${i}
    @click=${()=>li(n)}>${Ke===n?"… im Plan klicken":t?`${e} ✓`:e}</button>`}function di(e){const n=Xn(e.epsg,e.x,e.y);return n?a`<p class=${`klein ${n.ok?"ok":"warn"}`}>${n.ok?"✓":"⚠"} ${n.text}</p>`:u}function hi(e){const n=e.unterlage,t=at(e),i=!!n.kalibrierung?.gesperrt,l=n.art==="plan",r=t.p1&&t.p2?Math.hypot(t.p2.u-t.p1.u,t.p2.v-t.p1.v):null,o=dn(e),d=o?kt(o.massstab,n.mm_pro_px):null,h=e.viewer.bohrungen.filter(c=>c.x!==null&&(l?!/Plan|Viewer/.test(c.quelle):c.gok_bekannt));return a`
    <p class=${`status ${n.kalibrierung?i?"ok":"":"warn"}`}>
      ${n.kalibrierung?a`${i?"🔒 gesperrt · ":""}${gn(n)}${l?` · ${on(n.kalibrierung.epsg)}`:""}`:"nicht kalibriert"}
      ${s.entwurf&&JSON.stringify({...s.entwurf,gesperrt:!1})!==JSON.stringify({...n.kalibrierung??{},gesperrt:!1})?a`<br><span class="leise">Vorschau: ${gn(n,s.entwurf)} (noch nicht übernommen)</span>`:u}
    </p>
    ${i?a`
      <p class="leise klein">Der Plan liegt fest. ${l?"Bohrungen unten mit „Punkte setzen“ in den Plan klicken oder im Viewer ziehen – nur in x/y":"Bohrungen im Viewer ziehen – entlang der Station; die Höhe nur ohne GOK aus dem PDF"}.</p>
      <button @click=${()=>oi(!1)}>🔓 Entsperren (neu kalibrieren)</button>`:a`
      <fieldset class="gruppe">
        <legend>1 · Maßstab ${p("massstab")}</legend>
        <div class="umschalter">
          <label><input type="radio" name="massart" .checked=${t.massArt==="strecke"} @change=${()=>{t.massArt="strecke",A()}}> Strecke messen</label>
          <label><input type="radio" name="massart" .checked=${t.massArt==="n"} @change=${()=>{t.massArt="n",A()}}> 1:n eingeben</label>
        </div>
        ${t.massArt==="strecke"?a`
          <div class="zeile">${ce("Punkt 1","p1",t.p1,!1)}${ce("Punkt 2","p2",t.p2,!1)}</div>
          <div class="zeile">
            <span class="leise klein">${r?`gemessen ${G(r,0)} px`:"zwei Punkte anklicken"}</span>
            <label class="inline">wahre Länge <input type="number" step="0.01" min="0" class="kurz" .value=${z(t.meter===null?"":String(t.meter))}
              @input=${c=>{t.meter=P(c),A()}}> m</label>
          </div>`:a`
          <label class="inline">Maßstab 1: <input type="number" step="1" min="1" class="kurz" .value=${z(t.n===null?"":String(t.n))}
            @input=${c=>{t.n=P(c),A()}}></label>`}
        ${d?a`<p class="leise klein">ergibt 1:${Math.round(d).toLocaleString("de-DE")}</p>`:u}
      </fieldset>
      ${l?u:a`
        <fieldset class="gruppe">
          <legend>Höhenmaßstab ${p("hoehe")}</legend>
          <div class="umschalter">
            <label><input type="radio" name="hoeheart" .checked=${t.hoeheArt==="gleich"} @change=${()=>{t.hoeheArt="gleich",A()}}> wie Länge</label>
            <label><input type="radio" name="hoeheart" .checked=${t.hoeheArt==="n"} @change=${()=>{t.hoeheArt="n",A()}}> 1:n</label>
            <label><input type="radio" name="hoeheart" .checked=${t.hoeheArt==="strecke"} @change=${()=>{t.hoeheArt="strecke",A()}}> messen</label>
          </div>
          ${t.hoeheArt==="n"?a`<label class="inline">Höhe 1: <input type="number" step="1" min="1" class="kurz"
              .value=${z(t.hoeheN===null?"":String(t.hoeheN))} @input=${c=>{t.hoeheN=P(c),A()}}></label>`:u}
          ${t.hoeheArt==="strecke"?a`
            <div class="zeile">${ce("Höhe oben","h1",t.h1,!1)}${ce("Höhe unten","h2",t.h2,!1)}</div>
            <label class="inline">Höhenunterschied <input type="number" step="0.01" min="0" class="kurz"
              .value=${z(t.hoeheMeter===null?"":String(t.hoeheMeter))} @input=${c=>{t.hoeheMeter=P(c),A()}}> m</label>`:u}
        </fieldset>`}
      <fieldset class="gruppe">
        <legend>2 · Bezugspunkt ${p("bezug")}</legend>
        <div class="zeile">${ce("Punkt im Plan wählen","bezug",t.bezug,!1)}</div>
        <div class="zeile">
          <label class="feld schmal"><span>${l?"Rechtswert":"Station [m]"}</span>
            <input type="number" step="0.01" .value=${z(t.x===null?"":String(t.x))} @input=${c=>{t.x=P(c),A()}}></label>
          <label class="feld schmal"><span>${l?"Hochwert":"Höhe [m NHN]"}</span>
            <input type="number" step="0.01" .value=${z(t.y===null?"":String(t.y))} @input=${c=>{t.y=P(c),A()}}></label>
        </div>
        ${l?a`
          <label class="feld breit"><span>Koordinatensystem (EPSG) ${p("epsg")}</span>
            ${un(t.epsg,c=>{t.epsg=c,A()})}</label>
          ${di(t)}`:u}
        ${h.length?a`
          <label class="inline klein">oder von Bohrung
            <select @change=${c=>{const B=e.viewer.bohrungen.find(g=>g.id===c.target.value);B&&(t.x=B.x,t.y=l?B.y:B.gok,A())}}>
              <option value="">–</option>
              ${h.map(c=>a`<option value=${c.id}>${c.code}</option>`)}
            </select></label>`:u}
      </fieldset>
      ${l?a`
        <fieldset class="gruppe">
          <legend>3 · Drehung ${p("drehung")}</legend>
          <div class="zeile">
            <label class="inline"><input type="number" step="0.1" class="kurz" .value=${z(String(t.drehung))}
              @input=${c=>{t.drehung=P(c)??0,A()}}> ° gegen den Uhrzeigersinn</label>
          </div>
        </fieldset>`:u}
      <div class="zeile knopfzeile">
        <button ?disabled=${!o} @click=${()=>yn(!1)}>Übernehmen</button>
        <button class="primaer" ?disabled=${!o} @click=${()=>yn(!0)}>🔒 Übernehmen und sperren</button>
        ${p("sperren")}
      </div>
      ${n.kalibrierung?a`<button class="link klein" @click=${()=>b([{op:"kalibrierung",wert:null}])}>Kalibrierung zurücksetzen</button>`:u}`}`}function gi(e){const n=e.unterlage;return n?a`
    <p><b>${n.name}</b> <span class="leise">· ${n.art==="plan"?"Lageplan":"Längsschnitt"}</span></p>
    <div class="zeile">
      ${(n.seiten??1)>1?a`<label class="inline">Seite <select @change=${t=>Gn(Number(t.target.value),n.art)}>
          ${Array.from({length:n.seiten},(t,i)=>a`<option value=${i} .selected=${i===n.seite}>${i+1}</option>`)}
        </select></label>`:u}
      <label class="inline">Ansicht <select @change=${t=>Gn(n.seite,t.target.value)}>
        <option value="plan" .selected=${n.art==="plan"}>Lageplan</option>
        <option value="schnitt" .selected=${n.art==="schnitt"}>Längsschnitt</option>
      </select></label>
    </div>
    <label class="inline">Deckkraft ${p("deckkraft")}
      <input type="range" min="0.1" max="1" step="0.05" .value=${String(s.viewer?.editor.deckkraft??.85)}
        @input=${t=>{s.viewer&&(s.viewer.editor.deckkraft=Number(t.target.value),s.viewer.editor.bildSichtbarkeit())}}></label>
    <button class="link klein" @click=${ci}>Unterlage entfernen</button>`:a`
      <p class="leise klein">Lageplan (von oben) oder Längsschnitt (von der Seite) als PDF – er liegt im Viewer unter den Bohrungen.</p>
      <div class="umschalter">
        <label><input type="radio" name="neueart" .checked=${de==="plan"} @change=${()=>{de="plan"}}> Lageplan</label>
        <label><input type="radio" name="neueart" .checked=${de==="schnitt"} @change=${()=>{de="schnitt"}}> Längsschnitt</label>
      </div>
      <label class="datei-knopf"><input type="file" accept=".pdf,application/pdf" @change=${ui}>PDF wählen …</label>`}function pi(e){const n=e.unterlage,t=!n||!!n.kalibrierung?.gesperrt,i=e.viewer.bohrungen.filter(o=>o.x===null),l=e.lage_modus==="reihe",r=!l&&n?.art==="plan"&&!!n.kalibrierung?.gesperrt;return a`
    ${t?u:a`<p class="warnung">Erst kalibrieren und sperren (🔒) – dann Punkte setzen oder Bohrungen ziehen.</p>`}
    ${r?$i(e):u}
    ${i.length?a`
      <p class="klein">Ohne Lage (${i.length}) – ${r?"anklicken = als Nächste setzen, oder":""} in den Viewer ziehen
        ${p("ohne_lage")}</p>
      <div class="parkplatz">
        ${i.map(o=>a`<span class=${`park ${t?"":"gesperrt"} ${s.punktModus&&s.naechste===o.id?"aktiv":""}`}
          title=${r?"Klick: als nächste Bohrung setzen · Ziehen: direkt in den Viewer":"In den Viewer ziehen"}
          @pointerdown=${d=>s.viewer?.editor.ziehenStart(d,o.id,!0)}
          @click=${()=>{r&&Te(!0,o.id)}}>${o.code}</span>`)}
      </div>`:a`<p class="leise klein">Alle Bohrungen im Modell haben eine Lage.</p>`}
    ${r?fi(e):u}
    ${l?u:bi(e)}
    ${l?ki(e):u}`}function mi(e){const n=e.viewer.sondierungen??[];return n.length?a`<optgroup label="Sondierungen">${n.map(t=>a`<option value=${`S|${t.id}`}>${t.code}${t.x===null?"":" (ersetzen)"}</option>`)}</optgroup>`:u}function bi(e){const n=e.viewer.sondierungen??[];if(!n.length)return u;const t=n.filter(i=>i.x!==null);return a`<p class="klein">Sondierungen: ${t.length}/${n.length} mit Lage ${p("sondierungen")}
    ${n.length>t.length?a`<span class="leise">– ohne: ${n.filter(i=>i.x===null).map(i=>i.code).join(", ")}
      (Punkt auf dem gesperrten Plan setzen und hier zuordnen, oder Rechts-/Hochwert im Schritt Bohrungen)</span>`:u}</p>`}function Te(e,n){s.punktModus=e,n!==void 0?s.naechste=n:e&&!s.naechste&&(s.naechste=bt()),s.viewer?.editor.punktModusSetzen(e),m()}function $i(e){const n=e.viewer.bohrungen.filter(i=>i.x===null),t=e.viewer.bohrungen.filter(i=>i.x!==null);return a`
    <div class="zeile">
      <button class=${s.punktModus?"primaer":""} @click=${()=>Te(!s.punktModus)}>
        ${s.punktModus?"● Punkte setzen – Klick in den Plan":"＋ Punkte im Plan setzen"}</button>
      ${s.punktModus?a`<button class="leise-knopf" @click=${()=>Te(!1)}>Fertig (Esc)</button>`:u}
      ${p("punkte")}
    </div>
    ${s.punktModus?a`
      <label class="feld breit"><span>Nächster Klick setzt</span>
        <select class="naechste" @change=${i=>{s.naechste=i.target.value,m()}}>
          <option value="" .selected=${!s.naechste}>– freien Punkt (später zuordnen) –</option>
          ${n.length?a`<optgroup label="Ohne Lage">
            ${n.map(i=>a`<option value=${i.id} .selected=${s.naechste===i.id}>${i.code}</option>`)}</optgroup>`:u}
          ${t.length?a`<optgroup label="Mit Lage (neu setzen)">
            ${t.map(i=>a`<option value=${i.id} .selected=${s.naechste===i.id}>${i.code}</option>`)}</optgroup>`:u}
        </select></label>
      <p class="leise klein">Danach ist automatisch die nächste Bohrung ohne Lage dran.</p>`:u}`}function fi(e){const n=e.viewer.bohrungen.filter(r=>r.x!==null&&/Plan|Viewer/.test(r.quelle)),t=e.viewer.bohrungen,i=t.filter(r=>r.x===null);if(!n.length&&!e.punkte.length)return u;const l=(r,o)=>a`<span class="leise klein">R ${G(r)}<br>H ${G(o)}</span>`;return a`
    <p class="klein">Gesetzte Punkte (${n.length+e.punkte.length})</p>
    <table class="tabelle kompakt punkte">
      <tbody>
        ${e.punkte.map(r=>a`
          <tr class=${`frei ${s.viewer?.editor.punktGewaehlt===r.id?"gewaehlt":""}`}>
            <td><button class="link" title="Im Viewer wählen" @click=${()=>{s.viewer?.editor.punktWaehlen(r.id),m()}}>◆ ${r.id}</button></td>
            <td>${l(r.x,r.y)}</td>
            <td><select aria-label=${`${r.id} zuordnen`} @change=${o=>{const d=o.target.value;d.startsWith("S|")?b([{op:"punkt_zuordnen",punkt:r.id,sondierung:d.slice(2)}]):d&&b([{op:"punkt_zuordnen",punkt:r.id,bohrung:d}])}}>
              <option value="" selected>– Bohrung zuordnen –</option>
              ${mi(e)}
              ${i.length?a`<optgroup label="Ohne Lage">${i.map(o=>a`<option value=${o.id}>${o.code}</option>`)}</optgroup>`:u}
              <optgroup label="Mit Lage (ersetzen)">${t.filter(o=>o.x!==null).map(o=>a`<option value=${o.id}>${o.code}</option>`)}</optgroup>
            </select></td>
            <td><button class="symbol" title="Punkt löschen" @click=${()=>b([{op:"punkt_loeschen",punkt:r.id}])}>✕</button></td>
          </tr>`)}
        ${n.map(r=>a`
          <tr class=${s.viewer?.editor.ausgewaehlt===r.id?"gewaehlt":""}>
            <td><button class="link" title="Im Viewer wählen" @click=${()=>{s.viewer?.nadelWaehlen(r.id),m()}}>● ${r.code}</button></td>
            <td>${l(r.x,r.y)}</td>
            <td><select aria-label=${`${r.code} umhängen`} @change=${o=>{const d=o.target.value;d==="-"?b([{op:"lage_loesen",id:r.id}]):d&&d!==r.id&&b([{op:"lage_umhaengen",id:r.id,nach:d}])}}>
              <option value=${r.id} selected>${r.code}</option>
              <option value="-">– Zuordnung lösen (freier Punkt) –</option>
              ${i.length?a`<optgroup label="Andere Bohrung (ohne Lage)">${i.map(o=>a`<option value=${o.id}>${o.code}</option>`)}</optgroup>`:u}
            </select></td>
            <td><button class="symbol" title="Lage entfernen (Bohrung wieder ohne Lage)" @click=${()=>b([{op:"lage_entfernen",id:r.id}])}>✕</button></td>
          </tr>`)}
      </tbody>
    </table>`}function ki(e){const n=e.reihe.map(i=>i.id),t=(i,l)=>{const r=[...n],[o]=r.splice(i,1);r.splice(Math.max(0,Math.min(r.length,i+l)),0,o),b([{op:"reihe",reihenfolge:r}],{leise:!0})};return a`
    <div class="zeile">
      <label class="inline">Standardabstand ${p("standardabstand")}
        <input type="number" step="1" min="1" class="kurz" .value=${z(String(e.reihe_standard))}
          @change=${i=>b([{op:"reihe",standard:P(i)}])}> m</label>
    </div>
    <table class="tabelle kompakt reihe">
      <thead><tr><th></th><th>Bohrung</th><th>Abstand [m] ${p("reihe")}</th><th>Station [m]</th></tr></thead>
      <tbody>
        ${e.reihe.map((i,l)=>a`
          <tr>
            <td class="pfeile"><button class="symbol" ?disabled=${l===0} title="nach vorn" @click=${()=>t(l,-1)}>▲</button><button class="symbol"
              ?disabled=${l===n.length-1} title="nach hinten" @click=${()=>t(l,1)}>▼</button></td>
            <td>${i.code}</td>
            <td><input type="number" step="0.1" min="0" class="kurz" ?disabled=${l===0} .value=${z(i.abstand===null?"":String(i.abstand))}
              @change=${r=>b([{op:"reihe",abstand:{[i.id]:P(r)}}],{leise:!0})}></td>
            <td><input type="number" step="0.1" class="kurz" .value=${z(String(i.station))} title=${i.quelle_text}
              @change=${r=>b([{op:"reihe",station:{[i.id]:P(r)}}],{leise:!0})}></td>
          </tr>`)}
      </tbody>
    </table>`}async function wi(e){const n=e.target,t=[...n.files??[]];if(n.value="",!t.length)return;const i=be===void 0?s.z?.viewer.epsg??null:be,l=await v(()=>k.dgm(s.sig,t,i),"DGM wird gelesen …");if(l){O(l),m();const r=l.gelaende?.pruefung?.warnungen.length??0;N(r?"DGM geladen – Hinweise zum Vergleich beachten.":"DGM geladen.",r?"warn":"ok")}}async function vi(){const e=await v(()=>k.dgmAbruf(s.sig,nn),"DGM wird beim Land abgerufen …");if(e){O(e),m();const n=e.gelaende?.pruefung?.warnungen.length??0;N(n?"DGM vom Land geladen – Hinweise zum Vergleich beachten.":"DGM vom Land geladen.",n?"warn":"ok")}}function _n(e){return e.lage_modus!=="koordinaten"?u:a`
    <div class="zeile">
      <label class="inline">Rand <input type="number" min="0" max="1000" step="25" class="kurz" aria-label="Rand um die Bohrungen"
        .value=${z(String(nn))} @change=${n=>{nn=P(n)??100}}> m</label>
      <button @click=${vi} title="Sendet den Ausschnitt um die Bohrungen an den Dienst des Landes">
        DGM vom Land abrufen</button>${p("dgm_land")}
    </div>
    <p class="leise klein">Brandenburg mit Berlin und NRW (DGM1, WCS). Sendet den Ausschnitt um die Bohrungen an den Dienst.</p>`}async function zi(){if(!confirm("DGM aus dem Projekt entfernen? Übernommene GOK bleiben (Quelle DGM)."))return;const e=await v(()=>k.dgmEntfernen(s.sig));e&&(O(e),m())}const Ie={ok:["✓","ok"],abweichung:["⚠ weicht ab","warn"],ohne_gok:["GOK fehlt",""],aus_dgm:["aus dem DGM","leise"],ausserhalb:["außerhalb","leise"],ohne_lage:["ohne Lage","leise"],anderes_system:["anderes EPSG","warn"]},xn=e=>e===null?"":Math.abs(e)<.005?G(0):`${e>0?"+":""}${G(e)}`;function Bi(e){const n=e.gelaende,t=h=>a`<label class="datei-knopf"><input type="file" multiple aria-label="DGM-Dateien"
    accept=".xyz,.txt,.csv,.asc,.tif,.tiff,.zip,.gz" @change=${wi}>${h}</label>`,i=be===void 0?e.viewer.epsg??null:be,l=a`<label class="feld breit"><span>System der Datei (XYZ, ASCII) ${p("dgm_epsg")}</span>
    ${un(i,h=>{be=h,m()},"System der DGM-Datei")}</label>`;if(!n)return a`
      <p class="leise klein">DGM-Kachel(n) des Landes (Open Data, z. B. DGM1) als XYZ, ASCII-Raster oder GeoTIFF, auch als
        ZIP – Höhen in m NHN. Damit prüft die App die GOK, schlägt fehlende vor und legt das Gelände ins Modell.</p>
      ${_n(e)}
      ${l}
      ${t("DGM-Dateien wählen …")}`;const r=n.info,o=n.pruefung,d=r.quelle;return a`
    <p><b>${r.name}</b><br><span class="leise klein">${on(r.epsg)} · Raster ${G(r.dx,1)} m ·
      ${r.spalten.toLocaleString("de-DE")} × ${r.zeilen.toLocaleString("de-DE")} · ${G(r.zmin,1)} – ${G(r.zmax,1)} m NHN</span></p>
    ${d?a`<p class="leise klein">${d.anbieter} · <a href=${d.beleg} target="_blank" rel="noopener">${d.lizenz}</a> ·
      ${d.namensnennung} · abgerufen ${d.abgerufen}</p>`:u}
    ${n.fehler?a`<p class="warnung klein">${n.fehler}</p>`:u}
    ${o?a`
      <table class="tabelle kompakt gelaende">
        <thead><tr><th>Bohrung</th><th class="zahl">GOK</th><th class="zahl">DGM</th><th class="zahl">Δ [m]</th><th></th></tr></thead>
        <tbody>
          ${o.zeilen.map(h=>a`
            <tr class=${Ie[h.status][1]}>
              <td><button class="link" title="Im Viewer wählen" @click=${()=>{s.viewer?.nadelWaehlen(h.id),m()}}>${h.code}</button></td>
              <td class="zahl">${G(h.gok)}</td>
              <td class="zahl">${G(h.dgm)}</td>
              <td class="zahl">${xn(h.differenz)}</td>
              <td class=${`klein ${Ie[h.status][1]}`}>${h.status==="ohne_gok"?a`<button class="klein" title="GOK aus dem DGM übernehmen (Quelle DGM)"
                    @click=${()=>b([{op:"gok_aus_dgm",ids:[h.id]}])}>übernehmen</button>`:Ie[h.status][0]}</td>
            </tr>`)}
        </tbody>
      </table>
      ${o.verglichen?a`<p class="leise klein">${o.verglichen} verglichen · Median ${xn(o.median)} m ·
        größte Abweichung ${G(o.max)} m (unauffällig bis ${G(o.toleranz,1)} m)</p>`:u}
      ${o.warnungen.map(h=>a`<p class="warnung klein">⚠ ${h}</p>`)}
      ${o.vorschlaege>1?a`<button @click=${()=>b([{op:"gok_aus_dgm"}])}>
        Alle ${o.vorschlaege} fehlenden GOK aus dem DGM übernehmen</button>`:u}`:u}
    ${_n(e)}
    ${l}
    <div class="zeile">${t("Andere DGM-Dateien …")}
      <button class="link klein" @click=${zi}>DGM entfernen</button></div>`}async function Si(){const e=await v(()=>k.sgdAbfrage(s.sig,en),"Dienste der Länder werden abgefragt …");if(!e?.sgd)return;O(e),J.clear(),m();const n=e.sgd;N(`${n.treffer.length} Bohrungen der Länder im Umkreis von ${G(n.radius,0)} m`+(n.fehler.length?` – ${n.fehler.length} Meldung(en) der Dienste`:""),n.fehler.length?"warn":"ok")}async function yi(){const e=[...J].map(t=>({dienst:t.slice(0,t.indexOf("/")),id:t.slice(t.indexOf("/")+1)})),n=await v(()=>k.sgdUebernehmen(s.sig,e),"Schichtdaten werden beim Land geholt …");if(n){O(n.zustand),J.clear();for(const t of n.meldungen)N(t,"ok");await Fe(),m()}}function Gi(e){const n=e.treffer.filter(r=>!r.uebernehmbar&&!r.uebernommen&&!r.gutachten);if(!n.length)return u;const t=r=>e.quellen.find(o=>o.dienst===r)?.land??r,i=r=>{const o=n.filter(d=>d.schichten===r);return o.length?`${o.length} (${[...new Set(o.map(d=>t(d.dienst)))].join(", ")})`:""},l=[i("grafik")&&`${i("grafik")} nur mit Kopfdaten: das Land gibt das Schichtenverzeichnis nur als Bild heraus (Profil ↗), nicht als Daten`,i("portal")&&`${i("portal")} nur als Hinweis: das Schichtenverzeichnis liegt beim Land, der Dienst nennt nur die Kopfdaten`,i("keine")&&`${i("keine")} ohne Schichtenverzeichnis`,i("ohne Petrographie")&&`${i("ohne Petrographie")} mit Schichten ohne Petrographie`].filter(Boolean);return a`<p class="leise klein sgd-warum">Nicht übernehmbar: ${l.join("; ")}. Ohne Schichten entsteht kein Modell –
    sie zu erfinden wäre falsch. Lage, GOK und Teufe sehen Sie hier; die Schichten im Profil des Landes. Übernehmbar sind
    Bohrungen mit Schichtdaten in BoreholeML (NRW, Baden-Württemberg, Hamburg).</p>`}function _i(e){return e.gutachten?a`<span class="ok" title="Dieselbe Bohrung im Gutachten">= ${e.gutachten}</span>`:e.uebernommen?a`<span class="ok">✓ im Projekt</span>`:e.schichten==="boreholeml"?a`${e.schichten_n} Schichten`:e.schichten==="grafik"&&e.profil?a`<a href=${e.profil} target="_blank" rel="noopener">Profil ↗</a>`:e.schichten==="portal"?a`<span class="leise" title="Nur ein Hinweis: das Schichtenverzeichnis liegt beim Land, nicht in diesem Dienst">beim Land</span>`:a`<span class="leise">${e.schichten==="ohne Petrographie"?"ohne Petrographie":"keine Schichten"}</span>`}async function xi(){const e=await v(()=>k.gebaeudeAbruf(s.sig,tn),"Gebäude werden beim Land abgerufen …");e&&(O(e),m(),N(`${e.gebaeude?.anzahl??0} Gebäude geladen – im Modell als Umgebung.`,"ok"))}async function Di(){const e=await v(()=>k.gebaeudeEntfernen(s.sig));e&&(O(e),m())}function Mi(e){if(e.lage_modus!=="koordinaten")return a`<p class="leise klein">Nur mit Lage nach Koordinaten.</p>`;const n=e.gebaeude,t=a`
    <div class="zeile">
      <label class="inline">Rand <input type="number" min="0" max="1000" step="25" class="kurz" aria-label="Rand der Gebäude"
        .value=${z(String(tn))} @change=${l=>{tn=P(l)??100}}> m</label>
      <button @click=${xi} title="Lädt die Kacheln (1 × 1 km) um die Bohrungen beim Land">
        ${n?"Gebäude neu abrufen":"Gebäude vom Land abrufen"}</button>${p("gebaeude")}
    </div>`;if(!n)return a`
      <p class="leise klein">3D-Gebäudemodelle LoD2 von Berlin, Brandenburg und NRW (CityGML, m NHN) als Umgebung im Modell und
        im IFC. Lädt die Kacheln von 1 × 1 km um die Bohrungen – das verrät die Lage des Projekts auf etwa 1 km.</p>
      ${t}`;const i=n.quelle;return a`
    <p><b>${n.anzahl.toLocaleString("de-DE")} Gebäude</b> · ${n.flaechen.toLocaleString("de-DE")} Flächen ·
      ${i.kacheln} Kachel${i.kacheln===1?"":"n"} <span class="leise klein">· abgerufen ${i.abgerufen}</span></p>
    ${i.dienste.map(l=>a`<p class="leise klein">${l.anbieter} · <a href=${l.beleg} target="_blank" rel="noopener">${l.lizenz}</a> ·
      ${l.namensnennung}</p>`)}
    ${i.ohne_kachel.length?a`<p class="leise klein">ohne Kachel beim Land: ${i.ohne_kachel.join(", ")}</p>`:u}
    ${i.fehler.map(l=>a`<p class="warnung klein">⚠ ${l}</p>`)}
    ${n.hinweis?a`<p class="warnung klein">⚠ ${n.hinweis}</p>`:u}
    <p class="leise klein">Im Viewer mit dem Knopf „Gebäude“ ein- und ausblendbar.</p>
    ${t}
    <button class="link klein" @click=${Di}>Gebäude entfernen</button>`}function Li(e){if(e.lage_modus==="reihe")return a`<p class="leise klein">Nur mit Lage nach Koordinaten.</p>`;const n=e.sgd,t=a`
    <p class="leise klein">Bohrungen aus den Datenbanken der Geologischen Dienste um die Mitte des Projekts.
      <b>Die Abfrage sendet die Lage des Projekts an den Dienst des Landes.</b></p>
    <div class="zeile">
      <label class="inline">Umkreis <input type="number" min="10" max="2000" step="50" class="kurz" aria-label="Umkreis der Abfrage"
        .value=${z(String(en))} @change=${d=>{en=P(d)??250}}> m</label>
      <button @click=${Si}>${n?"Neu abfragen":"Abfragen"}</button>
    </div>`;if(!n)return t;const i=n.gegenprobe,l=i.anzahl>0&&(i.lage_max??0)<=1&&(i.gok_max??0)<=.5,r=n.treffer.slice(0,60),o=n.treffer.filter(d=>d.uebernehmbar).length;return a`
    ${t}
    <p class="klein">${n.treffer.length} Bohrungen im Umkreis von ${G(n.radius,0)} m · ${n.zeit}</p>
    ${i.anzahl?a`<p class=${`klein ${l?"ok":"warnung"}`}>${l?"✓":"⚠"} ${i.anzahl} Bohrungen des Gutachtens auch
      beim Land: Lage ≤ ${G(i.lage_max)} m${i.gok_max!==null?a`, GOK ≤ ${G(i.gok_max)} m`:u}${l?"":" – Lage und GOK prüfen"}</p>`:u}
    ${n.fehler.map(d=>a`<p class="warnung klein">${d.dienst}: ${d.fehler}</p>`)}
    ${wt(n.portale)}
    ${r.length?a`
      <table class="tabelle kompakt sgd">
        <thead><tr><th></th><th>Bohrung</th><th class="zahl">Abstand</th><th class="zahl">GOK</th><th class="zahl">Teufe</th><th>Schichten</th></tr></thead>
        <tbody>
          ${r.map(d=>{const h=`${d.dienst}/${d.id}`;return a`<tr class=${d.gutachten?"doppelt":""}>
              <td>${d.uebernehmbar?a`<input type="checkbox" aria-label=${`${d.name} übernehmen`} .checked=${J.has(h)}
                @change=${c=>{c.target.checked?J.add(h):J.delete(h),m()}}>`:u}</td>
              <td title=${`${d.dienst} · ID ${d.id}${d.datum?` · ${d.datum}`:""}`}>${d.name}</td>
              <td class="zahl">${G(d.abstand,0)}</td>
              <td class="zahl">${G(d.gok)}</td>
              <td class="zahl">${G(d.teufe,1)}</td>
              <td class="klein">${_i(d)}</td>
            </tr>`})}
        </tbody>
      </table>
      ${n.treffer.length>r.length?a`<p class="leise klein">… und ${n.treffer.length-r.length} weitere (Umkreis verkleinern)</p>`:u}`:u}
    ${o?a`<button class="primaer" ?disabled=${!J.size} @click=${yi}>
      Ausgewählte übernehmen (${J.size})</button>
      <p class="leise klein">Nur Bohrungen mit Schichtdaten in BoreholeML (NRW, Baden-Württemberg, Hamburg); sie kommen mit Quelle und Lizenz ins Projekt.</p>`:u}
    ${Gi(n)}
    ${n.quellen.map(d=>a`<p class="leise klein">Quelle: ${d.namensnennung} · <a href=${d.beleg} target="_blank" rel="noopener">Dienst</a></p>`)}
    <button class="link klein" @click=${async()=>{const d=await v(()=>k.sgdVerwerfen(s.sig));d&&(O(d),m())}}>Abfrage verwerfen</button>`}function Ei(e){const n=s.viewer;n&&(!e.unterlage||e.unterlage.kalibrierung?.gesperrt||!S?n.editor.hilfsmarken({}):n.editor.hilfsmarken({strecke:S.massArt==="strecke"?[S.p1,S.p2]:[],hoehe:S.hoeheArt==="strecke"?[S.h1,S.h2]:[],bezug:S.bezug}))}let Dn=!1;function Ni(e){const n=e.standort;return W(a`Standort ${p("standort")}`,a`
    <p class="klein"><b>${G(n.x,1)} / ${G(n.y,1)}</b> · EPSG:${n.epsg}</p>
    <p class="leise klein">Georeferenziert über den Punkt: kein Lageplan, keine Kalibrierung – die Bohrungen der Länder
      kommen mit ihren Koordinaten. Ein Gutachten dazu (Schritt Start) wird ein neues Projekt mit Lageplan.</p>
    ${Zn(n.dienste)}`)}let Mn=!1;function Ai(e){const n=e.viewer.bohrungen.length,t=e.viewer.bohrungen.filter(i=>i.x===null).length;return e.standort?a`<p class="stand-satz ok">Standort ${Math.round(e.standort.x)} / ${Math.round(e.standort.y)} · EPSG:${e.standort.epsg}
      ${n?a` · ${n} Bohrungen der Länder`:a` · <span class="leise">Bohrungen der Länder unten abfragen</span>`}</p>`:n?t?a`<p class="stand-satz warn">${t} von ${n} Bohrungen ohne Lage – auf dem Plan setzen oder Koordinaten eingeben</p>`:a`<p class="stand-satz ok">✓ Alle ${n} Bohrungen haben eine Lage${e.lage_modus==="reihe"?" (Reihe)":""}
      – jetzt mit den Bohrungen der Länder vergleichen</p>`:u}function Pi(){const e=s.z;at(e),Ei(e);const n=e.lage_modus!=="reihe"&&e.unterlage?.art==="plan"&&!!e.unterlage.kalibrierung?.gesperrt;s.punktModus&&!n&&(s.punktModus=!1),s.viewer?.editor.punktModusSetzen(s.punktModus),Dn||(Dn=!0,window.addEventListener("keydown",r=>{r.key==="Escape"&&s.schritt==="lage"&&s.punktModus&&Te(!1)}));const t=e.viewer.bohrungen.length>0&&e.viewer.bohrungen.every(r=>r.x!==null),i=e.lage_modus==="koordinaten"&&t&&!e.unterlage,l=Mn||!!(e.gelaende||e.gebaeude);return a`
    <div class="app-panel links">
      ${Ai(e)}
      ${e.standort?Ni(e):a`
        ${W(a`Lage der Bohrungen ${p("lage_art")}`,a`
          <div class="umschalter">
            <label><input type="radio" name="lagemodus" .checked=${e.lage_modus==="koordinaten"}
              @change=${()=>b([{op:"lage_modus",wert:"koordinaten"}])}> Koordinaten (Lageplan)</label>
            <label><input type="radio" name="lagemodus" .checked=${e.lage_modus==="reihe"}
              @change=${()=>b([{op:"lage_modus",wert:"reihe"}])}> Reihe (Längsschnitt)</label>
          </div>`)}
        ${W(a`Unterlage ${p("unterlage")}`,gi(e),!i)}
        ${e.unterlage?W(a`Kalibrieren`,hi(e)):u}
        ${W(a`Bohrungen setzen`,pi(e),!i)}`}
      ${W(a`Vergleich mit Bohrungen der Länder${e.sgd?.gegenprobe.anzahl?" ✓":""} ${p("sgd")}`,Li(e))}
      <details class="erweitert" ?open=${l}
        @toggle=${r=>{Mn=r.target.open}}>
        <summary>Erweitert <span class="leise klein">Gelände · Gebäude · Darstellung</span></summary>
        ${W(a`Gelände (DGM)${e.gelaende?.pruefung?.warnungen.length?" ⚠":e.gelaende?" ✓":""} ${p("gelaende")}`,Bi(e),!!e.gelaende)}
        ${W(a`Gebäude (LoD2)${e.gebaeude?" ✓":""} ${p("gebaeude")}`,Mi(e),!!e.gebaeude)}
        ${W(a`Darstellung`,a`
          <label class="inline">Ø Bohrsäulen ${p("durchmesser")}
            <input type="number" step="0.1" min="0" class="kurz" placeholder=${`auto ${G(e.durchmesser_auto,1)}`}
              .value=${z(e.durchmesser===null?"":String(e.durchmesser))}
              @change=${r=>b([{op:"durchmesser",wert:P(r)}])}> m</label>
          <p class="leise klein">Je Bohrung im Schritt Bohrungen (Ø Säule). Leer = automatisch nach Modellgröße.</p>`,!1)}
      </details>
      ${e.hinweise.length?a`<div class="hinweisliste">${e.hinweise.map(r=>a`<p class="klein">ℹ ${r}</p>`)}</div>`:u}
    </div>`}const E=(e,n=2)=>e==null?"–":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n}),rt={idw:"IDW",tps:"Dünnplatten-Spline",implizit:"implizit (GemPy)"};let ye=null,st="",Ln=!1,C={x:"",y:""},hn=null;async function Ki(){const e=s.sig;if(!e)return;const n=await v(()=>k.analyse(e,100),"Kreuzprobe und Unsicherheit werden gerechnet …");n&&(ye=n,st=s.modell?.schluessel??"",hn=null,n.mitte&&!C.x&&(C={x:String(n.mitte[0]),y:String(n.mitte[1])}),m())}async function lt(){const e=s.sig,n=Number(C.x.replace(",",".")),t=Number(C.y.replace(",","."));if(!e||!Number.isFinite(n)||!Number.isFinite(t))return;const i=await v(()=>k.analysePunkt(e,n,t),"Virtuelle Bohrung …");i&&(hn=i,m())}function Ti(e){const n=e.kreuzprobe;return a`
    <table class="tabelle kompakt">
      <thead><tr><th>Methode</th><th title="mittlerer Fehler der Schichtgrenzen an der weggelassenen Bohrung">mittl. Fehler [m]</th>
        <th>max. [m]</th><th>Grenzen</th></tr></thead>
      <tbody>${Object.entries(n.methoden).map(([t,i])=>a`
        <tr class=${t===n.methode_modell?"gewaehlt":""}>
          <td>${rt[t]??t}${t===n.methode_modell?a` <span class="leise klein">(Modell)</span>`:u}${t===n.beste?a` <b title="sagt die Bohrungen am besten voraus">★</b>`:u}</td>
          <td class="zahl">${E(i.gesamt.mae)}</td><td class="zahl">${E(i.gesamt.max)}</td><td class="zahl">${i.gesamt.n}</td>
        </tr>`)}</tbody>
    </table>`}function ji(e){const n=e.unsicherheit,t=e.kreuzprobe.methoden[e.kreuzprobe.methode_modell];return a`
    <table class="tabelle kompakt">
      <thead><tr><th>Einheit</th>
        <th title="mittlerer Fehler der Unterkante in der Kreuzprobe">Kreuzprobe [m]</th>
        <th title="Streuung der Unterkante im Mittel über die Fläche (± σ)">σ Unterkante [m]</th>
        <th title="95 % der Fläche liegen darunter">σ 95 % [m]</th>
        <th title="falsch als vorhanden / fehlend vorhergesagt">Ausdehnung</th>
        <th title="Volumen mit 5 %- und 95 %-Wert aus der Messung der Grenzen">Volumen [m³]</th>
        <th title="größte Abweichung der Unterkante zur anderen Interpolation">anders interpoliert [m]</th></tr></thead>
      <tbody>${n.einheiten.map((i,l)=>{const r=t?.einheiten[l],o=r?r.praesenz.falsch_vorhanden+r.praesenz.falsch_fehlend:0;return a`<tr>
          <td>${i.name}</td>
          <td class="zahl">${r?.n?E(r.mae):a`<span class="leise">–</span>`}</td>
          <td class="zahl">${i.unterkante_bezifferbar?E(i.sigma_mittel_m):a`<span class="leise" title="keine Bohrung erreicht die Unterkante">offen</span>`}</td>
          <td class="zahl">${i.unterkante_bezifferbar?E(i.sigma_p95_m):"–"}</td>
          <td class="zahl ${o?"warn":""}">${o?`${o} ×`:"✓"}</td>
          <td class="zahl klein">${Math.round(i.volumen_m3.modell).toLocaleString("de-DE")}${i.volumen_m3.p5!==null?a`<br><span class="leise">${Math.round(i.volumen_m3.p5).toLocaleString("de-DE")}–${Math.round(i.volumen_m3.p95).toLocaleString("de-DE")}</span>`:u}</td>
          <td class="zahl">${E(i.methoden_differenz_m.max)}</td>
        </tr>`})}</tbody>
    </table>`}function Oi(e){const n=e.vorschlaege??[];return n.length?a`
    <h4>Wo die nächste Bohrung am meisten bringt ${p("erkundung")}</h4>
    <table class="tabelle kompakt vorschlag">
      <thead><tr><th>#</th><th>Rechtswert</th><th>Hochwert</th><th>Grund</th><th title="nächste vorhandene Bohrung">Abstand [m]</th><th></th></tr></thead>
      <tbody>${n.map((t,i)=>a`<tr>
        <td>${i+1}</td><td class="zahl">${E(t.x,1)}</td><td class="zahl">${E(t.y,1)}</td><td class="klein">${t.grund}</td>
        <td class="zahl">${E(t.abstand_naechste_bohrung_m,0)}</td>
        <td><button class="link" @click=${()=>{C={x:String(t.x),y:String(t.y)},lt()}}>virtuell bohren</button></td></tr>`)}</tbody>
    </table>
    <p class="leise klein">Ein Vorschlag aus der Unsicherheit des Modells – Zugang, Leitungen und Baufeld kennt es nicht.</p>`:u}function Fi(e){const n=hn;return a`
    <h4>Virtuelle Bohrung ${p("virtuell")}</h4>
    <div class="zeile knopfzeile">
      <label class="inline">Rechtswert <input class="mittel" .value=${C.x} @input=${t=>{C.x=t.target.value}}></label>
      <label class="inline">Hochwert <input class="mittel" .value=${C.y} @input=${t=>{C.y=t.target.value}}></label>
      <button @click=${lt}>Bohren</button>
    </div>
    <p class="leise klein">Im System der Bohrungen${e.epsg?` (EPSG ${e.epsg})`:""}; vorbelegt mit der Mitte des Modells.</p>
    ${n?.fehler?a`<p class="warn">${n.fehler}</p>`:u}
    ${n&&!n.fehler?a`
      <p class="klein">GOK ${E(n.gok_nhn)} m NHN · ${E(n.abstand_m,1)} m von ${n.naechste_bohrung} · <span class="leise">${n.herkunft}</span></p>
      <table class="tabelle kompakt virtuell">
        <thead><tr><th>Tiefe [m]</th><th>Einheit</th><th>Unterkante [m NHN]</th><th>± σ [m]</th><th>95 % [m NHN]</th></tr></thead>
        <tbody>${n.schichten.map(t=>a`<tr>
          <td class="zahl">${E(t.tiefe_oben_m)}–${E(t.tiefe_unten_m)}</td><td>${t.einheit}</td>
          <td class="zahl">${E(t.unten_nhn)}${t.unterkante_offen?a` <span class="leise klein">offen</span>`:u}</td>
          <td class="zahl">${E(t.sigma_unten_m)}</td>
          <td class="zahl klein">${t.unten_95_nhn?`${E(t.unten_95_nhn[0])} … ${E(t.unten_95_nhn[1])}`:"–"}</td></tr>`)}</tbody>
      </table>
      ${n.hinweise.map(t=>a`<p class="leise klein">${t}</p>`)}`:u}`}function Ri(){const e=s.modell;if(!e?.bericht)return u;const n=ye&&st===e.schluessel?ye:null,t=ye&&!n,i=n;return a`
    <details class="erweitert karte analyse" ?open=${Ln||!!i}
      @toggle=${l=>{Ln=l.target.open}}>
      <summary>Ground Analysis ${p("analyse")} <span class="leise klein">Kreuzprobe · Unsicherheit · virtuelle Bohrung</span></summary>
      <div class="zeile knopfzeile">
        <button class=${i?"":"primaer"} @click=${Ki}>${i?"Neu rechnen":"Analyse rechnen"}</button>
        ${t?a`<span class="warn klein">Das Modell hat sich geändert – neu rechnen.</span>`:u}
      </div>
      ${i?.fehler?a`<p class="warn">${i.fehler}</p>`:u}
      ${i&&!i.fehler?a`
        <h4>Kreuzprobe <span class="leise klein">(${i.kreuzprobe.bohrungen} Bohrungen, je eine weggelassen)</span></h4>
        ${Ti(i)}
        ${[...i.kreuzprobe.hinweise,...i.unsicherheit.hinweise].map(l=>a`<p class="hinweis klein">⚑ ${l}</p>`)}
        <h4>Unsicherheit je Einheit <span class="leise klein">(${i.unsicherheit.laeufe} Läufe, ${rt[i.unsicherheit.methode]??i.unsicherheit.methode})</span></h4>
        ${ji(i)}
        <details class="klein"><summary class="leise">Annahmen</summary>
          <ul>${i.unsicherheit.annahmen.map(l=>a`<li>${l}</li>`)}</ul></details>
        ${Oi(i)}
        ${Fi(i)}`:u}
    </details>`}let he=0,ee="",ot="";const Ve=e=>e.replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]);async function Hi(){const e=s.sig;if(!e||!s.viewer)return;const n=await v(()=>k.analyseFlaeche(e,he),"Unsicherheit wird gerechnet …");if(n){if(n.fehler){s.viewer.meldung(n.fehler,6e3);return}s.viewer.unsicherheit({name:n.name,punkte:n.punkte,dreiecke:n.dreiecke,sigma:n.sigma,sigma_max:n.sigma_max}),ee=n.name,ot=s.modell?.schluessel??"",n.hinweis&&s.viewer.meldung(n.hinweis,6e3),m()}}function Ii(){s.viewer?.unsicherheit(null),ee="",m()}let $e=null,ut="";async function Vi(){const e=s.sig;if(!e||!s.viewer)return;const n=await v(()=>k.analyseGrundwasser(e),"Grundwasserfläche …");if(n){if(n.fehler){s.viewer.meldung(n.fehler,6e3);return}$e=n,ut=s.modell?.schluessel??"",s.viewer.grundwasser(n.flaeche??null),n.flaeche||s.viewer.meldung(n.hinweise?.[0]??"keine Grundwasserfläche",6e3),m()}}function Wi(){s.viewer?.grundwasser(null),$e=null,m()}function Ui(){$e&&ut!==(s.modell?.schluessel??"")&&(s.viewer?.grundwasser(null),$e=null);const e=$e,n=(t,i=2)=>t.toLocaleString("de-DE",{minimumFractionDigits:i,maximumFractionDigits:i});return a`
    <div class="zeile">
      <button @click=${Vi}>Grundwasserfläche zeigen</button>${p("grundwasser")}
      ${e?a`<button class="link" @click=${Wi}>Grundwasser ausblenden</button>`:u}
    </div>
    ${e?a`<div class="klein grundwasser">
      <p>${e.gemessen} gemessene${e.trocken?`, ${e.trocken} trockene`:""} von ${e.staende?.length??0} Bohrungen
        ${e.flaeche?a` · ${n(e.flaeche.z_min)} bis ${n(e.flaeche.z_max)} m NHN`:u}
        ${e.kreuzprobe?a` · Kreuzprobe ⌀ ${n(e.kreuzprobe.mae_m)} m, max. ${n(e.kreuzprobe.max_m)} m`:u}</p>
      ${(e.aus_dem_text??[]).length?a`<p>Im Text des Gutachtens (nicht in der Fläche):
        ${e.aus_dem_text.map((t,i)=>a`${i?" · ":""}<span title=${t.evidence}>${t.kind} ${n(t.nhn)} m NHN
          (S. ${t.page+1})</span>`)}</p>`:u}
      ${(e.hinweise??[]).length?a`<ul class="hinweise">${e.hinweise.map(t=>a`<li>${t}</li>`)}</ul>`:u}
    </div>`:u}`}async function Ci(){const e=s.sig,n=s.viewer;if(!e||!n)return;const t=await n.punktWaehlen();if(!t)return;const i=await v(()=>k.analysePunkt(e,t.e,t.n),"Virtuelle Bohrung …");if(!i)return;if(i.fehler){n.meldung(i.fehler,6e3);return}const l=(o,d=2)=>o==null?"–":o.toLocaleString("de-DE",{minimumFractionDigits:d,maximumFractionDigits:d}),r=i.schichten.map(o=>`<tr><td>${l(o.tiefe_oben_m)}–${l(o.tiefe_unten_m)} m</td><td>${Ve(o.einheit)}</td>
    <td>${o.sigma_unten_m===null?o.unterkante_offen?"offen":"–":`± ${l(o.sigma_unten_m)} m`}</td></tr>`).join("");n.tafel("Virtuelle Bohrung",`<p>${l(i.x,1)} / ${l(i.y,1)} · GOK ${l(i.gok_nhn)} m NHN · ${l(i.abstand_m,1)} m von ${Ve(i.naechste_bohrung??"")}</p>
    <table><tr><th>Tiefe</th><th>Einheit</th><th>Unterkante</th></tr>${r}</table>
    <p><i>${Ve(i.herkunft??"")}</i></p>`)}function Zi(){const e=s.modell?.bericht;return!e||s.modell?.fehler?u:(he>=e.einheiten.length&&(he=0),ee&&ot!==(s.modell?.schluessel??"")&&(s.viewer?.unsicherheit(null),ee=""),a`
    <section class="abschnitt-flach analyse-viewer">
      <h3>Ground Analysis im Viewer ${p("analyse")}</h3>
      <div class="zeile">
        <select @change=${n=>{he=Number(n.target.value)}}>
          ${e.einheiten.map((n,t)=>a`<option value=${t} .selected=${t===he}>${n.name}</option>`)}
        </select>
        <button @click=${Hi}>Unsicherheit zeigen</button>
        ${ee?a`<button class="link" @click=${Ii}>Unsicherheit ausblenden</button>`:u}
      </div>
      ${ee?a`<p class="leise klein">Gezeigt: Unterkante ${ee}, gefärbt nach σ (grün sicher, rot unsicher).</p>`:u}
      <div class="zeile"><button @click=${Ci}>Virtuelle Bohrung: Punkt im Viewer wählen</button>${p("virtuell")}</div>
      ${Ui()}
    </section>`)}const qi={wichte:"γ [kN/m³]",wichte_auftrieb:"γ′ [kN/m³]",reibungswinkel:"φ′ [°]",kohaesion:"c′ [kN/m²]",kohaesion_undrainiert:"cu [kN/m²]",steifemodul:"Es [MN/m²]"},Ji={wassergehalt:"w",wassergehalt_korrigiert:"w (korr.)",fliessgrenze:"wL",ausrollgrenze:"wP",plastizitaetszahl:"IP",konsistenzzahl:"IC",gluehverlust:"Vgl",kalkgehalt:"VCa",trockendichte:"ρd",proctordichte:"ρPr",optimaler_wassergehalt:"wPr",cbr:"CBR",kf:"kf",ton:"T",schluff:"U",sand:"S",kies:"G"};let Ge=null,En="",Nn=null;async function Qi(){const e=s.sig;if(!e)return;const n=`${e}|${s.modell?.schluessel??""}|${JSON.stringify(s.z?.bodenkennwerte??{})}`;En!==n&&(En=n,Ge=await v(()=>k.bodenkennwerte(e))??null,m())}function An(e){return b([{op:"bodenkennwerte",zuordnung:e}])}const fe=e=>e.toLocaleString("de-DE",{maximumFractionDigits:2});function Pn(e){return Object.entries(e).map(([n,t])=>a`<span class="kw" title=${t.text}>${qi[n]??n}
    ${t.min!==void 0?t.min===t.max?fe(t.min):`${fe(t.min)}–${fe(t.max)}`:t.text}${t.hinweis?" ⚑":""}</span>`)}function Xi(){if(!s.modell?.bericht)return u;Qi();const e=Ge&&!Ge.fehler?Ge:null;if(!e||!e.zeilen.length&&!e.labor?.proben)return u;const n=s.z?.bodenkennwerte??{},t=Nn??Object.keys(n).length>0,i=Object.fromEntries(Object.entries(e.vorschlag).filter(([,r])=>r.ref).map(([r,o])=>[r,o.ref])),l=r=>e.zeilen.find(o=>o.ref===r);return a`
    <details class="erweitert karte bodenkennwerte" .open=${z(t)}
      @toggle=${r=>{Nn=r.target.open,m()}}>
      <summary>Bodenkennwerte aus dem Gutachten <span class="leise klein">${e.zeilen.length} Zeilen${e.labor?.proben?`, ${e.labor.proben} Laborproben`:""}${Object.keys(n).length?`, ${Object.keys(n).length} zugeordnet`:""}</span></summary>
      <p class="klein leise">Werte des Gutachters (Tabelle im Bericht), nicht von GroundTwin festgelegt.
        ${p("bodenkennwerte")}</p>
      ${!Object.keys(n).length&&Object.keys(i).length?a`
        <div class="hb-vorschlag"><p class="klein"><b>Vorschlag</b></p>
          <table class="tabelle kompakt"><tbody>${e.einheiten.map(r=>a`<tr><td><b>${r}</b></td>
            <td>${e.vorschlag[r]?.ref?l(e.vorschlag[r].ref)?.bezeichnung||"(ohne Bezeichnung)":"–"}</td>
            <td class="leise klein">${e.vorschlag[r]?.grund??""}</td></tr>`)}</tbody></table>
          <button @click=${()=>An(i)}>Vorschlag übernehmen</button>
        </div>`:u}
      ${e.zeilen.length?a`<table class="tabelle kompakt">
        <thead><tr><th>Einheit</th><th>Zeile im Gutachten</th></tr></thead>
        <tbody>${e.einheiten.map(r=>a`<tr><td>${r}</td><td>
          <select @change=${o=>{const d=o.target.value,h={...n};d?h[r]=d:delete h[r],An(Object.keys(h).length?h:null)}}>
            <option value="" .selected=${!n[r]}>– keine –</option>
            ${e.zeilen.map(o=>a`<option value=${o.ref} .selected=${n[r]===o.ref}>
              S. ${o.seite+1}: ${(o.bezeichnung||"(ohne Bezeichnung)").slice(0,60)}</option>`)}
          </select>
          ${n[r]&&l(n[r])?a`<div class="klein">${Pn(l(n[r]).werte)}</div>`:u}
        </td></tr>`)}</tbody>
      </table>`:u}
      ${e.labor?.proben?a`<h4 class="klein">Laborwerte (${e.labor.proben} Proben aus den Anlagen, gemessen)</h4>
        <table class="tabelle kompakt"><tbody>${Object.entries(e.labor.je_einheit).map(([r,o])=>a`<tr>
          <td>${r}</td><td>${Object.entries(o).map(([d,h])=>a`<span class="kw">${Ji[d]??d} ${h.text}</span>`)}</td>
        </tr>`)}</tbody></table>
        ${e.labor.ohne_schicht.length?a`<p class="klein warn">An keiner Schicht des Modells:
          ${e.labor.ohne_schicht.map(r=>`${r.bohrungen.join("+")} ${fe(r.von)}–${fe(r.bis)} m`).join("; ")}</p>`:u}`:u}
      ${e.zeilen.length?a`<details class="klein"><summary>Alle Zeilen aus dem Gutachten</summary>
        <table class="tabelle kompakt"><tbody>${e.zeilen.map(r=>a`<tr>
          <td class="leise">S. ${r.seite+1}</td><td>${r.bezeichnung||"(ohne Bezeichnung)"}</td>
          <td>${Pn(r.werte)}${r.hinweise.length?a`<div class="leise">⚑ ${r.hinweise.join("; ")}</div>`:u}</td>
        </tr>`)}</tbody></table>
      </details>`:u}
    </details>`}let U=null,We=!1,_="DIN 18300",Ue=null;async function Kn(){U||We||(We=!0,U=await v(()=>k.homogenbereicheDaten())??null,We=!1,m())}let q=null,an="";async function Tn(){const e=s.sig;if(!e)return;const n=`${_}|${s.modell?.schluessel??""}`;an!==n&&(an=n,q=await v(()=>k.hbVorschlag(e,_))??null,m())}let ge=null,jn="";async function Yi(){const e=s.sig;if(!e)return;const n=`${_}|${s.modell?.schluessel??""}|${JSON.stringify(s.z?.homogenbereiche?.[_]??{})}`;jn!==n&&(jn=n,ge=await v(()=>k.hbKennwerte(e,_))??null,m())}function ie(e){return b([{op:"homogenbereiche",atv:_,zuordnung:e}])}function ea(){const e=s.modell?.bericht;if(!e)return u;const n=s.z?.homogenbereiche??{},t=n[_]??{},i=e.einheiten.map(g=>g.name),l=Ue??Object.keys(n).length>0;l&&Kn();const r=U?U.kennwerte.filter(g=>U.matrix[_]?.[g.nr]):[],o=[];for(const g of i){const w=t[g];if(!w)continue;let y=o.find($=>$.name===w);y||o.push(y={name:w,einheiten:[]}),y.einheiten.push(g)}l&&!Object.keys(t).length&&Tn();const d=q&&!q.fehler&&q.atv===_?q:null;l&&Yi();const h=ge&&!ge.fehler&&ge.atv===_?ge:null,c=Object.keys(t).filter(g=>!i.includes(g)),B=i.filter(g=>!t[g]);return a`
    <details class="erweitert karte homogenbereiche" .open=${z(l)}
      @toggle=${g=>{Ue=g.target.open,Ue&&Kn()}}>
      <summary>Homogenbereiche (VOB/C) <span class="leise klein">${Object.keys(n).length?Object.keys(n).join(", "):"Einheiten je Gewerk zuordnen"}</span></summary>
      <div class="einstellung">
        <span>Gewerk (ATV) ${p("homogenbereiche")}</span>
        <select @change=${g=>{_=g.target.value,q=null,m()}}>
          ${(U?.atv??[{code:"DIN 18300",gewerk:"Erdarbeiten"}]).map(g=>a`
            <option value=${g.code} .selected=${g.code===_}>${g.code} ${g.gewerk}${n[g.code]?" ✓":""}</option>`)}
        </select>
      </div>
      ${(()=>{const g=U?.atv.find(w=>w.code===_);return g?g.geprueft?a`<p class="leise klein">Kennwerte gegen den Volltext ${_}:${g.geprueft.ausgabe} geprüft.</p>`:a`<p class="klein warn">Kennwerte von ${_} nur aus der Abbildung der Matrix gelesen, nicht gegen den
              Volltext der ATV geprüft.</p>`:u})()}
      ${d?.gutachten&&!Object.keys(t).length?a`
        <div class="hb-vorschlag">
          <p class="klein"><b>Bereiche des Gutachtens für ${_}</b></p>
          <table class="tabelle kompakt">
            <tbody>${d.gutachten.bereiche.map(g=>a`<tr><td><b>${g.name}</b> ${g.titel}
              <div class="leise klein">${g.bodengruppen.join(", ")}${g.seite!==void 0?` · S. ${g.seite+1}`:""}</div></td>
              <td>${g.einheiten.length?g.einheiten.join(", "):a`<span class="warn">keine Einheit des Modells</span>`}</td>
              <td class="leise klein">${g.einheiten.length?g.grund:""}</td></tr>`)}</tbody>
          </table>
          ${d.gutachten.einheiten_ohne_bereich.length?a`<p class="klein warn">Ohne Bereich des Gutachtens:
            ${d.gutachten.einheiten_ohne_bereich.map(g=>`${g.einheit} (${g.grund})`).join("; ")}</p>`:u}
          <button @click=${()=>ie(d.gutachten.zuordnung)}>Bereiche des Gutachtens übernehmen</button>
          <span class="leise klein">danach je Einheit änderbar</span>
        </div>`:u}
      ${d&&!Object.keys(t).length?a`
        <div class="hb-vorschlag">
          <p class="klein"><b>${d.gutachten?"Eigener Vorschlag":"Vorschlag"} für ${_}</b> <span class="leise">(${d.stufe}: ${d.regel})</span></p>
          <table class="tabelle kompakt">
            <tbody>${d.bereiche.map(g=>a`<tr><td><b>${g.name}</b></td><td>${g.einheiten.join(", ")}</td>
              <td class="leise klein">${g.grund}</td></tr>`)}</tbody>
          </table>
          <button @click=${()=>ie(d.zuordnung)}>Vorschlag übernehmen</button>
          <span class="leise klein">danach je Einheit änderbar</span>
        </div>`:u}
      <table class="tabelle kompakt hb-zuordnung">
        <thead><tr><th>Einheit</th><th>Homogenbereich</th></tr></thead>
        <tbody>${e.einheiten.map(g=>a`<tr>
          <td><span class="farbfeld" style=${`background:${g.farbe}`}></span> ${g.name}</td>
          <td><input class="kurz" list="hb-namen" placeholder="–" .value=${z(t[g.name]??"")}
            @change=${w=>{const y=w.target.value.trim(),$={...t};y?$[g.name]=y:delete $[g.name],ie(Object.keys($).length?$:null)}}></td></tr>`)}</tbody>
      </table>
      <datalist id="hb-namen">${o.map(g=>a`<option value=${g.name}></option>`)}</datalist>
      <div class="zeile knopfzeile">
        <button class="link" @click=${()=>ie(Object.fromEntries(i.map((g,w)=>[g,`B${w+1}`])))}
          title="Je Einheit ein eigener Bereich (B1, B2, … von oben); zusammenfassen durch gleiche Namen">Vorschlag: je Einheit ein Bereich</button>
        <button class="link" @click=${async()=>{an="",await Tn(),q?.zuordnung&&await ie(q.zuordnung)}}
          title="Einheiten, die sich für dieses Gewerk gleich verhalten, in einem Bereich (Begründung oben, wenn noch nichts zugeordnet ist)">Vorschlag für ${_}</button>
        ${Object.keys(t).length?a`<button class="link" @click=${()=>ie(null)}>Zuordnung ${_} löschen</button>`:u}
      </div>
      ${c.length?a`<p class="warn klein">Zugeordnet, aber nicht mehr im Modell: ${c.join(", ")}</p>`:u}
      ${o.length?a`
        <p class="klein">${o.map(g=>a`<b>${g.name}</b>: ${g.einheiten.join(", ")}<br>`)}
          ${B.length?a`<span class="warn">ohne Bereich: ${B.join(", ")}</span>`:u}</p>`:u}
      ${r.length?a`
        <h4>Kennwerte für ${_} (${r.length})</h4>
        <ul class="klein hb-kennwerte">${r.map(g=>{const w=U.matrix[_][g.nr];return a`<li>${g.nr} ${g.name}${w!=="erforderlich"?a` <span class="leise">(${w})</span>`:u}</li>`})}</ul>
        <p class="leise klein">Quelle der Matrix: ${U.quelle}</p>`:u}
      ${h?a`
        <h4>Aus den Beschreibungen ${p("hb_kennwerte")}</h4>
        ${h.bereiche.map(g=>a`
          <details class="hb-werte">
            <summary><b>${g.name}</b>${g.ohne_bereich?a` <span class="leise">(ohne Bereich)</span>`:u}
              <span class="leise klein">${g.einheiten.join(", ")} · ${g.belegt} von ${g.verlangt} Kennwerten angesprochen ·
                ${g.schichten} Schichten</span></summary>
            <table class="tabelle kompakt">
              <tbody>${g.kennwerte.map(w=>a`<tr>
                <td>${w.nr} ${w.name}</td>
                <td class=${w.wert?"":"leise"}>${w.wert??"offen – nicht im Extrakt"}</td></tr>`)}</tbody>
            </table>
          </details>`)}
        ${h.sondierung_hinweise?.length?a`<ul class="klein warnung hb-sondierung">${h.sondierung_hinweise.map(g=>a`<li>${g}</li>`)}</ul>`:u}
        <p class="leise klein">Ansprache aus den Schichtbeschreibungen mit dem Anteil der Schichten; Laborwerte und
          Sondierungen (N10, q_c je Bereich, nur mit Lage und GOK) als Messwerte, nicht eingestuft. Offene Kennwerte
          stehen im Text oder in den Anlagen des Gutachtens. Das IFC trägt beides je Bereich.</p>`:u}
      <div class="einstellung">
        <span>IFC-Modell</span>
        <label class="inline"><input type="radio" name="hb-modell" .checked=${!s.z?.hb_modell}
          @change=${()=>b([{op:"hb_modell",wert:null}])}> Einheiten</label>
        ${Object.keys(n).map(g=>a`<label class="inline"><input type="radio" name="hb-modell"
          .checked=${s.z?.hb_modell===g} @change=${()=>b([{op:"hb_modell",wert:g}])}>
          Homogenbereiche ${g}</label>`)}
      </div>
      <p class="leise klein">Mit Einheiten trägt jede Einheit und jede Bodenschicht der Bohrsäulen ein Pset je ATV
        (CPset_Homogenbereich_…). Mit Homogenbereichen besteht das Modell aus den Bereichen (gleiche Körper, je Bereich
        zusammengefasst).</p>
    </details>`}const j=(e,n=1)=>e==null?"–":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n});let ae="",Ce=null,On="",Fn=!1;function na(e){return!e||e.quelle!=="DGM"?"aus den GOK der Bohrungen":`aus dem DGM (an den Bohrungen auf die GOK, GOK − DGM bis ${j(Number(e.gok_minus_dgm_max_m),2)} m)`}function ta(){const e=s.z.einstellungen,n=(o,d)=>b([{op:"einstellungen",[o]:d}]),t=(o,d,h,c,B)=>{const g=e[o];return a`
      <div class="einstellung">
        <label class="inline"><input type="checkbox" .checked=${g===null} @change=${w=>n(o,w.target.checked?null:c)}> ${d} automatisch</label>${p(B)}
        ${g===null?u:a`<input type="number" step="any" class="kurz" .value=${z(String(g))}
          @change=${w=>n(o,Number(w.target.value))}> ${h}`}
      </div>`},i=s.modell?.bericht?.parameter??{},l=e.methode!=="idw"||e.puffer!==null||e.raster!==null||e.basis!==null||!e.gok_relativ||!e.gelaende_dgm||!!e.abschnitt_m,r=i.abschnitte;return a`
    <details class="erweitert karte" ?open=${Fn||l}
      @toggle=${o=>{Fn=o.target.open}}>
      <summary>Erweitert <span class="leise klein">Interpolation · Puffer · Raster · Basis · Gelände · Trasse</span></summary>
      <div class="einstellung">
        <span>Interpolation ${p("methode")}</span>
        <label class="inline"><input type="radio" name="methode" .checked=${e.methode==="idw"} @change=${()=>n("methode","idw")}> IDW</label>
        <label class="inline"><input type="radio" name="methode" .checked=${e.methode==="tps"} @change=${()=>n("methode","tps")}> Dünnplatten-Spline</label>
        <label class="inline" title=${s.info?.implizit?"GemPy: je Fläche ein Skalarfeld, Orientierung aus den Kontakten (docs/27)":"GemPy ist auf diesem Server nicht installiert (requirements-analyse.txt)"}><input
          type="radio" name="methode" ?disabled=${!s.info?.implizit&&e.methode!=="implizit"} .checked=${e.methode==="implizit"}
          @change=${()=>n("methode","implizit")}> Implizit (GemPy)</label>
      </div>
      ${e.methode==="implizit"?ia():u}
      ${t("puffer","Puffer","m",Number(i.puffer_m??20),"puffer")}
      ${t("raster","Raster","m",Number(i.raster_m??5),"raster")}
      ${t("basis","Modellbasis","m NHN",Math.floor(Number(i.basis_nhn??0)),"basis")}
      <div class="einstellung">
        <label class="inline"><input type="checkbox" .checked=${e.gok_relativ} @change=${o=>n("gok_relativ",o.target.checked)}> fehlende GOK: Gelände = 0 m</label>${p("gok_relativ")}
      </div>
      ${s.z.gelaende?a`<div class="einstellung">
        <label class="inline"><input type="checkbox" .checked=${e.gelaende_dgm} @change=${o=>n("gelaende_dgm",o.target.checked)}> Gelände aus dem DGM</label>${p("gelaende_dgm")}
      </div>`:u}
      <div class="einstellung">
        <label class="inline"><input type="checkbox" .checked=${!!e.abschnitt_m} @change=${o=>n("abschnitt_m",o.target.checked?1e3:null)}> Einheiten je Abschnitt entlang der Trasse</label>${p("abschnitt_m")}
        ${e.abschnitt_m?a`<input type="number" step="100" min="200" class="kurz" .value=${z(String(e.abschnitt_m))}
          @change=${o=>n("abschnitt_m",Number(o.target.value))}> m`:u}
      </div>
      ${r?.length?a`<p class="leise klein">Abschnitte: ${r.map(o=>`${o.name} ${j(o.von_m,0)}–${j(o.bis_m,0)} m (${o.bohrungen.length})`).join(" · ")}</p>`:u}
      ${i.raster_m!==void 0?a`<p class="leise klein">gerechnet: Puffer ${j(Number(i.puffer_m),0)} m · Raster ${j(Number(i.raster_m))} m ·
        Basis ${j(Number(i.basis_nhn),2)} m NHN · Fläche ${j(Number(i.flaeche_m2)/1e4,2)} ha ·
        Gelände ${na(i.gelaende)}</p>`:u}
    </details>`}function ia(){const e=s.modell?.bericht,n=e?.parameter?.orientierung??[];if(!e||!n.length)return a`<p class="leise klein">Orientierung je Einheit: nach dem Rechnen hier eingebbar.</p>`;const t={...s.z.einstellungen.orientierung??{}},i=(r,o,d)=>{const h=t[r]??{fallrichtung:NaN,fallwinkel:NaN},c=d.trim()===""?NaN:Number(d.replace(",",".")),B={...h,[o]:c};if(Number.isNaN(B.fallrichtung)&&Number.isNaN(B.fallwinkel))delete t[r];else if(Number.isNaN(B.fallrichtung)||Number.isNaN(B.fallwinkel)){t[r]=B;return}else t[r]=B;const g=Object.fromEntries(Object.entries(t).filter(([,w])=>!Number.isNaN(w.fallrichtung)&&!Number.isNaN(w.fallwinkel)));b([{op:"einstellungen",orientierung:Object.keys(g).length?g:null}])},l=(r,o,d,h)=>a`
    <input type="number" step="any" min="0" max=${o==="fallwinkel"?80:360} class="kurz" title=${h}
      placeholder="–" .value=${z(d===void 0||Number.isNaN(d)?"":String(d))}
      @change=${c=>i(r,o,c.target.value)}>`;return a`
    <div class="einstellung">
      <span>Orientierung je Einheit ${p("orientierung")}</span>
      <table class="klein orientierung">
        <thead><tr><th>Einheit</th><th>berechnet</th><th>Fallrichtung °</th><th>Fallwinkel °</th></tr></thead>
        <tbody>${n.map(r=>a`<tr>
          <td>${r.einheit}</td>
          <td class="leise">${r.quelle==="Eingabe"?"Eingabe":r.fallen_grad===null?r.quelle:`${j(r.fallen_grad,1)}°${r.fallrichtung_grad!=null?` nach ${j(r.fallrichtung_grad,0)}°`:""} (${r.quelle})`}</td>
          <td>${l(r.einheit,"fallrichtung",t[r.einheit]?.fallrichtung,"Fallrichtung: Azimut von Nord im Uhrzeigersinn")}</td>
          <td>${l(r.einheit,"fallwinkel",t[r.einheit]?.fallwinkel,"Fallwinkel gegen die Horizontale, 0–80°")}</td>
        </tr>`)}</tbody>
      </table>
    </div>`}function aa(){const e=s.modell?.bericht;if(!e)return u;const n=s.z.vorgabe??e.vorlage_einheiten,t=JSON.stringify(n);(!Ce||On!==t)&&(Ce=n.map(r=>({name:r.name,bodenarten:r.bodenarten.join(", ")})),On=t);const i=Ce,l=()=>b([{op:"vorgabe",wert:i.filter(r=>r.name.trim()).map(r=>({name:r.name.trim(),bodenarten:r.bodenarten.split(",").map(o=>o.trim()).filter(Boolean)}))}]);return a`
    <section class="karte">
      <h3>Einheiten festlegen ${p("einheiten")}</h3>
      <p class="leise klein">${s.z.vorgabe?"Vorgegeben (eigene Einheiten).":"Automatisch korreliert – hier umbenennen oder Bodenarten zusammenlegen."}</p>
      <table class="tabelle kompakt vorgabe">
        <colgroup><col class="pfeil"><col><col><col class="weg"></colgroup>
        <thead><tr><th></th><th>Einheit</th><th>Bodenarten (mit Komma)</th><th></th></tr></thead>
        <tbody>
          ${i.map((r,o)=>a`
            <tr>
              <td class="pfeile"><button class="symbol" ?disabled=${o===0} @click=${()=>{i.splice(o-1,0,...i.splice(o,1)),m()}}>▲</button><button
                class="symbol" ?disabled=${o===i.length-1} @click=${()=>{i.splice(o+1,0,...i.splice(o,1)),m()}}>▼</button></td>
              <td><input .value=${z(r.name)} @input=${d=>{r.name=d.target.value}}></td>
              <td><input .value=${z(r.bodenarten)} @input=${d=>{r.bodenarten=d.target.value}}></td>
              <td><button class="symbol" title="Zeile löschen" @click=${()=>{i.splice(o,1),m()}}>✕</button></td>
            </tr>`)}
        </tbody>
      </table>
      <div class="zeile knopfzeile">
        <button class="link" @click=${()=>{i.push({name:"",bodenarten:""}),m()}}>+ Zeile</button>
        <span class="fueller"></span>
        <button ?disabled=${!s.z.vorgabe} @click=${()=>b([{op:"vorgabe",wert:null}])}>Automatisch korrelieren</button>
        <button class="primaer" @click=${l}>Mit diesen Einheiten rechnen</button>
      </div>
    </section>`}function ra(){const e=s.modell,n=e?.bericht,t=n?.einheiten.find(i=>i.name===ae);return a`
    <div class="schritt-einheiten">
      <div class="spalte">
        ${aa()}
        ${ea()}
        ${Xi()}
        ${ta()}
      </div>
      <div class="spalte breit">
        ${s.rechnet?a`<div class="karte"><div class="kreisel klein"></div> Modell wird gerechnet …</div>`:u}
        ${e?.fehler?a`<div class="karte warnung">Noch kein Modell: ${e.fehler}
          <button class="link" @click=${()=>Z("lage")}>→ Lage setzen</button></div>`:u}
        ${n?a`
          <section class="karte">
            <h3>Einheiten (${n.einheiten.length})</h3>
            <table class="tabelle einheiten">
              <thead><tr><th></th><th>Einheit</th><th>Bodenarten</th><th>Volumen [m³]</th><th>max. Mächtigkeit [m]</th>
                <th title="in Bohrungen vorhanden / fehlt / unter der Endteufe">✓ / – / ?</th><th>Hinweise</th></tr></thead>
              <tbody>
                ${n.einheiten.map(i=>a`
                  <tr class=${i.name===ae?"gewaehlt":""} @click=${()=>{ae=ae===i.name?"":i.name,m()}}>
                    <td><span class="farbfeld" style=${`background:${i.farbe}`}></span></td>
                    <td><b>${i.name}</b></td>
                    <td>${i.bodenarten.join(", ")}</td>
                    <td class="zahl">${Math.round(i.volumen_m3).toLocaleString("de-DE")}</td>
                    <td class="zahl">${j(i.maechtigkeit_max_m,2)}</td>
                    <td class="zahl">${i.bohrungen.vorhanden.length} / ${i.bohrungen.fehlt.length} / ${i.bohrungen.unbekannt.length}</td>
                    <td class="klein">${i.hinweise.join("; ")}</td>
                  </tr>`)}
              </tbody>
            </table>
          </section>
          <section class="karte profil-karte">
            <h3>Einheiten je Bohrung <span class="leise klein">(m NHN, Klick wählt die Einheit)</span></h3>
            <div class="profil-scroll">${Ot(n,{hoehe:380,gewaehlt:ae,waehlen:i=>{ae=i,m()}})}</div>
          </section>
          ${t?a`
            <section class="karte">
              <h3><span class="farbfeld" style=${`background:${t.farbe}`}></span> ${t.name}: Beschreibungen aus dem PDF</h3>
              <table class="tabelle kompakt">
                <thead><tr><th>Bohrung</th><th>Tiefe [m]</th><th>Bodenart</th><th>Beschreibung</th></tr></thead>
                <tbody>${t.schichten.map(i=>a`
                  <tr><td>${i.bohrung}</td><td class="zahl">${j(i.von,2)}–${j(i.bis,2)}</td><td>${i.bodenart??"unklassifiziert"}</td>
                    <td>${i.beschreibung||a`<span class="leise">–</span>`}</td></tr>`)}</tbody>
              </table>
            </section>`:u}
          ${Ri()}`:u}
      </div>
    </div>`}let je="";async function sa(){const e=await v(()=>k.einchecken(s.sig,je));e&&(O(e.zustand),je="",N(`Eingecheckt: v${e.eintrag.nr} · ${e.eintrag.stand.bohrungen[0]}/${e.eintrag.stand.bohrungen[1]} Bohrungen geprüft`,"ok"),m())}let ct=null;async function la(){const e=window.open("","_blank"),n=await v(()=>k.uebergabe(s.sig),"Paket für GroundTunnel wird gepackt …");if(!n){e?.close();return}ct=n,e?e.location.href=n.ziel:window.location.href=n.ziel,N(`An GroundTunnel übergeben: ${n.uebersicht.bohrungen} Bohrungen, ${n.uebersicht.schichten} Schichten, ${n.uebersicht.sondierungen} Sondierungen`,"ok"),m()}function oa(){const e=s.z.pruefstand,n=ct?.uebersicht,t=e.bohrungen[1]-e.bohrungen[0];return a`
    <section class="abschnitt-flach familie-weiter">
      <h3><span class="familie-zeichen">⛏</span> Weiter in GroundTunnel ${p("groundtunnel")}</h3>
      <p class="klein leise">Bohrungen, Schichten mit ihrer Einheit, Sondierungen und das IFC gehen als Paket der Ground
        Family an den Vortrieb: GroundTunnel übernimmt sie als Eingaben (Bohrungen, Bohrprofile, Sondierungen).</p>
      ${t>0?a`<p class="klein warn">${t} von ${e.bohrungen[1]} Bohrungen ungeprüft: sie gehen mit
        und bleiben in GroundTunnel markiert.</p>`:u}
      <div class="zeile">
        <button class="primaer" ?disabled=${s.rechnet||!!s.modell?.fehler} @click=${la}>In GroundTunnel öffnen →</button>
        <a class="knopf" href=${k.exportUrl(s.sig,"groundpackage")} download>Paket (ZIP)</a>
      </div>
      ${n?a`<p class="klein ok">Übergeben: ${n.bohrungen} Bohrungen (${n.lage.koordinaten} mit Koordinaten${n.lage.station?`, ${n.lage.station} mit Station`:""}${n.lage.keine?`, ${n.lage.keine} ohne Lage`:""}),
        ${n.schichten} Schichten, ${n.sondierungen} Sondierungen${n.crs?` · ${n.crs}`:""}</p>
        ${n.hinweise.length?a`<ul class="klein leise hinweisliste">${n.hinweise.map(i=>a`<li>${i}</li>`)}</ul>`:u}`:u}
    </section>`}const dt=new Set([25831,25832,25833,4647,5650]);let pe=(()=>{try{return localStorage.getItem("groundtwin.organisation")??""}catch{return""}})();function ua(){const e=s.z,n=e.bohrungen.filter(l=>l.modell),t=n.filter(l=>l.schichten_n>0&&l.schichten_geprueft===l.schichten_n&&l.x!==null&&l.y!==null&&l.epsg!==null&&dt.has(l.epsg)&&l.gok!==null&&e.lage_modus==="koordinaten"),i=`${k.exportUrl(s.sig,"boreholeml")}?organisation=${encodeURIComponent(pe)}`;return a`
    <label class="feld breit"><span>Organisation (Absender) ${p("boreholeml")}</span>
      <input type="text" aria-label="Organisation für BoreholeML" placeholder="z. B. Ingenieurbüro …" .value=${pe}
        @input=${l=>{pe=l.target.value;try{localStorage.setItem("groundtwin.organisation",pe)}catch{}m()}}></label>
    ${t.length?a`<a class="knopf" href=${i} download>Bohrungen für den Geologischen Dienst (BoreholeML 3.2)</a>`:a`<span class="knopf aus" title="Erst alle Schichten prüfen; Lage in ETRS89/UTM und GOK nötig">Bohrungen für den Geologischen Dienst (BoreholeML 3.2)</span>`}
    <p class="leise klein">${t.length} von ${n.length} Bohrungen exportierbar (vollständig geprüft, ETRS89/UTM, GOK).</p>`}let ke=!1;async function ca(){if(!ke){ke=!0,m();try{const e=await fetch(k.exportUrl(s.sig,"3dtiles"));if(!e.ok){const i=await e.text();let l=i;try{l=JSON.parse(i).detail??i}catch{}N(`3D Tiles: ${l}`,"fehler",1e4);return}const n=/filename\*=UTF-8''([^;]+)/.exec(e.headers.get("content-disposition")??"")?.[1],t=document.createElement("a");t.href=URL.createObjectURL(await e.blob()),t.download=n?decodeURIComponent(n):"baugrundmodell_3dtiles.zip",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e4),N("3D Tiles exportiert (tileset.json + GLB, Höhen ellipsoidisch mit GCG2016).","ok")}finally{ke=!1,m()}}}function da(){const e=s.z;return e.lage_modus==="koordinaten"&&e.viewer.epsg!==null&&dt.has(e.viewer.epsg)?a`<button class="knopf" ?disabled=${ke} @click=${ca}>${ke?"3D Tiles werden erstellt …":"Baugrundmodell für Cesium (3D Tiles, ZIP)"}</button>${p("tiles3d")}`:a`<span class="knopf aus" title="Nur mit Lage nach Koordinaten in ETRS89/UTM">Baugrundmodell für Cesium (3D Tiles, ZIP)</span>`}const ha={anzeige:"Anzeige",fachdaten:"Fachdaten",bewertungsdaten:"Bewertungsdaten"},ga=e=>e.split("-").reverse().join(".");function pa(e){return!e.bis||e.tage===null?e.regel:`bis ${ga(e.bis)} (${e.tage>0?`noch ${e.tage} Tage`:e.tage===0?"heute":"verstrichen"})`}function ma(){const e=s.z.geoldg,n=e.zusammenfassung,t=(r,o)=>b([{op:"geoldg",[r]:o}],{leise:!0}),i=`${k.exportUrl(s.sig,"geoldg")}?organisation=${encodeURIComponent(pe)}`,l=e.punkte.filter(r=>r.quelle==="protokoll").map(r=>r.titel.replace(/, falls durchgeführt$/,""));return a`
    <section class="abschnitt-flach geoldg">
      <h3>Geologischer Dienst (GeolDG) ${p("geoldg")}</h3>
      <div class="zeile">
        <label class="inline">Beginn <input type="date" aria-label="Beginn der Untersuchung" .value=${e.angaben.beginn}
          @change=${r=>t("beginn",r.target.value)}></label>
        <label class="inline">Abschluss <input type="date" aria-label="Abschluss der Untersuchung" .value=${e.angaben.abschluss}
          @change=${r=>t("abschluss",r.target.value)}></label>${p("geoldg_abschluss")}
      </div>
      <label class="inline"><input type="checkbox" aria-label="Auftraggeber ist eine Behörde" .checked=${e.angaben.behoerde}
        @change=${r=>t("behoerde",r.target.checked)}> Auftraggeber ist eine Behörde</label>
      <ul class="fristen">${e.fristen.map(r=>a`
        <li class=${r.tage!==null&&r.tage<0?"warn":""} data-frist=${r.id}><b>${ha[r.id]}</b>
          <a href=${r.url} target="_blank" rel="noopener">${r.beleg}</a>: ${pa(r)}</li>`)}</ul>
      ${e.vorerkundung?a`
        <p class="klein">Noch keine eigene Bohrung: die geplante Erkundung spätestens zwei Wochen vor Beginn anzeigen
          (<a href=${e.anzeige_inhalt.url} target="_blank" rel="noopener">§ 8</a>). ${e.anzeige_inhalt.aus_der_app}</p>`:n.eigene?a`
        <p class="klein geoldg-stand">${n.eigene} eigene Bohrungen: für <b>${n.bereit}</b> liefert GroundTwin Lage, GOK, Endteufe
          und das geprüfte Schichtenverzeichnis, <b>${n.boreholeml}</b> davon im BoreholeML.${n.fremd?` ${n.fremd} Bohrungen der Länder liegen dem Land schon vor.`:""}</p>
        ${n.offen.length?a`<details class="protokoll"><summary class="warnung">⚠ ${n.offen.length} Bohrung(en) offen</summary>
          <ul>${n.offen.map(r=>a`<li><b>${r.code}</b>: ${r.was}</li>`)}</ul></details>`:u}
        <p class="klein leise">Aus dem Bohrprotokoll ergänzen (Spalten in pruefliste.csv): ${l.join(" · ")}.</p>
        <a class="knopf" href=${i} download>Paket für den Geologischen Dienst (ZIP)</a>`:u}
      <p class="leise klein">${e.quelle.hinweis}</p>
    </section>`}const Rn={moeglich:["✓","möglich"],hinweisend:["◐","hinweisend"],blockiert:["✗","blockiert"]};function ba(){const e=s.z.bereitschaft;if(!e)return u;const n=e.zusammenfassung,t=i=>i.map(l=>l.name).join(", ");return a`
    <section class="abschnitt-flach bereitschaft">
      <h3>Bewertbarkeit ${p("bereitschaft")}</h3>
      <p class="klein bereitschaft-stand"><b>${n.moeglich}</b> möglich · <b>${n.hinweisend}</b> hinweisend ·
        <b>${n.blockiert}</b> blockiert, aus ${e.verfuegbar.length} Grundgrößen dieses Projekts.</p>
      <ul class="bereitschaft-liste">${e.eintraege.map(i=>a`
        <li class=${`stand-${i.status}`} data-eintrag=${i.id} title=${`${i.quelle}${i.quelle_gelesen?"":" (Quelle nicht gelesen)"}`}>
          <span aria-label=${Rn[i.status][1]}>${Rn[i.status][0]}</span> ${i.titel}${i.abdeckung?a` <span class="leise">(${i.abdeckung})</span>`:u}
          ${i.fehlt.length?a`<div class="klein leise">fehlt: ${t(i.fehlt)}</div>`:u}
          ${i.angenommen.length?a`<div class="klein leise">angenommen: ${t(i.angenommen)}</div>`:u}
        </li>`)}</ul>
      ${e.fehlend.length?a`<details class="protokoll"><summary>Was fehlt und wer es liefert (${e.fehlend.length})</summary>
        <ul>${e.fehlend.map(i=>a`<li><b>${i.name}</b>${i.eingabe?" (Eingabe)":""}: ${i.liefert||"–"}
          <span class="leise klein">– gebraucht für ${i.benoetigt_fuer.length}${i.schaltet_frei.length?`, schaltet allein frei: ${i.schaltet_frei.length}`:""}</span></li>`)}</ul></details>`:u}
      ${e.ungenutzt.length?a`<p class="klein leise">Vorhanden, aber noch ohne Bewertung: ${t(e.ungenutzt)}.</p>`:u}
      <p class="leise klein">GroundTwin leitet ab; charakteristische Werte legt der Ingenieur fest.</p>
    </section>`}let Hn=!1;function $a(){const e=s.z,n=s.modell,t=n?.bericht,i=e.pruefstand,l=e.eincheckungen[e.eincheckungen.length-1],r=[["ifc","Baugrundmodell (IFC 4.3)"],["pruefbericht","Prüfbericht (zum Drucken)"]],o=[["bericht","Modellbericht (JSON)"],["einheiten","Einheiten-Vorlage (JSON)"],["extraktion","Extraktion (JSON)"],["eingabe","Modell-Eingabe mit Korrekturen (JSON)"],["projekt","Projektstand (JSON)"],["agsi","Informationspaket AGSi (ZIP)"],["ags4","Bohrungen und Sondierungen AGS4 (für OpenGround, Leapfrog, PLAXIS)"]],d=Hn||!!(e.geoldg?.angaben.beginn||e.geoldg?.angaben.abschluss);return a`
    <div class="app-panel rechts">
      <section class="abschnitt-flach">
        <h3>Modell</h3>
        ${e.reifegrad.stufe!=="Gutachten"?a`<p class=${`reife ${e.reifegrad.stufe==="Vorerkundung"?"vorerkundung":"gemischt"}`}>
          <b>${e.reifegrad.stufe}</b> – ${e.reifegrad.stufe==="Vorerkundung"?"Bohrungen aus Datenbanken der Länder, kein Gutachten: eine erste Vorstellung für die Planung der Erkundung.":Object.entries(e.reifegrad.anzahl).map(([h,c])=>`${c} ${h}`).join(", ")+": Bohrungen ohne Gutachten sind nicht gegen ein PDF geprüft."}
          ${p("reifegrad")}</p>`:u}
        ${s.rechnet?a`<p><span class="kreisel klein"></span> wird gerechnet …</p>`:u}
        ${n?.fehler?a`<p class="warnung">Noch kein Modell: ${n.fehler}</p>
          <button class="link" @click=${()=>Z("lage")}>→ Lage setzen</button>`:u}
        ${t?a`
          <ul class="kennzahlen">
            <li><b>${t.einheiten.length}</b> Einheiten</li>
            <li><b>${t.bohrungen.length}</b> Bohrungen im Modell</li>
            <li class=${t.epsg?"":"warn"}>${t.epsg?`EPSG:${t.epsg}`:"lokales System"}</li>
            <li class=${t.pruefungen.alle_koerper_geschlossen?"ok":"warn"}>${t.pruefungen.alle_koerper_geschlossen?"Körper geschlossen":"Körper offen"}</li>
            <li class=${t.pruefungen.max_abweichung_an_bohrungen_m<.01?"ok":"warn"}>Abweichung an Bohrungen ${t.pruefungen.max_abweichung_an_bohrungen_m.toFixed(3)} m</li>
          </ul>`:u}
        <div class="zeile">
          <label class="inline"><input type="checkbox" .checked=${e.auto} @change=${h=>b([{op:"auto",wert:h.target.checked}],{leise:!0})}>
            automatisch nachführen</label>${p("auto")}
          <span class="fueller"></span>
          <button ?disabled=${s.rechnet} @click=${()=>$t()}>Neu rechnen</button>
        </div>
      </section>

      <section class="abschnitt-flach">
        <h3>Prüfstand ${p("pruefstand")}</h3>
        <div class="balken"><span>Bohrungen <b>${i.bohrungen[0]}/${i.bohrungen[1]}</b></span><progress max=${i.bohrungen[1]||1} value=${i.bohrungen[0]}></progress></div>
        <div class="balken"><span>Schichten <b>${i.schichten[0]}/${i.schichten[1]}</b></span><progress max=${i.schichten[1]||1} value=${i.schichten[0]}></progress></div>
        <p class="klein">${i.unklassifiziert_offen?a`<span class="warnung">⚠ ${i.unklassifiziert_offen} Schicht(en) nicht klassifiziert</span>
          <button class="link" @click=${()=>Z("bohrungen")}>prüfen</button>`:a`<span class="ok">✓ keine offenen Warnungen</span>`}
          · ${i.korrigiert} korrigiert · ${i.manuelle_lage} Lagen manuell · ${i.entfernt} entfernt</p>
        <p class=${`klein ${l&&!e.seit_einchecken_geaendert?"ok":"warn"}`}>
          ${l?`Eingecheckt: ${e.eingecheckt}${e.seit_einchecken_geaendert?" · seitdem geändert":""}`:"noch nicht eingecheckt"}</p>
        <div class="zeile">
          <input class="breit" placeholder="Kommentar (z. B. BK1–BK5 mit Anlage 2 verglichen)" .value=${je}
            @input=${h=>{je=h.target.value}}>
        </div>
        <div class="zeile"><button class="primaer" @click=${sa}>✓ Stand einchecken</button>${p("einchecken")}</div>
        ${e.eincheckungen.length?a`
          <details class="protokoll"><summary>Protokoll (${e.eincheckungen.length})</summary>
            <ul>${[...e.eincheckungen].reverse().map(h=>a`
              <li><b>v${h.nr}</b> ${h.zeit} · ${h.stand.bohrungen[0]}/${h.stand.bohrungen[1]} Bohrungen, ${h.stand.schichten[0]}/${h.stand.schichten[1]} Schichten
                ${h.kommentar?a`<div class="leise klein">${h.kommentar}</div>`:u}</li>`)}</ul>
          </details>`:u}
      </section>

      ${oa()}

      <section class="abschnitt-flach">
        <h3>Export ${p("export")}</h3>
        <div class="export-liste">
          ${r.map(([h,c])=>a`<a class=${`knopf ${h==="ifc"?"primaer":""}`} href=${k.exportUrl(s.sig,h)}
            download>${c}</a>`)}
        </div>
      </section>

      <details class="erweitert" ?open=${d}
        @toggle=${h=>{Hn=h.target.open}}>
        <summary>Erweitert <span class="leise klein">Exporte · Cesium · BoreholeML · GeolDG · Bewertbarkeit · Ground Analysis · Darstellung</span></summary>
        <section class="abschnitt-flach">
          <h3>Weitere Exporte</h3>
          <div class="export-liste">
            ${o.map(([h,c])=>a`<a class="knopf" href=${k.exportUrl(s.sig,h)} download>${c}</a>${h==="ags4"?p("ags4"):u}`)}
            ${da()}
            ${ua()}
          </div>
        </section>
        ${ma()}
        ${ba()}
        ${Zi()}
        <section class="abschnitt-flach">
          <h3>Darstellung</h3>
          <label class="inline">Überhöhung ${p("ueberhoehung")}
            <select @change=${async h=>{const c=Number(h.target.value);await s.viewer?.ueberhoehen(c),await b([{op:"ueberhoehung",wert:c}],{leise:!0})}}>
              ${[1,2,5,10,20].map(h=>a`<option value=${h} .selected=${e.ueberhoehung===h}>${h}×</option>`)}
            </select></label>
        </section>
      </details>

      ${n&&(n.hinweise.length||n.nicht_im_modell.length)?a`
        <section class="abschnitt-flach">
          <h3>Hinweise</h3>
          ${n.nicht_im_modell.length?a`<p class="klein"><b>Nicht im Modell:</b> ${n.nicht_im_modell.map(h=>`${h.code} (${h.grund})`).join(", ")}</p>`:u}
          ${n.hinweise.map(h=>a`<p class="klein">ℹ ${h}</p>`)}
        </section>`:u}
    </div>`}const In={gutachten:"",bohrungen:"Weiter: Lage",lage:"Weiter: Einheiten",einheiten:"Weiter: Modell",modell:""};function fa(e){const n=s.z;if(!n)return"";const t=n.pruefstand;return e==="gutachten"?"ok":e==="bohrungen"?t.unklassifiziert_offen?"warn":t.bohrungen[0]===t.bohrungen[1]&&t.bohrungen[1]?"ok":"":e==="lage"?n.viewer.bohrungen.filter(l=>l.x===null).length?"warn":"ok":e==="einheiten"||e==="modell"?s.modell?.fehler?"warn":s.modell?.bericht?"ok":"":""}function Vn(e){const n=s.info?.hauptbeispiel;return n?.sig&&s.sig===n.sig?`${e}/?beispiel=${encodeURIComponent(n.name)}`:e}function ka(){const e=s.z;return a`
    <header class="kopf">
      <div class="marke" @click=${()=>Z("gutachten")} title="Start">
        <span class="logo">⛰</span>
        <span><b>GroundModel</b> · Baugrundmodell</span>
      </div>
      <nav class="schritte" aria-label="Schritte">
        ${Se.map(n=>{const t=n.id!=="gutachten"&&!e,i=fa(n.id);return a`
            <button class=${`schritt-knopf ${s.schritt===n.id?"aktiv":""} ${i}`} ?disabled=${t}
              aria-current=${s.schritt===n.id?"step":"false"} @click=${()=>Z(n.id)} title=${n.kurz}>
              <span class="nr">${i==="ok"&&s.schritt!==n.id?"✓":i==="warn"?"!":n.nr}</span>
              <span class="titel">${n.titel}</span>
            </button>`})}
      </nav>
      <nav class="familie" aria-label="Ground Family">
        <span class="familie-app aktiv" title="Baugrundmodell aus dem Gutachten (diese App)">⛰ <span class="familie-name">GroundModel</span></span>
        <a class="familie-app" href=${Vn(s.info?.groundtunnel??"http://localhost:8600")} target="_blank" rel="noopener"
          title="GroundTunnel: Vortrieb entlang der Achse (Ringtabelle, Bohrungsfenster). Das Modell übergibt der Schritt Modell.">⛏ <span class="familie-name">GroundTunnel</span> ↗</a>
        <a class="familie-app" href=${Vn(s.info?.groundml??"http://localhost:8700")} target="_blank" rel="noopener"
          title="GroundML: Baugrund aus Maschinendaten, geprüft an den Bohrungen (Seite im Stil von Orange). Das Paket kommt aus GroundTunnel.">◆ <span class="familie-name">GroundML</span> ↗</a>
      </nav>
      <div class="projekt">
        ${e&&e.reifegrad.stufe!=="Gutachten"?a`<span class=${`abzeichen ${e.reifegrad.stufe==="Vorerkundung"?"vorerkundung":"gemischt"}`}
          title=${e.reifegrad.stufe==="Vorerkundung"?"Bohrungen aus Datenbanken der Länder, kein Gutachten":"Gutachten und Bohrungen der Länder"}>${e.reifegrad.stufe}</span>`:u}
        ${e?a`<span class="projektname" title=${e.dokumente.map(n=>n.datei).join(", ")}>${e.name}</span>
          <details class="menue">
            <summary title="Projekt">⋯</summary>
            <div class="menue-inhalt" @click=${wa}>
              <button @click=${()=>Z("gutachten")}>Anderes Projekt öffnen</button>
              <button @click=${va}>Alle Korrekturen verwerfen …</button>
              <a href="viewer.html" target="_blank" rel="noopener">Viewer allein öffnen</a>
              <a href="dienste.html" target="_blank" rel="noopener">Dienste der Länder (Werkzeug)</a>
              ${s.info?a`<a href=${s.info.quellcode} target="_blank" rel="noopener">Quellcode (${s.info.lizenz})</a>`:u}
            </div>
          </details>`:u}
      </div>
    </header>`}function wa(e){e.currentTarget.closest("details")?.removeAttribute("open")}document.addEventListener("click",e=>{for(const n of document.querySelectorAll("details.menue[open]"))n.contains(e.target)||n.removeAttribute("open")});async function va(){if(!s.sig||!confirm("Alle Korrekturen, Lagen, Prüfhaken und Eincheckungen dieses Projekts verwerfen – auch übernommene Bohrungen der Länder, DGM und Gebäude? Der Name bleibt."))return;const e=await v(()=>k.zuruecksetzen(s.sig));e&&await le(s.sig,e.standort?"lage":"bohrungen")}function za(){if(s.schritt==="gutachten")return u;const e=Se.findIndex(l=>l.id===s.schritt),n=Se[e-1],t=Se[e+1],i=s.z?.pruefstand;return a`
    <footer class="fuss">
      ${n?a`<button @click=${()=>Z(n.id)}>← ${n.titel}</button>`:u}
      <span class="fuss-status">${i?`${i.bohrungen[0]}/${i.bohrungen[1]} Bohrungen · ${i.schichten[0]}/${i.schichten[1]} Schichten geprüft`:""}
        ${i?.unklassifiziert_offen?a` · <span class="warnung">⚠ ${i.unklassifiziert_offen} nicht klassifiziert</span>`:u}</span>
      <span class="fueller"></span>
      ${t&&In[s.schritt]?a`<button class="primaer" @click=${()=>Z(t.id)}>${In[s.schritt]} →</button>`:u}
    </footer>`}function Ba(){return s.schritt==="gutachten"||!s.z?Pt():s.schritt==="bohrungen"?si():s.schritt==="lage"?Pi():s.schritt==="einheiten"?ra():$a()}function Sa(){return a`
    ${ka()}
    <main class=${`inhalt schritt-${s.schritt}`}>
      <section id="schritt" class="schritt">${Ba()}</section>
    </main>
    ${za()}
    <div class="meldungen" aria-live="polite">
      ${s.meldungen.map(e=>a`<div class=${`meldung ${e.art}`}>${e.text}</div>`)}
    </div>
    ${s.beschaeftigt?a`<div class="beschaeftigt"><div class="kreisel"></div><span>${s.beschaeftigt}</span></div>`:u}`}const Wn=document.getElementById("app");let re=null;function ya(){mt(Sa(),Wn);const e=Wn.querySelector("main");re||(re=document.createElement("div"),re.id="buehne",re.className="buehne"),re.parentElement!==e&&e.append(re),document.body.dataset.schritt=s.schritt}ft(ya);async function ht(){const[e,n,t]=location.hash.replace(/^#\/?/,"").split("/").map(decodeURIComponent);if(e&&e!==s.sig){if(await le(e,n||void 0),t&&s.schritt==="bohrungen"){const{bohrungWaehlen:i}=await Ze(async()=>{const{bohrungWaehlen:l}=await import("./store-DVqTi6Rp.js").then(r=>r.k);return{bohrungWaehlen:l}},__vite__mapDeps([1,2]),import.meta.url);await i(t)}}else e||await Z("gutachten")}window.addEventListener("hashchange",()=>void ht());s.info=await v(()=>k.info())??null;m();await rn();const Un=new URLSearchParams(location.search).get("beispiel");if(Un){history.replaceState(null,"",location.pathname+location.hash);const e=await v(()=>k.beispiel(Un),"Beispiel wird geöffnet …");e?.projekt&&(await rn(),location.hash=`#/${e.projekt}${e.schritt?`/${e.schritt}`:""}`)}await ht();window.app=s;
