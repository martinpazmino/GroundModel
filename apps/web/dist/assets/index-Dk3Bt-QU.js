const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./leaflet-CIGW-MKW.css","./store-C72RUMRd.js","./preload-helper-Ct5FWWRu.js"])))=>i.map(i=>d[i]);
import"./viewer-cWymEqzc.js";import{_ as hn}from"./preload-helper-Ct5FWWRu.js";/* empty css            */import{b as i,A as u,E as En,w as K,D as Ft}from"./lit-element-BS0sz3Y2.js";import{a as $,S as r,n as p,v as w,m as E,o as re,p as Qe,b as f,c as me,s as Me,d as Bn,e as Rt,z as R,f as Ye,g as Ht,h as X,i as It,j as Vt,k as Ne}from"./store-C72RUMRd.js";import{e as Wt,i as Ut,t as Ct,p as Zt,l as C,m as qt,k as An,a as yn}from"./anteil-DsFptK8D.js";import"./three.core-Dd2BBCN2.js";const gt=i`<span class="ungeprueft" title="Adresse eingetragen, nicht gegen den Dienst geprüft">ungeprüft</span>`;function pt(e,n="Dienste am Standort"){return i`<ul class="dienste klein" aria-label=${n}>${e.map(t=>i`<li class=${t.art}>
    ${t.url?i`<a href=${t.url} target="_blank" rel="noopener noreferrer">${t.text}</a>`:t.text}
    ${t.status==="ungeprueft"?gt:u}</li>`)}</ul>`}function Jt(e){if(!e?.length)return u;const n=[...new Set(e.map(t=>t.land).filter(t=>t!=="Deutschland"))];return i`<div class="portale" role="note">
    <p class="klein">Kein Datendienst mit Schichtdaten für ${n.length?n.join(", "):"diesen Ort"} – die Bohrungen im Portal ansehen:</p>
    <ul class="dienste klein" aria-label="Portale der Länder">${e.map(t=>i`<li>
      <a href=${t.url} target="_blank" rel="noopener noreferrer">${t.titel}</a> <span class="leise">(${t.land})</span>
      ${t.status==="ungeprueft"?gt:u}
      ${t.hinweis?i`<div class="leise">${t.hinweis}</div>`:u}</li>`)}</ul>
  </div>`}const gn={ocr:["OCR für Scans","Liest gescannte PDFs und Text, der nur als Linien gezeichnet ist (SHX). Langsamer; bei Vektor-PDFs nicht nötig."],beispiele:["Beispiele","Fertig ausgewertete Gutachten zum Ausprobieren. Echte Daten: Berlin (georeferenziert) und Talheim (ohne Koordinaten). Dazu Standorte ohne Gutachten, die zeigen, was die Länder liefern: Dortmund (NRW, Bohrungen mit Schichtdaten), Karlsruhe (Baden-Württemberg, Schichten oft ohne Petrographie) und Berlin (nur Kopfdaten: Gelände und Gebäude, kein Schichtenmodell). Die Bohrungen fragt der Schritt Lage auf Klick beim Land ab (Netz nötig)."],karte:["Karte","Eine Karte zum Orientieren: ein Klick setzt den Standort; Rechts- und Hochwert in ETRS89/UTM rechnet die App aus (Zone 32 westlich von 12° Ost, sonst 33) und sagt, was die Dienste der Länder dort liefern. Hintergrund basemap.de (amtlich, © GeoBasis-DE / BKG, CC BY 4.0) oder OpenStreetMap. Die Kacheln laden erst beim Öffnen – der Kartenausschnitt geht an diesen Server. Auf wenige Meter genau (Karte in WGS84): für eine Vorerkundung genug."],pruefstand:["Prüfstand","Wie viele Bohrungen und Schichten Sie geprüft haben. Eine Korrektur zählt als geprüft. Der Stand wird beim Einchecken festgehalten."],alle_pruefen:["Alle bestätigen","Bestätigt alle Schichten aller Bohrungen im Modell auf einmal – nur wenn Sie alles mit dem Gutachten verglichen haben. Der Prüfbericht unterscheidet einzeln geprüfte und gesammelt bestätigte Schichten; Schichten ohne Bodenart bleiben offen. Zurücknehmen ist jederzeit möglich."],warnung:["Warnung","Eine Schicht, deren Bodenart nicht erkannt wurde (unklassifiziert). Bodenart wählen, den Vorschlag nach Norm übernehmen oder die Schicht als geprüft markieren."],bodenart:["Bodenart","Klasse für das Modell; Farbe nach DIN 4023 (Kies gelb, Sand orange, Schluff oliv, Ton violett …). Gleiche Bodenarten werden zu Einheiten verbunden."],norm:["Deutung nach Norm","Die Beschreibung aus dem PDF gelesen nach DIN 4023 / DIN EN ISO 14688-1: Hauptanteil, Nebenanteile (schwach ' / stark ¯), Kurzzeichen, Bodengruppe nach DIN 18196 (nur wenn genannt), Konsistenz. Steht auch im IFC (CPset_Bodenansprache)."],vorschlag:["Vorschlag nach Norm","Für eine unklassifizierte Schicht schlägt die Normen-Datenbank eine Bodenart aus der Beschreibung vor. Sie wird nur übernommen, wenn Sie klicken; danach gilt die Schicht als korrigiert."],geprueft:["Geprüft","Haken: Schicht mit dem Gutachten verglichen. Steht im IFC (Geprueft) und im Prüfstand."],tiefe:["Tiefe","Ober- und Unterkante in m unter Geländeoberkante (GOK). Geändertes wird als korrigiert markiert."],gok:["GOK","Ansatzhöhe der Bohrung in m NHN. Aus dem PDF oder hier eingetragen (manuell). Ohne GOK bei allen Bohrungen rechnet das Modell relativ (Gelände = 0 m)."],koordinaten:["Koordinaten","Rechts- und Hochwert der Bohrung; leer lassen, wenn die Lage im Schritt Lage auf dem Plan gesetzt wird."],entfernen:["Entfernen","Die Bohrung kommt nicht ins Modell (sie bleibt in der Liste unter „Entfernt“ und lässt sich wiederherstellen)."],von_hand:["Von Hand ergänzen","Für eine Bohrung oder Schicht, die im Gutachten steht und nicht gelesen wurde. Die Seite gehört dazu: nur so lässt sich der Eintrag nachprüfen. IFC, Paket und Prüfbericht nennen ihn „von Hand“."],abgleich:["Bohrungen im Gutachten","Wie viele Bohrungen nennt das Gutachten? Die Zahl steht im Anlagenverzeichnis, im Text oder auf dem Lageplan (ohne Rammsondierungen und Drucksondierungen). Die App vergleicht sie mit dem Projekt: eine nicht gelesene Bohrung fällt sonst nicht auf."],quelle:["Quelle im PDF","Die Seite des Gutachtens, auf der die Bohrung erkannt wurde; der Rahmen zeigt die gewählte Schicht."],lage_art:["Art der Lage","Koordinaten: Bohrungen mit Rechts-/Hochwert (aus dem PDF, eingetragen oder auf dem Lageplan gesetzt). Reihe: ohne Koordinaten nebeneinander mit Abständen bzw. Stationen aus dem Längsschnitt."],unterlage:["Unterlage","Lageplan (Draufsicht) oder Längsschnitt (Seitenansicht) als PDF. Er liegt im Viewer unter den Bohrungen; nach dem Kalibrieren werden die Bohrungen daraufgezogen."],massstab:["Maßstab","Zwei Punkte auf dem Plan anklicken, deren Abstand Sie kennen (Maßstabsleiste, Bemaßung, zwei Bohrungen), und die wahre Länge in m eintragen. Oder den Maßstab 1:n direkt angeben."],bezug:["Bezugspunkt","Ein Punkt im Plan mit bekannter Koordinate (Koordinatenkreuz, Bohrung mit Koordinaten): anklicken und Rechts-/Hochwert eintragen – im Längsschnitt Station und Höhe NHN."],drehung:["Drehung","Winkel, um den der Plan gegen Norden gedreht ist (gegen den Uhrzeigersinn positiv). Nordpfeil nach oben = 0°; Nordpfeil 10° nach links geneigt = 10°."],hoehe:["Höhenmaßstab","Längsschnitte sind oft überhöht (z. B. Länge 1:500, Höhe 1:100). Ohne Angabe gilt der Längenmaßstab."],epsg:["Koordinatensystem (EPSG)","System der Rechts-/Hochwerte aus der Liste wählen: in Deutschland meist ETRS89 / UTM 32N (25832), im Osten 33N (25833), ältere Pläne Gauß-Krüger (Rechtswert 7-stellig, erste Ziffer = Zone); dazu Schweiz und Österreich. Passen die Werte nicht zum System (Ziffernzahl, Zonenkennung), erscheint ein Hinweis. Steht im IFC (IfcMapConversion)."],sperren:["Sperren","Schloss zu: der Plan liegt fest und ändert sich nicht mehr; jetzt die Bohrungen ziehen. Auf dem Lageplan nur in x/y, im Längsschnitt entlang der Station – in der Höhe nur, wenn das PDF keine GOK hat."],deckkraft:["Deckkraft","Wie stark der Plan die Szene überdeckt."],ohne_lage:["Ohne Lage","Bohrungen ohne Koordinaten: anklicken und dann in den gesperrten Plan klicken (Punkte setzen) – oder mit der Maus aus der Liste auf den Plan ziehen."],punkte:["Punkte setzen","Modus an, dann in den gesperrten Lageplan klicken: die gewählte Bohrung bekommt die Lage, danach ist die nächste ohne Lage dran (oder einen Chip anklicken). Mit „freien Punkt“ entsteht ein Punkt ◆, den Sie in der Liste einer Bohrung zuordnen. ✕ löscht einen Punkt bzw. die gesetzte Lage – im Viewer ebenso: Marke anklicken, Entf. Esc beendet den Modus."],reihe:["Reihe","Bohrungen in einer Linie. Abstand zum Vorgänger je Bohrung eintragen (BK1 → BK2 10 m, BK2 → BK3 15 m) oder eine Station; ohne Eintrag gilt der Standardabstand. Reihenfolge mit den Pfeilen."],standardabstand:["Standardabstand","Abstand zwischen Bohrungen, für die nichts eingetragen ist (nur zur Anschauung, im Modell als schematisch markiert)."],abschnitt_m:["Einheiten je Abschnitt entlang der Trasse","Für lange Trassen: eine Einheitenfolge über viele Kilometer zwingt verschiedene Schichtfolgen in eine. Mit dieser Option wird die Trasse entlang ihrer Hauptrichtung in Abschnitte der angegebenen Länge geteilt (mindestens 3 Bohrungen je Abschnitt); die Einheiten werden je Abschnitt korreliert und nur mit dessen Bohrungen interpoliert (Namen „A2 Sand 1“). In den anderen Abschnitten fehlt eine Einheit (Mächtigkeit 0), sie wird dort nie erfunden; an der Grenze zweier Abschnitte springen die Schichten. Ob es hilft, zeigt die Kreuzprobe (Ground Analysis): wechselt die Schichtfolge entlang der Trasse, wird sie besser, bei durchgehender Geologie eher schlechter (weniger Bohrungen je Fläche)."],ags4:["AGS4","Austauschformat der britischen AGS (Version 4.1.1), der offene Weg zu OpenGround, Leapfrog und von dort zu PLAXIS. Exportiert werden geprüfte Bohrungen (Lage, wenn bekannt; GOK in m NHN; Beschreibung im Klartext; Grundwasser: Anschnitt als Wasseranschnitt, Ruhewasser und Stände ohne Art als Tiefenbemerkung) und geprüfte Sondierungen mit Werten (Drucksondierungen nur mit gelesener Einheit). Umlaute werden umschrieben (AGS4 erlaubt nur ASCII)."],boreholeml:["BoreholeML","Austauschformat der Geologischen Dienste der Länder (Version 3.2). Exportiert werden nur vollständig geprüfte Bohrungen mit Lage in ETRS89/UTM und GOK in m NHN; Petrographie, Genese, Konsistenz, Lagerung, Kalk und Feuchte über die amtlichen Codelisten, die Beschreibung aus dem Gutachten im Klartext. Die Organisation steht als Absender in der Datei. Welche Bohrungen ausgelassen wurden und warum, steht oben in der Datei. Umgekehrt lassen sich BoreholeML-Dateien wie ein Gutachten hochladen (Bohrungen der Länder)."],sgd:["Bohrungen der Länder","Bohrungen aus den Datenbanken der Geologischen Dienste um die Mitte des Projekts: Berlin und Brandenburg mit Kopfdaten und dem Schichtenverzeichnis als Grafik, NRW, Baden-Württemberg und Hamburg in BoreholeML mit den freigegebenen Schichtdaten. Abgefragt wird nur auf Klick – die Anfrage sendet die Lage des Projekts an den Dienst. Bohrungen des Gutachtens, die auch beim Land liegen, zeigen die Abweichung von Lage und GOK (Gegenprobe). Übernommene Bohrungen tragen Quelle, Lizenz und Datum, erscheinen als Raute und gehen nicht in den BoreholeML-Export. Für Länder ohne eigenen Dienst zeigen die BGR und Bremen über WMS, wo gebohrt wurde: nur als Hinweis mit Lage, GOK und Teufe, nie im Modell. Länder ohne Datendienst nennt die Abfrage außerdem mit dem Link zu ihrem Portal und der Bohrpunktkarte der BGR („ungeprüft“: Adresse eingetragen, nicht gegen den Dienst getestet). Welches Land: aus den Ländergrenzen (VG2500 des BKG); an einer Grenze beide. Die Adressen pflegt das Werkzeug „Dienste der Länder“ (Menü ⋯)."],gelaende:["Gelände (DGM)","Digitales Geländemodell der Vermessungsverwaltung (Open Data, meist DGM1 mit 1 m Raster) für das Baufeld herunterladen und hier laden: XYZ, ASCII-Raster oder GeoTIFF, mehrere Kacheln auch als ZIP. Die App vergleicht die GOK aus dem PDF mit dem Gelände: liegen alle Bohrungen gleich viel höher oder tiefer, stimmen Lage, EPSG oder Höhenbezug nicht. Fehlende GOK schlägt sie vor – übernommen wird nur auf Klick, markiert als „DGM“ (auch im IFC)."],dgm_land:["DGM vom Land","Holt das DGM1 (1 m) für den Ausschnitt um die Bohrungen plus Rand direkt beim Dienst des Landes (WCS): bisher Brandenburg mit Berlin und NRW. Nur auf Klick – die Anfrage sendet den Ausschnitt an den Dienst. Quelle, Lizenz und Namensnennung bleiben am DGM und gehen ins IFC. Baden-Württemberg liefert über seinen Dienst nur ganze Meter, Bayern hat keinen freien Dienst: dort die DGM1-Kacheln als Datei laden."],gebaeude:["Gebäude (LoD2)","3D-Gebäudemodelle LoD2 der Länder als Umgebung des Baugrundmodells: Berlin, Brandenburg und NRW geben sie als CityGML-Kacheln von 1 × 1 km heraus, in ETRS89/UTM mit Höhen in m NHN – derselbe Rahmen wie das Modell. Nur auf Klick werden die Kacheln um die Bohrungen (plus Rand) geladen; Gebäude, deren Grundriss den Ausschnitt berührt, kommen ins IFC (IfcBuildingElementProxy mit Wänden und Dach, Quelle und Lizenz je Gebäude) und in den Viewer (Knopf „Gebäude“). Bestand, nicht erkundet."],standort:["Standort ohne Gutachten","Ein Projekt an einem Punkt (ETRS89/UTM, aus der Karte oder eingetragen): im Schritt Lage fragt es die Bohrungen der Länder um den Punkt ab, holt das DGM und die Gebäude – ein Lageplan ist nicht nötig, der Punkt ist schon georeferenziert. Übernommene Bohrungen mit Schichtdaten (NRW, Baden-Württemberg) ergeben ein Modell – eine Vorerkundung: Archivdaten unbekannter Güte, ohne Sondierungen, oft alt oder weit weg. Kommt später das Gutachten, entsteht ein neues Projekt, das die Bohrungen der Länder, DGM und Gebäude mitnimmt (gemischt)."],reifegrad:["Reifegrad","Woraus das Modell besteht: Gutachten (nur Bohrungen aus dem PDF), Vorerkundung (nur Bohrungen aus Datenbanken der Länder oder BoreholeML-Dateien) oder gemischt. Er steht in der App, im Viewer, im Prüfbericht und im IFC (CPset_Baugrundmodell.Reifegrad); jede Bohrung trägt ihre Herkunft mit Quelle und Lizenz (CPset_Herkunft)."],bodenkennwerte:["Bodenkennwerte aus dem Gutachten","Die Kennwert-Tabellen des Berichts (Wichte, Wichte unter Auftrieb, Reibungswinkel, Kohäsion, undränierte Kohäsion, Steifemodul) werden beim Extrahieren gelesen: als Tabelle mit Spalten oder als Liste je Schicht/Homogenbereich, nur aus der Textebene (nicht aus Scans). Je Zeile stehen Bezeichnung, Bodengruppen, Seite und die Werte; ein Wert außerhalb der üblichen Spanne trägt ⚑, was keine Zahl ist (z. B. Es = 18√t), bleibt Text. Der Vorschlag ordnet einer Einheit die Zeile zu, deren Bezeichnung den Namen oder die Bodenart der Einheit nennt (sonst die Bodengruppe); passen mehrere gleich gut, gibt es keinen Vorschlag. Übernommen wird erst mit einem Klick, danach je Einheit änderbar. Im IFC trägt die Einheit CPset_Bodenkennwerte_Gutachten mit <Kennwert>_min/_max (Namensregel DAUB Teil 3), Seite und Bezeichnung. Es sind Angaben des Gutachters: GroundTwin setzt keine charakteristischen Werte fest."],homogenbereiche:["Homogenbereiche (VOB/C)","Ein Homogenbereich fasst Boden zusammen, der sich für ein Gewerk gleich verhält; die ATV der VOB/C (z. B. DIN 18300 Erdarbeiten) verlangen je Bereich bestimmte Kennwerte. Dieselbe Einheit kann für verschiedene Gewerke in verschiedenen Bereichen liegen: Gewerk wählen, je Einheit einen Bereich eintragen (gleicher Name = gleicher Bereich, leer = keiner). Die Liste zeigt die Kennwerte, die die ATV verlangt (Matrix nach Abbildung 8, Quelle in docs/28; gegen die geltende ATV prüfen). Im IFC trägt jede Einheit und jede Bodenschicht ein Pset CPset_Homogenbereich_<ATV>; liegt eine Schicht an einer Bohrung in zwei Einheiten, nennt es beide Bereiche. „IFC-Modell: Homogenbereiche“ schreibt das Modell aus den Bereichen (dieselben Körper, je Bereich ein Stratum); Einheiten ohne Bereich bleiben einzeln und markiert. Ohne Zuordnung zeigt der Abschnitt einen Vorschlag für die gewählte ATV: Einheiten, die sich für dieses Gewerk gleich verhalten, in einem Bereich, mit Begründung je Bereich. Wie fein er trennt, folgt aus den Kennwerten der ATV: wenige (z. B. DIN 18300 GK 1, DIN 18320) – nur nichtbindig, bindig, organisch, anthropogen, befestigt (Beton, Asphalt, Pflaster), Fels; sonst dazu die Bodengruppe DIN 18196, wenn mindestens die Hälfte der Schichten sie nennt (sonst die Hauptbodenart); verlangt die ATV Mineralogie oder Abrasivität (z. B. DIN 18312, 18319, 18324) – dazu Steine/Blöcke getrennt. Nicht klassifizierte Einheiten bleiben einzeln. Übernommen wird der Vorschlag erst mit einem Klick und ist danach je Einheit änderbar; zuordnen entscheidet der Planer."],hb_kennwerte:["Kennwerte aus den Beschreibungen","Je Homogenbereich (ohne Zuordnung: je Einheit) steht hier, was die Schichtbeschreibungen der Bohrprofile zu den verlangten Kennwerten sagen: ortsübliche Bezeichnung (Benennung), Konsistenz, Lagerungsdichte, Kalkgehalt, Bodengruppe DIN 18196, Plastizität (aus der Bodengruppe), genannte Steine, Blöcke und organische Anteile – jeweils mit dem Anteil der Schichten, die es nennen (z. B. „steif (5/8)“). Das ist Ansprache, kein Laborwert: Korngrößenverteilung, Massenanteile, Dichte, undrainierte Scherfestigkeit, Wassergehalt, Plastizitäts- und Konsistenzzahl, Durchlässigkeit, Abrasivität stehen nur im Text oder in den Anlagen des Gutachtens und bleiben „offen“. Im IFC stehen die Angaben als Kennwert_… und die offenen als Kennwerte_offen im Pset des Bereichs."],grundwasser:["Grundwasserfläche","Eine Fläche durch die gemessenen Wasserstände der Bohrungen (GOK − Tiefe), mit derselben Interpolation wie das Modell; sie geht nicht ins IFC und ändert das Modell nicht. Trockene Bohrungen („kein Grundwasser“) sind Daten: liegt die Fläche dort über der Endteufe, steht der Widerspruch dabei. Gemeldet werden auch eine Fläche über dem Gelände (gespanntes Wasser oder Stände verschiedener Tage) und mehrere Stände in einer Bohrung (der höchste gilt). Ab vier Ständen zeigt eine Kreuzprobe, wie gut sich der Wasserstand zwischen den Bohrungen vorhersagen lässt. Bohrzeit-Wasserstände sind Momentaufnahmen: kein Bemessungswasserstand."],orientierung:["Orientierung je Einheit","Nur für die implizite Methode (GemPy). Ohne Eingabe folgt die Orientierung einer Unterkante aus ihren Kontakten: Ebene durch die Bohrungen, entlang einer Trasse in Linienrichtung, steiler als 30° oder mit weniger als drei Kontakten horizontal. Ist das Einfallen bekannt (Gutachten, geologische Karte, Aufschluss), hier Fallrichtung (Azimut von Nord im Uhrzeigersinn, 0–360°) und Fallwinkel (0–80°) eingeben; dann gilt die Eingabe, auch in der Kreuzprobe, und Bericht und IFC nennen sie als Quelle „Eingabe“. An den Bohrungen bleibt jede Grenze exakt; passt die Eingabe nicht zu den Kontakten (mehr als 5 cm daneben), gilt für diese Fläche der Spline mit Hinweis. Leere Felder = aus den Kontakten."],gelaende_dgm:["Gelände aus dem DGM","Mit DGM folgt die Oberkante des Modells dem Gelände statt der Interpolation zwischen den GOK. An jeder Bohrung bleibt sie genau auf der GOK; deren Abweichung vom DGM klingt bis zur Reichweite (halber Bohrabstand, höchstens 25 m) ab. Im IFC liegt das Gelände um das Modell als IfcGeographicElement (TERRAIN), im Viewer mit dem Knopf „Gelände“ ein- und ausblendbar. Deckt das DGM das Modellgebiet nicht ganz ab, bleibt die Oberkante aus den GOK (mit Hinweis)."],dgm_epsg:["System der DGM-Datei","XYZ- und ASCII-Dateien enthalten kein Koordinatensystem: das System der Kacheln wählen (meist dasselbe wie das Projekt, z. B. 25832). Ein GeoTIFF bringt es selbst mit."],durchmesser:["Durchmesser","Dicke der Bohrsäulen im Viewer und im IFC (Darstellung, nicht der Bohrdurchmesser im Feld). Automatisch wächst er mit der Modellgröße, damit Säulen auf langen Trassen sichtbar bleiben."],einheiten:["Einheiten","Modelleinheiten verbinden gleiche Bodenarten zwischen den Bohrungen (Sand 1, Kies, Sand 2). Umbenennen oder Bodenarten zusammenlegen (z. B. „Sand, Kies“ als eine Einheit); Reihenfolge von oben nach unten."],analyse:["Ground Analysis","Wie weit trägt das Modell zwischen den Bohrungen? Die Kreuzprobe rechnet das Modell ohne je eine Bohrung und vergleicht seine Vorhersage mit ihr (mittlerer Fehler der Schichtgrenzen, für IDW und Spline). Die Unsicherheit verbindet die Messung der Grenzen (± 0,10 m, Monte Carlo) mit diesem Fehler über den Abstand zur nächsten Bohrung. Liest nur das Modell, ändert nichts. Mindestens 3 Bohrungen."],erkundung:["Erkundungsvorschlag","Punkte, an denen eine weitere Bohrung das Modell am meisten verbessert: wo die Unterkanten am stärksten streuen und wo unklar ist, wie weit eine Einheit reicht (Linse, Rinne). Am Beispiel einer Rinne zwischen den Bohrungen senkten zwei Bohrungen an den vorgeschlagenen Stellen den Fehler stärker als zwei zufällige; eine andere Interpolation half dort nicht (docs/27). Ein Vorschlag, keine Planung."],virtuell:["Virtuelle Bohrung","Was das Modell an einem Punkt erwartet: Einheiten mit Tiefen und der Streuung jeder Unterkante (± σ, 95 % etwa ± 2 σ). Eine Vorhersage aus den Nachbarbohrungen, keine Messung."],methode:["Interpolation","IDW: gewichtetes Mittel der Nachbarbohrungen, ruhig und sicher. Dünnplatten-Spline: glatte Flächen mit Trend, gut bei geneigten Schichten. Implizit (GemPy, wenn installiert): je Fläche ein Skalarfeld in 3D mit einer Orientierung aus den Kontakten (Ebene, sonst horizontal; steht im Bericht); langsamer, exakt an den Bohrungen; eine gefaltete Fläche rechnet der Spline (mit Hinweis). Welche Methode die Bohrungen am besten vorhersagt, zeigt die Ground Analysis."],puffer:["Puffer","Wie weit das Modell über die Bohrungen hinausreicht. Automatisch: halber Bohrabstand (5–100 m)."],raster:["Raster","Maschenweite der Schichtflächen. Automatisch: Gebietsgröße/40, bei großen Modellen gröber (höchstens 30 000 Knoten)."],basis:["Modellbasis","Unterkante des Modells in m NHN. Automatisch: tiefste Endteufe."],gok_relativ:["Fehlende GOK","Hat keine Bohrung eine GOK, rechnet das Modell relativ (Gelände = 0 m) – markiert im IFC."],auto:["Automatisch nachführen","Jede Änderung (Tabelle, Lage, Einheiten) rechnet das Modell sofort neu."],einchecken:["Einchecken","Hält den Prüfstand fest (Zeit, Zähler, Fingerabdruck des Modells, Kommentar). Das exportierte IFC trägt ihn (CPset_Baugrundmodell.Pruefstand)."],verlauf:["Verlauf der Änderungen","Jede Änderung am Projekt mit Zeit, Ort, altem und neuem Wert, die neueste zuerst: Korrekturen, Prüfung, Lage, Einheiten, Unterlagen, Eincheckungen. Er nennt keine Person. Nur die Ansicht (Überhöhung, offener Schritt) steht nicht darin."],projektdatei:["Projektdatei","Ein ZIP mit den gelesenen Bohrungen, allen Korrekturen, der Prüfung, der Lage, dem Bild des Plans und dem Verlauf. Die PDFs gehen nur mit, wenn Sie es beim Sichern wählen. Sie enthält Daten des Gutachtens: so vertraulich behandeln wie das Gutachten. Ein Projekt, das es hier schon gibt, wird nie überschrieben."],tiles3d:["3D Tiles für Cesium","Das Baugrundmodell als 3D Tiles 1.1 (tileset.json und glTF) für CesiumJS, Cesium for Unreal oder QGIS 3D: Baugrundmodell, Gelände und Gebäude je eine Kachel. Jeder Punkt wird exakt aus ETRS89/UTM umgerechnet, die Höhen ellipsoidisch mit dem Quasigeoid GCG2016 des BKG (CC BY 4.0; beim ersten Export einmal 1 MB geladen). ETRS89 ist nicht in WGS84/ITRF überführt (rund 0,9 m). Quellen und Lizenzen stehen in LIESMICH.txt."],groundtunnel:["Weiter in GroundTunnel","GroundModel und GroundTunnel gehören zur Ground Family und teilen das Data Dictionary. Der Knopf packt das Modell als Paket (ground-package/0.1): das IFC, den Prüfbericht und die Bohrungen, Schichten und Sondierungen als Tabellen der Themen Bohrungen, Bohrprofile und Sondierungen. GroundTunnel öffnet sich mit der Adresse des Pakets, prüft es und übernimmt die Tabellen ohne Zuordnung. Jede Schicht trägt ihre Einheit aus dem Modell (Homogenbereich); liegt eine Schicht an einer Bohrung in zwei Einheiten, wird sie an der Fläche geteilt. Mit geht nur, was belegt ist: Koordinaten nur mit EPSG, eine Station nur aus dem Längsschnitt (im Schnitt gesetzt), eine Höhe nur in m NHN. Sonst bleibt das Feld leer, und GroundTunnel nimmt die Lage aus seinem Lageplan oder Längsschnitt. Ungeprüfte Bohrungen gehen mit und bleiben markiert. Das Paket liegt eine Stunde unter einer zufälligen Adresse bereit; als ZIP lässt es sich auch herunterladen und in GroundTunnel hochladen. Die Adresse von GroundTunnel setzt GEO_AGENT_GROUNDTUNNEL (Standard http://localhost:8600)."],bereitschaft:["Bewertbarkeit","Was GroundTwin mit den Daten dieses Projekts bewerten kann. Grundlage ist der Wissenskatalog: jede Regel, Korrelation oder Analyse nennt ihre Eingaben, ihre Quelle und ihre Grenzen. ✓ möglich: alle Eingaben da. ◐ hinweisend: läuft mit angenommenen Eingaben (z. B. Lage in der Reihe) oder nur mit einem Teil der Eingaben (z. B. DAUB-Vorauswahl aus der Ansprache). ✗ blockiert: es fehlt etwas; die Liste darunter sagt, welcher Versuch oder welches Dokument es liefert. Sondierungen zählen nur mit Lage, GOK und Werten. GroundTwin leitet ab; charakteristische Werte legt der Ingenieur fest."],geoldg:["Geologiedatengesetz (GeolDG)","Wer bohrt oder bohren lässt, muss die Untersuchung beim Geologischen Dienst des Landes anzeigen und die Daten übermitteln: Anzeige spätestens zwei Wochen vor Beginn (§ 8), Fachdaten wie das Schichtenverzeichnis spätestens drei Monate nach Abschluss (§ 9), Bewertungsdaten wie Gutachten und räumliche Modelle mit Dokumentation auf Verlangen (§ 10). Die Liste zeigt je Bohrung, was GroundTwin liefert (Lage, GOK, Endteufe, geprüfte Schichten) und was aus dem Bohrprotokoll kommt (Bohrverfahren, Ausbau, Proben, Messungen, Labor). Das Paket enthält BoreholeML, IFC, Prüfbericht, Modelldokumentation und eine Prüfliste zum Ergänzen. Hilfe, keine Rechtsberatung: Form und Weg legt die zuständige Behörde fest."],geoldg_abschluss:["Abschluss der Untersuchung","Die Untersuchung gilt mit Ablauf der Dauer als abgeschlossen, die in der Anzeige angegeben wurde – außer eine Fortdauer wurde rechtzeitig angezeigt (§ 15 Abs. 1). Ab dann laufen drei Monate für die Fachdaten; ist eine Behörde verpflichtet, etwa als Auftraggeber, sechs Monate für die Bewertungsdaten (§ 10 Abs. 2 Satz 2). Die Daten bleiben im Projekt."],export:["Export","IFC 4.3 mit Prüfstand, Bodenansprache je Schicht und Beschreibungen je Einheit; dazu Prüfbericht und die Daten als JSON."],sondierungen:["Sondierungen","Ramm- (DPH, N10 je 10 cm) und Drucksondierungen (CPT, q_c/f_s) aus dem Gutachten. Die Werte bleiben, wie sie im PDF stehen; gescannte Diagramme ohne sichere Achse liefern nur Code und Seite. GOK aus dem PDF oder eingeben, Lage eingeben oder auf dem gesperrten Lageplan setzen."],ueberhoehung:["Überhöhung","Höhen im Viewer mal Faktor, damit dünne Schichten sichtbar werden. Die Koordinaten bleiben echt."]};let j=null,pn=null;function Te(){j?.remove(),j=null,pn=null}function Qt(e,n){e.preventDefault(),e.stopPropagation();const t=e.currentTarget;if(pn===t){Te();return}Te();const[a,l]=gn[n];j=document.createElement("div"),j.className="hilfe-blase",j.setAttribute("role","tooltip"),j.innerHTML="<strong></strong><p></p>",j.querySelector("strong").textContent=a,j.querySelector("p").textContent=l,document.body.append(j);const s=t.getBoundingClientRect(),o=j.getBoundingClientRect(),d=Math.min(Math.max(8,s.left+s.width/2-o.width/2),window.innerWidth-o.width-8),h=s.bottom+8+o.height>window.innerHeight?s.top-o.height-8:s.bottom+8;Object.assign(j.style,{left:`${d}px`,top:`${h}px`}),pn=t}document.addEventListener("click",e=>{j&&!j.contains(e.target)&&Te()});document.addEventListener("keydown",e=>{e.key==="Escape"&&Te()});const b=e=>i`<button type="button" class="hilfe" title=${gn[e][0]} aria-label=${`Hilfe: ${gn[e][0]}`}
    @click=${n=>Qt(n,e)}>?</button>`,Yt="https://sgx.geodatenzentrum.de/wmts_basemapde/tile/1.0.0/de_basemapde_web_raster_farbe/default/GLOBAL_WEBMERCATOR/{z}/{y}/{x}.png",Xt="https://tile.openstreetmap.org/{z}/{x}/{y}.png",Nn=[51.16,10.45];let be=null;const Le=e=>e.replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]),Pn=e=>e.toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1});async function ei(){const[{default:e}]=await Promise.all([hn(()=>import("./leaflet-src-7ah4FPQk.js").then(n=>n.l),[],import.meta.url),hn(()=>Promise.resolve({}),__vite__mapDeps([0]),import.meta.url)]);return new Promise(n=>{const t=document.createElement("dialog");t.className="karte-dialog",t.setAttribute("aria-label","Standort auf der Karte wählen"),t.innerHTML=`
      <header><strong>Standort auf der Karte wählen</strong>
        <button type="button" class="symbol schliessen" aria-label="Karte schließen">✕</button></header>
      <div class="karte-flaeche"></div>
      <footer>
        <div class="karte-info klein" aria-live="polite">In die Karte klicken: der Punkt wird der Standort (zum Orientieren,
          auf wenige Meter genau). Mausrad zoomt, Ziehen verschiebt.</div>
        <div class="zeile"><span class="fueller"></span>
          <button type="button" class="abbrechen">Abbrechen</button>
          <button type="button" class="primaer uebernehmen" disabled>Punkt übernehmen</button></div>
      </footer>`,document.body.append(t),t.showModal();const a=t.querySelector(".karte-info"),l=t.querySelector(".uebernehmen"),s=e.map(t.querySelector(".karte-flaeche"),{zoomControl:!0,attributionControl:!0}).setView(be?[be.breite,be.laenge]:Nn,be?.zoom??6),o=new Date().getFullYear(),d=e.tileLayer(Yt,{maxZoom:18,attribution:`© <a href="https://basemap.de" target="_blank" rel="noopener">GeoBasis-DE / BKG (${o})</a> <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>`}).addTo(s),h=e.tileLayer(Xt,{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap-Mitwirkende</a>'});e.control.layers({"basemap.de (BKG)":d,OpenStreetMap:h},{},{position:"topright"}).addTo(s),e.control.scale({imperial:!1}).addTo(s);const c=e.circleMarker(Nn,{radius:8,color:"#10210a",weight:2,fillColor:"#a2c513",fillOpacity:.95});let v=null,g=0;s.on("click",async y=>{const D=++g;c.setLatLng(y.latlng).addTo(s),v=null,l.disabled=!0,a.textContent="wird umgerechnet …";try{const m=await $.standortPunkt(Number(y.latlng.lng.toFixed(7)),Number(y.latlng.lat.toFixed(7)));if(D!==g)return;v=m,l.disabled=!1,a.innerHTML=`<b>Rechtswert ${Pn(m.x)} · Hochwert ${Pn(m.y)} · EPSG:${m.epsg}</b>
          <ul class="dienste">${m.dienste.map(S=>`<li class="${S.art}">${/^https?:\/\//.test(S.url??"")?`<a href="${Le(S.url)}" target="_blank" rel="noopener noreferrer">${Le(S.text)}</a>`:Le(S.text)}${S.status==="ungeprueft"?' <span class="ungeprueft">ungeprüft</span>':""}</li>`).join("")}</ul>
          <span class="leise">Das Land aus den Ländergrenzen (VG2500 des BKG, auf rund 150 m); Portale als Link.</span>`}catch(m){if(D!==g)return;a.innerHTML=`<span class="warnung">${Le(m.message)}</span>`}});const k=y=>{const D=s.getCenter();be=y?{laenge:y.laenge,breite:y.breite,zoom:Math.max(s.getZoom(),14)}:{laenge:D.lng,breite:D.lat,zoom:s.getZoom()},s.remove(),t.close(),t.remove(),n(y)};t.querySelector(".schliessen").addEventListener("click",()=>k(null)),t.querySelector(".abbrechen").addEventListener("click",()=>k(null)),l.addEventListener("click",()=>k(v)),t.addEventListener("cancel",y=>{y.preventDefault(),k(null)}),requestAnimationFrame(()=>s.invalidateSize())})}let W=[],mn=!0,Ee=!1;const L={x:"",y:"",epsg:25832,name:""};let pe=null;const ni=[[25832,"ETRS89 / UTM 32N"],[25833,"ETRS89 / UTM 33N"],[4647,"ETRS89 / UTM 32N (zE-N)"],[5650,"ETRS89 / UTM 33N (zE-N)"]];async function mt(e){for(;;){const n=await w(()=>$.auftrag(e));if(!n)return;if(r.auftrag=n,p(),n.fertig){r.auftrag=null;for(const t of n.fehler)E(t,"fehler",1e4);n.projekt?(W=[],await re(n.projekt,"bohrungen")):p();return}await new Promise(t=>setTimeout(t,600))}}const bt=()=>r.z?.standort?r.sig:"";async function ti(){if(!W.length)return;const e=await w(()=>$.gutachten(W,mn&&!!r.info?.ocr,bt()));e&&await mt(e.id)}async function ii(){const e=Number(L.x.replace(",",".")),n=Number(L.y.replace(",","."));if(!Number.isFinite(e)||!Number.isFinite(n)||!L.x||!L.y){E("Rechtswert und Hochwert als Zahlen eingeben.","warn");return}const t=await w(()=>$.standort(e,n,L.epsg,L.name),"Standort wird angelegt …");t&&(await re(t.projekt,t.vorhanden?void 0:"lage"),t.vorhanden&&E(`Den Standort gibt es schon: „${r.z?.name}“ geöffnet.`))}async function ai(){let e=null;try{e=await ei()}catch(n){E(`Karte: ${n.message}`,"fehler",8e3)}e&&(L.x=String(e.x),L.y=String(e.y),L.epsg=e.epsg,pe=e.dienste,p())}function si(){const e=(t,a,l)=>i`
    <label class="feld"><span>${a}</span><input type="text" inputmode=${t==="name"?"text":"decimal"}
      aria-label=${a} placeholder=${l} .value=${L[t]} @input=${s=>{L[t]=s.target.value,t!=="name"&&pe&&(pe=null),p()}}></label>`,n=!!(L.x.trim()&&L.y.trim());return i`
    <section class="weg" aria-labelledby="weg-standort">
      <div class="weg-symbol" aria-hidden="true">◎</div>
      <h2 id="weg-standort">Standort</h2>
      <p class="weg-text">Noch kein Gutachten? Ein Punkt auf der Karte genügt: Bohrungen der Länder rund um den Punkt –
        eine <b>Vorerkundung</b>, kein Ersatz für das Gutachten. ${b("standort")}</p>
      <button class=${n?"":"primaer gross-knopf"} @click=${ai}>🗺 Auf der Karte wählen</button>
      ${n?i`<div class="punkt-wahl">
        <p class="klein"><b>${L.x} / ${L.y}</b> · EPSG:${L.epsg}</p>
        ${pe?pt(pe):u}
        ${e("name","Name (frei)","z. B. Marl Nord")}
        <button class="primaer gross-knopf" @click=${ii}>Projekt am Standort anlegen →</button>
      </div>`:u}
      <details class="still">
        <summary>Koordinaten eingeben</summary>
        <div class="raster-2">
          ${e("x","Rechtswert","z. B. 368130")}
          ${e("y","Hochwert","z. B. 5724400")}
          <label class="feld"><span>System</span>
            <select aria-label="System des Standorts" @change=${t=>{L.epsg=Number(t.target.value),pe=null,p()}}>
              ${ni.map(([t,a])=>i`<option value=${t} ?selected=${L.epsg===t}>${t} · ${a}</option>`)}
            </select></label>
        </div>
        <p class="leise klein">ETRS89/UTM, nur Deutschland. ${b("karte")}</p>
      </details>
    </section>`}async function bn(e){const n=await w(()=>$.beispiel(e),"Beispiel wird geöffnet …");n?.projekt?await re(n.projekt,n.schritt??"bohrungen"):n?.auftrag&&await mt(n.auftrag)}function Kn(e){W=[...e??[]].filter(n=>/\.(pdf|json|xml)$/i.test(n.name)),e?.length&&!W.length&&E("Bitte PDF-Dateien wählen (oder eine Extraktion als JSON, Bohrungen als BoreholeML).","warn"),p()}async function ri(e,n){confirm(`Projekt „${n}“ mit allen Korrekturen löschen? Auch die hier abgelegte Kopie des Gutachtens und die Seitenbilder werden gelöscht, wenn kein anderes Projekt sie nutzt. Ihre eigene Datei bleibt unberührt.`)&&(await w(()=>$.loeschen(e)),await Qe())}function li(){const e=r.auftrag,n=!!r.info?.ocr;return i`
    <section class="weg" aria-labelledby="weg-gutachten">
      <div class="weg-symbol" aria-hidden="true">⇪</div>
      <h2 id="weg-gutachten">Gutachten</h2>
      <p class="weg-text">Das Bodengutachten als PDF – Vektor oder Scan. Die Bohrungen werden erkannt; Sie prüfen sie,
        sehen sie in 3D und vergleichen sie mit den Bohrungen der Länder.</p>
      ${bt()?i`<p class="hinweis-standort">Zum Standort <b>${r.z.name}</b>: Bohrungen der Länder (mit Prüfstand),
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
        <label class=${`ablage ${Ee?"ueber":""} ${W.length?"bereit":""}`}
          @dragover=${t=>{t.preventDefault(),Ee=!0,p()}}
          @dragleave=${()=>{Ee=!1,p()}}
          @drop=${t=>{t.preventDefault(),Ee=!1,Kn(t.dataTransfer?.files)}}>
          <input type="file" accept=".pdf,application/pdf,.json,application/json,.xml,application/xml,text/xml" multiple @change=${t=>Kn(t.target.files)}>
          <strong>${W.length?W.map(t=>t.name).join(", "):"PDF hierher ziehen oder klicken"}</strong>
          <span class="leise klein">${W.length?`${W.length} Datei(en) bereit`:"mehrere Dateien möglich (z. B. Anlagen 2–4)"}</span>
        </label>
        <button class="primaer gross-knopf" ?disabled=${!W.length} @click=${ti}>Auswerten →</button>
        <details class="still">
          <summary>Optionen</summary>
          <div class="zeile">
            <label class="schalter" title=${n?"":"nicht installiert: pip install -r requirements-ocr.txt"}>
              <input type="checkbox" .checked=${mn&&n} ?disabled=${!n} @change=${t=>{mn=t.target.checked}}>
              OCR für Scans ${n?"":"(nicht installiert)"}
            </label>${b("ocr")}
          </div>
          <p class="leise klein">Auch eine Extraktion als JSON oder Bohrungen als BoreholeML (XML) lassen sich laden.</p>
        </details>`}
    </section>`}const Tn=5;function jn(e){return e.map(n=>i`
    <tr>
      <td><button class="link" @click=${()=>re(n.signatur)}>${n.name}</button>${n.standort?i` <span class="abzeichen vorerkundung" title="Standort ohne Gutachten">Standort</span>`:u}
        <div class="leise klein">${n.dokumente.join(", ")}</div></td>
      <td class="zahl" title=${n.fremd?`davon ${n.fremd} aus den Datenbanken der Länder`:""}>${n.bohrungen}</td>
      <td class="zahl">${n.geprueft}${n.eincheckungen?i` · <span title="eingecheckt">✓${n.eincheckungen}</span>`:u}</td>
      <td class="leise klein">${n.geaendert}</td>
      <td><button class="symbol" title="Projekt löschen" aria-label="Projekt löschen" @click=${()=>ri(n.signatur,n.name)}>🗑</button></td>
    </tr>`)}async function oi(e){const n=e.files?.[0];if(e.value="",!n)return;const t=await w(()=>$.projektdateiOeffnen(n),"Projektdatei wird geprüft …");if(t){await Qe(),await re(t.projekt),E(`Projekt „${t.name}“ geöffnet`,"ok");for(const a of t.hinweise)E(a,"warn",12e3)}}function ui(){return i`
    <details class="still projektdatei">
      <summary>Projekt von einem anderen Rechner öffnen</summary>
      <p class="leise klein">Dort im Menü ⋯ „Projekt als Datei sichern“ wählen, hier die Datei öffnen. ${b("projektdatei")}</p>
      <label class="datei-knopf"><input type="file" accept=".zip,application/zip" aria-label="Projektdatei öffnen"
        @change=${e=>oi(e.target)}>Projektdatei wählen …</label>
    </details>`}function ci(){if(!r.projekte.length)return u;const e=i`<thead><tr><th>Projekt</th><th>Bohrungen</th><th>geprüft</th><th>geändert</th><th></th></tr></thead>`,n=r.projekte.slice(Tn);return i`
    <section class="zuletzt">
      <h3>Zuletzt bearbeitet</h3>
      <table class="tabelle kompakt">${e}<tbody>${jn(r.projekte.slice(0,Tn))}</tbody></table>
      ${n.length?i`<details class="still"><summary>Alle ${r.projekte.length} Projekte</summary>
        <table class="tabelle kompakt">${e}<tbody>${jn(n)}</tbody></table></details>`:u}
    </section>`}function di(){const e=r.info?.hauptbeispiel;return e?i`
    <section class="hauptbeispiel">
      <div>
        <h3>Beispielvortrieb der Ground Family</h3>
        <p class="leise">17 Bohrungen entlang eines erfundenen Vortriebs: hier das Baugrundmodell, in GroundTunnel die
          Ringe und die Daten der Maschine, in GroundML das daraus Gelernte – dasselbe Beispiel in allen drei Apps; der
          Schalter oben wechselt mit ihm.</p>
      </div>
      <button class="primaer" ?disabled=${!!r.auftrag} @click=${()=>bn(e.name)}>Beispiel öffnen</button>
    </section>`:u}function hi(){const e=r.auftrag,n=r.info?.beispiele??[];return i`
    <details class="still beispiele">
      <summary>Beispiele ausprobieren</summary>
      <div class="zwei-spalten">
        <div>
          <h4 class="klein">Gutachten ${b("beispiele")}</h4>
          <ul class="auswahl-liste">
            ${n.filter(t=>!t.standort).map(t=>i`
              <li><button class="link" ?disabled=${!!e} @click=${()=>bn(t.name)}>${t.titel}</button></li>`)}
          </ul>
        </div>
        <div>
          <h4 class="klein">Standort <span class="leise">(Bohrungen der Länder: Abfrage im Schritt Lage, mit Netz)</span></h4>
          <ul class="auswahl-liste">
            ${n.filter(t=>t.standort).map(t=>i`
              <li><button class="link" ?disabled=${!!e} @click=${()=>bn(t.name)}>${t.titel}</button></li>`)}
          </ul>
        </div>
      </div>
    </details>`}function gi(){return i`
    <div class="seite-mitte start">
      <header class="start-titel">
        <h1>Baugrund verstehen.</h1>
        <p>Bohrungen aus dem Gutachten oder vom Standort – geprüft, in 3D, im Vergleich mit den Bohrungen der Länder.</p>
      </header>
      <div class="wege">
        ${li()}
        ${si()}
      </div>
      ${di()}
      ${ci()}
      ${ui()}
      ${hi()}
      ${r.info?i`<p class="leise klein impressum">GroundModel ${r.info.version} · Ground Family ·
        <a href="dienste.html" target="_blank" rel="noopener">Dienste der Länder</a> ·
        <a href="viewer.html" target="_blank" rel="noopener">Viewer allein</a> · freie Software unter
        <a href=${`${r.info.quellcode}/blob/main/LICENSE`} target="_blank" rel="noopener">${r.info.lizenz}</a> ·
        <a href=${r.info.quellcode} target="_blank" rel="noopener">Quellcode</a><br>Die App extrahiert und schlägt vor;
        die Interpretation und Freigabe bleibt beim Geotechniker.</p>`:u}
    </div>`}const pi=[["boden","Böden"],["organisch","Organisch"],["geologisch","Geologische Benennung"],["fels","Fels"],["anthropogen","Anthropogen"],["unbekannt","Nicht klassifiziert"]];function ft(e){const n=r.z.klassen;return i`
    ${n.some(t=>t.klasse===e)?u:i`<option .selected=${!0} value=${e}>${e}</option>`}
    ${pi.map(([t,a])=>i`
      <optgroup label=${a}>
        ${n.filter(l=>l.art===t).map(l=>i`
          <option value=${l.klasse} .selected=${l.klasse===e}>${l.name}${l.din4023?` (${l.din4023})`:""}</option>`)}
      </optgroup>`)}`}class mi extends Ut{feld;getippt=!1;gehoertZu="";constructor(n){if(super(n),n.type!==Ct.PROPERTY)throw new Error("feldwert() gehört an .value")}render(n,t){return n==null||Number.isNaN(n)?"":String(n)}update(n,[t,a]){this.feld||(this.feld=n.element,this.feld.addEventListener("input",()=>{this.getippt=!0}),this.feld.addEventListener("change",()=>{this.getippt=!1},{capture:!0}),this.feld.addEventListener("blur",()=>{document.activeElement!==this.feld&&(this.getippt=!1)}));const l=`${r.sig}/${a}`,s=l===this.gehoertZu;if(this.gehoertZu=l,this.getippt&&s)return En;this.getippt=!1;const o=this.render(t,a);return o===this.feld.value?En:(Zt(n),o)}}const z=Wt(mi),Ae="Deutschland · ETRS89 / UTM (amtlich)",le="Deutschland · Gauß-Krüger (alt)",je=[{code:25832,name:"ETRS89 / UTM Zone 32N",gruppe:Ae,e:[22e4,101e4],n:[503e4,614e4],hinweis:"Rechtswert 6-stellig, die meisten Länder"},{code:25833,name:"ETRS89 / UTM Zone 33N",gruppe:Ae,e:[15e4,7e5],n:[509e4,613e4],hinweis:"Rechtswert 6-stellig, Osten (Berlin, Brandenburg, Sachsen, MV)"},{code:4647,name:"ETRS89 / UTM 32N mit Zone (32…)",gruppe:Ae,e:[3223e4,33e6],n:[52e5,614e4],hinweis:"Rechtswert 8-stellig, beginnt mit 32"},{code:5650,name:"ETRS89 / UTM 33N mit Zone (33…)",gruppe:Ae,e:[3315e4,3354e4],n:[52e5,613e4],hinweis:"Rechtswert 8-stellig, beginnt mit 33"},{code:31466,name:"DHDN / Gauß-Krüger Zone 2",gruppe:le,e:[23e5,27e5],n:[52e5,613e4],hinweis:"Rechtswert 7-stellig, beginnt mit 2"},{code:31467,name:"DHDN / Gauß-Krüger Zone 3",gruppe:le,e:[33e5,37e5],n:[52e5,613e4],hinweis:"Rechtswert 7-stellig, beginnt mit 3"},{code:31468,name:"DHDN / Gauß-Krüger Zone 4",gruppe:le,e:[43e5,47e5],n:[52e5,613e4],hinweis:"Rechtswert 7-stellig, beginnt mit 4"},{code:31469,name:"DHDN / Gauß-Krüger Zone 5",gruppe:le,e:[531e4,57e5],n:[52e5,613e4],hinweis:"Rechtswert 7-stellig, beginnt mit 5"},{code:2398,name:"Krassowski (42/83) / Gauß-Krüger Zone 4",gruppe:le,e:[43e5,47e5],n:[52e5,613e4],hinweis:"neue Länder vor ETRS89, Rechtswert beginnt mit 4"},{code:2399,name:"Krassowski (42/83) / Gauß-Krüger Zone 5",gruppe:le,e:[53e5,57e5],n:[52e5,613e4],hinweis:"neue Länder vor ETRS89, Rechtswert beginnt mit 5"},{code:3068,name:"DHDN / Soldner Berlin",gruppe:"Deutschland · andere",e:[-4e4,9e4],n:[-4e4,8e4],hinweis:"Berlin, alte Katasterkoordinaten (5-stellig)"},{code:2056,name:"CH1903+ / LV95",gruppe:"Schweiz",e:[245e4,287e4],n:[103e4,134e4],hinweis:"E 2 xxx xxx, N 1 xxx xxx"},{code:21781,name:"CH1903 / LV03",gruppe:"Schweiz",e:[45e4,87e4],n:[3e4,34e4],hinweis:"Y 6-stellig, X 5–6-stellig (alt)"},{code:31254,name:"MGI / Austria GK West",gruppe:"Österreich",e:[-11e4,17e4],n:[11e4,34e4],hinweis:"Rechtswert um 0 (±), Hochwert ohne 5 000 000"},{code:31255,name:"MGI / Austria GK Central",gruppe:"Österreich",e:[-16e4,17e4],n:[9e4,46e4],hinweis:"Rechtswert um 0 (±), Hochwert ohne 5 000 000"},{code:31256,name:"MGI / Austria GK East",gruppe:"Österreich",e:[-16e4,1e5],n:[1e5,48e4],hinweis:"Rechtswert um 0 (±), Hochwert ohne 5 000 000"},{code:31257,name:"MGI / Austria GK M28 (BMN)",gruppe:"Österreich",e:[4e4,32e4],n:[11e4,34e4],hinweis:"Bundesmeldenetz West"},{code:31258,name:"MGI / Austria GK M31 (BMN)",gruppe:"Österreich",e:[29e4,62e4],n:[9e4,46e4],hinweis:"Bundesmeldenetz Mitte"},{code:31259,name:"MGI / Austria GK M34 (BMN)",gruppe:"Österreich",e:[59e4,85e4],n:[1e5,48e4],hinweis:"Bundesmeldenetz Ost"},{code:32632,name:"WGS 84 / UTM Zone 32N",gruppe:"GPS (WGS 84)",e:[22e4,101e4],n:[503e4,614e4],hinweis:"wie ETRS89 / UTM 32N (Abweichung < 1 m)"},{code:32633,name:"WGS 84 / UTM Zone 33N",gruppe:"GPS (WGS 84)",e:[15e4,7e5],n:[509e4,613e4],hinweis:"wie ETRS89 / UTM 33N (Abweichung < 1 m)"}],bi=new Map(je.map(e=>[e.code,e]));function Sn(e){return e?bi.get(e)??null:null}function _n(e){if(!e)return"ohne System (lokal)";const n=Sn(e);return n?`EPSG ${e} · ${n.name}`:`EPSG ${e} (nicht in der Liste)`}const $t=(e,n,t)=>n>=e.e[0]&&n<=e.e[1]&&t>=e.n[0]&&t<=e.n[1];function fi(e,n){return e===null||n===null||!Number.isFinite(e)||!Number.isFinite(n)?[]:je.filter(t=>t.gruppe!=="GPS (WGS 84)"&&$t(t,e,n))}function kt(e,n,t){if(n===null||t===null||!Number.isFinite(n)||!Number.isFinite(t))return null;const a=fi(n,t),l=a.slice(0,3).map(o=>`${o.code} (${o.name})`).join(", ");if(!e)return a.length?{ok:!1,text:`Kein System gewählt – die Werte passen zu ${l}.`}:null;const s=Sn(e);return s?$t(s,n,t)?{ok:!0,text:`passt zu EPSG ${e} (${s.hinweis})`}:{ok:!1,text:a.length?`Rechts-/Hochwert passen nicht zu EPSG ${e} (${s.hinweis}), aber zu ${l}.`:"Rechts-/Hochwert passen zu keinem System der Liste – Ziffern prüfen (z. B. fehlende Zonenkennung)."}:{ok:!1,text:`EPSG ${e} ist nicht in der Liste – bitte prüfen.`}}function Xe(e,n,t="Koordinatensystem"){const a=[...new Set(je.map(s=>s.gruppe))],l=e!==null&&!Sn(e);return i`
    <select class="epsg" aria-label=${t} title=${_n(e)}
      @change=${s=>{const o=s.target.value;n(o===""?null:Number(o))}}>
      <option value="" .selected=${e===null}>– ohne (lokal) –</option>
      ${l?i`<option value=${String(e)} .selected=${!0}>EPSG ${e} – nicht in der Liste ⚠</option>`:u}
      ${a.map(s=>i`
        <optgroup label=${s}>
          ${je.filter(o=>o.gruppe===s).map(o=>i`
            <option value=${String(o.code)} .selected=${o.code===e}>${o.code} · ${o.name}</option>`)}
        </optgroup>`)}
    </select>`}const Se=(e,n=2)=>e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n});function wt(e){for(const n of[.5,1,2,5,10,20,50,100])if(e/n<=12)return n;return 200}function $i(e,n){const t=Math.max(1,...e.map(c=>c.bis)),a=12,l=(n.hoehe-a-14)/t,s=34,o=46,d=wt(t),h=[];for(let c=0;c<=t+1e-9;c+=d)h.push(c);return i`<svg class="saeule" viewBox="0 0 150 ${n.hoehe}" width="150" height=${n.hoehe} role="img" aria-label="Bohrsäule">
    <defs>
      <pattern id="schraffur-warn" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill="#e6e6e6"></rect><line x1="0" y1="0" x2="0" y2="6" stroke="#f0a33a" stroke-width="3"></line>
      </pattern>
    </defs>
    ${h.map(c=>K`
      <line x1=${s-5} x2=${s} y1=${a+c*l} y2=${a+c*l} class="achse"></line>
      <text x=${s-7} y=${a+c*l+3} class="achse-text" text-anchor="end">${Se(c,d<1?1:0)}</text>`)}
    <line x1=${s} x2=${s} y1=${a} y2=${a+t*l} class="achse"></line>
    ${e.map(c=>K`
      <g class=${`schicht ${c.k===n.gewaehlt?"gewaehlt":""} ${c.warn?"warn":""}`} @click=${()=>n.waehlen?.(c.k)}>
        <title>${c.titel}</title>
        <rect x=${s+4} y=${a+c.von*l} width=${o} height=${Math.max(1,(c.bis-c.von)*l)}
          fill=${c.warn?"url(#schraffur-warn)":c.farbe}></rect>
        ${c.geprueft?K`<text x=${s+o+9} y=${a+(c.von+c.bis)/2*l+4} class="haken">✓</text>`:u}
        ${(c.bis-c.von)*l>11?K`<text x=${s+o+22} y=${a+c.bis*l-2} class="tiefe">${Se(c.bis)}</text>`:u}
      </g>`)}
  </svg>`}function ki(e,n){const t=[...e.bohrungen].sort((m,S)=>m.x-S.x||m.y-S.y);if(!t.length)return u;const a=new Map(e.einheiten.map(m=>[m.name,m.farbe])),l=Math.max(...t.map(m=>m.gok)),s=Math.min(...t.map(m=>m.endteufe_nhn)),o=m=>Math.min(m.endteufe_nhn,...m.einheiten.filter(S=>S.status==="vorhanden").map(S=>S.uk_modell)),d=22,h=44,c=Math.max(38,Math.min(70,900/t.length)),v=h+t.length*c+10,g=(n.hoehe-d-10)/Math.max(1,l-s),k=m=>d+(l-m)*g,y=wt(l-s),D=[];for(let m=Math.ceil(s/y)*y;m<=l+1e-9;m+=y)D.push(m);return i`<svg class="einheitenprofil" viewBox="0 0 ${v} ${n.hoehe}" width=${v} height=${n.hoehe} role="img"
      aria-label="Einheiten je Bohrung">
    <defs><pattern id="schraffur-endteufe" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#14171c" fill-opacity="0.35"></rect><line x1="0" y1="0" x2="0" y2="6" stroke="#14171c" stroke-width="3"></line>
    </pattern></defs>
    ${D.map(m=>K`
      <line x1=${h-4} x2=${v} y1=${k(m)} y2=${k(m)} class="raster"></line>
      <text x=${h-6} y=${k(m)+3} class="achse-text" text-anchor="end">${Se(m,y<1?1:0)}</text>`)}
    ${t.map((m,S)=>{const O=h+S*c+c*.2,H=c*.6;return K`
        <text x=${O+H/2} y=${d-8} class="code" text-anchor="middle">${m.code}</text>
        ${m.einheiten.filter(G=>G.status==="vorhanden"&&G.ok_modell-G.uk_modell>.001).map(G=>K`
          <rect x=${O} y=${k(G.ok_modell)} width=${H} height=${Math.max(.8,(G.ok_modell-G.uk_modell)*g)}
            fill=${a.get(G.einheit)??"#ccc"} class=${`einheit ${n.gewaehlt===G.einheit?"gewaehlt":""}`}
            @click=${()=>n.waehlen?.(G.einheit)}>
            <title>${m.code}: ${G.einheit} ${Se(G.ok_modell)} bis ${Se(G.uk_modell)} m NHN</title>
          </rect>`)}
        ${m.endteufe_nhn-o(m)>.01?K`<rect x=${O} y=${k(m.endteufe_nhn)} width=${H} height=${(m.endteufe_nhn-o(m))*g}
          fill="url(#schraffur-endteufe)" class="extrapoliert"></rect>`:u}
        <line x1=${O-3} x2=${O+H+3} y1=${k(m.endteufe_nhn)} y2=${k(m.endteufe_nhn)} class="endteufe"></line>`})}
  </svg>`}let Oe="";const Fe=new Map;let Re=null,en="",U=.5;const He=(e,n=2)=>e==null?"":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n}),wi=()=>(r.z?.sondierungen??[]).find(e=>e.id===Oe)??null;async function vi(e){Oe=e,r.bid="",p(),await Gn(e,!0)}async function Gn(e,n=!1){if(!r.sig||!n&&Fe.has(e))return;const t=await w(()=>$.sondierung(r.sig,e));t&&(Fe.set(e,t),p())}function fe(e,n,t){return Fe.delete(e.id),f([{op:"sondierung",sondierung:e.id,feld:n,wert:t}]).then(()=>Gn(e.id,!0))}function zi(e){return e.entfernt?i`<span class="zeichen raus" title="nicht im Projekt">–</span>`:e.werte_n?e.geprueft?i`<span class="zeichen ok" title="geprüft">✓</span>`:i`<span class="zeichen" title="noch zu prüfen">○</span>`:i`<span class="zeichen warn" title="ohne Werte (nur Code und Seite gelesen)">⚠</span>`}function Bi(){const e=r.z?.sondierungen??[];if(!e.length)return u;const[n,t]=r.z.pruefstand.sondierungen??[0,0];return i`
    <h4 class="sondierungen-kopf">Sondierungen <span class="leise klein">${n}/${t} geprüft</span> ${b("sondierungen")}</h4>
    <ul class="bliste" role="listbox" aria-label="Sondierungen">
      ${e.map(a=>i`
        <li role="option" aria-selected=${String(a.id===Oe)} class=${`${a.id===Oe?"aktiv":""} ${a.entfernt?"raus":""}`}
          @click=${()=>vi(a.id)}>
          ${zi(a)}
          <span class="name">${a.code}</span>
          <span class="wert klein">${a.art}${a.werte_n?` · ${a.werte_n}`:""}</span>
        </li>`)}
    </ul>`}function yi(e){const n=e[2];return n&&typeof n=="object"?[Number(e[0]),Number(e[1]),n.wert,n.zensiert]:[Number(e[0]),Number(e[1]),n==null?null:Number(n),!1]}function Si(e,n){const o=e.art.toUpperCase().startsWith("DP")||e.art.toUpperCase()==="SRS",d=Math.max(e.endtiefe??0,...n.werte.map(m=>Number(o?m[1]:m[0])||0),1),h=m=>22+m/d*392;if(o){const m=n.werte.map(yi),[S,O]=Object.entries(n.einheiten)[0]??["N10","Schläge/10 cm"],H=Math.ceil(Math.max(10,...m.map(M=>M[2]??0))/10)*10,G=M=>34+M/H*258,jt=m.map(([M,I,ie])=>ie===null?"":`M${G(ie)},${h(M)} V${h(I)}`).join(" "),Ot=m.slice(1).map(([M,,I],ie)=>I===null||m[ie][2]===null?"":`M${G(m[ie][2])},${h(M)} H${G(I)}`).join(" ");return K`<svg class="sondierung-kurve" viewBox=${"0 0 300 420"} role="img" aria-label=${`${e.code}: ${S} über der Tiefe`}>
      ${Array.from({length:H/(H>60?20:10)+1},(M,I)=>I*(H>60?20:10)).map(M=>K`
        <line x1=${G(M)} x2=${G(M)} y1=${22} y2=${414} class="gitter"/>
        <text x=${G(M)} y=${16} text-anchor="middle">${M}</text>`)}
      ${Array.from({length:Math.floor(d)+1},(M,I)=>K`<text x=${30} y=${h(I)+3} text-anchor="end">${I}</text>`)}
      <path d=${`${jt} ${Ot}`} class="treppe"/>
      ${m.filter(M=>M[3]).map(([M,I,ie])=>K`<text x=${G(ie??0)+3} y=${(h(M)+h(I))/2+3} class="zensiert">&gt;</text>`)}
      <text x=${34} y=${418} class="achse">${S} [${O}] · Tiefe [m]</text>
    </svg>`}const c=n.werte.map(m=>[Number(m[0]),m[1]===null?null:Number(m[1]),m[2]===null||m[2]===void 0?null:Number(m[2])]),v=Math.max(1,...c.map(m=>m[1]??0)),g=Math.max(1,...c.map(m=>m[2]??0)),k=m=>34+m/v*258,y=m=>34+m/g*258,D=(m,S)=>c.filter(O=>O[S]!==null).map((O,H)=>`${H?"L":"M"}${m(O[S])},${h(O[0])}`).join(" ");return K`<svg class="sondierung-kurve" viewBox=${"0 0 300 420"} role="img" aria-label=${`${e.code}: q_c über der Tiefe`}>
    ${Array.from({length:Math.floor(d)+1},(m,S)=>K`<text x=${30} y=${h(S)+3} text-anchor="end">${S}</text>`)}
    <path d=${D(k,1)} class="qc"/><path d=${D(y,2)} class="fs"/>
    <text x=${34} y=${16} class="achse">q_c bis ${He(v,1)}</text>
    <text x=${292} y=${16} text-anchor="end" class="achse fs">f_s bis ${He(g,1)}</text>
  </svg>`}function oe(e,n,t=u){return i`<label class="feld"><span>${e}</span>${n}${t}</label>`}async function _i(e){if(e.seite===null||!r.z?.dokumente[e.dokument_index]?.pdf)return;const n=`${r.sig}/${e.dokument_index}/${e.seite}`;if(Re?.schluessel===n||en===n)return;en=n;const t=await w(()=>$.seite(r.sig,e.dokument_index,e.seite-1));en="",t&&(Re={schluessel:n,daten:t},p())}function Gi(e,n){_i(e);const t=Re?.schluessel===`${r.sig}/${e.dokument_index}/${e.seite}`?Re.daten:null,a=n?.beleg?.bbox;return i`
    <aside class="quelle-spalte">
      <div class="saeule-rahmen">${n?Si(e,n):i`<p class="leise klein">Werte werden geladen …</p>`}</div>
      ${!r.z?.dokumente[e.dokument_index]?.pdf||e.seite===null?u:i`<div class="pdf-rahmen">
        <div class="pdf-kopf"><b>Quelle im PDF</b> <span class="leise klein">S. ${e.seite}</span>
          <span class="fueller"></span>
          <button class="symbol" title="kleiner" @click=${()=>{U=Math.max(.25,U/1.4),p()}}>−</button>
          <button class="symbol" title="größer" @click=${()=>{U=Math.min(1.5,U*1.4),p()}}>+</button>
        </div>
        ${t?i`
          <div class="pdf-seite">
            <div class="pdf-flaeche" style=${`width:${t.breite_pt*t.px_je_pt*U}px;height:${t.hoehe_pt*t.px_je_pt*U}px`}>
              <img src=${t.url} alt=${`Seite ${e.seite}`} draggable="false">
              ${a&&a.length===4?i`<div class="bbox saeule-bbox" style=${`left:${a[0]*t.px_je_pt*U}px;top:${a[1]*t.px_je_pt*U}px;width:${(a[2]-a[0])*t.px_je_pt*U}px;height:${(a[3]-a[1])*t.px_je_pt*U}px`}></div>`:u}
            </div>
          </div>`:i`<p class="leise klein">Seite wird geladen …</p>`}
      </div>`}
    </aside>`}function xi(){const e=wi();if(!e)return null;const n=Fe.get(e.id);n||Gn(e.id);const t=(a,l,s)=>i`<input type="number" step=${s}
    .value=${z(l,`${e.id}/${a}`)} @change=${o=>fe(e,a,o.target.value.trim()||null)}>`;return i`
    <section class="bohrung-detail sondierung-detail">
      <div class="kopfzeile">
        <h3>${e.code} <span class="leise klein">${e.art} · ${e.form}${e.seite?` · S. ${e.seite}`:""} · ${e.dokument}</span></h3>
      </div>
      <div class="felder">
        ${oe("GOK [m NHN]",t("gok",e.gok,"0.01"),i`<span class="leise klein">${e.gok_quelle}</span>`)}
        ${oe("Endtiefe [m]",i`<output>${He(e.endtiefe)}</output>`,i`<span class="leise klein">${e.endtiefe_aus}</span>`)}
        ${oe("Rechtswert",t("x",e.x,"0.01"))}
        ${oe("Hochwert",t("y",e.y,"0.01"),e.lage_aus?i`<span class="leise klein">${e.lage_aus}</span>`:u)}
        ${oe("Werte",i`<output>${e.werte_n}${e.n10_max!==null?` · N10 max ${e.n10_max}`:""}${e.zensiert?` · ${e.zensiert} über der Achse`:""}</output>`)}
        ${oe("Quelle",i`<output>${e.quelle}${e.konfidenz!==null?` · Konfidenz ${He(e.konfidenz)}`:""}</output>`)}
      </div>
      ${e.hinweise.length?i`<p class="hinweise">ℹ ${e.hinweise.join(" · ")}</p>`:u}
      <p class="klein leise">Lage: Rechts-/Hochwert eingeben oder im Schritt Lage einen Punkt auf dem gesperrten Plan setzen.
        Die Werte bleiben, wie sie im PDF stehen.</p>
      <div class="detail-fuss">
        <button class="primaer" ?disabled=${e.geprueft||e.entfernt} @click=${()=>fe(e,"geprueft",!0)}>✓ Geprüft</button>
        <button class="leise-knopf" ?disabled=${!e.geprueft} @click=${()=>fe(e,"geprueft",!1)}>Prüfung zurücknehmen</button>
        <span class="fueller"></span>
        ${e.entfernt?i`<button @click=${()=>fe(e,"modell",!0)}>wiederherstellen</button>`:i`<button class="gefahr" @click=${()=>fe(e,"modell",!1)}>🗑 Aus dem Projekt entfernen</button>`}
      </div>
    </section>
    ${Gi(e,n)}`}const vt="unklassifiziert",Di=[["unbestimmt","Art nicht angegeben"],["Ruhewasser","Ruhewasser"],["angetroffen","angetroffen (Anschnitt)"],["Bohrende","nach Bohrende"],["Schichtenwasser","Schichtenwasser"]];let T=null,Ie=null,nn="",$e=.5;const Ve=()=>({bis:"",bodenart:vt,beschreibung:""}),ue=e=>e==null?"":String(e),ee=e=>e.trim()===""?null:Number(e.trim().replace(",",".")),xn=()=>T!==null&&T.sig===r.sig,zt=e=>(r.z?.abgleich??[]).some(n=>n.dokument===Number(e.split(":")[0]));function Dn(e){T={sig:r.sig,...e},p(),requestAnimationFrame(()=>document.querySelector(".von-hand input:not([type=hidden])")?.focus())}function Mi(e){const n=r.z.bohrungen.filter(a=>a.id.startsWith(`${e}:`)),t=n.find(a=>a.id===r.bid)??n[n.length-1];Dn({id:null,nurSchichten:!1,dokument:e,seite:t?.seite??1,von:"0",code:"",gok:"",x:"",y:"",epsg:n.find(a=>a.epsg)?.epsg??null,endteufe:"",wasser:"",wasserArt:"unbestimmt",zeilen:[Ve()]})}function Bt(e,n){const t=[...n].sort((s,o)=>s.von-o.von);let a=0,l="";for(const s of t){if(s.von>a+.01){l=String(s.von);break}a=Math.max(a,s.bis)}Dn({id:e.id,nurSchichten:!0,dokument:Number(e.id.split(":")[0]),seite:e.seite??1,von:String(a),code:e.code,gok:"",x:"",y:"",epsg:null,endteufe:"",wasser:"",wasserArt:"unbestimmt",zeilen:[{...Ve(),bis:l}]})}function Li(e,n){Dn({id:e.id,nurSchichten:!1,dokument:Number(e.id.split(":")[0]),seite:e.seite??1,von:ue(n[0]?.von??0),code:e.code,gok:ue(e.gok),x:ue(e.x),y:ue(e.y),epsg:e.epsg,endteufe:ue(e.von_hand?.endteufe),wasser:ue(e.von_hand?.grundwasser),wasserArt:e.von_hand?.grundwasser_art??"unbestimmt",zeilen:n.map((t,a)=>({von:a&&Math.abs(t.von-n[a-1].bis)>.001?String(t.von):void 0,bis:String(t.bis),bodenart:t.bodenart,beschreibung:t.beschreibung}))})}function Ei(){if(!xn())return!0;const e=T;return(e.zeilen.some(t=>t.bis.trim()||t.beschreibung.trim())||!e.nurSchichten&&!!e.code.trim())&&!confirm("Den angefangenen Eintrag verwerfen?")?!1:(T=null,!0)}function Ai(){T=null,p()}async function Ni(){if(!T)return;const e=T,n=e.zeilen.filter((s,o)=>o===0||s.bis.trim()||s.beschreibung.trim()||s.bodenart!==vt),t=n.map((s,o)=>({von:ee(o?n[o].von??n[o-1].bis:e.von),bis:ee(s.bis),bodenart:s.bodenart,beschreibung:s.beschreibung})),a=e.nurSchichten?t.map(s=>({op:"schicht_ergaenzen",id:e.id,seite:e.seite,...s})):[{op:"bohrung_ergaenzen",...e.id?{id:e.id}:{dokument:e.dokument},seite:e.seite,code:e.code,gok:ee(e.gok),x:ee(e.x),y:ee(e.y),epsg:e.epsg,endteufe:ee(e.endteufe),grundwasser:ee(e.wasser),grundwasser_art:e.wasserArt,schichten:t}];if(!await f(a))return;T=null;const l=e.id??r.z.bohrungen.find(s=>s.von_hand&&s.code===e.code.trim().replace(/\s+/g," "))?.id;l&&await me(l),p()}async function Pi(e,n){const t=`${r.sig}/${e}/${n}`;if(Ie?.schluessel===t||nn===t)return;nn=t;const a=await w(()=>$.seite(r.sig,e,n-1));nn="",a&&(Ie={schluessel:t,daten:a},p())}function Z(e,n){return i`<label class="feld"><span>${e}</span>${n}</label>`}function ce(e,n="",t="number"){return i`<input type=${t} step="0.01" name=${e} placeholder=${n} .value=${C(T[e])}
    @input=${a=>{T[e]=a.target.value}}>`}function Ki(){const e=T,n=(a,l)=>s=>{a[l]=s.target.value,l==="bis"&&p()},t=a=>l=>{l.key==="Enter"&&(l.preventDefault(),a===e.zeilen.length-1&&e.zeilen.push(Ve()),p(),requestAnimationFrame(()=>document.querySelectorAll(".von-hand input[name=bis]")[a+1]?.focus()))};return i`
    <table class="tabelle">
      <thead><tr><th>von [m]</th><th>bis [m]</th><th>Bodenart</th><th>Beschreibung wie im Gutachten</th><th></th></tr></thead>
      <tbody>${e.zeilen.map((a,l)=>i`<tr>
        <td>${l&&a.von===void 0?i`<output class="tief">${e.zeilen[l-1].bis||"–"}</output>`:l?i`<input type="number" step="0.01" min="0" class="tief" name="von" title="Lücke zur vorigen Schicht" .value=${C(a.von)} @input=${n(a,"von")}>`:i`<input type="number" step="0.01" min="0" class="tief" name="von"
            .value=${C(e.von)} @input=${s=>{e.von=s.target.value}}>`}</td>
        <td><input type="number" step="0.01" min="0" class="tief" name="bis" .value=${C(a.bis)} @input=${n(a,"bis")} @keydown=${t(l)}></td>
        <td><select aria-label="Bodenart" @change=${n(a,"bodenart")}>${ft(a.bodenart)}</select></td>
        <td class="beschreibung"><input type="text" name="beschreibung" .value=${C(a.beschreibung)} @input=${n(a,"beschreibung")} @keydown=${t(l)}></td>
        <td>${e.zeilen.length>1?i`<button class="symbol leise-knopf" title="Zeile entfernen" aria-label=${`Zeile ${l+1} entfernen`}
          @click=${()=>{e.zeilen.splice(l,1),p()}}>✕</button>`:u}</td>
      </tr>`)}</tbody>
    </table>
    <button class="link" @click=${()=>{e.zeilen.push(Ve()),p()}}>+ weitere Schicht</button>`}function Ti(){const e=T,n=r.z.dokumente[e.dokument];return i`
    <section class="bohrung-detail von-hand">
      <div class="detail-kopf">
        <h2>${e.nurSchichten?`${e.code}: Schichten ergänzen`:e.id?`${e.code}: Angaben ändern`:"Bohrung ergänzen"} ${b("von_hand")}</h2>
        <p class="leise klein">${n.datei} · Der Eintrag heißt überall „von Hand“ mit dieser Seite und ist danach zu prüfen wie jede gelesene Schicht.</p>
        <div class="felder">
          ${n.seiten||n.pdf?Z("Seite im PDF",i`<input type="number" min="1" max=${n.seiten??u} step="1" class="kurz" name="seite" .value=${z(e.seite,`von_hand/${e.dokument}/seite`)}
            @change=${t=>{e.seite=Math.min(n.seiten??1e5,Math.max(1,Math.round(Number(t.target.value)||1))),p()}}>`):u}
          ${e.nurSchichten?u:i`
            ${Z("Bezeichnung",ce("code","z. B. BK 7","text"))}
            ${Z("GOK [m NHN]",ce("gok","unbekannt"))}
            ${Z("Rechtswert",ce("x","unbekannt"))}
            ${Z("Hochwert",ce("y","unbekannt"))}
            ${Z("Koordinatensystem (EPSG)",Xe(e.epsg,t=>{e.epsg=t,p()}))}
            ${Z("Endteufe [m]",ce("endteufe","automatisch"))}
            ${Z("Grundwasser [m u. GOK]",ce("wasser","keines"))}
            ${Z("Art des Wasserstands",i`<select @change=${t=>{e.wasserArt=t.target.value}}>
              ${Di.map(([t,a])=>i`<option value=${t} .selected=${t===e.wasserArt}>${a}</option>`)}</select>`)}`}
        </div>
      </div>
      ${Ki()}
      ${e.id&&!e.nurSchichten?i`<p class="hinweise">ℹ Nach dem Ändern ist die ganze Bohrung neu zu prüfen.</p>`:u}
      <div class="detail-fuss">
        <button class="primaer" @click=${Ni}>${e.id&&!e.nurSchichten?"Änderung übernehmen":"Ergänzen"}</button>
        <button class="leise-knopf" @click=${Ai}>Abbrechen</button>
      </div>
    </section>`}function ji(){const e=T,n=r.z.dokumente[e.dokument];if(!n.pdf)return i`<aside class="quelle-spalte"></aside>`;Pi(e.dokument,e.seite);const t=Ie?.schluessel===`${r.sig}/${e.dokument}/${e.seite}`?Ie.daten:null,a=s=>{e.seite=Math.min(n.seiten??1e5,Math.max(1,s)),p()},l=t?t.px_je_pt*$e:1;return i`
    <aside class="quelle-spalte nur-pdf"><div class="pdf-rahmen">
      <div class="pdf-kopf">
        <button class="symbol" title="Vorige Seite" ?disabled=${e.seite<=1} @click=${()=>a(e.seite-1)}>‹</button>
        <b>Seite ${e.seite}${n.seiten?` von ${n.seiten}`:""}</b>
        <button class="symbol" title="Nächste Seite" ?disabled=${!!n.seiten&&e.seite>=n.seiten} @click=${()=>a(e.seite+1)}>›</button>
        <span class="fueller"></span>
        <button class="symbol" title="kleiner" @click=${()=>{$e=Math.max(.25,$e/1.4),p()}}>−</button>
        <button class="symbol" title="größer" @click=${()=>{$e=Math.min(1.5,$e*1.4),p()}}>+</button>
      </div>
      ${t?i`<div class="pdf-seite">
        <div class="pdf-flaeche" style=${`width:${t.breite_pt*l}px;height:${t.hoehe_pt*l}px`}><img src=${t.url} alt=${`Seite ${e.seite}`} draggable="false"></div></div>`:i`<p class="leise klein">Seite wird geladen …</p>`}
    </div></aside>`}function Oi(){const e=r.z.abgleich??[];return i`${e.map(n=>i`
    <div class="abgleich klein">
      <label>${e.length>1?`${n.datei}: `:""}Bohrungen im Gutachten
        <input type="number" min="0" step="1" class="tief" placeholder="Zahl" aria-label=${`Bohrungen im Gutachten ${n.datei}`}
          .value=${z(n.laut_gutachten,`abgleich/${n.dokument}`)}
          @change=${t=>{f([{op:"bohrungen_im_gutachten",dokument:n.dokument,wert:ee(t.target.value)}],{leise:!0})}}></label>
      ${b("abgleich")}
      <span class=${n.stimmt===null?"leise":n.stimmt?"ok":"warn"}>${n.stimmt===null?"":n.stimmt?"✓ ":"⚠ "}${n.text}${n.von_hand?` · ${n.von_hand} von Hand ergänzt`:""}</span>
      <button class="link" @click=${()=>Mi(n.dokument)}>+ Bohrung ergänzen</button>
    </div>`)}`}const We=(e,n=2)=>e==null?"":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n}),fn=e=>{const n=e.target.value.trim().replace(",",".");return n===""?null:Number(n)};let Ue=null,tn="",q=.5,On=!1;function yt(){return r.z?.plausibilitaet??[]}function St(e){return yt().find(n=>n.id===e)?.befunde??[]}function Ce(e){const n=Me(),t=n.findIndex(l=>l.id===r.bid),a=n[Math.min(n.length-1,Math.max(0,t+e))];a&&me(a.id)}function _t(){const e=Me(),n=Bn(e.findIndex(t=>t.id===r.bid));n&&me(n)}async function Gt(){const e=r.bid;if(!await f([{op:"bohrung_pruefen",id:e,wert:!0}],{leise:!0}))return;const n=Bn(Me().findIndex(t=>t.id===e));n&&n!==e&&await me(n)}async function Fn(e){const n=r.z.pruefstand,t=e?`Alle Schichten aller ${n.bohrungen[1]} Bohrungen gesammelt bestätigen? Der Prüfbericht weist sie als „gesammelt bestätigt“ aus. Schichten ohne Bodenart bleiben offen.`:"Die Prüfung aller Bohrungen zurücknehmen?";confirm(t)&&await f([{op:"alle_pruefen",wert:e}])}window.addEventListener("keydown",e=>{if(xn()||r.schritt!=="bohrungen"||e.ctrlKey||e.metaKey||e.altKey||e.target?.closest?.("input, select, textarea, [contenteditable]"))return;const t=e.key.toLowerCase();if(e.key==="ArrowDown"||t==="j")Ce(1);else if(e.key==="ArrowUp"||t==="k")Ce(-1);else if(t==="n")_t();else if(t==="g")Gt();else return;e.preventDefault()});const $n=(e,n)=>(n.find(t=>t.k===r.k)?.quelle.seite??n[0]?.quelle.seite??e.seite??0)-1;async function Fi(e,n){const t=Number(e.id.split(":")[0]),a=$n(e,n);if(a<0)return;const l=`${r.sig}/${t}/${a}`;if(Ue?.schluessel===l||tn===l||!r.z?.dokumente[t]?.pdf)return;tn=l;const s=await w(()=>$.seite(r.sig,t,a));tn="",s&&(Ue={schluessel:l,daten:s},p())}function Ri(e){return e.entfernt?i`<span class="zeichen raus" title="nicht im Modell">–</span>`:e.offen>0?i`<span class="zeichen warn" title=${`${e.offen} Schicht(en) nicht klassifiziert`}>⚠</span>`:e.schichten_n&&e.schichten_geprueft===e.schichten_n?i`<span class="zeichen ok" title="alle Schichten geprüft">✓</span>`:i`<span class="zeichen" title="noch zu prüfen">○</span>`}function Hi(e){const n=St(e.id);if(!n.length)return u;const t=n.some(l=>l.stufe==="warnung"),a=n.map(l=>`${l.stufe==="warnung"?"Warnung":"Hinweis"}: ${l.text}`).join(`
`);return i`<span class=${`klein ${t?"warn":"leise"}`} title=${a}>${t?"⚠":"ℹ"}\u00a0${n.length}</span>`}function Ii(e){const n=St(e.id);if(!n.length)return u;const t=n.filter(s=>s.stufe==="warnung").length,a=n.filter(s=>s.stufe==="hinweis").length,l=[t?`${t} Warnung(en)`:"",a?`${a} Hinweis(e)`:""].filter(Boolean).join(", ");return i`
    <details class="still" ?open=${t>0}>
      <summary class=${t?"warn":""}>${t?"⚠":"ℹ"} Plausibilität (${n.length}): ${l}</summary>
      <ul class="dienste klein">
        ${n.map(s=>i`
          <li class=${s.stufe==="warnung"?"warn":"leise"}>
            ${s.stufe==="warnung"?"⚠ Warnung":"ℹ Hinweis"}: ${s.text}
          </li>`)}
      </ul>
    </details>`}function an(){const e=r.z.bohrungen,n=Me(),t=e.filter(a=>a.entfernt);return i`
    <aside class="bohrliste-app">
      <input class="suche" type="search" placeholder="Bohrung suchen …" .value=${r.filter}
        @input=${a=>{r.filter=a.target.value,p()}}>
      <ul class="bliste" role="listbox" aria-label="Bohrungen">
        ${n.map(a=>i`
          <li role="option" aria-selected=${String(a.id===r.bid)} class=${a.id===r.bid?"aktiv":""}
            @click=${()=>{Ei()&&me(a.id)}}>
            ${Ri(a)}
            <span class="name">${a.code} ${Hi(a)}</span>
            <span class="wert">${a.schichten_geprueft}/${a.schichten_n}</span>
            <button class="symbol leise-knopf" title="Aus dem Modell entfernen" aria-label=${`${a.code} entfernen`}
              @click=${l=>{l.stopPropagation(),f([{op:"entfernen",id:a.id}])}}>🗑</button>
          </li>`)}
      </ul>
      ${t.length?i`
        <details class="entfernt" ?open=${On} @toggle=${a=>{On=a.target.open}}>
          <summary>Entfernt / nicht im Modell (${t.length}) ${b("entfernen")}</summary>
          <ul class="bliste">
            ${t.map(a=>i`
              <li class="raus">
                <span class="name">${a.code}</span>
                <span class="wert klein">${a.doppelt_in?"doppelt":a.schichten_n?"":"ohne Schichten"}</span>
                ${a.schichten_n||!zt(a.id)?i`<button class="link klein" ?disabled=${!a.schichten_n} @click=${()=>f([{op:"wiederherstellen",id:a.id}])}>wiederherstellen</button>`:i`<button class="link klein" title="Die Bezeichnung wurde gelesen, die Schichten nicht"
                      @click=${async()=>{await me(a.id),Bt(a,[])}}>Schichten ergänzen</button>`}
              </li>`)}
          </ul>
        </details>`:u}
      ${Bi()}
      <p class="leise klein tasten">↑/↓ blättern · N nächste offene · G alle Schichten geprüft und weiter</p>
    </aside>`}function sn(){const e=r.z.pruefstand,[n,t]=e.bohrungen,[a,l]=e.schichten,s=yt().flatMap(h=>h.befunde),o=s.filter(h=>h.stufe==="warnung").length,d=s.filter(h=>h.stufe==="hinweis").length;return i`
    <div class="pruefleiste">
      ${r.z.lesefehler.map(h=>i`<p class="warn klein lesefehler">⚠ ${h}</p>`)}
      <div class="balken"><span>Bohrungen geprüft <b>${n}/${t}</b></span><progress max=${t||1} value=${n}></progress></div>
      <div class="balken"><span>Schichten geprüft <b>${a}/${l}</b></span><progress max=${l||1} value=${a}></progress></div>
      <span class=${`plakette ${e.unklassifiziert_offen?"warn":"ok"}`}>
        ${e.unklassifiziert_offen?`⚠ ${e.unklassifiziert_offen} Schicht(en) nicht klassifiziert`:"✓ keine offenen Warnungen"}</span>
      ${b("warnung")}
      <span class=${`klein ${o?"warn":"leise"}`}>Plausibilität: ${o} Warnungen, ${d} Hinweise</span>
      <span class="fueller"></span>
      ${b("pruefstand")}
      <button @click=${()=>Fn(!0)} ?disabled=${n===t&&a===l}>✓ Alle Bohrungen bestätigen</button>
      <button class="leise-knopf" @click=${()=>Fn(!1)} ?disabled=${!a}>Zurücknehmen</button>
      ${b("alle_pruefen")}
      ${Oi()}
    </div>`}function ae(e,n,t){return i`<label class="feld"><span>${e}${t?b(t):u}</span>${n}</label>`}function Vi(e){const n=kt(e.epsg,e.x,e.y);return n&&!n.ok?i`<p class="hinweise warn">⚠ ${n.text}</p>`:u}function Wi(e){const n=Me(),t=n.findIndex(l=>l.id===e.id),a=l=>s=>f([{op:"bohrung",id:e.id,feld:l,wert:fn(s)}]);return i`
    <div class="detail-kopf">
      <div class="titelzeile">
        <h2>${e.code}</h2>
        <span class="leise">${e.dokument}${e.seite?` · Seite ${e.seite}`:""}${e.von_hand?" · von Hand ergänzt":""}${e.doppelt_in?` · doppelt (auch in ${e.doppelt_in})`:""}</span>
        <span class="fueller"></span>
        <button title="Vorherige Bohrung (↑)" ?disabled=${t<=0} @click=${()=>Ce(-1)}>↑ Vorherige</button>
        <button title="Nächste Bohrung (↓)" ?disabled=${t>=n.length-1} @click=${()=>Ce(1)}>↓ Nächste</button>
        <button title="Nächste Bohrung mit offenen Schichten (N)" ?disabled=${!Bn(t)} @click=${_t}>⚠ Nächste offene</button>
      </div>
      <div class="felder">
        ${ae("GOK [m NHN]",i`<input type="number" step="0.01" .value=${z(e.gok,`${e.id}/gok`)}
            placeholder="unbekannt" @change=${a("gok")}>
            <small class=${e.gok_quelle==="manuell"||e.gok_quelle==="DGM"?"manuell":"leise"}>${e.gok_quelle||"fehlt"}</small>`,"gok")}
        ${ae("Endteufe [m]",i`<output>${We(e.endteufe)}</output>`)}
        ${ae("Rechtswert",i`<input type="number" step="0.01" .value=${z(e.x,`${e.id}/x`)} @change=${a("x")}>`,"koordinaten")}
        ${ae("Hochwert",i`<input type="number" step="0.01" .value=${z(e.y,`${e.id}/y`)} @change=${a("y")}>`)}
        ${ae("Koordinatensystem (EPSG)",Xe(e.epsg,l=>f([{op:"bohrung",id:e.id,feld:"epsg",wert:l}])),"epsg")}
        ${ae("Ø Säule [m]",i`<input type="number" step="0.1" min="0" class="kurz" placeholder=${`auto ${We(r.z.durchmesser??r.z.durchmesser_auto,1)}`}
            .value=${z(e.durchmesser,`${e.id}/durchmesser`)} @change=${a("durchmesser")}>`,"durchmesser")}
        ${ae("Grundwasser",i`<output>${e.grundwasser||"–"}</output>`)}
      </div>
      ${Vi(e)}
      ${Ii(e)}
      ${e.hinweise.length?i`<p class="hinweise">ℹ ${e.hinweise.join(" · ")}</p>`:u}
    </div>`}function Ui(e,n){return i`
    <span class="farbfeld" style=${`background:${n.farbe}`}></span>
    <select aria-label="Bodenart" @change=${t=>f([{op:"schicht",id:e.id,k:n.k,feld:"bodenart",wert:t.target.value}])}>
      ${ft(n.bodenart)}
    </select>`}function Ci(e,n){return i`
    <table class="tabelle schichten">
      <thead><tr>
        <th title="geprüft">✓ ${b("geprueft")}</th><th>von [m] ${b("tiefe")}</th><th>bis [m]</th>
        <th>Bodenart ${b("bodenart")}</th><th>Beschreibung (PDF)</th><th>nach Norm ${b("norm")}</th>
      </tr></thead>
      <tbody>
        ${n.map(t=>i`
          <tr class=${[t.offen?"warn":"",t.korrigiert?"korrigiert":"",t.k===r.k?"gewaehlt":""].join(" ")}
            @click=${()=>{r.k=t.k,p()}}>
            <td><input type="checkbox" .checked=${C(t.geprueft)} aria-label="geprüft"
              @change=${a=>f([{op:"schicht",id:e.id,k:t.k,feld:"geprueft",wert:a.target.checked}],{leise:!0})}></td>
            <td><input type="number" step="0.01" min="0" class="tief" .value=${z(t.von,`${e.id}/${t.k}/oben`)}
              @change=${a=>f([{op:"schicht",id:e.id,k:t.k,feld:"oben",wert:fn(a)}])}></td>
            <td><input type="number" step="0.01" min="0" class="tief" .value=${z(t.bis,`${e.id}/${t.k}/unten`)}
              @change=${a=>f([{op:"schicht",id:e.id,k:t.k,feld:"unten",wert:fn(a)}])}></td>
            <td class="bodenart">${Ui(e,t)}
              ${t.offen?i`<div class="warnung">⚠ nicht klassifiziert</div>`:u}
              ${t.korrigiert?i`<div class="leise klein">korrigiert</div>`:u}
              ${t.von_hand?i`<div class="leise klein">von Hand${t.quelle.seite?`, S. ${t.quelle.seite}`:""}${n.length>1?i` ·
                <button class="link" aria-label=${`Schicht ${t.k+1} entfernen`}
                  @click=${a=>{a.stopPropagation(),f([{op:"schicht_entfernen",id:e.id,k:t.k}])}}>entfernen</button>`:u}</div>`:u}</td>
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
                  → ${t.vorschlag.klasse} übernehmen</button>${b("vorschlag")}`:u}
            </td>
          </tr>`)}
      </tbody>
    </table>`}function Zi(e,n){Fi(e,n);const t=Number(e.id.split(":")[0]),a=!!r.z.dokumente[t]?.pdf,l=Ue?.schluessel===`${r.sig}/${t}/${$n(e,n)}`?Ue.daten:null,s=n.find(c=>c.k===r.k)??null,o=(c,v)=>{if(!c||!l)return u;const g=l.px_je_pt*q;return i`<div class=${`bbox ${v}`} style=${`left:${c[0]*g}px;top:${c[1]*g}px;width:${(c[2]-c[0])*g}px;height:${(c[3]-c[1])*g}px`}></div>`},d=n.filter(c=>c.quelle.seite===$n(e,n)+1).map(c=>c.quelle.bbox).filter(c=>!!c&&c.length===4),h=d.length?[Math.min(...d.map(c=>c[0])),Math.min(...d.map(c=>c[1])),Math.max(...d.map(c=>c[2])),Math.max(...d.map(c=>c[3]))]:null;return i`
    <aside class="quelle-spalte">
      <div class="saeule-rahmen">
        ${$i(n.map(c=>({k:c.k,von:c.von,bis:c.bis,farbe:c.farbe,warn:c.offen,geprueft:c.geprueft,titel:`${We(c.von)}–${We(c.bis)} m: ${c.bodenart}${c.beschreibung?` – ${c.beschreibung}`:""}`})),{hoehe:420,gewaehlt:r.k,waehlen:c=>{r.k=c,p()}})}
      </div>
      ${a?i`<div class="pdf-rahmen">
        <div class="pdf-kopf"><b>Quelle im PDF</b> ${b("quelle")}
          <span class="fueller"></span>
          ${a?i`<button class="symbol" title="kleiner" @click=${()=>{q=Math.max(.25,q/1.4),p()}}>−</button>
            <button class="symbol" title="größer" @click=${()=>{q=Math.min(1.5,q*1.4),p()}}>+</button>`:u}
        </div>
        ${l?i`
          ${qi(h,l.px_je_pt*q)}
          <div class="pdf-seite">
            <div class="pdf-flaeche" style=${`width:${l.breite_pt*l.px_je_pt*q}px;height:${l.hoehe_pt*l.px_je_pt*q}px`}>
              <img src=${l.url} alt=${`Seite ${l.seite+1}`} draggable="false">
              ${o(h,"saeule-bbox")}
              ${o(s?.quelle.bbox,"schicht-bbox")}
            </div>
          </div>`:i`<p class="leise klein">Seite wird geladen …</p>`}
      </div>`:u}
    </aside>`}let Rn="";function qi(e,n){const t=`${r.bid}/${q}`;return!e||Rn===t?u:(requestAnimationFrame(()=>{const a=document.querySelector(".pdf-seite");a&&(a.scrollLeft=Math.max(0,e[0]*n-a.clientWidth/3),a.scrollTop=Math.max(0,e[1]*n-40),Rn=t)}),u)}async function Hn(e,n){const t=await Rt(e);t&&n(t.b,t.schichten)}function Ji(){const e=r.z,n=r.details.get(r.bid)??(r.detailsVorher?.id===r.bid?r.detailsVorher:void 0),t=e.bohrungen.find(o=>o.id===r.bid),a=t?Number(t.id.split(":")[0]):0,l=!e.dokumente[a]?.pdf,s=r.bid?null:xi();return s?i`<div class="schritt-bohrungen">${sn()}${an()}${s}</div>`:xn()?i`<div class="schritt-bohrungen">${sn()}${an()}${Ti()}${ji()}</div>`:i`
    <div class=${`schritt-bohrungen ${l?"ohne-pdf":""}`}>
      ${sn()}
      ${an()}
      <section class="bohrung-detail">
        ${t?i`
          ${Wi(t)}
          ${n?i`
            ${Ci(t,n.schichten)}
            <div class="detail-fuss">
              <button class="primaer" title="Alle Schichten dieser Bohrung als geprüft markieren und zur nächsten offenen (G)"
                @click=${Gt}>✓ Alle Schichten geprüft – weiter</button>
              <button class="leise-knopf" ?disabled=${!t.schichten_geprueft}
                @click=${()=>f([{op:"bohrung_pruefen",id:t.id,wert:!1}])}>Prüfung zurücknehmen</button>
              ${t.von_hand?i`<button @click=${()=>Hn(t.id,Li)}>✎ Angaben ändern</button>`:u}
              ${zt(t.id)&&!t.von_hand?i`<button @click=${()=>Hn(t.id,Bt)}>+ Schicht ergänzen</button>`:u}
              <span class="fueller"></span>
              <button class="gefahr" @click=${()=>f([{op:"entfernen",id:t.id}])}>🗑 Aus dem Modell entfernen</button>
            </div>`:i`<p class="leise">Schichten werden geladen …</p>`}`:i`<p class="leise">Links eine Bohrung wählen.</p>`}
      </section>
      ${t&&n?Zi(t,n.schichten):i`<aside class="quelle-spalte"></aside>`}
    </div>`}const _=(e,n=2)=>e==null||!Number.isFinite(e)?"":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n}),P=e=>{const n=e.target.value.trim().replace(",",".");return n===""?null:Number(n)};let B=null,Ze="",we="plan",_e,kn=250,wn=100,vn=100;const te=new Set;function In(e){const n=e.unterlage;return n?`${n.sha}/${n.seite}/${n.art}/${JSON.stringify(n.kalibrierung)}`:""}function xt(e){const n=e.unterlage;if(!n)return B=null;if(B&&B.schluessel===In(e))return B;const t=n.kalibrierung,a=o=>o&&!("n"in o)?o:null,l=a(t?.massstab),s=a(t?.hoehe);return B={schluessel:In(e),massArt:t?.massstab&&"n"in t.massstab?"n":"strecke",p1:l?{u:l.u1,v:l.v1}:null,p2:l?{u:l.u2,v:l.v2}:null,meter:l?.meter??null,n:t?.massstab&&"n"in t.massstab?t.massstab.n:null,hoeheArt:t?.hoehe?"n"in t.hoehe?"n":"strecke":"gleich",h1:s?{u:s.u1,v:s.v1}:null,h2:s?{u:s.u2,v:s.v2}:null,hoeheMeter:s?.meter??null,hoeheN:t?.hoehe&&"n"in t.hoehe?t.hoehe.n:null,bezug:t?.bezug?{u:t.bezug.u,v:t.bezug.v}:null,x:t?.bezug?.x??null,y:t?.bezug?.y??null,drehung:t?.drehung??0,epsg:t?.epsg??e.viewer.epsg??null},B}function Mn(e,n=!1){const t=B,a=e.unterlage;if(!t||!a)return null;let l=null;if(t.massArt==="n"&&t.n&&t.n>0&&(l={n:t.n}),t.massArt==="strecke"&&t.p1&&t.p2&&t.meter&&t.meter>0&&(l={u1:t.p1.u,v1:t.p1.v,u2:t.p2.u,v2:t.p2.v,meter:t.meter}),!l||!t.bezug||t.x===null||t.y===null)return null;let s=null;return a.art==="schnitt"&&t.hoeheArt==="n"&&t.hoeheN&&t.hoeheN>0&&(s={n:t.hoeheN}),a.art==="schnitt"&&t.hoeheArt==="strecke"&&t.h1&&t.h2&&t.hoeheMeter&&t.hoeheMeter>0&&(s={u1:t.h1.u,v1:t.h1.v,u2:t.h2.u,v2:t.h2.v,meter:t.hoeheMeter}),{massstab:l,hoehe:s,bezug:{...t.bezug,x:t.x,y:t.y},drehung:a.art==="plan"?t.drehung:0,epsg:a.art==="plan"?t.epsg:null,gesperrt:n}}function N(){const e=r.z;r.entwurf=Mn(e);const n=r.viewer;n&&B&&(n.editor.hilfsmarken({strecke:B.massArt==="strecke"?[B.p1,B.p2]:[],hoehe:B.hoeheArt==="strecke"?[B.h1,B.h2]:[],bezug:B.bezug}),r.entwurf&&n.editor.vorschau(r.entwurf)),p()}async function Qi(e){const n=r.viewer;if(!n||!B)return;Ze=e,p();const t=await n.editor.bildpunktWaehlen();if(Ze="",!t||!B||r.z?.unterlage?.kalibrierung?.gesperrt){p();return}B[e]=t,N()}async function Vn(e){r.viewer?.editor.waehlenAbbrechen();const n=Mn(r.z,e);if(!n){E("Für die Kalibrierung fehlen Maßstab oder Bezugspunkt.","warn");return}await f([{op:"kalibrierung",wert:n}])&&(r.entwurf=null,E(e?"Plan kalibriert und gesperrt – jetzt die Bohrungen ziehen.":"Kalibrierung übernommen.","ok"),await r.viewer?.ansicht(r.z?.unterlage?.art==="schnitt"?"sued":"oben"))}async function Yi(e){const n=r.z.unterlage;n?.kalibrierung&&await f([{op:"kalibrierung",wert:{...n.kalibrierung,gesperrt:e}}])}async function Xi(e){const n=e.target,t=n.files?.[0];if(n.value="",!t)return;const a=await w(()=>$.unterlage(r.sig,t,we,0),"Unterlage wird gelesen …");a&&(R(a),r.entwurf=null,p(),await Ye(),await r.viewer?.lageModus(!0),await r.viewer?.ansicht(a.unterlage?.art==="schnitt"?"sued":"oben"))}async function Wn(e,n){const t=await w(()=>$.unterlageSeite(r.sig,e,n),"Seite wird gelesen …");t&&(R(t),r.entwurf=null,p(),await Ye(),await r.viewer?.ansicht(n==="schnitt"?"sued":"oben"))}async function ea(){if(!confirm("Unterlage mit ihrer Kalibrierung entfernen? Gesetzte Bohrungen behalten ihre Lage."))return;const e=await w(()=>$.unterlageEntfernen(r.sig));e&&(R(e),r.entwurf=null,p(),await Ye())}const J=(e,n,t=!0)=>i`<details class="abschnitt" ?open=${t}><summary>${e}</summary><div class="abschnitt-inhalt">${n}</div></details>`;function ke(e,n,t,a){return i`<button class=${`punkt ${Ze===n?"aktiv":""} ${t?"gesetzt":""}`} ?disabled=${a}
    @click=${()=>Qi(n)}>${Ze===n?"… im Plan klicken":t?`${e} ✓`:e}</button>`}function na(e){const n=kt(e.epsg,e.x,e.y);return n?i`<p class=${`klein ${n.ok?"ok":"warn"}`}>${n.ok?"✓":"⚠"} ${n.text}</p>`:u}function ta(e){const n=e.unterlage,t=xt(e),a=!!n.kalibrierung?.gesperrt,l=n.art==="plan",s=t.p1&&t.p2?Math.hypot(t.p2.u-t.p1.u,t.p2.v-t.p1.v):null,o=Mn(e),d=o?qt(o.massstab,n.mm_pro_px):null,h=e.viewer.bohrungen.filter(c=>c.x!==null&&(l?!/Plan|Viewer/.test(c.quelle):c.gok_bekannt));return i`
    <p class=${`status ${n.kalibrierung?a?"ok":"":"warn"}`}>
      ${n.kalibrierung?i`${a?"🔒 gesperrt · ":""}${An(n)}${l?` · ${_n(n.kalibrierung.epsg)}`:""}`:"nicht kalibriert"}
      ${r.entwurf&&JSON.stringify({...r.entwurf,gesperrt:!1})!==JSON.stringify({...n.kalibrierung??{},gesperrt:!1})?i`<br><span class="leise">Vorschau: ${An(n,r.entwurf)} (noch nicht übernommen)</span>`:u}
    </p>
    ${a?i`
      <p class="leise klein">Der Plan liegt fest. ${l?"Bohrungen unten mit „Punkte setzen“ in den Plan klicken oder im Viewer ziehen – nur in x/y":"Bohrungen im Viewer ziehen – entlang der Station; die Höhe nur ohne GOK aus dem PDF"}.</p>
      <button @click=${()=>Yi(!1)}>🔓 Entsperren (neu kalibrieren)</button>`:i`
      <fieldset class="gruppe">
        <legend>1 · Maßstab ${b("massstab")}</legend>
        <div class="umschalter">
          <label><input type="radio" name="massart" .checked=${t.massArt==="strecke"} @change=${()=>{t.massArt="strecke",N()}}> Strecke messen</label>
          <label><input type="radio" name="massart" .checked=${t.massArt==="n"} @change=${()=>{t.massArt="n",N()}}> 1:n eingeben</label>
        </div>
        ${t.massArt==="strecke"?i`
          <div class="zeile">${ke("Punkt 1","p1",t.p1,!1)}${ke("Punkt 2","p2",t.p2,!1)}</div>
          <div class="zeile">
            <span class="leise klein">${s?`gemessen ${_(s,0)} px`:"zwei Punkte anklicken"}</span>
            <label class="inline">wahre Länge <input type="number" step="0.01" min="0" class="kurz" .value=${z(t.meter,"plan/meter")}
              @input=${c=>{t.meter=P(c),N()}}> m</label>
          </div>`:i`
          <label class="inline">Maßstab 1: <input type="number" step="1" min="1" class="kurz" .value=${z(t.n,"plan/n")}
            @input=${c=>{t.n=P(c),N()}}></label>`}
        ${d?i`<p class="leise klein">ergibt 1:${Math.round(d).toLocaleString("de-DE")}</p>`:u}
      </fieldset>
      ${l?u:i`
        <fieldset class="gruppe">
          <legend>Höhenmaßstab ${b("hoehe")}</legend>
          <div class="umschalter">
            <label><input type="radio" name="hoeheart" .checked=${t.hoeheArt==="gleich"} @change=${()=>{t.hoeheArt="gleich",N()}}> wie Länge</label>
            <label><input type="radio" name="hoeheart" .checked=${t.hoeheArt==="n"} @change=${()=>{t.hoeheArt="n",N()}}> 1:n</label>
            <label><input type="radio" name="hoeheart" .checked=${t.hoeheArt==="strecke"} @change=${()=>{t.hoeheArt="strecke",N()}}> messen</label>
          </div>
          ${t.hoeheArt==="n"?i`<label class="inline">Höhe 1: <input type="number" step="1" min="1" class="kurz"
              .value=${z(t.hoeheN,"plan/hoeheN")} @input=${c=>{t.hoeheN=P(c),N()}}></label>`:u}
          ${t.hoeheArt==="strecke"?i`
            <div class="zeile">${ke("Höhe oben","h1",t.h1,!1)}${ke("Höhe unten","h2",t.h2,!1)}</div>
            <label class="inline">Höhenunterschied <input type="number" step="0.01" min="0" class="kurz"
              .value=${z(t.hoeheMeter,"plan/hoeheMeter")} @input=${c=>{t.hoeheMeter=P(c),N()}}> m</label>`:u}
        </fieldset>`}
      <fieldset class="gruppe">
        <legend>2 · Bezugspunkt ${b("bezug")}</legend>
        <div class="zeile">${ke("Punkt im Plan wählen","bezug",t.bezug,!1)}</div>
        <div class="zeile">
          <label class="feld schmal"><span>${l?"Rechtswert":"Station [m]"}</span>
            <input type="number" step="0.01" .value=${z(t.x,"plan/x")} @input=${c=>{t.x=P(c),N()}}></label>
          <label class="feld schmal"><span>${l?"Hochwert":"Höhe [m NHN]"}</span>
            <input type="number" step="0.01" .value=${z(t.y,"plan/y")} @input=${c=>{t.y=P(c),N()}}></label>
        </div>
        ${l?i`
          <label class="feld breit"><span>Koordinatensystem (EPSG) ${b("epsg")}</span>
            ${Xe(t.epsg,c=>{t.epsg=c,N()})}</label>
          ${na(t)}`:u}
        ${h.length?i`
          <label class="inline klein">oder von Bohrung
            <select @change=${c=>{const v=e.viewer.bohrungen.find(g=>g.id===c.target.value);v&&(t.x=v.x,t.y=l?v.y:v.gok,N())}}>
              <option value="">–</option>
              ${h.map(c=>i`<option value=${c.id}>${c.code}</option>`)}
            </select></label>`:u}
      </fieldset>
      ${l?i`
        <fieldset class="gruppe">
          <legend>3 · Drehung ${b("drehung")}</legend>
          <div class="zeile">
            <label class="inline"><input type="number" step="0.1" class="kurz" .value=${z(t.drehung,"plan/drehung")}
              @input=${c=>{t.drehung=P(c)??0,N()}}> ° gegen den Uhrzeigersinn</label>
          </div>
        </fieldset>`:u}
      <div class="zeile knopfzeile">
        <button ?disabled=${!o} @click=${()=>Vn(!1)}>Übernehmen</button>
        <button class="primaer" ?disabled=${!o} @click=${()=>Vn(!0)}>🔒 Übernehmen und sperren</button>
        ${b("sperren")}
      </div>
      ${n.kalibrierung?i`<button class="link klein" @click=${()=>f([{op:"kalibrierung",wert:null}])}>Kalibrierung zurücksetzen</button>`:u}`}`}function ia(e){const n=e.unterlage;return n?i`
    <p><b>${n.name}</b> <span class="leise">· ${n.art==="plan"?"Lageplan":"Längsschnitt"}</span></p>
    <div class="zeile">
      ${(n.seiten??1)>1?i`<label class="inline">Seite <select @change=${t=>Wn(Number(t.target.value),n.art)}>
          ${Array.from({length:n.seiten},(t,a)=>i`<option value=${a} .selected=${a===n.seite}>${a+1}</option>`)}
        </select></label>`:u}
      <label class="inline">Ansicht <select @change=${t=>Wn(n.seite,t.target.value)}>
        <option value="plan" .selected=${n.art==="plan"}>Lageplan</option>
        <option value="schnitt" .selected=${n.art==="schnitt"}>Längsschnitt</option>
      </select></label>
    </div>
    <label class="inline">Deckkraft ${b("deckkraft")}
      <input type="range" min="0.1" max="1" step="0.05" .value=${String(r.viewer?.editor.deckkraft??.85)}
        @input=${t=>{r.viewer&&(r.viewer.editor.deckkraft=Number(t.target.value),r.viewer.editor.bildSichtbarkeit())}}></label>
    <button class="link klein" @click=${ea}>Unterlage entfernen</button>`:i`
      <p class="leise klein">Lageplan (von oben) oder Längsschnitt (von der Seite) als PDF – er liegt im Viewer unter den Bohrungen.</p>
      <div class="umschalter">
        <label><input type="radio" name="neueart" .checked=${we==="plan"} @change=${()=>{we="plan"}}> Lageplan</label>
        <label><input type="radio" name="neueart" .checked=${we==="schnitt"} @change=${()=>{we="schnitt"}}> Längsschnitt</label>
      </div>
      <label class="datei-knopf"><input type="file" accept=".pdf,application/pdf" @change=${Xi}>PDF wählen …</label>`}function aa(e){const n=e.unterlage,t=!n||!!n.kalibrierung?.gesperrt,a=e.viewer.bohrungen.filter(o=>o.x===null),l=e.lage_modus==="reihe",s=!l&&n?.art==="plan"&&!!n.kalibrierung?.gesperrt;return i`
    ${t?u:i`<p class="warnung">Erst kalibrieren und sperren (🔒) – dann Punkte setzen oder Bohrungen ziehen.</p>`}
    ${s?la(e):u}
    ${a.length?i`
      <p class="klein">Ohne Lage (${a.length}) – ${s?"anklicken = als Nächste setzen, oder":""} in den Viewer ziehen
        ${b("ohne_lage")}</p>
      <div class="parkplatz">
        ${a.map(o=>i`<span class=${`park ${t?"":"gesperrt"} ${r.punktModus&&r.naechste===o.id?"aktiv":""}`}
          title=${s?"Klick: als nächste Bohrung setzen · Ziehen: direkt in den Viewer":"In den Viewer ziehen"}
          @pointerdown=${d=>r.viewer?.editor.ziehenStart(d,o.id,!0)}
          @click=${()=>{s&&qe(!0,o.id)}}>${o.code}</span>`)}
      </div>`:i`<p class="leise klein">Alle Bohrungen im Modell haben eine Lage.</p>`}
    ${s?oa(e):u}
    ${l?u:ra(e)}
    ${l?ua(e):u}`}function sa(e){const n=e.viewer.sondierungen??[];return n.length?i`<optgroup label="Sondierungen">${n.map(t=>i`<option value=${`S|${t.id}`}>${t.code}${t.x===null?"":" (ersetzen)"}</option>`)}</optgroup>`:u}function ra(e){const n=e.viewer.sondierungen??[];if(!n.length)return u;const t=n.filter(a=>a.x!==null);return i`<p class="klein">Sondierungen: ${t.length}/${n.length} mit Lage ${b("sondierungen")}
    ${n.length>t.length?i`<span class="leise">– ohne: ${n.filter(a=>a.x===null).map(a=>a.code).join(", ")}
      (Punkt auf dem gesperrten Plan setzen und hier zuordnen, oder Rechts-/Hochwert im Schritt Bohrungen)</span>`:u}</p>`}function qe(e,n){r.punktModus=e,n!==void 0?r.naechste=n:e&&!r.naechste&&(r.naechste=Ht()),r.viewer?.editor.punktModusSetzen(e),p()}function la(e){const n=e.viewer.bohrungen.filter(a=>a.x===null),t=e.viewer.bohrungen.filter(a=>a.x!==null);return i`
    <div class="zeile">
      <button class=${r.punktModus?"primaer":""} @click=${()=>qe(!r.punktModus)}>
        ${r.punktModus?"● Punkte setzen – Klick in den Plan":"＋ Punkte im Plan setzen"}</button>
      ${r.punktModus?i`<button class="leise-knopf" @click=${()=>qe(!1)}>Fertig (Esc)</button>`:u}
      ${b("punkte")}
    </div>
    ${r.punktModus?i`
      <label class="feld breit"><span>Nächster Klick setzt</span>
        <select class="naechste" @change=${a=>{r.naechste=a.target.value,p()}}>
          <option value="" .selected=${!r.naechste}>– freien Punkt (später zuordnen) –</option>
          ${n.length?i`<optgroup label="Ohne Lage">
            ${n.map(a=>i`<option value=${a.id} .selected=${r.naechste===a.id}>${a.code}</option>`)}</optgroup>`:u}
          ${t.length?i`<optgroup label="Mit Lage (neu setzen)">
            ${t.map(a=>i`<option value=${a.id} .selected=${r.naechste===a.id}>${a.code}</option>`)}</optgroup>`:u}
        </select></label>
      <p class="leise klein">Danach ist automatisch die nächste Bohrung ohne Lage dran.</p>`:u}`}function oa(e){const n=e.viewer.bohrungen.filter(s=>s.x!==null&&/Plan|Viewer/.test(s.quelle)),t=e.viewer.bohrungen,a=t.filter(s=>s.x===null);if(!n.length&&!e.punkte.length)return u;const l=(s,o)=>i`<span class="leise klein">R ${_(s)}<br>H ${_(o)}</span>`;return i`
    <p class="klein">Gesetzte Punkte (${n.length+e.punkte.length})</p>
    <table class="tabelle kompakt punkte">
      <tbody>
        ${e.punkte.map(s=>i`
          <tr class=${`frei ${r.viewer?.editor.punktGewaehlt===s.id?"gewaehlt":""}`}>
            <td><button class="link" title="Im Viewer wählen" @click=${()=>{r.viewer?.editor.punktWaehlen(s.id),p()}}>◆ ${s.id}</button></td>
            <td>${l(s.x,s.y)}</td>
            <td><select aria-label=${`${s.id} zuordnen`} @change=${o=>{const d=o.target.value;d.startsWith("S|")?f([{op:"punkt_zuordnen",punkt:s.id,sondierung:d.slice(2)}]):d&&f([{op:"punkt_zuordnen",punkt:s.id,bohrung:d}])}}>
              <option value="" selected>– Bohrung zuordnen –</option>
              ${sa(e)}
              ${a.length?i`<optgroup label="Ohne Lage">${a.map(o=>i`<option value=${o.id}>${o.code}</option>`)}</optgroup>`:u}
              <optgroup label="Mit Lage (ersetzen)">${t.filter(o=>o.x!==null).map(o=>i`<option value=${o.id}>${o.code}</option>`)}</optgroup>
            </select></td>
            <td><button class="symbol" title="Punkt löschen" @click=${()=>f([{op:"punkt_loeschen",punkt:s.id}])}>✕</button></td>
          </tr>`)}
        ${n.map(s=>i`
          <tr class=${r.viewer?.editor.ausgewaehlt===s.id?"gewaehlt":""}>
            <td><button class="link" title="Im Viewer wählen" @click=${()=>{r.viewer?.nadelWaehlen(s.id),p()}}>● ${s.code}</button></td>
            <td>${l(s.x,s.y)}</td>
            <td><select aria-label=${`${s.code} umhängen`} @change=${o=>{const d=o.target.value;d==="-"?f([{op:"lage_loesen",id:s.id}]):d&&d!==s.id&&f([{op:"lage_umhaengen",id:s.id,nach:d}])}}>
              <option value=${s.id} selected>${s.code}</option>
              <option value="-">– Zuordnung lösen (freier Punkt) –</option>
              ${a.length?i`<optgroup label="Andere Bohrung (ohne Lage)">${a.map(o=>i`<option value=${o.id}>${o.code}</option>`)}</optgroup>`:u}
            </select></td>
            <td><button class="symbol" title="Lage entfernen (Bohrung wieder ohne Lage)" @click=${()=>f([{op:"lage_entfernen",id:s.id}])}>✕</button></td>
          </tr>`)}
      </tbody>
    </table>`}function ua(e){const n=e.reihe.map(a=>a.id),t=(a,l)=>{const s=[...n],[o]=s.splice(a,1);s.splice(Math.max(0,Math.min(s.length,a+l)),0,o),f([{op:"reihe",reihenfolge:s}],{leise:!0})};return i`
    <div class="zeile">
      <label class="inline">Standardabstand ${b("standardabstand")}
        <input type="number" step="1" min="1" class="kurz" .value=${z(e.reihe_standard,"reihe_standard")}
          @change=${a=>f([{op:"reihe",standard:P(a)}])}> m</label>
    </div>
    <table class="tabelle kompakt reihe">
      <thead><tr><th></th><th>Bohrung</th><th>Abstand [m] ${b("reihe")}</th><th>Station [m]</th></tr></thead>
      <tbody>
        ${e.reihe.map((a,l)=>i`
          <tr>
            <td class="pfeile"><button class="symbol" ?disabled=${l===0} title="nach vorn" @click=${()=>t(l,-1)}>▲</button><button class="symbol"
              ?disabled=${l===n.length-1} title="nach hinten" @click=${()=>t(l,1)}>▼</button></td>
            <td>${a.code}</td>
            <td><input type="number" step="0.1" min="0" class="kurz" ?disabled=${l===0} .value=${z(a.abstand,`${a.id}/abstand`)}
              @change=${s=>f([{op:"reihe",abstand:{[a.id]:P(s)}}],{leise:!0})}></td>
            <td><input type="number" step="0.1" class="kurz" .value=${z(a.station,`${a.id}/station`)} title=${a.quelle_text}
              @change=${s=>f([{op:"reihe",station:{[a.id]:P(s)}}],{leise:!0})}></td>
          </tr>`)}
      </tbody>
    </table>`}async function ca(e){const n=e.target,t=[...n.files??[]];if(n.value="",!t.length)return;const a=_e===void 0?r.z?.viewer.epsg??null:_e,l=await w(()=>$.dgm(r.sig,t,a),"DGM wird gelesen …");if(l){R(l),p();const s=l.gelaende?.pruefung?.warnungen.length??0;E(s?"DGM geladen – Hinweise zum Vergleich beachten.":"DGM geladen.",s?"warn":"ok")}}async function da(){const e=await w(()=>$.dgmAbruf(r.sig,wn),"DGM wird beim Land abgerufen …");if(e){R(e),p();const n=e.gelaende?.pruefung?.warnungen.length??0;E(n?"DGM vom Land geladen – Hinweise zum Vergleich beachten.":"DGM vom Land geladen.",n?"warn":"ok")}}function Un(e){return e.lage_modus!=="koordinaten"?u:i`
    <div class="zeile">
      <label class="inline">Rand <input type="number" min="0" max="1000" step="25" class="kurz" aria-label="Rand um die Bohrungen"
        .value=${z(wn,"dgmRand")} @change=${n=>{wn=P(n)??100}}> m</label>
      <button @click=${da} title="Sendet den Ausschnitt um die Bohrungen an den Dienst des Landes">
        DGM vom Land abrufen</button>${b("dgm_land")}
    </div>
    <p class="leise klein">Brandenburg mit Berlin und NRW (DGM1, WCS). Sendet den Ausschnitt um die Bohrungen an den Dienst.</p>`}async function ha(){if(!confirm("DGM aus dem Projekt entfernen? Übernommene GOK bleiben (Quelle DGM)."))return;const e=await w(()=>$.dgmEntfernen(r.sig));e&&(R(e),p())}const rn={ok:["✓","ok"],abweichung:["⚠ weicht ab","warn"],ohne_gok:["GOK fehlt",""],aus_dgm:["aus dem DGM","leise"],ausserhalb:["außerhalb","leise"],ohne_lage:["ohne Lage","leise"],anderes_system:["anderes EPSG","warn"]},Cn=e=>e===null?"":Math.abs(e)<.005?_(0):`${e>0?"+":""}${_(e)}`;function ga(e){const n=e.gelaende,t=h=>i`<label class="datei-knopf"><input type="file" multiple aria-label="DGM-Dateien"
    accept=".xyz,.txt,.csv,.asc,.tif,.tiff,.zip,.gz" @change=${ca}>${h}</label>`,a=_e===void 0?e.viewer.epsg??null:_e,l=i`<label class="feld breit"><span>System der Datei (XYZ, ASCII) ${b("dgm_epsg")}</span>
    ${Xe(a,h=>{_e=h,p()},"System der DGM-Datei")}</label>`;if(!n)return i`
      <p class="leise klein">DGM-Kachel(n) des Landes (Open Data, z. B. DGM1) als XYZ, ASCII-Raster oder GeoTIFF, auch als
        ZIP – Höhen in m NHN. Damit prüft die App die GOK, schlägt fehlende vor und legt das Gelände ins Modell.</p>
      ${Un(e)}
      ${l}
      ${t("DGM-Dateien wählen …")}`;const s=n.info,o=n.pruefung,d=s.quelle;return i`
    <p><b>${s.name}</b><br><span class="leise klein">${_n(s.epsg)} · Raster ${_(s.dx,1)} m ·
      ${s.spalten.toLocaleString("de-DE")} × ${s.zeilen.toLocaleString("de-DE")} · ${_(s.zmin,1)} – ${_(s.zmax,1)} m NHN</span></p>
    ${d?i`<p class="leise klein">${d.anbieter} · <a href=${d.beleg} target="_blank" rel="noopener">${d.lizenz}</a> ·
      ${d.namensnennung} · abgerufen ${d.abgerufen}</p>`:u}
    ${n.fehler?i`<p class="warnung klein">${n.fehler}</p>`:u}
    ${o?i`
      <table class="tabelle kompakt gelaende">
        <thead><tr><th>Bohrung</th><th class="zahl">GOK</th><th class="zahl">DGM</th><th class="zahl">Δ [m]</th><th></th></tr></thead>
        <tbody>
          ${o.zeilen.map(h=>i`
            <tr class=${rn[h.status][1]}>
              <td><button class="link" title="Im Viewer wählen" @click=${()=>{r.viewer?.nadelWaehlen(h.id),p()}}>${h.code}</button></td>
              <td class="zahl">${_(h.gok)}</td>
              <td class="zahl">${_(h.dgm)}</td>
              <td class="zahl">${Cn(h.differenz)}</td>
              <td class=${`klein ${rn[h.status][1]}`}>${h.status==="ohne_gok"?i`<button class="klein" title="GOK aus dem DGM übernehmen (Quelle DGM)"
                    @click=${()=>f([{op:"gok_aus_dgm",ids:[h.id]}])}>übernehmen</button>`:rn[h.status][0]}</td>
            </tr>`)}
        </tbody>
      </table>
      ${o.verglichen?i`<p class="leise klein">${o.verglichen} verglichen · Median ${Cn(o.median)} m ·
        größte Abweichung ${_(o.max)} m (unauffällig bis ${_(o.toleranz,1)} m)</p>`:u}
      ${o.warnungen.map(h=>i`<p class="warnung klein">⚠ ${h}</p>`)}
      ${o.vorschlaege>1?i`<button @click=${()=>f([{op:"gok_aus_dgm"}])}>
        Alle ${o.vorschlaege} fehlenden GOK aus dem DGM übernehmen</button>`:u}`:u}
    ${Un(e)}
    ${l}
    <div class="zeile">${t("Andere DGM-Dateien …")}
      <button class="link klein" @click=${ha}>DGM entfernen</button></div>`}async function pa(){const e=await w(()=>$.sgdAbfrage(r.sig,kn),"Dienste der Länder werden abgefragt …");if(!e?.sgd)return;R(e),te.clear(),p();const n=e.sgd;E(`${n.treffer.length} Bohrungen der Länder im Umkreis von ${_(n.radius,0)} m`+(n.fehler.length?` – ${n.fehler.length} Meldung(en) der Dienste`:""),n.fehler.length?"warn":"ok")}async function ma(){const e=[...te].map(t=>({dienst:t.slice(0,t.indexOf("/")),id:t.slice(t.indexOf("/")+1)})),n=await w(()=>$.sgdUebernehmen(r.sig,e),"Schichtdaten werden beim Land geholt …");if(n){R(n.zustand),te.clear();for(const t of n.meldungen)E(t,"ok");await Ye(),p()}}function ba(e){const n=e.treffer.filter(s=>!s.uebernehmbar&&!s.uebernommen&&!s.gutachten);if(!n.length)return u;const t=s=>e.quellen.find(o=>o.dienst===s)?.land??s,a=s=>{const o=n.filter(d=>d.schichten===s);return o.length?`${o.length} (${[...new Set(o.map(d=>t(d.dienst)))].join(", ")})`:""},l=[a("grafik")&&`${a("grafik")} nur mit Kopfdaten: das Land gibt das Schichtenverzeichnis nur als Bild heraus (Profil ↗), nicht als Daten`,a("portal")&&`${a("portal")} nur als Hinweis: das Schichtenverzeichnis liegt beim Land, der Dienst nennt nur die Kopfdaten`,a("keine")&&`${a("keine")} ohne Schichtenverzeichnis`,a("ohne Petrographie")&&`${a("ohne Petrographie")} mit Schichten ohne Petrographie`].filter(Boolean);return i`<p class="leise klein sgd-warum">Nicht übernehmbar: ${l.join("; ")}. Ohne Schichten entsteht kein Modell –
    sie zu erfinden wäre falsch. Lage, GOK und Teufe sehen Sie hier; die Schichten im Profil des Landes. Übernehmbar sind
    Bohrungen mit Schichtdaten in BoreholeML (NRW, Baden-Württemberg, Hamburg).</p>`}function fa(e){return e.gutachten?i`<span class="ok" title="Dieselbe Bohrung im Gutachten">= ${e.gutachten}</span>`:e.uebernommen?i`<span class="ok">✓ im Projekt</span>`:e.schichten==="boreholeml"?i`${e.schichten_n} Schichten`:e.schichten==="grafik"&&e.profil?i`<a href=${e.profil} target="_blank" rel="noopener">Profil ↗</a>`:e.schichten==="portal"?i`<span class="leise" title="Nur ein Hinweis: das Schichtenverzeichnis liegt beim Land, nicht in diesem Dienst">beim Land</span>`:i`<span class="leise">${e.schichten==="ohne Petrographie"?"ohne Petrographie":"keine Schichten"}</span>`}async function $a(){const e=await w(()=>$.gebaeudeAbruf(r.sig,vn),"Gebäude werden beim Land abgerufen …");e&&(R(e),p(),E(`${e.gebaeude?.anzahl??0} Gebäude geladen – im Modell als Umgebung.`,"ok"))}async function ka(){const e=await w(()=>$.gebaeudeEntfernen(r.sig));e&&(R(e),p())}function wa(e){if(e.lage_modus!=="koordinaten")return i`<p class="leise klein">Nur mit Lage nach Koordinaten.</p>`;const n=e.gebaeude,t=i`
    <div class="zeile">
      <label class="inline">Rand <input type="number" min="0" max="1000" step="25" class="kurz" aria-label="Rand der Gebäude"
        .value=${z(vn,"gebaeudeRand")} @change=${l=>{vn=P(l)??100}}> m</label>
      <button @click=${$a} title="Lädt die Kacheln (1 × 1 km) um die Bohrungen beim Land">
        ${n?"Gebäude neu abrufen":"Gebäude vom Land abrufen"}</button>${b("gebaeude")}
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
    <button class="link klein" @click=${ka}>Gebäude entfernen</button>`}function va(e){if(e.lage_modus==="reihe")return i`<p class="leise klein">Nur mit Lage nach Koordinaten.</p>`;const n=e.sgd,t=i`
    <p class="leise klein">Bohrungen aus den Datenbanken der Geologischen Dienste um die Mitte des Projekts.
      <b>Die Abfrage sendet die Lage des Projekts an den Dienst des Landes.</b></p>
    <div class="zeile">
      <label class="inline">Umkreis <input type="number" min="10" max="2000" step="50" class="kurz" aria-label="Umkreis der Abfrage"
        .value=${z(kn,"sgdRadius")} @change=${d=>{kn=P(d)??250}}> m</label>
      <button @click=${pa}>${n?"Neu abfragen":"Abfragen"}</button>
    </div>`;if(!n)return t;const a=n.gegenprobe,l=a.anzahl>0&&(a.lage_max??0)<=1&&(a.gok_max??0)<=.5,s=n.treffer.slice(0,60),o=n.treffer.filter(d=>d.uebernehmbar).length;return i`
    ${t}
    <p class="klein">${n.treffer.length} Bohrungen im Umkreis von ${_(n.radius,0)} m · ${n.zeit}</p>
    ${a.anzahl?i`<p class=${`klein ${l?"ok":"warnung"}`}>${l?"✓":"⚠"} ${a.anzahl} Bohrungen des Gutachtens auch
      beim Land: Lage ≤ ${_(a.lage_max)} m${a.gok_max!==null?i`, GOK ≤ ${_(a.gok_max)} m`:u}${l?"":" – Lage und GOK prüfen"}</p>`:u}
    ${n.fehler.map(d=>i`<p class="warnung klein">${d.dienst}: ${d.fehler}</p>`)}
    ${Jt(n.portale)}
    ${s.length?i`
      <table class="tabelle kompakt sgd">
        <thead><tr><th></th><th>Bohrung</th><th class="zahl">Abstand</th><th class="zahl">GOK</th><th class="zahl">Teufe</th><th>Schichten</th></tr></thead>
        <tbody>
          ${s.map(d=>{const h=`${d.dienst}/${d.id}`;return i`<tr class=${d.gutachten?"doppelt":""}>
              <td>${d.uebernehmbar?i`<input type="checkbox" aria-label=${`${d.name} übernehmen`} .checked=${te.has(h)}
                @change=${c=>{c.target.checked?te.add(h):te.delete(h),p()}}>`:u}</td>
              <td title=${`${d.dienst} · ID ${d.id}${d.datum?` · ${d.datum}`:""}`}>${d.name}</td>
              <td class="zahl">${_(d.abstand,0)}</td>
              <td class="zahl">${_(d.gok)}</td>
              <td class="zahl">${_(d.teufe,1)}</td>
              <td class="klein">${fa(d)}</td>
            </tr>`})}
        </tbody>
      </table>
      ${n.treffer.length>s.length?i`<p class="leise klein">… und ${n.treffer.length-s.length} weitere (Umkreis verkleinern)</p>`:u}`:u}
    ${o?i`<button class="primaer" ?disabled=${!te.size} @click=${ma}>
      Ausgewählte übernehmen (${te.size})</button>
      <p class="leise klein">Nur Bohrungen mit Schichtdaten in BoreholeML (NRW, Baden-Württemberg, Hamburg); sie kommen mit Quelle und Lizenz ins Projekt.</p>`:u}
    ${ba(n)}
    ${n.quellen.map(d=>i`<p class="leise klein">Quelle: ${d.namensnennung} · <a href=${d.beleg} target="_blank" rel="noopener">Dienst</a></p>`)}
    <button class="link klein" @click=${async()=>{const d=await w(()=>$.sgdVerwerfen(r.sig));d&&(R(d),p())}}>Abfrage verwerfen</button>`}function za(e){const n=r.viewer;n&&(!e.unterlage||e.unterlage.kalibrierung?.gesperrt||!B?n.editor.hilfsmarken({}):n.editor.hilfsmarken({strecke:B.massArt==="strecke"?[B.p1,B.p2]:[],hoehe:B.hoeheArt==="strecke"?[B.h1,B.h2]:[],bezug:B.bezug}))}let Zn=!1;function Ba(e){const n=e.standort;return J(i`Standort ${b("standort")}`,i`
    <p class="klein"><b>${_(n.x,1)} / ${_(n.y,1)}</b> · EPSG:${n.epsg}</p>
    <p class="leise klein">Georeferenziert über den Punkt: kein Lageplan, keine Kalibrierung – die Bohrungen der Länder
      kommen mit ihren Koordinaten. Ein Gutachten dazu (Schritt Start) wird ein neues Projekt mit Lageplan.</p>
    ${pt(n.dienste)}`)}let qn=!1;function ya(e){const n=e.viewer.bohrungen.length,t=e.viewer.bohrungen.filter(a=>a.x===null).length;return e.standort?i`<p class="stand-satz ok">Standort ${Math.round(e.standort.x)} / ${Math.round(e.standort.y)} · EPSG:${e.standort.epsg}
      ${n?i` · ${n} Bohrungen der Länder`:i` · <span class="leise">Bohrungen der Länder unten abfragen</span>`}</p>`:n?t?i`<p class="stand-satz warn">${t} von ${n} Bohrungen ohne Lage – auf dem Plan setzen oder Koordinaten eingeben</p>`:i`<p class="stand-satz ok">✓ Alle ${n} Bohrungen haben eine Lage${e.lage_modus==="reihe"?" (Reihe)":""}
      – jetzt mit den Bohrungen der Länder vergleichen</p>`:u}function Sa(){const e=r.z;xt(e),za(e);const n=e.lage_modus!=="reihe"&&e.unterlage?.art==="plan"&&!!e.unterlage.kalibrierung?.gesperrt;r.punktModus&&!n&&(r.punktModus=!1),r.viewer?.editor.punktModusSetzen(r.punktModus),Zn||(Zn=!0,window.addEventListener("keydown",s=>{s.key==="Escape"&&r.schritt==="lage"&&r.punktModus&&qe(!1)}));const t=e.viewer.bohrungen.length>0&&e.viewer.bohrungen.every(s=>s.x!==null),a=e.lage_modus==="koordinaten"&&t&&!e.unterlage,l=qn||!!(e.gelaende||e.gebaeude);return i`
    <div class="app-panel links">
      ${ya(e)}
      ${e.standort?Ba(e):i`
        ${J(i`Lage der Bohrungen ${b("lage_art")}`,i`
          <div class="umschalter">
            <label><input type="radio" name="lagemodus" .checked=${e.lage_modus==="koordinaten"}
              @change=${()=>f([{op:"lage_modus",wert:"koordinaten"}])}> Koordinaten (Lageplan)</label>
            <label><input type="radio" name="lagemodus" .checked=${e.lage_modus==="reihe"}
              @change=${()=>f([{op:"lage_modus",wert:"reihe"}])}> Reihe (Längsschnitt)</label>
          </div>`)}
        ${J(i`Unterlage ${b("unterlage")}`,ia(e),!a)}
        ${e.unterlage?J(i`Kalibrieren`,ta(e)):u}
        ${J(i`Bohrungen setzen`,aa(e),!a)}`}
      ${J(i`Vergleich mit Bohrungen der Länder${e.sgd?.gegenprobe.anzahl?" ✓":""} ${b("sgd")}`,va(e))}
      <details class="erweitert" ?open=${l}
        @toggle=${s=>{qn=s.target.open}}>
        <summary>Erweitert <span class="leise klein">Gelände · Gebäude · Darstellung</span></summary>
        ${J(i`Gelände (DGM)${e.gelaende?.pruefung?.warnungen.length?" ⚠":e.gelaende?" ✓":""} ${b("gelaende")}`,ga(e),!!e.gelaende)}
        ${J(i`Gebäude (LoD2)${e.gebaeude?" ✓":""} ${b("gebaeude")}`,wa(e),!!e.gebaeude)}
        ${J(i`Darstellung`,i`
          <label class="inline">Ø Bohrsäulen ${b("durchmesser")}
            <input type="number" step="0.1" min="0" class="kurz" placeholder=${`auto ${_(e.durchmesser_auto,1)}`}
              .value=${z(e.durchmesser,"durchmesser")}
              @change=${s=>f([{op:"durchmesser",wert:P(s)}])}> m</label>
          <p class="leise klein">Je Bohrung im Schritt Bohrungen (Ø Säule). Leer = automatisch nach Modellgröße.</p>`,!1)}
      </details>
      ${e.hinweise.length?i`<div class="hinweisliste">${e.hinweise.map(s=>i`<p class="klein">ℹ ${s}</p>`)}</div>`:u}
    </div>`}const A=(e,n=2)=>e==null?"–":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n}),Dt={idw:"IDW",tps:"Dünnplatten-Spline",implizit:"implizit (GemPy)"};let Pe=null,Mt="",Jn=!1,Y={x:"",y:""},Ln=null;async function _a(){const e=r.sig;if(!e)return;const n=await w(()=>$.analyse(e,100),"Kreuzprobe und Unsicherheit werden gerechnet …");n&&(Pe=n,Mt=r.modell?.schluessel??"",Ln=null,n.mitte&&!Y.x&&(Y={x:String(n.mitte[0]),y:String(n.mitte[1])}),p())}async function Lt(){const e=r.sig,n=Number(Y.x.replace(",",".")),t=Number(Y.y.replace(",","."));if(!e||!Number.isFinite(n)||!Number.isFinite(t))return;const a=await w(()=>$.analysePunkt(e,n,t),"Virtuelle Bohrung …");a&&(Ln=a,p())}function Ga(e){const n=e.kreuzprobe;return i`
    <table class="tabelle kompakt">
      <thead><tr><th>Methode</th><th title="mittlerer Fehler der Schichtgrenzen an der weggelassenen Bohrung">mittl. Fehler [m]</th>
        <th>max. [m]</th><th>Grenzen</th></tr></thead>
      <tbody>${Object.entries(n.methoden).map(([t,a])=>i`
        <tr class=${t===n.methode_modell?"gewaehlt":""}>
          <td>${Dt[t]??t}${t===n.methode_modell?i` <span class="leise klein">(Modell)</span>`:u}${t===n.beste?i` <b title="sagt die Bohrungen am besten voraus">★</b>`:u}</td>
          <td class="zahl">${A(a.gesamt.mae)}</td><td class="zahl">${A(a.gesamt.max)}</td><td class="zahl">${a.gesamt.n}</td>
        </tr>`)}</tbody>
    </table>`}function xa(e){const n=e.unsicherheit,t=e.kreuzprobe.methoden[e.kreuzprobe.methode_modell],a=r.modell?.bericht,l=a?.pruefungen.lage_aussage??"",s=o=>{const d=a?.einheiten.find(h=>h.name===o);return d&&d.volumen_unter_endteufe_m3>0?i`<br><span class="leise" title="davon unter der Endteufe der Bohrungen extrapoliert">▨ ${yn(d.volumen_unter_endteufe_m3/d.volumen_m3)}</span>`:u};return i`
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
          <td class="zahl">${h?.n?A(h.mae):i`<span class="leise">–</span>`}</td>
          <td class="zahl">${o.unterkante_bezifferbar?A(o.sigma_mittel_m):i`<span class="leise" title="keine Bohrung erreicht die Unterkante">offen</span>`}</td>
          <td class="zahl">${o.unterkante_bezifferbar?A(o.sigma_p95_m):"–"}</td>
          <td class="zahl ${c?"warn":""}">${c?`${c} ×`:"✓"}</td>
          <td class="zahl klein">${l?i`<span class="leise" title=${l}>–</span>`:i`${Math.round(o.volumen_m3.modell).toLocaleString("de-DE")}${o.volumen_m3.p5!==null?i`<br><span class="leise">${Math.round(o.volumen_m3.p5).toLocaleString("de-DE")}–${Math.round(o.volumen_m3.p95).toLocaleString("de-DE")}</span>`:u}${s(o.name)}`}</td>
          <td class="zahl">${A(o.methoden_differenz_m.max)}</td>
        </tr>`})}</tbody>
    </table>`}function Da(e){const n=e.vorschlaege??[];return n.length?i`
    <h4>Wo die nächste Bohrung am meisten bringt ${b("erkundung")}</h4>
    <table class="tabelle kompakt vorschlag">
      <thead><tr><th>#</th><th>Rechtswert</th><th>Hochwert</th><th>Grund</th><th title="nächste vorhandene Bohrung">Abstand [m]</th><th></th></tr></thead>
      <tbody>${n.map((t,a)=>i`<tr>
        <td>${a+1}</td><td class="zahl">${A(t.x,1)}</td><td class="zahl">${A(t.y,1)}</td><td class="klein">${t.grund}</td>
        <td class="zahl">${A(t.abstand_naechste_bohrung_m,0)}</td>
        <td><button class="link" @click=${()=>{Y={x:String(t.x),y:String(t.y)},Lt()}}>virtuell bohren</button></td></tr>`)}</tbody>
    </table>
    <p class="leise klein">Ein Vorschlag aus der Unsicherheit des Modells – Zugang, Leitungen und Baufeld kennt es nicht.</p>`:u}function Ma(e){const n=Ln;return i`
    <h4>Virtuelle Bohrung ${b("virtuell")}</h4>
    <div class="zeile knopfzeile">
      <label class="inline">Rechtswert <input class="mittel" .value=${Y.x} @input=${t=>{Y.x=t.target.value}}></label>
      <label class="inline">Hochwert <input class="mittel" .value=${Y.y} @input=${t=>{Y.y=t.target.value}}></label>
      <button @click=${Lt}>Bohren</button>
    </div>
    <p class="leise klein">Im System der Bohrungen${e.epsg?` (EPSG ${e.epsg})`:""}; vorbelegt mit der Mitte des Modells.</p>
    ${n?.fehler?i`<p class="warn">${n.fehler}</p>`:u}
    ${n&&!n.fehler?i`
      <p class="klein">GOK ${A(n.gok_nhn)} m NHN · ${A(n.abstand_m,1)} m von ${n.naechste_bohrung} · <span class="leise">${n.herkunft}</span></p>
      <table class="tabelle kompakt virtuell">
        <thead><tr><th>Tiefe [m]</th><th>Einheit</th><th>Unterkante [m NHN]</th><th>± σ [m]</th><th>95 % [m NHN]</th></tr></thead>
        <tbody>${n.schichten.map(t=>i`<tr>
          <td class="zahl">${A(t.tiefe_oben_m)}–${A(t.tiefe_unten_m)}</td><td>${t.einheit}</td>
          <td class="zahl">${A(t.unten_nhn)}${t.unterkante_offen?i` <span class="leise klein">offen</span>`:u}</td>
          <td class="zahl">${A(t.sigma_unten_m)}</td>
          <td class="zahl klein">${t.unten_95_nhn?`${A(t.unten_95_nhn[0])} … ${A(t.unten_95_nhn[1])}`:"–"}</td></tr>`)}</tbody>
      </table>
      ${n.hinweise.map(t=>i`<p class="leise klein">${t}</p>`)}`:u}`}function La(){const e=r.modell;if(!e?.bericht)return u;const n=Pe&&Mt===e.schluessel?Pe:null,t=Pe&&!n,a=n;return i`
    <details class="erweitert karte analyse" ?open=${Jn||!!a}
      @toggle=${l=>{Jn=l.target.open}}>
      <summary>Ground Analysis ${b("analyse")} <span class="leise klein">Kreuzprobe · Unsicherheit · virtuelle Bohrung</span></summary>
      <div class="zeile knopfzeile">
        <button class=${a?"":"primaer"} @click=${_a}>${a?"Neu rechnen":"Analyse rechnen"}</button>
        ${t?i`<span class="warn klein">Das Modell hat sich geändert – neu rechnen.</span>`:u}
      </div>
      ${a?.fehler?i`<p class="warn">${a.fehler}</p>`:u}
      ${a&&!a.fehler?i`
        <h4>Kreuzprobe <span class="leise klein">(${a.kreuzprobe.bohrungen} Bohrungen, je eine weggelassen)</span></h4>
        ${Ga(a)}
        ${[...a.kreuzprobe.hinweise,...a.unsicherheit.hinweise].map(l=>i`<p class="hinweis klein">⚑ ${l}</p>`)}
        <h4>Unsicherheit je Einheit <span class="leise klein">(${a.unsicherheit.laeufe} Läufe, ${Dt[a.unsicherheit.methode]??a.unsicherheit.methode})</span></h4>
        ${xa(a)}
        <details class="klein"><summary class="leise">Annahmen</summary>
          <ul>${a.unsicherheit.annahmen.map(l=>i`<li>${l}</li>`)}</ul></details>
        ${Da(a)}
        ${Ma(a)}`:u}
    </details>`}let ve=0,se="",Et="";const ln=e=>e.replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]);async function Ea(){const e=r.sig;if(!e||!r.viewer)return;const n=await w(()=>$.analyseFlaeche(e,ve),"Unsicherheit wird gerechnet …");if(n){if(n.fehler){r.viewer.meldung(n.fehler,6e3);return}r.viewer.unsicherheit({name:n.name,punkte:n.punkte,dreiecke:n.dreiecke,sigma:n.sigma,sigma_max:n.sigma_max}),se=n.name,Et=r.modell?.schluessel??"",n.hinweis&&r.viewer.meldung(n.hinweis,6e3),p()}}function Aa(){r.viewer?.unsicherheit(null),se="",p()}let Ge=null,At="";async function Na(){const e=r.sig;if(!e||!r.viewer)return;const n=await w(()=>$.analyseGrundwasser(e),"Grundwasserfläche …");if(n){if(n.fehler){r.viewer.meldung(n.fehler,6e3);return}Ge=n,At=r.modell?.schluessel??"",r.viewer.grundwasser(n.flaeche??null),n.flaeche||r.viewer.meldung(n.hinweise?.[0]??"keine Grundwasserfläche",6e3),p()}}function Pa(){r.viewer?.grundwasser(null),Ge=null,p()}function Ka(){Ge&&At!==(r.modell?.schluessel??"")&&(r.viewer?.grundwasser(null),Ge=null);const e=Ge,n=(t,a=2)=>t.toLocaleString("de-DE",{minimumFractionDigits:a,maximumFractionDigits:a});return i`
    <div class="zeile">
      <button @click=${Na}>Grundwasserfläche zeigen</button>${b("grundwasser")}
      ${e?i`<button class="link" @click=${Pa}>Grundwasser ausblenden</button>`:u}
    </div>
    ${e?i`<div class="klein grundwasser">
      <p>${e.gemessen} gemessene${e.trocken?`, ${e.trocken} trockene`:""} von ${e.staende?.length??0} Bohrungen
        ${e.flaeche?i` · ${n(e.flaeche.z_min)} bis ${n(e.flaeche.z_max)} m NHN`:u}
        ${e.kreuzprobe?i` · Kreuzprobe ⌀ ${n(e.kreuzprobe.mae_m)} m, max. ${n(e.kreuzprobe.max_m)} m`:u}</p>
      ${(e.aus_dem_text??[]).length?i`<p>Im Text des Gutachtens (nicht in der Fläche):
        ${e.aus_dem_text.map((t,a)=>i`${a?" · ":""}<span title=${t.evidence}>${t.kind} ${n(t.nhn)} m NHN
          (S. ${t.page+1})</span>`)}</p>`:u}
      ${(e.hinweise??[]).length?i`<ul class="hinweise">${e.hinweise.map(t=>i`<li>${t}</li>`)}</ul>`:u}
    </div>`:u}`}async function Ta(){const e=r.sig,n=r.viewer;if(!e||!n)return;const t=await n.punktWaehlen();if(!t)return;const a=await w(()=>$.analysePunkt(e,t.e,t.n),"Virtuelle Bohrung …");if(!a)return;if(a.fehler){n.meldung(a.fehler,6e3);return}const l=(o,d=2)=>o==null?"–":o.toLocaleString("de-DE",{minimumFractionDigits:d,maximumFractionDigits:d}),s=a.schichten.map(o=>`<tr><td>${l(o.tiefe_oben_m)}–${l(o.tiefe_unten_m)} m</td><td>${ln(o.einheit)}</td>
    <td>${o.sigma_unten_m===null?o.unterkante_offen?"offen":"–":`± ${l(o.sigma_unten_m)} m`}</td></tr>`).join("");n.tafel("Virtuelle Bohrung",`<p>${l(a.x,1)} / ${l(a.y,1)} · GOK ${l(a.gok_nhn)} m NHN · ${l(a.abstand_m,1)} m von ${ln(a.naechste_bohrung??"")}</p>
    <table><tr><th>Tiefe</th><th>Einheit</th><th>Unterkante</th></tr>${s}</table>
    <p><i>${ln(a.herkunft??"")}</i></p>`)}function ja(){const e=r.modell?.bericht;return!e||r.modell?.fehler?u:(ve>=e.einheiten.length&&(ve=0),se&&Et!==(r.modell?.schluessel??"")&&(r.viewer?.unsicherheit(null),se=""),i`
    <section class="abschnitt-flach analyse-viewer">
      <h3>Ground Analysis im Viewer ${b("analyse")}</h3>
      <div class="zeile">
        <select @change=${n=>{ve=Number(n.target.value)}}>
          ${e.einheiten.map((n,t)=>i`<option value=${t} .selected=${t===ve}>${n.name}</option>`)}
        </select>
        <button @click=${Ea}>Unsicherheit zeigen</button>
        ${se?i`<button class="link" @click=${Aa}>Unsicherheit ausblenden</button>`:u}
      </div>
      ${se?i`<p class="leise klein">Gezeigt: Unterkante ${se}, gefärbt nach σ (grün sicher, rot unsicher).</p>`:u}
      <div class="zeile"><button @click=${Ta}>Virtuelle Bohrung: Punkt im Viewer wählen</button>${b("virtuell")}</div>
      ${Ka()}
    </section>`)}const Oa={wichte:"γ [kN/m³]",wichte_auftrieb:"γ′ [kN/m³]",reibungswinkel:"φ′ [°]",kohaesion:"c′ [kN/m²]",kohaesion_undrainiert:"cu [kN/m²]",steifemodul:"Es [MN/m²]"},Fa={wassergehalt:"w",wassergehalt_korrigiert:"w (korr.)",fliessgrenze:"wL",ausrollgrenze:"wP",plastizitaetszahl:"IP",konsistenzzahl:"IC",gluehverlust:"Vgl",kalkgehalt:"VCa",trockendichte:"ρd",proctordichte:"ρPr",optimaler_wassergehalt:"wPr",cbr:"CBR",kf:"kf",ton:"T",schluff:"U",sand:"S",kies:"G"};let Ke=null,Qn="",Yn=null;async function Ra(){const e=r.sig;if(!e)return;const n=`${e}|${r.modell?.schluessel??""}|${JSON.stringify(r.z?.bodenkennwerte??{})}`;Qn!==n&&(Qn=n,Ke=await w(()=>$.bodenkennwerte(e))??null,p())}function Xn(e){return f([{op:"bodenkennwerte",zuordnung:e}])}const xe=e=>e.toLocaleString("de-DE",{maximumFractionDigits:2});function et(e){return Object.entries(e).map(([n,t])=>i`<span class="kw" title=${t.text}>${Oa[n]??n}
    ${t.min!==void 0?t.min===t.max?xe(t.min):`${xe(t.min)}–${xe(t.max)}`:t.text}${t.hinweis?" ⚑":""}</span>`)}function Ha(){if(!r.modell?.bericht)return u;Ra();const e=Ke&&!Ke.fehler?Ke:null;if(!e||!e.zeilen.length&&!e.labor?.proben)return u;const n=r.z?.bodenkennwerte??{},t=Yn??Object.keys(n).length>0,a=Object.fromEntries(Object.entries(e.vorschlag).filter(([,s])=>s.ref).map(([s,o])=>[s,o.ref])),l=s=>e.zeilen.find(o=>o.ref===s);return i`
    <details class="erweitert karte bodenkennwerte" .open=${C(t)}
      @toggle=${s=>{Yn=s.target.open,p()}}>
      <summary>Bodenkennwerte aus dem Gutachten <span class="leise klein">${e.zeilen.length} Zeilen${e.labor?.proben?`, ${e.labor.proben} Laborproben`:""}${Object.keys(n).length?`, ${Object.keys(n).length} zugeordnet`:""}</span></summary>
      <p class="klein leise">Werte des Gutachters (Tabelle im Bericht), nicht von GroundTwin festgelegt.
        ${b("bodenkennwerte")}</p>
      ${!Object.keys(n).length&&Object.keys(a).length?i`
        <div class="hb-vorschlag"><p class="klein"><b>Vorschlag</b></p>
          <table class="tabelle kompakt"><tbody>${e.einheiten.map(s=>i`<tr><td><b>${s}</b></td>
            <td>${e.vorschlag[s]?.ref?l(e.vorschlag[s].ref)?.bezeichnung||"(ohne Bezeichnung)":"–"}</td>
            <td class="leise klein">${e.vorschlag[s]?.grund??""}</td></tr>`)}</tbody></table>
          <button @click=${()=>Xn(a)}>Vorschlag übernehmen</button>
        </div>`:u}
      ${e.zeilen.length?i`<table class="tabelle kompakt">
        <thead><tr><th>Einheit</th><th>Zeile im Gutachten</th></tr></thead>
        <tbody>${e.einheiten.map(s=>i`<tr><td>${s}</td><td>
          <select @change=${o=>{const d=o.target.value,h={...n};d?h[s]=d:delete h[s],Xn(Object.keys(h).length?h:null)}}>
            <option value="" .selected=${!n[s]}>– keine –</option>
            ${e.zeilen.map(o=>i`<option value=${o.ref} .selected=${n[s]===o.ref}>
              S. ${o.seite+1}: ${(o.bezeichnung||"(ohne Bezeichnung)").slice(0,60)}</option>`)}
          </select>
          ${n[s]&&l(n[s])?i`<div class="klein">${et(l(n[s]).werte)}</div>`:u}
        </td></tr>`)}</tbody>
      </table>`:u}
      ${e.labor?.proben?i`<h4 class="klein">Laborwerte (${e.labor.proben} Proben aus den Anlagen, gemessen)</h4>
        <table class="tabelle kompakt"><tbody>${Object.entries(e.labor.je_einheit).map(([s,o])=>i`<tr>
          <td>${s}</td><td>${Object.entries(o).map(([d,h])=>i`<span class="kw">${Fa[d]??d} ${h.text}</span>`)}</td>
        </tr>`)}</tbody></table>
        ${e.labor.ohne_schicht.length?i`<p class="klein warn">An keiner Schicht des Modells:
          ${e.labor.ohne_schicht.map(s=>`${s.bohrungen.join("+")} ${xe(s.von)}–${xe(s.bis)} m`).join("; ")}</p>`:u}`:u}
      ${e.zeilen.length?i`<details class="klein"><summary>Alle Zeilen aus dem Gutachten</summary>
        <table class="tabelle kompakt"><tbody>${e.zeilen.map(s=>i`<tr>
          <td class="leise">S. ${s.seite+1}</td><td>${s.bezeichnung||"(ohne Bezeichnung)"}</td>
          <td>${et(s.werte)}${s.hinweise.length?i`<div class="leise">⚑ ${s.hinweise.join("; ")}</div>`:u}</td>
        </tr>`)}</tbody></table>
      </details>`:u}
    </details>`}let Q=null,on=!1,x="DIN 18300",un=null;async function nt(){Q||on||(on=!0,Q=await w(()=>$.homogenbereicheDaten())??null,on=!1,p())}let ne=null,zn="";async function tt(){const e=r.sig;if(!e)return;const n=`${x}|${r.modell?.schluessel??""}`;zn!==n&&(zn=n,ne=await w(()=>$.hbVorschlag(e,x))??null,p())}let ze=null,it="";async function Ia(){const e=r.sig;if(!e)return;const n=`${x}|${r.modell?.schluessel??""}|${JSON.stringify(r.z?.homogenbereiche?.[x]??{})}`;it!==n&&(it=n,ze=await w(()=>$.hbKennwerte(e,x))??null,p())}function de(e){return f([{op:"homogenbereiche",atv:x,zuordnung:e}])}function Va(){const e=r.modell?.bericht;if(!e)return u;const n=r.z?.homogenbereiche??{},t=n[x]??{},a=e.einheiten.map(g=>g.name),l=un??Object.keys(n).length>0;l&&nt();const s=Q?Q.kennwerte.filter(g=>Q.matrix[x]?.[g.nr]):[],o=[];for(const g of a){const k=t[g];if(!k)continue;let y=o.find(D=>D.name===k);y||o.push(y={name:k,einheiten:[]}),y.einheiten.push(g)}l&&!Object.keys(t).length&&tt();const d=ne&&!ne.fehler&&ne.atv===x?ne:null;l&&Ia();const h=ze&&!ze.fehler&&ze.atv===x?ze:null,c=Object.keys(t).filter(g=>!a.includes(g)),v=a.filter(g=>!t[g]);return i`
    <details class="erweitert karte homogenbereiche" .open=${C(l)}
      @toggle=${g=>{un=g.target.open,un&&nt()}}>
      <summary>Homogenbereiche (VOB/C) <span class="leise klein">${Object.keys(n).length?Object.keys(n).join(", "):"Einheiten je Gewerk zuordnen"}</span></summary>
      <div class="einstellung">
        <span>Gewerk (ATV) ${b("homogenbereiche")}</span>
        <select @change=${g=>{x=g.target.value,ne=null,p()}}>
          ${(Q?.atv??[{code:"DIN 18300",gewerk:"Erdarbeiten"}]).map(g=>i`
            <option value=${g.code} .selected=${g.code===x}>${g.code} ${g.gewerk}${n[g.code]?" ✓":""}</option>`)}
        </select>
      </div>
      ${(()=>{const g=Q?.atv.find(k=>k.code===x);return g?g.geprueft?i`<p class="leise klein">Kennwerte gegen den Volltext ${x}:${g.geprueft.ausgabe} geprüft.</p>`:i`<p class="klein warn">Kennwerte von ${x} nur aus der Abbildung der Matrix gelesen, nicht gegen den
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
          <button @click=${()=>de(d.gutachten.zuordnung)}>Bereiche des Gutachtens übernehmen</button>
          <span class="leise klein">danach je Einheit änderbar</span>
        </div>`:u}
      ${d&&!Object.keys(t).length?i`
        <div class="hb-vorschlag">
          <p class="klein"><b>${d.gutachten?"Eigener Vorschlag":"Vorschlag"} für ${x}</b> <span class="leise">(${d.stufe}: ${d.regel})</span></p>
          <table class="tabelle kompakt">
            <tbody>${d.bereiche.map(g=>i`<tr><td><b>${g.name}</b></td><td>${g.einheiten.join(", ")}</td>
              <td class="leise klein">${g.grund}</td></tr>`)}</tbody>
          </table>
          <button @click=${()=>de(d.zuordnung)}>Vorschlag übernehmen</button>
          <span class="leise klein">danach je Einheit änderbar</span>
        </div>`:u}
      <table class="tabelle kompakt hb-zuordnung">
        <thead><tr><th>Einheit</th><th>Homogenbereich</th></tr></thead>
        <tbody>${e.einheiten.map(g=>i`<tr>
          <td><span class="farbfeld" style=${`background:${g.farbe}`}></span> ${g.name}</td>
          <td><input class="kurz" list="hb-namen" placeholder="–" .value=${z(t[g.name],`homogenbereich/${g.name}`)}
            @change=${k=>{const y=k.target.value.trim(),D={...t};y?D[g.name]=y:delete D[g.name],de(Object.keys(D).length?D:null)}}></td></tr>`)}</tbody>
      </table>
      <datalist id="hb-namen">${o.map(g=>i`<option value=${g.name}></option>`)}</datalist>
      <div class="zeile knopfzeile">
        <button class="link" @click=${()=>de(Object.fromEntries(a.map((g,k)=>[g,`B${k+1}`])))}
          title="Je Einheit ein eigener Bereich (B1, B2, … von oben); zusammenfassen durch gleiche Namen">Vorschlag: je Einheit ein Bereich</button>
        <button class="link" @click=${async()=>{zn="",await tt(),ne?.zuordnung&&await de(ne.zuordnung)}}
          title="Einheiten, die sich für dieses Gewerk gleich verhalten, in einem Bereich (Begründung oben, wenn noch nichts zugeordnet ist)">Vorschlag für ${x}</button>
        ${Object.keys(t).length?i`<button class="link" @click=${()=>de(null)}>Zuordnung ${x} löschen</button>`:u}
      </div>
      ${c.length?i`<p class="warn klein">Zugeordnet, aber nicht mehr im Modell: ${c.join(", ")}</p>`:u}
      ${o.length?i`
        <p class="klein">${o.map(g=>i`<b>${g.name}</b>: ${g.einheiten.join(", ")}<br>`)}
          ${v.length?i`<span class="warn">ohne Bereich: ${v.join(", ")}</span>`:u}</p>`:u}
      ${s.length?i`
        <h4>Kennwerte für ${x} (${s.length})</h4>
        <ul class="klein hb-kennwerte">${s.map(g=>{const k=Q.matrix[x][g.nr];return i`<li>${g.nr} ${g.name}${k!=="erforderlich"?i` <span class="leise">(${k})</span>`:u}</li>`})}</ul>
        <p class="leise klein">Quelle der Matrix: ${Q.quelle}</p>`:u}
      ${h?i`
        <h4>Aus den Beschreibungen ${b("hb_kennwerte")}</h4>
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
        <label class="inline"><input type="radio" name="hb-modell" .checked=${!r.z?.hb_modell}
          @change=${()=>f([{op:"hb_modell",wert:null}])}> Einheiten</label>
        ${Object.keys(n).map(g=>i`<label class="inline"><input type="radio" name="hb-modell"
          .checked=${r.z?.hb_modell===g} @change=${()=>f([{op:"hb_modell",wert:g}])}>
          Homogenbereiche ${g}</label>`)}
      </div>
      <p class="leise klein">Mit Einheiten trägt jede Einheit und jede Bodenschicht der Bohrsäulen ein Pset je ATV
        (CPset_Homogenbereich_…). Mit Homogenbereichen besteht das Modell aus den Bereichen (gleiche Körper, je Bereich
        zusammengefasst).</p>
    </details>`}const F=(e,n=1)=>e==null?"–":e.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n});let he="",cn=null,at="",st=!1;function Wa(e){return!e||e.quelle!=="DGM"?"aus den GOK der Bohrungen":`aus dem DGM (an den Bohrungen auf die GOK, GOK − DGM bis ${F(Number(e.gok_minus_dgm_max_m),2)} m)`}function Ua(){const e=r.z.einstellungen,n=(o,d)=>f([{op:"einstellungen",[o]:d}]),t=(o,d,h,c,v)=>{const g=e[o];return i`
      <div class="einstellung">
        <label class="inline"><input type="checkbox" .checked=${g===null} @change=${k=>n(o,k.target.checked?null:c)}> ${d} automatisch</label>${b(v)}
        ${g===null?u:i`<input type="number" step="any" class="kurz" .value=${z(g,o)}
          @change=${k=>n(o,Number(k.target.value))}> ${h}`}
      </div>`},a=r.modell?.bericht?.parameter??{},l=e.methode!=="idw"||e.puffer!==null||e.raster!==null||e.basis!==null||!e.gok_relativ||!e.gelaende_dgm||!!e.abschnitt_m,s=a.abschnitte;return i`
    <details class="erweitert karte" ?open=${st||l}
      @toggle=${o=>{st=o.target.open}}>
      <summary>Erweitert <span class="leise klein">Interpolation · Puffer · Raster · Basis · Gelände · Trasse</span></summary>
      <div class="einstellung">
        <span>Interpolation ${b("methode")}</span>
        <label class="inline"><input type="radio" name="methode" .checked=${e.methode==="idw"} @change=${()=>n("methode","idw")}> IDW</label>
        <label class="inline"><input type="radio" name="methode" .checked=${e.methode==="tps"} @change=${()=>n("methode","tps")}> Dünnplatten-Spline</label>
        <label class="inline" title=${r.info?.implizit?"GemPy: je Fläche ein Skalarfeld, Orientierung aus den Kontakten (docs/27)":"GemPy ist auf diesem Server nicht installiert (requirements-analyse.txt)"}><input
          type="radio" name="methode" ?disabled=${!r.info?.implizit&&e.methode!=="implizit"} .checked=${e.methode==="implizit"}
          @change=${()=>n("methode","implizit")}> Implizit (GemPy)</label>
      </div>
      ${e.methode==="implizit"?Ca():u}
      ${t("puffer","Puffer","m",Number(a.puffer_m??20),"puffer")}
      ${t("raster","Raster","m",Number(a.raster_m??5),"raster")}
      ${t("basis","Modellbasis","m NHN",Math.floor(Number(a.basis_nhn??0)),"basis")}
      <div class="einstellung">
        <label class="inline"><input type="checkbox" .checked=${e.gok_relativ} @change=${o=>n("gok_relativ",o.target.checked)}> fehlende GOK: Gelände = 0 m</label>${b("gok_relativ")}
      </div>
      ${r.z.gelaende?i`<div class="einstellung">
        <label class="inline"><input type="checkbox" .checked=${e.gelaende_dgm} @change=${o=>n("gelaende_dgm",o.target.checked)}> Gelände aus dem DGM</label>${b("gelaende_dgm")}
      </div>`:u}
      <div class="einstellung">
        <label class="inline"><input type="checkbox" .checked=${!!e.abschnitt_m} @change=${o=>n("abschnitt_m",o.target.checked?1e3:null)}> Einheiten je Abschnitt entlang der Trasse</label>${b("abschnitt_m")}
        ${e.abschnitt_m?i`<input type="number" step="100" min="200" class="kurz" .value=${z(e.abschnitt_m,"abschnitt_m")}
          @change=${o=>n("abschnitt_m",Number(o.target.value))}> m`:u}
      </div>
      ${s?.length?i`<p class="leise klein">Abschnitte: ${s.map(o=>`${o.name} ${F(o.von_m,0)}–${F(o.bis_m,0)} m (${o.bohrungen.length})`).join(" · ")}</p>`:u}
      ${a.raster_m!==void 0?i`<p class="leise klein">gerechnet: Puffer ${F(Number(a.puffer_m),0)} m · Raster ${F(Number(a.raster_m))} m ·
        Basis ${F(Number(a.basis_nhn),2)} m NHN · Fläche ${F(Number(a.flaeche_m2)/1e4,2)} ha ·
        Gelände ${Wa(a.gelaende)}</p>`:u}
    </details>`}function Ca(){const e=r.modell?.bericht,n=e?.parameter?.orientierung??[];if(!e||!n.length)return i`<p class="leise klein">Orientierung je Einheit: nach dem Rechnen hier eingebbar.</p>`;const t={...r.z.einstellungen.orientierung??{}},a=(s,o,d)=>{const h=t[s]??{fallrichtung:NaN,fallwinkel:NaN},c=d.trim()===""?NaN:Number(d.replace(",",".")),v={...h,[o]:c};if(Number.isNaN(v.fallrichtung)&&Number.isNaN(v.fallwinkel))delete t[s];else if(Number.isNaN(v.fallrichtung)||Number.isNaN(v.fallwinkel)){t[s]=v;return}else t[s]=v;const g=Object.fromEntries(Object.entries(t).filter(([,k])=>!Number.isNaN(k.fallrichtung)&&!Number.isNaN(k.fallwinkel)));f([{op:"einstellungen",orientierung:Object.keys(g).length?g:null}])},l=(s,o,d,h)=>i`
    <input type="number" step="any" min="0" max=${o==="fallwinkel"?80:360} class="kurz" title=${h}
      placeholder="–" .value=${z(d,`${s}/${o}`)}
      @change=${c=>a(s,o,c.target.value)}>`;return i`
    <div class="einstellung">
      <span>Orientierung je Einheit ${b("orientierung")}</span>
      <table class="klein orientierung">
        <thead><tr><th>Einheit</th><th>berechnet</th><th>Fallrichtung °</th><th>Fallwinkel °</th></tr></thead>
        <tbody>${n.map(s=>i`<tr>
          <td>${s.einheit}</td>
          <td class="leise">${s.quelle==="Eingabe"?"Eingabe":s.fallen_grad===null?s.quelle:`${F(s.fallen_grad,1)}°${s.fallrichtung_grad!=null?` nach ${F(s.fallrichtung_grad,0)}°`:""} (${s.quelle})`}</td>
          <td>${l(s.einheit,"fallrichtung",t[s.einheit]?.fallrichtung,"Fallrichtung: Azimut von Nord im Uhrzeigersinn")}</td>
          <td>${l(s.einheit,"fallwinkel",t[s.einheit]?.fallwinkel,"Fallwinkel gegen die Horizontale, 0–80°")}</td>
        </tr>`)}</tbody>
      </table>
    </div>`}function Za(){const e=r.modell?.bericht;if(!e)return u;const n=r.z.vorgabe??e.vorlage_einheiten,t=JSON.stringify(n);(!cn||at!==t)&&(cn=n.map(s=>({name:s.name,bodenarten:s.bodenarten.join(", ")})),at=t);const a=cn,l=()=>f([{op:"vorgabe",wert:a.filter(s=>s.name.trim()).map(s=>({name:s.name.trim(),bodenarten:s.bodenarten.split(",").map(o=>o.trim()).filter(Boolean)}))}]);return i`
    <section class="karte">
      <h3>Einheiten festlegen ${b("einheiten")}</h3>
      <p class="leise klein">${r.z.vorgabe?"Vorgegeben (eigene Einheiten).":"Automatisch korreliert – hier umbenennen oder Bodenarten zusammenlegen."}</p>
      <table class="tabelle kompakt vorgabe">
        <colgroup><col class="pfeil"><col><col><col class="weg"></colgroup>
        <thead><tr><th></th><th>Einheit</th><th>Bodenarten (mit Komma)</th><th></th></tr></thead>
        <tbody>
          ${a.map((s,o)=>i`
            <tr>
              <td class="pfeile"><button class="symbol" ?disabled=${o===0} @click=${()=>{a.splice(o-1,0,...a.splice(o,1)),p()}}>▲</button><button
                class="symbol" ?disabled=${o===a.length-1} @click=${()=>{a.splice(o+1,0,...a.splice(o,1)),p()}}>▼</button></td>
              <td><input .value=${C(s.name)} @input=${d=>{s.name=d.target.value}}></td>
              <td><input .value=${C(s.bodenarten)} @input=${d=>{s.bodenarten=d.target.value}}></td>
              <td><button class="symbol" title="Zeile löschen" @click=${()=>{a.splice(o,1),p()}}>✕</button></td>
            </tr>`)}
        </tbody>
      </table>
      <div class="zeile knopfzeile">
        <button class="link" @click=${()=>{a.push({name:"",bodenarten:""}),p()}}>+ Zeile</button>
        <span class="fueller"></span>
        <button ?disabled=${!r.z.vorgabe} @click=${()=>f([{op:"vorgabe",wert:null}])}>Automatisch korrelieren</button>
        <button class="primaer" @click=${l}>Mit diesen Einheiten rechnen</button>
      </div>
    </section>`}function qa(){const e=r.modell,n=e?.bericht,t=n?.pruefungen.lage_aussage??"",a=n?.einheiten.find(l=>l.name===he);return i`
    <div class="schritt-einheiten">
      <div class="spalte">
        ${Za()}
        ${Va()}
        ${Ha()}
        ${Ua()}
      </div>
      <div class="spalte breit">
        ${r.rechnet?i`<div class="karte"><div class="kreisel klein"></div> Modell wird gerechnet …</div>`:u}
        ${e?.fehler?i`<div class="karte warnung">Noch kein Modell: ${e.fehler}
          <button class="link" @click=${()=>X("lage")}>→ Lage setzen</button></div>`:u}
        ${n?i`
          <section class="karte">
            <h3>Einheiten (${n.einheiten.length})</h3>
            <table class="tabelle einheiten">
              <thead><tr><th></th><th>Einheit</th><th>Bodenarten</th><th>Volumen [m³]</th>
                <th title="Anteil des Volumens unter der Endteufe der Bohrungen: extrapoliert, keine Bohrung hat ihn erreicht">▨ unter Endteufe</th><th>max. Mächtigkeit [m]</th>
                <th title="in Bohrungen vorhanden / fehlt / unter der Endteufe">✓ / – / ?</th><th>Hinweise</th></tr></thead>
              <tbody>
                ${n.einheiten.map(l=>i`
                  <tr class=${l.name===he?"gewaehlt":""} @click=${()=>{he=he===l.name?"":l.name,p()}}>
                    <td><span class="farbfeld" style=${`background:${l.farbe}`}></span></td>
                    <td><b>${l.name}</b></td>
                    <td>${l.bodenarten.join(", ")}</td>
                    <td class="zahl">${t?i`<span class="leise">–</span>`:Math.round(l.volumen_m3).toLocaleString("de-DE")}</td>
                    <td class="zahl">${l.volumen_m3>0?yn(l.volumen_unter_endteufe_m3/l.volumen_m3):"–"}</td>
                    <td class="zahl">${F(l.maechtigkeit_max_m,2)}</td>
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
            <div class="profil-scroll">${ki(n,{hoehe:380,gewaehlt:he,waehlen:l=>{he=l,p()}})}</div>
          </section>
          ${a?i`
            <section class="karte">
              <h3><span class="farbfeld" style=${`background:${a.farbe}`}></span> ${a.name}: Beschreibungen aus dem PDF</h3>
              <table class="tabelle kompakt">
                <thead><tr><th>Bohrung</th><th>Tiefe [m]</th><th>Bodenart</th><th>Beschreibung</th></tr></thead>
                <tbody>${a.schichten.map(l=>i`
                  <tr><td>${l.bohrung}</td><td class="zahl">${F(l.von,2)}–${F(l.bis,2)}</td><td>${l.bodenart??"unklassifiziert"}</td>
                    <td>${l.beschreibung||i`<span class="leise">–</span>`}</td></tr>`)}</tbody>
              </table>
            </section>`:u}
          ${La()}`:u}
      </div>
    </div>`}const Nt=40;let dn=!1,Be=Nt,V={sig:"",version:-1,v:null};async function Ja(){const e=r.sig,n=r.z.version;if(V.sig===e&&V.version===n)return;V.sig!==e&&(Be=Nt),V={sig:e,version:n,v:V.sig===e?V.v:null};const t=await w(()=>$.verlauf(e));t&&V.sig===e&&V.version===n&&(V.v=t,p())}function rt(e){return e==null||e===""?"–":typeof e=="boolean"?e?"ja":"nein":typeof e=="number"?e.toLocaleString("de-DE",{maximumFractionDigits:3,useGrouping:Math.abs(e)>=1e4}):e}function Qa(e){const n=e.slice(0,3).join(" · ");return e.length<=3?n:i`<details class="verlauf-orte"><summary>${n} und ${e.length-3} weitere</summary>${e.slice(3).join(" · ")}</details>`}const Ya=e=>i`<li><span class="leise">${e.zeit}</span> ${e.text??i`<b>${e.feld}</b>${e.orte?.length?i` · ${Qa(e.orte)}`:u}
  <div>${rt(e.von)} → <b>${rt(e.auf)}</b></div>`}</li>`;function Xa(){dn&&Ja();const e=V.sig===r.sig?V.v:null;return i`
    <details class="protokoll verlauf" ?open=${dn} @toggle=${n=>{n.target===n.currentTarget&&(dn=n.currentTarget.open,p())}}>
      <summary>Verlauf der Änderungen ${b("verlauf")}</summary>
      ${e?e.eintraege.length?i`
        <ul>${e.eintraege.slice(0,Be).map(Ya)}</ul>
        ${e.eintraege.length>Be?i`<button class="link" @click=${()=>{Be+=200,p()}}>ältere zeigen (${e.eintraege.length-Be})</button>`:u}`:i`<p class="leise klein">Noch keine Änderung.</p>`:i`<p class="leise klein">wird geladen …</p>`}
      ${e?.unlesbar?i`<p class="warn klein">${e.unlesbar} Zeile(n) des Verlaufs nicht lesbar</p>`:u}
    </details>`}let Je="";async function es(){const e=await w(()=>$.einchecken(r.sig,Je));e&&(R(e.zustand),Je="",E(`Eingecheckt: v${e.eintrag.nr} · ${e.eintrag.stand.bohrungen[0]}/${e.eintrag.stand.bohrungen[1]} Bohrungen geprüft`,"ok"),p())}let Pt=null;async function ns(){const e=window.open("","_blank"),n=await w(()=>$.uebergabe(r.sig),"Paket für GroundTunnel wird gepackt …");if(!n){e?.close();return}Pt=n,e?e.location.href=n.ziel:window.location.href=n.ziel,E(`An GroundTunnel übergeben: ${n.uebersicht.bohrungen} Bohrungen, ${n.uebersicht.schichten} Schichten, ${n.uebersicht.sondierungen} Sondierungen`,"ok"),p()}function ts(){const e=r.z.pruefstand,n=Pt?.uebersicht,t=e.bohrungen[1]-e.bohrungen[0];return i`
    <section class="abschnitt-flach familie-weiter">
      <h3><span class="familie-zeichen">⛏</span> Weiter in GroundTunnel ${b("groundtunnel")}</h3>
      <p class="klein leise">Bohrungen, Schichten mit ihrer Einheit, Sondierungen und das IFC gehen als Paket der Ground
        Family an den Vortrieb: GroundTunnel übernimmt sie als Eingaben (Bohrungen, Bohrprofile, Sondierungen).</p>
      ${t>0?i`<p class="klein warn">${t} von ${e.bohrungen[1]} Bohrungen ungeprüft: sie gehen mit
        und bleiben in GroundTunnel markiert.</p>`:u}
      <div class="zeile">
        <button class="primaer" ?disabled=${r.rechnet||!!r.modell?.fehler} @click=${ns}>In GroundTunnel öffnen →</button>
        <a class="knopf" href=${$.exportUrl(r.sig,"groundpackage")} download>Paket (ZIP)</a>
      </div>
      ${n?i`<p class="klein ok">Übergeben: ${n.bohrungen} Bohrungen (${n.lage.koordinaten} mit Koordinaten${n.lage.station?`, ${n.lage.station} mit Station`:""}${n.lage.keine?`, ${n.lage.keine} ohne Lage`:""}),
        ${n.schichten} Schichten, ${n.sondierungen} Sondierungen${n.crs?` · ${n.crs}`:""}</p>
        ${n.hinweise.length?i`<ul class="klein leise hinweisliste">${n.hinweise.map(a=>i`<li>${a}</li>`)}</ul>`:u}`:u}
    </section>`}const Kt=new Set([25831,25832,25833,4647,5650]);let ye=(()=>{try{return localStorage.getItem("groundtwin.organisation")??""}catch{return""}})();function is(){const e=r.z,n=e.bohrungen.filter(l=>l.modell),t=n.filter(l=>l.schichten_n>0&&l.schichten_geprueft===l.schichten_n&&l.x!==null&&l.y!==null&&l.epsg!==null&&Kt.has(l.epsg)&&l.gok!==null&&e.lage_modus==="koordinaten"),a=`${$.exportUrl(r.sig,"boreholeml")}?organisation=${encodeURIComponent(ye)}`;return i`
    <label class="feld breit"><span>Organisation (Absender) ${b("boreholeml")}</span>
      <input type="text" aria-label="Organisation für BoreholeML" placeholder="z. B. Ingenieurbüro …" .value=${ye}
        @input=${l=>{ye=l.target.value;try{localStorage.setItem("groundtwin.organisation",ye)}catch{}p()}}></label>
    ${t.length?i`<a class="knopf" href=${a} download>Bohrungen für den Geologischen Dienst (BoreholeML 3.2)</a>`:i`<span class="knopf aus" title="Erst alle Schichten prüfen; Lage in ETRS89/UTM und GOK nötig">Bohrungen für den Geologischen Dienst (BoreholeML 3.2)</span>`}
    <p class="leise klein">${t.length} von ${n.length} Bohrungen exportierbar (vollständig geprüft, ETRS89/UTM, GOK).</p>`}let De=!1;async function as(){if(!De){De=!0,p();try{const e=await fetch($.exportUrl(r.sig,"3dtiles"));if(!e.ok){const a=await e.text();let l=a;try{l=JSON.parse(a).detail??a}catch{}E(`3D Tiles: ${l}`,"fehler",1e4);return}const n=/filename\*=UTF-8''([^;]+)/.exec(e.headers.get("content-disposition")??"")?.[1],t=document.createElement("a");t.href=URL.createObjectURL(await e.blob()),t.download=n?decodeURIComponent(n):"baugrundmodell_3dtiles.zip",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e4),E("3D Tiles exportiert (tileset.json + GLB, Höhen ellipsoidisch mit GCG2016).","ok")}finally{De=!1,p()}}}function ss(){const e=r.z;return e.lage_modus==="koordinaten"&&e.viewer.epsg!==null&&Kt.has(e.viewer.epsg)?i`<button class="knopf" ?disabled=${De} @click=${as}>${De?"3D Tiles werden erstellt …":"Baugrundmodell für Cesium (3D Tiles, ZIP)"}</button>${b("tiles3d")}`:i`<span class="knopf aus" title="Nur mit Lage nach Koordinaten in ETRS89/UTM">Baugrundmodell für Cesium (3D Tiles, ZIP)</span>`}const rs={anzeige:"Anzeige",fachdaten:"Fachdaten",bewertungsdaten:"Bewertungsdaten"},ls=e=>e.split("-").reverse().join(".");function os(e){return!e.bis||e.tage===null?e.regel:`bis ${ls(e.bis)} (${e.tage>0?`noch ${e.tage} Tage`:e.tage===0?"heute":"verstrichen"})`}function us(){const e=r.z.geoldg,n=e.zusammenfassung,t=(s,o)=>f([{op:"geoldg",[s]:o}],{leise:!0}),a=`${$.exportUrl(r.sig,"geoldg")}?organisation=${encodeURIComponent(ye)}`,l=e.punkte.filter(s=>s.quelle==="protokoll").map(s=>s.titel.replace(/, falls durchgeführt$/,""));return i`
    <section class="abschnitt-flach geoldg">
      <h3>Geologischer Dienst (GeolDG) ${b("geoldg")}</h3>
      <div class="zeile">
        <label class="inline">Beginn <input type="date" aria-label="Beginn der Untersuchung" .value=${e.angaben.beginn}
          @change=${s=>t("beginn",s.target.value)}></label>
        <label class="inline">Abschluss <input type="date" aria-label="Abschluss der Untersuchung" .value=${e.angaben.abschluss}
          @change=${s=>t("abschluss",s.target.value)}></label>${b("geoldg_abschluss")}
      </div>
      <label class="inline"><input type="checkbox" aria-label="Auftraggeber ist eine Behörde" .checked=${e.angaben.behoerde}
        @change=${s=>t("behoerde",s.target.checked)}> Auftraggeber ist eine Behörde</label>
      <ul class="fristen">${e.fristen.map(s=>i`
        <li class=${s.tage!==null&&s.tage<0?"warn":""} data-frist=${s.id}><b>${rs[s.id]}</b>
          <a href=${s.url} target="_blank" rel="noopener">${s.beleg}</a>: ${os(s)}</li>`)}</ul>
      ${e.vorerkundung?i`
        <p class="klein">Noch keine eigene Bohrung: die geplante Erkundung spätestens zwei Wochen vor Beginn anzeigen
          (<a href=${e.anzeige_inhalt.url} target="_blank" rel="noopener">§ 8</a>). ${e.anzeige_inhalt.aus_der_app}</p>`:n.eigene?i`
        <p class="klein geoldg-stand">${n.eigene} eigene Bohrungen: für <b>${n.bereit}</b> liefert GroundTwin Lage, GOK, Endteufe
          und das geprüfte Schichtenverzeichnis, <b>${n.boreholeml}</b> davon im BoreholeML.${n.fremd?` ${n.fremd} Bohrungen der Länder liegen dem Land schon vor.`:""}</p>
        ${n.offen.length?i`<details class="protokoll"><summary class="warnung">⚠ ${n.offen.length} Bohrung(en) offen</summary>
          <ul>${n.offen.map(s=>i`<li><b>${s.code}</b>: ${s.was}</li>`)}</ul></details>`:u}
        <p class="klein leise">Aus dem Bohrprotokoll ergänzen (Spalten in pruefliste.csv): ${l.join(" · ")}.</p>
        <a class="knopf" href=${a} download>Paket für den Geologischen Dienst (ZIP)</a>`:u}
      <p class="leise klein">${e.quelle.hinweis}</p>
    </section>`}const lt={moeglich:["✓","möglich"],hinweisend:["◐","hinweisend"],blockiert:["✗","blockiert"]};function cs(){const e=r.z.bereitschaft;if(!e)return u;const n=e.zusammenfassung,t=a=>a.map(l=>l.name).join(", ");return i`
    <section class="abschnitt-flach bereitschaft">
      <h3>Bewertbarkeit ${b("bereitschaft")}</h3>
      <p class="klein bereitschaft-stand"><b>${n.moeglich}</b> möglich · <b>${n.hinweisend}</b> hinweisend ·
        <b>${n.blockiert}</b> blockiert, aus ${e.verfuegbar.length} Grundgrößen dieses Projekts.</p>
      <ul class="bereitschaft-liste">${e.eintraege.map(a=>i`
        <li class=${`stand-${a.status}`} data-eintrag=${a.id} title=${`${a.quelle}${a.quelle_gelesen?"":" (Quelle nicht gelesen)"}`}>
          <span aria-label=${lt[a.status][1]}>${lt[a.status][0]}</span> ${a.titel}${a.abdeckung?i` <span class="leise">(${a.abdeckung})</span>`:u}
          ${a.fehlt.length?i`<div class="klein leise">fehlt: ${t(a.fehlt)}</div>`:u}
          ${a.angenommen.length?i`<div class="klein leise">angenommen: ${t(a.angenommen)}</div>`:u}
        </li>`)}</ul>
      ${e.fehlend.length?i`<details class="protokoll"><summary>Was fehlt und wer es liefert (${e.fehlend.length})</summary>
        <ul>${e.fehlend.map(a=>i`<li><b>${a.name}</b>${a.eingabe?" (Eingabe)":""}: ${a.liefert||"–"}
          <span class="leise klein">– gebraucht für ${a.benoetigt_fuer.length}${a.schaltet_frei.length?`, schaltet allein frei: ${a.schaltet_frei.length}`:""}</span></li>`)}</ul></details>`:u}
      ${e.ungenutzt.length?i`<p class="klein leise">Vorhanden, aber noch ohne Bewertung: ${t(e.ungenutzt)}.</p>`:u}
      <p class="leise klein">GroundTwin leitet ab; charakteristische Werte legt der Ingenieur fest.</p>
    </section>`}let ot=!1;function ds(){const e=r.z,n=r.modell,t=n?.bericht,a=e.pruefstand,l=e.eincheckungen[e.eincheckungen.length-1],s=[["ifc","Baugrundmodell (IFC 4.3)"],["pruefbericht","Prüfbericht (zum Drucken)"]],o=[["bericht","Modellbericht (JSON)"],["einheiten","Einheiten-Vorlage (JSON)"],["extraktion","Extraktion (JSON)"],["eingabe","Modell-Eingabe mit Korrekturen (JSON)"],["projekt","Projektstand (JSON)"],["agsi","Informationspaket AGSi (ZIP)"],["ags4","Bohrungen und Sondierungen AGS4 (für OpenGround, Leapfrog, PLAXIS)"]],d=ot||!!(e.geoldg?.angaben.beginn||e.geoldg?.angaben.abschluss);return i`
    <div class="app-panel rechts">
      <section class="abschnitt-flach">
        <h3>Modell</h3>
        ${e.reifegrad.stufe!=="Gutachten"?i`<p class=${`reife ${e.reifegrad.stufe==="Vorerkundung"?"vorerkundung":"gemischt"}`}>
          <b>${e.reifegrad.stufe}</b> – ${e.reifegrad.stufe==="Vorerkundung"?"Bohrungen aus Datenbanken der Länder, kein Gutachten: eine erste Vorstellung für die Planung der Erkundung.":Object.entries(e.reifegrad.anzahl).map(([h,c])=>`${c} ${h}`).join(", ")+": Bohrungen ohne Gutachten sind nicht gegen ein PDF geprüft."}
          ${b("reifegrad")}</p>`:u}
        ${r.rechnet?i`<p><span class="kreisel klein"></span> wird gerechnet …</p>`:u}
        ${n?.fehler?i`<p class="warnung">Noch kein Modell: ${n.fehler}</p>
          <button class="link" @click=${()=>X("lage")}>→ Lage setzen</button>`:u}
        ${t?i`
          <ul class="kennzahlen">
            <li><b>${t.einheiten.length}</b> Einheiten</li>
            <li><b>${t.bohrungen.length}</b> Bohrungen im Modell</li>
            <li class=${t.epsg?"":"warn"}>${t.epsg?`EPSG:${t.epsg}`:"lokales System"}</li>
            <li class=${t.pruefungen.alle_koerper_geschlossen?"ok":"warn"}>${t.pruefungen.alle_koerper_geschlossen?"Körper geschlossen":"Körper offen"}</li>
            ${t.pruefungen.max_abweichung_an_bohrungen_m<.01?i`<li title="Folge der Interpolation, kein Maß für die Genauigkeit dazwischen; das misst die Kreuzprobe der Ground Analysis.">Modell geht durch die Bohrungen</li>`:i`<li class="warn">Abweichung an Bohrungen ${t.pruefungen.max_abweichung_an_bohrungen_m.toFixed(3)} m</li>`}
            ${t.pruefungen.anteil_unter_endteufe>0?i`<li class="warn">▨ ${yn(t.pruefungen.anteil_unter_endteufe)} unter der Endteufe extrapoliert</li>`:u}
            ${t.pruefungen.lage_aussage?i`<li class="warn">${t.pruefungen.lage_aussage}</li>`:u}
          </ul>`:u}
        <div class="zeile">
          <label class="inline"><input type="checkbox" .checked=${e.auto} @change=${h=>f([{op:"auto",wert:h.target.checked}],{leise:!0})}>
            automatisch nachführen</label>${b("auto")}
          <span class="fueller"></span>
          <button ?disabled=${r.rechnet} @click=${()=>It()}>Neu rechnen</button>
        </div>
      </section>

      <section class="abschnitt-flach">
        <h3>Prüfstand ${b("pruefstand")}</h3>
        <div class="balken"><span>Bohrungen <b>${a.bohrungen[0]}/${a.bohrungen[1]}</b></span><progress max=${a.bohrungen[1]||1} value=${a.bohrungen[0]}></progress></div>
        <div class="balken"><span>Schichten <b>${a.schichten[0]}/${a.schichten[1]}</b></span><progress max=${a.schichten[1]||1} value=${a.schichten[0]}></progress></div>
        <p class="klein">${a.unklassifiziert_offen?i`<span class="warnung">⚠ ${a.unklassifiziert_offen} Schicht(en) nicht klassifiziert</span>
          <button class="link" @click=${()=>X("bohrungen")}>prüfen</button>`:i`<span class="ok">✓ keine offenen Warnungen</span>`}
          · ${a.korrigiert} korrigiert · ${a.manuelle_lage} Lagen manuell · ${a.entfernt} entfernt</p>
        <p class=${`klein ${l&&!e.seit_einchecken_geaendert?"ok":"warn"}`}>
          ${l?`Eingecheckt: ${e.eingecheckt}${e.seit_einchecken_geaendert?" · seitdem geändert":""}`:"noch nicht eingecheckt"}</p>
        <div class="zeile">
          <input class="breit" placeholder="Kommentar (z. B. BK1–BK5 mit Anlage 2 verglichen)" .value=${Je}
            @input=${h=>{Je=h.target.value}}>
        </div>
        <div class="zeile"><button class="primaer" @click=${es}>✓ Stand einchecken</button>${b("einchecken")}</div>
        ${e.eincheckungen.length?i`
          <details class="protokoll"><summary>Protokoll (${e.eincheckungen.length})</summary>
            <ul>${[...e.eincheckungen].reverse().map(h=>i`
              <li><b>v${h.nr}</b> ${h.zeit} · ${h.stand.bohrungen[0]}/${h.stand.bohrungen[1]} Bohrungen, ${h.stand.schichten[0]}/${h.stand.schichten[1]} Schichten
                ${h.kommentar?i`<div class="leise klein">${h.kommentar}</div>`:u}</li>`)}</ul>
          </details>`:u}
        ${Xa()}
      </section>

      ${ts()}

      <section class="abschnitt-flach">
        <h3>Export ${b("export")}</h3>
        <div class="export-liste">
          ${s.map(([h,c])=>i`<a class=${`knopf ${h==="ifc"?"primaer":""}`} href=${$.exportUrl(r.sig,h)}
            download>${c}</a>`)}
        </div>
      </section>

      <details class="erweitert" ?open=${d}
        @toggle=${h=>{ot=h.target.open}}>
        <summary>Erweitert <span class="leise klein">Exporte · Cesium · BoreholeML · GeolDG · Bewertbarkeit · Ground Analysis · Darstellung</span></summary>
        <section class="abschnitt-flach">
          <h3>Weitere Exporte</h3>
          <div class="export-liste">
            ${o.map(([h,c])=>i`<a class="knopf" href=${$.exportUrl(r.sig,h)} download>${c}</a>${h==="ags4"?b("ags4"):u}`)}
            ${ss()}
            ${is()}
          </div>
        </section>
        ${us()}
        ${cs()}
        ${ja()}
        <section class="abschnitt-flach">
          <h3>Darstellung</h3>
          <label class="inline">Überhöhung ${b("ueberhoehung")}
            <select @change=${async h=>{const c=Number(h.target.value);await r.viewer?.ueberhoehen(c),await f([{op:"ueberhoehung",wert:c}],{leise:!0})}}>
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
    </div>`}const ut={gutachten:"",bohrungen:"Weiter: Lage",lage:"Weiter: Einheiten",einheiten:"Weiter: Modell",modell:""};function hs(e){const n=r.z;if(!n)return"";const t=n.pruefstand;return e==="gutachten"?"ok":e==="bohrungen"?t.unklassifiziert_offen?"warn":t.bohrungen[0]===t.bohrungen[1]&&t.bohrungen[1]?"ok":"":e==="lage"?n.viewer.bohrungen.filter(l=>l.x===null).length?"warn":"ok":e==="einheiten"||e==="modell"?r.modell?.fehler?"warn":r.modell?.bericht?"ok":"":""}function ct(e){const n=r.info?.hauptbeispiel;return n?.sig&&r.sig===n.sig?`${e}/?beispiel=${encodeURIComponent(n.name)}`:e}function gs(){const e=r.z;return i`
    <header class="kopf">
      <div class="marke" @click=${()=>X("gutachten")} title="Start">
        <span class="logo">⛰</span>
        <span><b>GroundModel</b> · Baugrundmodell</span>
      </div>
      <nav class="schritte" aria-label="Schritte">
        ${Ne.map(n=>{const t=n.id!=="gutachten"&&!e,a=hs(n.id);return i`
            <button class=${`schritt-knopf ${r.schritt===n.id?"aktiv":""} ${a}`} ?disabled=${t}
              aria-current=${r.schritt===n.id?"step":"false"} @click=${()=>X(n.id)} title=${n.kurz}>
              <span class="nr">${a==="ok"&&r.schritt!==n.id?"✓":a==="warn"?"!":n.nr}</span>
              <span class="titel">${n.titel}</span>
            </button>`})}
      </nav>
      <nav class="familie" aria-label="Ground Family">
        <span class="familie-app aktiv" title="Baugrundmodell aus dem Gutachten (diese App)">⛰ <span class="familie-name">GroundModel</span></span>
        <a class="familie-app" href=${ct(r.info?.groundtunnel??"http://localhost:8600")} target="_blank" rel="noopener"
          title="GroundTunnel: Vortrieb entlang der Achse (Ringtabelle, Bohrungsfenster). Das Modell übergibt der Schritt Modell.">⛏ <span class="familie-name">GroundTunnel</span> ↗</a>
        <a class="familie-app" href=${ct(r.info?.groundml??"http://localhost:8700")} target="_blank" rel="noopener"
          title="GroundML: Baugrund aus Maschinendaten, geprüft an den Bohrungen (Seite im Stil von Orange). Das Paket kommt aus GroundTunnel.">◆ <span class="familie-name">GroundML</span> ↗</a>
      </nav>
      <div class="projekt">
        ${e&&e.reifegrad.stufe!=="Gutachten"?i`<span class=${`abzeichen ${e.reifegrad.stufe==="Vorerkundung"?"vorerkundung":"gemischt"}`}
          title=${e.reifegrad.stufe==="Vorerkundung"?"Bohrungen aus Datenbanken der Länder, kein Gutachten":"Gutachten und Bohrungen der Länder"}>${e.reifegrad.stufe}</span>`:u}
        ${e?i`<span class="projektname" title=${e.dokumente.map(n=>n.datei).join(", ")}>${e.name}</span>
          <details class="menue">
            <summary title="Projekt">⋯</summary>
            <div class="menue-inhalt" @click=${ps}>
              <button @click=${()=>X("gutachten")}>Anderes Projekt öffnen</button>
              <a href=${$.projektdateiUrl(r.sig,!1)} download title="Gelesene Bohrungen, Korrekturen, Prüfung, Lage und Verlauf, ohne die PDFs">Projekt als Datei sichern</a>
              <a href=${$.projektdateiUrl(r.sig,!0)} download title="Dazu das Gutachten und der Plan als PDF">Projekt als Datei sichern, mit PDFs</a>
              <button @click=${ms}>Alle Korrekturen verwerfen …</button>
              <a href="viewer.html" target="_blank" rel="noopener">Viewer allein öffnen</a>
              <a href="dienste.html" target="_blank" rel="noopener">Dienste der Länder (Werkzeug)</a>
              ${r.info?i`<a href=${r.info.quellcode} target="_blank" rel="noopener">Quellcode (${r.info.lizenz})</a>`:u}
            </div>
          </details>`:u}
      </div>
    </header>`}function ps(e){e.currentTarget.closest("details")?.removeAttribute("open")}document.addEventListener("click",e=>{for(const n of document.querySelectorAll("details.menue[open]"))n.contains(e.target)||n.removeAttribute("open")});async function ms(){if(!r.sig||!confirm("Alle Korrekturen, Lagen, Prüfhaken und Eincheckungen dieses Projekts verwerfen – auch übernommene Bohrungen der Länder, DGM und Gebäude? Der Name und der Verlauf bleiben."))return;const e=await w(()=>$.zuruecksetzen(r.sig));e&&await re(r.sig,e.standort?"lage":"bohrungen")}function bs(){if(r.schritt==="gutachten")return u;const e=Ne.findIndex(l=>l.id===r.schritt),n=Ne[e-1],t=Ne[e+1],a=r.z?.pruefstand;return i`
    <footer class="fuss">
      ${n?i`<button @click=${()=>X(n.id)}>← ${n.titel}</button>`:u}
      <span class="fuss-status">${a?`${a.bohrungen[0]}/${a.bohrungen[1]} Bohrungen · ${a.schichten[0]}/${a.schichten[1]} Schichten geprüft`:""}
        ${a?.unklassifiziert_offen?i` · <span class="warnung">⚠ ${a.unklassifiziert_offen} nicht klassifiziert</span>`:u}</span>
      <span class="fueller"></span>
      ${t&&ut[r.schritt]?i`<button class="primaer" @click=${()=>X(t.id)}>${ut[r.schritt]} →</button>`:u}
    </footer>`}function fs(){return r.schritt==="gutachten"||!r.z?gi():r.schritt==="bohrungen"?Ji():r.schritt==="lage"?Sa():r.schritt==="einheiten"?qa():ds()}function $s(){return i`
    ${gs()}
    <main class=${`inhalt schritt-${r.schritt}`}>
      <section id="schritt" class="schritt">${fs()}</section>
    </main>
    ${bs()}
    <div class="meldungen" aria-live="polite">
      ${r.meldungen.map(e=>i`<div class=${`meldung ${e.art}`}>${e.text}</div>`)}
    </div>
    ${r.beschaeftigt?i`<div class="beschaeftigt"><div class="kreisel"></div><span>${r.beschaeftigt}</span></div>`:u}`}const dt=document.getElementById("app");let ge=null;function ks(){Ft($s(),dt);const e=dt.querySelector("main");ge||(ge=document.createElement("div"),ge.id="buehne",ge.className="buehne"),ge.parentElement!==e&&e.append(ge),document.body.dataset.schritt=r.schritt}Vt(ks);async function Tt(){const[e,n,t]=location.hash.replace(/^#\/?/,"").split("/").map(decodeURIComponent);if(e&&e!==r.sig){if(await re(e,n||void 0),t&&r.schritt==="bohrungen"){const{bohrungWaehlen:a}=await hn(async()=>{const{bohrungWaehlen:l}=await import("./store-C72RUMRd.js").then(s=>s.l);return{bohrungWaehlen:l}},__vite__mapDeps([1,2]),import.meta.url);await a(t)}}else e||await X("gutachten")}window.addEventListener("hashchange",()=>void Tt());r.info=await w(()=>$.info())??null;p();await Qe();const ht=new URLSearchParams(location.search).get("beispiel");if(ht){history.replaceState(null,"",location.pathname+location.hash);const e=await w(()=>$.beispiel(ht),"Beispiel wird geöffnet …");e?.projekt&&(await Qe(),location.hash=`#/${e.projekt}${e.schritt?`/${e.schritt}`:""}`)}await Tt();window.app=r;
