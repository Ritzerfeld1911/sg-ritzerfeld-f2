// Sprachumschaltung Deutsch / Englisch.
// Die App bleibt intern deutsch. Ist Englisch gewählt, werden die sichtbaren Texte
// beim Anzeigen über das Wörterbuch unten übersetzt (auch alles, was später neu gezeichnet wird).
// Neue Texte in der App: hier im Wörterbuch ergänzen (deutscher Text -> englischer Text, {0} = Platzhalter).
(function () {
  'use strict';
  var LANG_KEY = 'sg_f2_lang';
  var lang = 'de';
  try { lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'de'; } catch (e) {}

  var DICT = {
"eingeben:": ":",
"für": "for",
"Urlaub oder krank? Hier tippen.": "Holiday or ill? Tap here.",
"Zeitraum eintragen, dann ist": "Enter the period, then",
"Auf": "Tap",
"Teilen": "Share",
"tippen (Quadrat mit Pfeil nach oben). Nicht zu sehen? Erst auf die": "(square with arrow pointing up). Can't see it? First tap the",
"drei Punkte": "three dots",
"neben der Adresse tippen, dann auf Teilen.": "next to the address, then Share.",
"Die App ab jetzt über das neue Symbol öffnen, dort noch einmal die PIN eingeben und unter": "From now on, open the app with the new icon, enter your PIN there once more and under",
"Neu hier? Anleitung mit Bildern": "New here? Guide with pictures",
"Anleitung": "Guide",
"Angemeldet": "Signed up",
"Abgesagt": "Not coming",
"Noch keine Antwort": "No answer yet",
"Zusage für {0} ist eingetragen": "{0} is marked as attending",
"Absage für {0} ist eingetragen": "{0} is marked as not attending",
"{0} steht auf der Warteliste": "{0} is on the waiting list",
"Bitte für {0} zu- oder absagen": "Please confirm or decline for {0}",
"Keine Rückmeldung für {0}": "No response for {0}",
"Wird gespeichert …": "Saving …",
"✓ Zugesagt": "✓ Attending",
"✕ Abgesagt": "✕ Not coming",
"✓ Zusage": "✓ Attending",
"✕ Absage": "✕ Not attending",
"Leitplanken & Datenschutz: wer hat bestätigt?": "Guidelines & data protection: who has confirmed?",
"Nur für Admins. Kinder von Trainern zählen über die Bestätigung des Trainers.": "Admins only. Coaches' children count via the coach's confirmation.",
"Trainerteam": "Coaching team",
"{0} von {1} Familien haben bestätigt.": "{0} of {1} families have confirmed.",
"Noch keine Daten. Bitte einmal runterziehen zum Aktualisieren.": "No data yet. Please pull down once to refresh.",
"offen": "open",
"über {0}": "via {0}",
"Herzlich willkommen bei der F2!": "Welcome to the F2 team!",
"Wir möchten jedes Kind mit viel Freude individuell weiterentwickeln und ihm den Spaß am Fußball vermitteln. Gleichzeitig wollen wir den Kindern die Freude am gemeinsamen Erfolg zeigen und einen gesunden sportlichen Ehrgeiz wecken.": "We want to develop every child individually with lots of joy and share the fun of football. At the same time we want to show the kids the joy of shared success and spark a healthy sporting ambition.",
"Damit das gelingt, gelten für Kinder, Eltern und Trainer die folgenden Leitplanken.": "To make this work, the following guidelines apply to kids, parents and coaches.",
"Diese besprechen wir vor jedem Training mit den Kindern:": "We go through them with the kids before every training session:",
"Pünktlich zum Training": "On time for training",
"Bitte seid pünktlich zum Trainingsbeginn am Platz. Wir Trainer arbeiten ehrenamtlich, deshalb ist Pünktlichkeit für uns eine Frage des Respekts. Wer zu spät kommt, steigt erst bei der nächsten Trinkpause ins Training ein.": "Please be at the pitch on time for the start of training. We coaches are volunteers, so punctuality is a matter of respect for us. Kids who arrive late join at the next drinks break.",
"Bitte bleibt während des gesamten Trainings am Platz oder sorgt für eine Vertretung. Verletzt sich ein Kind, muss getröstet werden oder zur Toilette, können wir die übrige Gruppe nicht allein lassen.": "Please stay at the pitch for the whole session or arrange for someone to stand in. If a child gets hurt, needs comforting or has to go to the toilet, we cannot leave the rest of the group alone.",
"Pünktlich abholen": "Pick up on time",
"Bitte holt euer Kind direkt zum Trainingsende ab. Unsere Aufsicht endet mit dem Abpfiff, kein Kind soll danach allein am Platz warten.": "Please pick up your child right when training ends. Our supervision ends with the final whistle; no child should wait alone at the pitch afterwards.",
"Flexibel durch Absprachen": "Stay flexible by agreeing among yourselves",
"Wer es einmal nicht schafft, spricht sich einfach mit anderen Eltern ab. Ein Elternteil kann gern zwei bis drei Kinder mitbetreuen. Wichtig ist nur: Für jedes Kind ist immer eine Ansprechperson am Platz.": "If you can't make it, just agree with other parents. One parent is welcome to look after two or three kids. What matters: every child always has a contact person at the pitch.",
"Wer bei den Anweisungen nicht zuhört oder andere durch Quatschmachen stört, bekommt eine kurze Auszeit am Rand. Passiert das wiederholt, ist das Training für dieses Kind an dem Tag leider beendet.": "Kids who don't listen to instructions or distract others by fooling around get a short time-out on the side. If it happens again, training is over for that child that day.",
"Gesponserte Teamkleidung": "Sponsored team clothing",
"Gesponserte Kleidung wie Regen- und Winterjacken bleibt Eigentum der Mannschaft. Verlässt ein Kind das Team oder den Verein, geben die Eltern sie innerhalb von 14 Tagen gewaschen an das Trainerteam zurück. Fehlt ein Teil oder wurde es mutwillig beschädigt, ersetzen die Eltern den Zeitwert.": "Sponsored clothing such as rain and winter jackets remains the team's property. If a child leaves the team or club, parents return it washed to the coaches within 14 days. If an item is missing or was damaged on purpose, parents pay its current value.",
"Wenn die Leitplanken nicht eingehalten werden": "If the guidelines are not followed",
"Wir haben aktuell einen Aufnahmestopp, weil unsere Kapazität ausgeschöpft ist. Jeder Platz im Team ist deshalb wertvoll.": "We are currently not taking new players because we are at full capacity. Every place in the team is therefore valuable.",
"Werden diese Leitplanken wiederholt oder grob missachtet, suchen wir zuerst das Gespräch. Ändert sich danach nichts, behalten wir uns vor, das Kind aus dem Team zu nehmen und den Platz neu zu vergeben.": "If these guidelines are repeatedly or seriously ignored, we will talk to you first. If nothing changes after that, we reserve the right to take the child out of the team and give the place to someone else.",
"Bitte einmal in Ruhe lesen, Leitplanken und Datenschutz mit deiner PIN bestätigen. Danach geht es in die App.": "Please read this once and confirm the guidelines and data protection with your PIN. Then you're in the app.",
"Datenschutz in der App": "Data protection in the app",
"Die App ist nur für die Organisation von Training und Spielbetrieb der F2 da. Verantwortlich ist der Sportverein „UNION“ Ritzerfeld 1911 e.V.": "The app is only used to organise training and matches of the F2 team. The controller is the sports club „UNION“ Ritzerfeld 1911 e.V.",
"Gespeichert werden Vor- und Nachname deines Kindes, Zu- und Absagen, deine Telefonnummer (nur für Trainer sichtbar) und deine persönliche PIN. Das Geburtsdatum sieht niemand; in der App erscheint nur ein Glückwunsch am Geburtstag.": "We store your child's first and last name, attendance replies, your phone number (visible to coaches only) and your personal PIN. Nobody sees the date of birth; the app only shows a birthday greeting.",
"Andere Eltern sehen nur Namen und die Zahl der Zu- und Absagen. Ohne persönliche PIN zeigt die App keine Daten. Es gibt keine Werbung und kein Tracking.": "Other parents only see names and the number of yes/no replies. Without a personal PIN the app shows no data. There are no ads and no tracking.",
"Fotos in den Team-News und Push-Mitteilungen sind freiwillig. Diese Einwilligung kannst du jederzeit bei den Trainern widerrufen.": "Photos in team news and push notifications are voluntary. You can withdraw this consent at any time by telling the coaches.",
"Die Daten liegen geschützt in Google (Tabelle und Drive des Trainerteams), Push über OneSignal nur mit Geräte-Kennung ohne Namen. Wenn dein Kind die Mannschaft verlässt, werden die Daten gelöscht.": "The data is stored securely with Google (the coaches' sheet and Drive); push via OneSignal only uses a device ID without names. When your child leaves the team, the data is deleted.",
"Vollständige Datenschutzerklärung lesen": "Read the full privacy policy",
"Ich habe die Datenschutzhinweise gelesen und bin mit der Verarbeitung der Daten meines Kindes in der App einverstanden, auch mit Fotos in den Team-News (jederzeit widerrufbar).": "I have read the data protection information and agree to my child's data being processed in the app, including photos in team news (can be withdrawn at any time).",
"Bitte auch das Häkchen beim Datenschutz setzen.": "Please also tick the data protection box.",
"Pünktlicher Trainingsbeginn": "Punctual start of training",
"Bitte seid pünktlich zum Trainingsstart am Platz. Da wir Trainer unsere Zeit ehrenamtlich fürs Training bereitstellen, ist das für uns eine Frage des Respekts. Kinder, die zu spät kommen, lassen wir erst bei der nächsten Trinkpause mit ins Training einsteigen.": "Please be at the pitch on time for the start of training. As coaches we volunteer our time for training, so for us this is a matter of respect. Kids who arrive late only join the session at the next drinks break.",
"Begleitperson während des Trainings": "An adult present during training",
"Bitte bleibt während des gesamten Trainings vor Ort am Platz oder beauftragt eine Vertretung. Falls sich ein Kind verletzt, getröstet werden muss oder mal zur Toilette muss, können wir Trainer die restliche Gruppe auf dem Platz nicht unbeaufsichtigt lassen.": "Please stay at the pitch for the whole training session or arrange for someone to stand in. If a child gets hurt, needs comforting or has to go to the toilet, we coaches cannot leave the rest of the group on the pitch unsupervised.",
"Bitte setzt euer Kind nicht schon vor Trainingsbeginn ohne Aufsicht am Platz ab.": "Please don't drop your child off at the pitch unsupervised before training starts.",
"Pünktliches Abholen": "Punctual pick-up",
"Bitte holt eure Kids pünktlich direkt zum Trainingsende ab. Unsere gemeinsame Zeit auf dem Platz endet mit dem Abpfiff. Kein Kind soll danach alleine am Platz zurückbleiben.": "Please pick up your kids on time, right when training ends. Our time together on the pitch ends with the final whistle. No child should be left alone at the pitch afterwards.",
"🤝 Flexibel durch Absprachen": "🤝 Stay flexible by agreeing among yourselves",
"Wenn es jemand zeitlich mal nicht schafft dazubleiben oder pünktlich da zu sein, ist das kein Problem: Sprecht euch einfach kurz untereinander ab. Eine Mutter oder ein Vater kann sehr gerne die Betreuung oder das Warten für 2–3 Kinder mitübernehmen. Wichtig ist nur, dass für jedes Kind immer eine Ansprechperson am Platz greifbar ist.": "If someone can't stay or be on time, no problem: just agree among yourselves. A mum or dad is very welcome to look after or wait with 2–3 kids. What matters is that every child always has a contact person at the pitch.",
"Unsere Leitplanken": "Our guidelines",
"Herzlich willkommen! ⚽": "A warm welcome! ⚽",
"Ein herzliches Willkommen an alle Eltern, die zu unserer Gruppe dazugestoßen sind! Wir freuen uns sehr, dass ihr dabei seid.": "A warm welcome to all parents who have joined our group! We are very happy to have you with us.",
"Unsere Philosophie als Trainerteam": "Our philosophy as a coaching team",
"Wir möchten jedes Kind mit viel Freude individuell weiterentwickeln und den Spaß am Fußball vermitteln. Gleichzeitig wollen wir den Kindern die Freude am gemeinsamen Erfolg zeigen und einen gesunden sportlichen Ehrgeiz wecken.": "We want to develop every child individually with lots of joy and share the fun of football. At the same time we want to show the kids the joy of shared success and spark a healthy sporting ambition.",
"Unsere 3 Grundregeln auf dem Platz": "Our 3 basic rules on the pitch",
"Diese besprechen wir vor jedem Training mit den Kids:": "We go through them with the kids before every training session:",
"1️⃣ Wenn ein Trainer redet, hören alle zu.": "1️⃣ When a coach is talking, everyone listens.",
"2️⃣ Wir haben Respekt voreinander.": "2️⃣ We respect each other.",
"3️⃣ Wir sind EIN Team.": "3️⃣ We are ONE team.",
"Pünktlichkeit": "Punctuality",
"Bitte seid pünktlich am Platz. Da wir Trainer unsere Zeit ehrenamtlich fürs Training bereitstellen, ist das für uns eine Frage des Respekts. Kinder, die zu spät kommen, lassen wir erst bei der nächsten Trinkpause mit ins Training einsteigen.": "Please be at the pitch on time. As coaches we volunteer our time for training, so for us this is a matter of respect. Kids who arrive late only join the session at the next drinks break.",
"Fokus im Training": "Focus in training",
"Kinder, die bei den Anweisungen zu den Übungen nicht zuhören oder andere durch Quatschmachen abhalten, ziehen wir für eine kurze Auszeit an die Seite. Bei wiederholtem Verhalten muss das Training für das betreffende Kind an diesem Tag leider ausgesetzt werden.": "Kids who don't listen to the instructions for the drills or distract others by fooling around take a short time-out on the side. If it happens again, that child unfortunately has to sit out the rest of training that day.",
"Das klingt vielleicht für einige im ersten Moment etwas hart, aber wir wollen gemeinsam mit den Kindern erfolgreich sein. Den Spaß am Gewinnen können wir ihnen nur mit ein paar klaren Grundregeln vermitteln.": "This may sound a bit strict at first, but we want to be successful together with the kids. We can only pass on the fun of winning with a few clear basic rules.",
"Liebe Grüße, euer Trainerteam": "Best wishes, your coaching team",
"Die Leitplanken wurden geändert. Bitte noch einmal lesen und mit deiner PIN bestätigen.": "The guidelines have changed. Please read them again and confirm with your PIN.",
"Ich habe die Leitplanken gelesen und akzeptiere sie.": "I have read and accept the guidelines.",
"Zur Bestätigung deine PIN eingeben": "Enter your PIN to confirm",
"Akzeptieren und weiter": "Accept and continue",
"Abbrechen und abmelden": "Cancel and log out",
"Speichere...": "Saving...",
"Stand {0}": "As of {0}",
"Von dir bestätigt am {0} · Stand {1}": "Confirmed by you on {0} · as of {1}",
"Bitte erst das Häkchen setzen: gelesen und akzeptiert.": "Please tick the box first: read and accepted.",
"Das ist nicht die PIN, mit der du angemeldet bist.": "That's not the PIN you are logged in with.",
"Keine Verbindung. Bitte gleich noch einmal tippen.": "No connection. Please tap again in a moment.",
"Danke! Leitplanken bestätigt.": "Thanks! Guidelines confirmed.",
"SG Merkstein Ritzerfeld · F2": "SG Merkstein Ritzerfeld · F2",
"! Alles Gute vom ganzen Team!": "! All the best from the whole team!",
"(Quadrat mit Pfeil nach oben) tippen.": "(square with arrow pointing up).",
"(Stand 22.07.2026)": "(as of 22.07.2026)",
"({0} Kinder zugesagt)": "({0} kids confirmed)",
"({3} pro Trainer).": "({3} per coach).",
"+ Buchung": "+ Entry",
"+ Dabei": "+ In",
"+ Einnahme": "+ Income",
"+ Hinzufügen": "+ Add",
"+ Kalender": "+ Calendar",
"+ Kind": "+ Child",
"+ Material": "+ Gear",
"+ Neue Trainingsübung speichern": "+ Save new training drill",
"+ News / Foto": "+ News / Photo",
"+ Trainer": "+ Coach",
", Gegner ca. 3 m weg. Kein direktes Tor.": ", opponents approx. 3 m away. No direct goal.",
", sondern einen indirekten Freistoß.": ", but an indirect free kick.",
"- Ausgabe": "- Expense",
"-- Gespeicherten Verein wählen oder neu eingeben --": "-- Choose saved club or enter new --",
"-- Mein Kind auswählen --": "-- Select my child --",
". Zwischen den Spielen ca. 1 Minute Pause zum Feldwechsel.": ". Between games approx. 1 minute break to change pitches.",
"1. DFB-Trainingsphilosophie Deutschland": "1. German FA (DFB) training philosophy",
"1. Kader-Auswahl bei wenigen Trainern:": "1. Squad selection when few coaches:",
"1. Technische Fähigkeiten (Ballbeherrschung)": "1. Technical skills (ball control)",
"15 m Abstand": "15 m distance",
"2 Teams ausgeglichen (A/B/C)": "2 balanced teams (A/B/C)",
"2 Trikotsätzen (Größe 116–152)": "2 kit sets (sizes 116–152)",
"2. Entwicklung & gesunder Ehrgeiz": "2. Development & healthy ambition",
"2. Spieltags-Teams bauen (min. 3 vs. 3):": "2. Build match day teams (min. 3 vs. 3):",
"2. Taktische & kognitive Fähigkeiten (Spielintelligenz)": "2. Tactical & cognitive skills (game intelligence)",
"3 Teams ausgeglichen (A/B/C)": "3 balanced teams (A/B/C)",
"3 gegen 3": "3 vs 3",
"3 gegen 3 auf 4 Minitore oder 3 + Torwart gegen 3 + Torwart auf 2 Jugendtore.": "3 vs 3 on 4 mini goals or 3 + goalkeeper vs 3 + goalkeeper on 2 youth goals.",
"3 gegen 3 auf 4 Minitore, keine Jugendtore.": "3 vs 3 on 4 mini goals, no youth goals.",
"3 oder mehr Toren": "3 or more goals",
"3 unserer Trainer schließen aktuell ihre DFB-Ausbildung zum Basiscoach ab.": "3 of our coaches are currently completing their DFB basic coach training.",
"3. Athletische & koordinative Fähigkeiten": "3. Athletic & coordination skills",
"3. Vertrauen & Respekt": "3. Trust & respect",
"4 bis 8 kleine Felder auf einer Platzhälfte": "4 to 8 small pitches on one half of the field",
"Eltern-PIN": "parent PIN",
"Login-PIN, 6 Ziffern empfohlen": "Login PIN, 6 digits recommended",
"4. Mentale & soziale Fähigkeiten (Persönlichkeit)": "4. Mental & social skills (personality)",
"4. Wo ihr Eltern uns unterstützen könnt": "4. How you parents can support us",
"7 Minuten": "7 minutes",
": Auch ein Foul im Strafraum ist ein indirekter Freistoß.": ": a foul in the penalty area is also an indirect free kick.",
": Tore zählen nur, wenn aus der": ": goals only count if shot from the",
": kleine Spielformen (3 vs. 3), maximale Ballaktionen und Spielfreude für jedes Kind. Mit dieser App plant ihr Trainings- & Spieltagszusagen mit einem Klick.": ": small-sided games (3 vs. 3), maximum ball contacts and fun for every child. With this app you can confirm training and match days with one click.",
"? Offen": "? Open",
"A: Versteht Positionsspiel & Passen/Annehmen": "A: Understands positional play & passing/receiving",
"APR.": "APR",
"AUG.": "AUG",
"Abbrechen": "Cancel",
"Abgeschlossener Termin (in Statistik erfasst)": "Past event (counted in statistics)",
"Ablauf & Coaching-Punkte...": "Procedure & coaching points...",
"Abmelden": "Sign out",
"Absage": "Not attending",
"Abstoß ca. 2 bis 3 m vor dem Tor": "Goal kick approx. 2 to 3 m in front of the goal",
"Abwesenheit eintragen": "Add absence",
"Abwesenheit gelöscht. Bitte die Termine in dem Zeitraum neu zu- oder absagen.": "Absence deleted. Please confirm or cancel the events in that period again.",
"Admin • für alle Trainer": "Admin • for all coaches",
"Admin-Modus aktiv: Du kannst neue News posten oder bestehende Beiträge löschen.": "Admin mode active: you can post new news or delete existing posts.",
"Admin: {0}": "Admin: {0}",
"Aktiv": "Active",
"Aktivieren": "Enable",
"Aktualisiert": "Updated",
"Aktualisiert {0}": "Updated {0}",
"Aktualisiert ✓": "Updated ✓",
"Aktualisiert...": "Updating...",
"Aktuell": "Current",
"Aktuell kein Spieltag oder Turnier vorhanden.": "No match day or tournament at the moment.",
"Aktuell keine Spieltage / Turniere angelegt": "No match days / tournaments yet",
"Aktuell keine Trainings angelegt": "No trainings yet",
"Aktuell stehen keine kommenden Termine an.": "There are no upcoming events at the moment.",
"Aktueller Kassenstand": "Current balance",
"Aktueller Trainingsstand (A / B / C):": "Current training level (A / B / C):",
"Alle": "All",
"Alle Regeln im Detail": "All rules in detail",
"Alle Trainings und Spieltage landen automatisch in deinem Kalender und werden alle paar Stunden aktualisiert. Es stehen keine Namen von Kindern darin.": "All trainings and match days end up in your calendar automatically and are updated every few hours. No children's names are included.",
"Als Flanke oder Pass": "As a cross or pass",
"An- & Abmeldung (Eltern)": "Sign up & cancel (parents)",
"Anderes Foto wählen": "Choose another photo",
"Android / Google Kalender": "Android / Google Calendar",
"Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)": "Information according to § 5 Digital Services Act (DDG)",
"Anmelden": "Sign in",
"Ansicht: {0}": "View: {0}",
"Ansichts-Modus: Buchungen erfassen und löschen können nur die Admins (Maik & Markus) sowie Kassiererin Christine.": "View mode: only the admins (Maik & Markus) and treasurer Christine can add and delete entries.",
"Ansprechpartner auf und neben dem Platz": "Contacts on and off the pitch",
"Anstoß": "Kick-off",
"Anstoß, Seitenaus, Toraus & Ecke": "Kick-off, throw-in, goal kick & corner",
"Antritt auf den ersten Metern, Endgeschwindigkeit & Richtungswechsel": "Acceleration over the first metres, top speed & change of direction",
"Anwesenheits-Auswertung": "Attendance analysis",
"Anzahl / Menge": "Number / quantity",
"Anzug": "Suit",
"April": "April",
"Archiv": "Archive",
"Art. 6 Abs. 1 lit. b DSGVO (Teilnahme am Trainings- und Spielbetrieb), Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer geordneten Organisation) und für Fotos und Push-Mitteilungen Art. 6 Abs. 1 lit. a DSGVO (Einwilligung, jederzeit widerrufbar).": "Art. 6 (1) (b) GDPR (taking part in training and games), Art. 6 (1) (f) GDPR (legitimate interest in proper organisation) and for photos and push notifications Art. 6 (1) (a) GDPR (consent, can be withdrawn at any time).",
"Asche": "Cinder",
"Auf dem iPhone geht Push nur, wenn die App auf dem Home-Bildschirm liegt. Die Anleitung steht jetzt oben bei News.": "On the iPhone push only works if the app is on the home screen. The instructions are now at the top under News.",
"Auf einem Spielfest gibt es höchstens zwei solcher Felder, ganz oben und ganz unten liegen immer Minitor-Felder.": "At a football festival there are at most two such pitches; the top and bottom pitches are always mini goal pitches.",
"August": "August",
"Ausdauer & Belastbarkeit": "Endurance & resilience",
"Ausgabe": "Expense",
"Ausgaben gesamt": "Total expenses",
"Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit, Widerspruch und Widerruf einer Einwilligung. Melde dich dafür einfach bei den Trainern oder per E-Mail beim Verein. Du kannst dich außerdem bei der Aufsichtsbehörde beschweren: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Düsseldorf.": "Access, rectification, erasure, restriction of processing, data portability, objection and withdrawal of consent. Just contact the coaches or the club by e-mail. You can also complain to the supervisory authority: State Commissioner for Data Protection and Freedom of Information North Rhine-Westphalia (LDI NRW), Düsseldorf.",
"Ausrüstung": "Equipment",
"Ausrüstung & Kleidung": "Equipment & clothing",
"Automatisch komprimiert": "Compressed automatically",
"B: Schwierigkeiten Positionsspiel, Passen/Annehmen gut": "B: Struggles with positional play, passing/receiving good",
"Balance, Rhythmusfähigkeit & Körperbeherrschung": "Balance, rhythm & body control",
"Ball Größe 3": "Ball size 3",
"Ball in die Bewegung mitnehmen, um Anschlussaktionen vorzubereiten": "Take the ball into movement to prepare the next action",
"Bearbeiten": "Edit",
"Bearbeitung: {0}": "Editing: {0}",
"Befüllt für Training & Spieltag": "Filled for training & match day",
"Benachrichtigungen sind im Browser blockiert. Tippe oben in der Adresszeile auf das Schloss-/Einstellungs-Symbol und setze 'Benachrichtigungen' auf 'Zulassen'.": "Notifications are blocked in the browser. Tap the lock/settings icon in the address bar and set 'Notifications' to 'Allow'.",
"Bereit ({0}×{1}px • ~{2} KB)": "Ready ({0}×{1}px • ~{2} KB)",
"Bestätigt": "Confirmed",
"Betrag": "Amount",
"Betrag in € (z.B. 25.00)": "Amount in € (e.g. 25.00)",
"Betreuer": "Assistant",
"Bezeichnung (z.B. Leibchen-Satz Neon)": "Name (e.g. bib set neon)",
"Bis": "To",
"Bitte Bezeichnung eingeben.": "Please enter a name.",
"Bitte Datum und Titel ausfüllen.": "Please fill in date and title.",
"Bitte Titel eingeben.": "Please enter a title.",
"Bitte Vorname und eine Login-PIN (4 bis 8 Ziffern, besser 6) eingeben.": "Please enter a first name and a login PIN (4 to 8 digits, 6 is better).",
"Bitte Zweck und einen Betrag größer 0 angeben.": "Please enter a purpose and an amount greater than 0.",
"Bitte ca.": "Please keep approx.",
"Bitte deine PIN eingeben (4 bis 8 Ziffern).": "Please enter your PIN (4 to 8 digits).",
"Bitte den Link nur im Team teilen.": "Please share the link only within the team.",
"Bitte die": "Please enter the",
"Bitte ein Startdatum wählen.": "Please choose a start date.",
"Bitte einen Namen eingeben.": "Please enter a name.",
"Bitte in den Browser-/Handy-Einstellungen erlauben": "Please allow them in your browser/phone settings",
"Bitte kurz warten, bis die Daten geladen sind.": "Please wait a moment until the data has loaded.",
"Bitte melde dich mit deiner persönlichen PIN an. Eltern bekommen sie von den Trainern.": "Please sign in with your personal PIN. Parents get it from the coaches.",
"Bitte neu anmelden. Deine gespeicherte PIN gilt nicht mehr.": "Please sign in again. Your saved PIN is no longer valid.",
"Bitte zuerst Trainer-Zusage eintragen.": "Please enter the coach confirmation first.",
"Bitte Überschrift und Text eingeben.": "Please enter a headline and text.",
"Blau darf ab hier": "Blue may shoot",
"Blockiert": "Blocked",
"Breitensport-Fokus": "Grassroots focus",
"Breitensport-Fokus (Spaß & Basis)": "Grassroots focus (fun & basics)",
"Bälle (Spieltag)": "Balls (match day)",
"C: Probleme Positionsspiel & Passen/Annehmen": "C: Problems with positional play & passing/receiving",
"Co-Trainer": "Assistant coach",
"Coaches ({16}):": "Coaches ({16}):",
"Concordia Merkstein (Rasenplatz)": "Concordia Merkstein (grass pitch)",
"DEZ.": "DEC",
"DFB-Basiscoach Ausbildung": "DFB basic coach course",
"DFB-Trainingsphilosophie Deutschland": "German FA (DFB) training philosophy",
"DFB: FAQ zu den neuen Spielformen im Kinderfußball": "DFB: FAQ on the new game formats in children's football",
"Damit wir gemeinsam als Spieler, Trainer und Eltern auf und neben dem Platz das Beste aus der Saison herausholen, haben wir unser Saisonkonzept zusammengefasst:": "So that we as players, coaches and parents get the best out of the season on and off the pitch, we have summarised our season concept:",
"Dann öffnet sie sich wie eine normale App und Push-Mitteilungen funktionieren (auf dem iPhone nur so).": "It will then open like a normal app and push notifications will work (on the iPhone only this way).",
"Das Enddatum liegt vor dem Startdatum.": "The end date is before the start date.",
"Datenschutz": "Privacy",
"Datenschutzerklärung": "Privacy policy",
"Datum": "Date",
"Defensivverhalten": "Defensive behaviour",
"Dein Status: {1}": "Your status: {1}",
"Deine PIN": "Your PIN",
"Deine Rechte:": "Your rights:",
"Der Kalender-Link enthält nur Termine, Orte und Treffpunkte, keine Namen von Kindern.": "The calendar link only contains events, places and meeting points, no children's names.",
"Der Torwart soll aktiv mitspielen. Er eröffnet das Spiel": "The goalkeeper should actively take part. He starts play",
"Der gastgebende Verein stellt einen Spielefestleiter, der für Aufbau und Regeln verantwortlich ist.": "The host club provides a festival leader who is responsible for set-up and rules.",
"Details / Sponsor / Größe (optional)": "Details / sponsor / size (optional)",
"Dezember": "December",
"Di": "Tue",
"Die": "The",
"Die App ab jetzt über das neue Symbol öffnen und unter": "From now on, open the app with the new icon and enable push notifications under",
"Die App speichert deine PIN, eine zufällige Geräte-Kennung und eine Kopie der Team-Daten im Speicher deines Browsers, damit sie schnell und offline startet. Es gibt keine Werbung und kein Tracking. Beim Abmelden werden die Daten auf dem Gerät gelöscht.": "The app stores your PIN, a random device ID and a copy of the team data in your browser's storage so it starts fast and offline. There is no advertising and no tracking. When you sign out, the data on the device is deleted.",
"Die Daten stehen in einer Google-Tabelle des Trainerteams und werden über Google Apps Script bereitgestellt; Fotos liegen privat in Google Drive (Google Ireland Ltd., Dublin). Die App-Dateien selbst liefert GitHub Pages aus (GitHub Inc., USA); dabei wird technisch bedingt die IP-Adresse verarbeitet. Push-Mitteilungen laufen über OneSignal (OneSignal Inc., USA). Dort werden nur eine Geräte-Kennung und die interne Spieler-Nummer gespeichert, keine Namen. Für Übermittlungen in die USA gelten das EU-US Data Privacy Framework bzw. Standardvertragsklauseln.": "The data is kept in a Google Sheet of the coaching team and provided via Google Apps Script; photos are stored privately in Google Drive (Google Ireland Ltd., Dublin). The app files themselves are delivered by GitHub Pages (GitHub Inc., USA); for technical reasons the IP address is processed. Push notifications run via OneSignal (OneSignal Inc., USA). Only a device ID and the internal player number are stored there, no names. Transfers to the USA are covered by the EU-US Data Privacy Framework or standard contractual clauses.",
"Die Kinder achten selbst auf die Regeln und klären Situationen untereinander. Nur bei Streit helfen die Betreuer.": "The children watch the rules themselves and sort out situations among themselves. The coaches only help in case of a dispute.",
"Diese App wird vom Trainerteam der F2-Junioren der Jugend-Spielgemeinschaft SG Merkstein Ritzerfeld betreut. Für Inhalte, die Trainerinnen und Trainer in der App veröffentlichen (Termine, News), ist das Trainerteam verantwortlich. Für Inhalte verlinkter Seiten sind deren Betreiber verantwortlich.": "This app is run by the coaching team of the F2 Juniors of the youth partnership SG Merkstein Ritzerfeld. The coaching team is responsible for content that coaches publish in the app (events, news). The operators of linked pages are responsible for their content.",
"Diese Kassenbuchung wirklich löschen?": "Really delete this cash box entry?",
"Diese PIN bitte nur an die Eltern dieses Kindes weitergeben.": "Please give this PIN only to the parents of this child.",
"Diese PIN kennen wir nicht. Bitte noch einmal prüfen.": "We don't know this PIN. Please check it again.",
"Diese Seite in": "Open this page in",
"Diese Team-News wirklich löschen?": "Really delete this team news?",
"Diesen Ausrüstungs-Eintrag wirklich löschen?": "Really delete this equipment entry?",
"Diesen Verein & Platz dauerhaft in der Vereinsliste speichern": "Save this club & pitch permanently in the club list",
"Do": "Thu",
"Dribbling & Ballführung": "Dribbling & ball carrying",
"Du bist als Trainer angemeldet. Deshalb sind alle Kinder freigeschaltet und es wird keine Eltern-PIN abgefragt. Zum Testen der Eltern-Ansicht oben als Trainer abmelden.": "You are signed in as a coach. That is why all children are unlocked and no parent PIN is needed. To test the parent view, sign out as coach at the top.",
"Du erhältst Infos zu neuen Spieltagen direkt aufs Handy": "You get info on new match days straight to your phone",
"E-Mail:": "E-mail:",
"Ecke": "Corner",
"Ehrgeiz & Eigenmotivation": "Ambition & self-motivation",
"Eigenständige Organisation des Caterings/Verkaufs bei Heimspielen und ein fester Trikotwasch-Turnus unter den Eltern.": "Parents organise catering/sales at home games themselves and take turns washing the kits.",
"Ein Rotationsspieler kommt": "A rotation player comes",
"Ein Spiel dauert": "A game lasts",
"Eindribbeln oder Einpassen": "Dribble in or pass in",
"Eingetragen: abwesend {0} bis {1}. Alle Termine darin sind abgesagt.": "Saved: absent {0} to {1}. All events in this period are cancelled.",
"Einmal abonnieren, dann sind alle Termine automatisch im Kalender.": "Subscribe once and all events show up in your calendar automatically.",
"Einnahme": "Income",
"Einnahmen gesamt": "Total income",
"Einnahmen, Ausgaben & aktueller Kontostand": "Income, expenses & current balance",
"Einwurf": "Throw-in",
"Eltern": "Parents",
"Eltern & Zuschauer – nicht hinter den Toren": "Parents & spectators – not behind the goals",
"Eltern per Push informieren, dass diese News entfernt wurde?": "Notify parents via push that this news was removed?",
"Eltern-Helfer fragen": "Ask parent helpers",
"Eltern-PIN für": "Parent PIN for",
"Eng am Fuß führen, Finten einsetzen & 1-gegen-1 behaupten": "Keep the ball close, use feints & win 1-vs-1 duels",
"Entwicklungsspieler": "Development player",
"Entwicklungsspieler (Mittel / Hoch)": "Development player (medium / high)",
"Ergebnisse werden nicht in Tabellen gesammelt, es gibt keinen Turniersieger.": "Results are not collected in tables, there is no tournament winner.",
"Erste-Hilfe-Tasche": "First aid kit",
"Erster Kontakt (An- & Mitnahme)": "First touch (receiving & carrying)",
"Es gibt": "There is",
"F2 Team-News & Fotos": "F2 Team News & Photos",
"F2-Junioren der SG Merkstein Ritzerfeld": "F2 Juniors of SG Merkstein Ritzerfeld",
"F2-Junioren • Live": "F2 Juniors • Live",
"F2-Junioren • Team- & Spieltags-Portal": "F2 Juniors • Team & Match Day Portal",
"FEB.": "FEB",
"Falsche Eltern-PIN! Bitte PIN prüfen.": "Wrong parent PIN! Please check the PIN.",
"Februar": "February",
"Fehler beim Aktivieren:": "Error while enabling:",
"Filter:": "Filter:",
"Fleißigste bestätigen": "Confirm most regular",
"Foto anhängen (optional)": "Attach photo (optional)",
"Foto aus Galerie / Kamera wählen": "Choose photo from gallery / camera",
"Foto ändern": "Change photo",
"Foul, Freistoß & Grätschen": "Foul, free kick & sliding tackles",
"Fr": "Fri",
"Freilaufverhalten, Verschieben im Verbund & Umschalten": "Getting free, shifting as a unit & transitions",
"Freischalten": "Unlock",
"Freiwillige Eltern, die uns z. B. an Ball-Depots unterstützen.": "Volunteer parents who help us e.g. at ball stations.",
"Freundschaftsspiel": "Friendly",
"Frühentwickler": "Early developer",
"Frühentwickler (Hoch / Mittel)": "Early developer (high / medium)",
"Fußball-Verband Mittelrhein: Kinderfußball": "Middle Rhine Football Association: children's football",
"Fußballkreis Aachen (FVM): Richtlinien und Durchführungsbestimmungen Jugend 2026/27, Anhang II E-/F-Jugend und Bambini": "Aachen football district (FVM): youth guidelines and regulations 2026/27, annex II E/F youth and Bambini",
"Fußballkreis Aachen im FVM · Saison 2026/27 · Jahrgänge 2018/2019": "Aachen football district (FVM) · Season 2026/27 · Born 2018/2019",
"Für dieses Kind abmelden (PIN neu eingeben)": "Sign out for this child (enter PIN again)",
"Für euch Eltern: „Lasst die Kinder spielen!“": "For you parents: “Let the kids play!”",
"Für {0} Teams mit mindestens {1} Kindern werden mindestens {2} Kinder benötigt (aktuell {3} zugesagt).": "For {0} teams with at least {1} kids each, at least {2} kids are needed (currently {3} confirmed).",
"Geburtstag": "Birthday",
"Geburtstag eingetragen": "Birthday entered",
"Geduld (Spätentwickler), gezielt schwächere Bereiche": "Patience (late developer), work on weaker areas",
"Gemeinsamer Jahresabschluss in der Sporthalle An der Waidmühl.": "End-of-year celebration in the sports hall An der Waidmühl.",
"Gemeinsames Saisonkonzept für Spieler, Trainer & Eltern": "Shared season concept for players, coaches & parents",
"Gering": "Low",
"Geschäftsstelle": "Office",
"Gewechselt wird": "Substitutions are made",
"Gezielte Förderung, ggf. älterer Jahrgang": "Targeted support, possibly older age group",
"Grätschen ist grundsätzlich verboten.": "Sliding tackles are not allowed.",
"Größe": "Size",
"Halle": "Indoor",
"Hallo zusammen, am {0} sind viele Kinder dabei, aber nur wenige Trainer vor Ort. Wer von euch Eltern kann als Team-Betreuer ein 3v3-Feld mitbegleiten?": "Hi everyone, lots of kids are coming on {0}, but only a few coaches. Which parents can look after a 3v3 pitch as team helper?",
"Hallo zusammen, für das Training am {0} haben viele Kinder zugesagt! Wer kann als Spielfeld-Helfer beim Training unterstützen?": "Hi everyone, lots of kids have signed up for training on {0}! Who can help as a pitch helper at training?",
"Hand.": "Gloves",
"Handlungsschnelligkeit": "Speed of action",
"Handschuhe": "gloves",
"Hat Probleme mit Positionsspiel und Passen/Annehmen.": "Has problems with positional play and passing/receiving.",
"Hat das zurückliegende Team keinen Rotationsspieler, nimmt das führende Team einen Spieler raus.": "If the trailing team has no rotation player, the leading team takes one player off.",
"Heimspiele & Trikots:": "Home games & kits:",
"Heimspielstätte • Mittwochs 17:00-18:00 Training": "Home ground • Wednesdays 17:00-18:00 training",
"Herausgenommen": "Removed",
"Herzlichen Glückwunsch, {0}!": "Happy birthday, {0}!",
"Heute Geburtstag": "Birthday today",
"Hier gibt es": "Here there is",
"Hinweis ausblenden": "Hide hint",
"Hinweis: {0}": "Note: {0}",
"Hinzufügen": "Add",
"Hoch": "High",
"Hohes Tempo über die gesamte Spielzeit & schnelle Regeneration": "High pace over the whole game & quick recovery",
"Impressum": "Legal notice",
"In Google Kalender hinzufügen": "Add to Google Calendar",
"Innere Einstellung, Teamverhalten & Lernbereitschaft": "Attitude, team behaviour & willingness to learn",
"JAN.": "JAN",
"JUL.": "JUL",
"JUN.": "JUN",
"Ja": "Yes",
"Januar": "January",
"Jede Mannschaft verteidigt": "Each team defends",
"Jetzt Training oder Spieltag zu- / absagen": "Confirm or cancel training or match day now",
"Jetzt installieren": "Install now",
"Jugendtore (U9)": "Youth goals (U9)",
"Juli": "July",
"Juni": "June",
"Kader in Planung": "Squad being planned",
"Kaderliste mit Trainingsstand A/B/C, Spielertyp & 16 Fähigkeits-Kriterien": "Squad list with training level A/B/C, player type & 16 skill criteria",
"Kalender": "Calendar",
"Kalender abonnieren": "Subscribe to calendar",
"Kalender-Abo:": "Calendar subscription:",
"Bestätigung beim ersten Anmelden:": "Confirmation at first sign-in:",
"Eltern und Trainer bestätigen die Leitplanken und diese Datenschutzhinweise einmal mit ihrer PIN. Gespeichert werden dazu nur Datum, Uhrzeit, Version und für welches Kind bzw. welchen Trainer die Bestätigung gilt, nicht die PIN.": "Parents and coaches confirm the guidelines and this privacy notice once with their PIN. Only the date, time, version and which child or coach the confirmation applies to are stored, not the PIN.",
"Kalender-Link kopiert": "Calendar link copied",
"Kann nicht": "Can't make it",
"Kapazität überschritten:": "Capacity exceeded:",
"Kasse": "Cash box",
"Kasse: {0}": "Cash box: {0}",
"Kassenbuchung erfassen": "Add cash box entry",
"Kassiererin": "Treasurer",
"Kein Internet": "No internet",
"Kein Internet: Du siehst den zuletzt geladenen Stand.": "No internet: you are seeing the last loaded data.",
"Kein Kind darf eine ganze Runde aussetzen. Alle spielen ungefähr gleich viel.": "No child may sit out a whole round. Everyone plays about the same amount.",
"Kein Schiri": "No referee",
"Kein Training ausgewählt.": "No training selected.",
"Keine Spieler in dieser Filter-Auswahl.": "No players in this filter.",
"Kind": "Child",
"Kind anlegen": "Add child",
"Kind auswählen & einmalig persönliche PIN eingeben": "Select your child & enter your personal PIN once",
"Kind bearbeiten": "Edit child",
"Kind freigeschaltet ✓ Du bekommst am Vortag eine Erinnerung, falls noch keine Rückmeldung da ist.": "Child unlocked ✓ You will get a reminder the day before if there is no reply yet.",
"Kind für diesen Termin hinzufügen": "Add child to this event",
"Kind vom Termin abmelden / entfernen": "Remove child from this event",
"Kinder": "Kids",
"Kinder & Trainer direkt zuordnen oder manuell": "Assign kids & coaches directly or manually choose",
"Kinder verwalten": "Manage kids",
"Kinderfußball-Regeln F-Jugend": "Children's football rules F-youth",
"Klappt das nicht: Link unten kopieren, im Browser calendar.google.com öffnen, links bei „Weitere Kalender“ auf + tippen, „Per URL“ wählen und den Link einfügen.": "Doesn't work? Copy the link below, open calendar.google.com in the browser, tap + next to “Other calendars” on the left, choose “From URL” and paste the link.",
"Klassifizierung (Spielertyp):": "Classification (player type):",
"Klassifizierungs-Matrix (Potenzial-Leistungs-Modell):": "Classification matrix (potential-performance model):",
"Kontinuierlich voller Einsatz & Wille, sich zu verbessern": "Consistently full effort & will to improve",
"Koordination": "Coordination",
"Kopieren": "Copy",
"Korrekturen der Trainer annehmen und im Training umsetzen": "Accepts coaches' corrections and applies them in training",
"Kraft & Zweikampfhärte": "Strength & duel toughness",
"Krank": "Ill",
"Kunstrasen": "Artificial turf",
"Kurze & lange Pässe mit beiden Füßen und richtigem Tempo": "Short & long passes with both feet and the right pace",
"Kurzer Text für Eltern & Mannschaft...": "Short text for parents & team...",
"Königsturnier:": "King's tournament:",
"Körperliche Grundlagen inkl. Blick auf biologisches Alter / Spätentwickler": "Physical basics incl. biological age / late developers",
"Lade Daten...": "Loading data...",
"Leistung": "Performance",
"Leistung & Anwesenheit": "Performance & attendance",
"Leistungsträger": "Key player",
"Leistungsträger (Hoch / Hoch)": "Key player (high / high)",
"Leitbild": "Our values",
"Leitgedanke": "Our guiding idea",
"Lernbereitschaft & Trainierbarkeit": "Willingness to learn & coachability",
"Liegt ein Team mit": "If a team is",
"Link markiert, bitte kopieren": "Link selected, please copy",
"Loslassen zum Aktualisieren": "Release to refresh",
"Lädt...": "Loading...",
"Längere Abwesenheit": "Longer absence",
"Löschen": "Delete",
"MAI": "MAY",
"Mai": "May",
"Mannschaftsbestand": "Team stock",
"Mannschaftskasse": "Team cash box",
"Nur für Trainer sichtbar": "Visible to coaches only",
"Mannschaftssatz": "Team set",
"Material (z.B. 4 Minitore, Leibchen)": "Material (e.g. 4 mini goals, bibs)",
"Material:": "Material:",
"Maßnahme": "Action",
"Mehr": "More",
"Mi": "Wed",
"Minitor max. 2 × 1,2 m": "Mini goal max. 2 × 1.2 m",
"Minitore": "mini goals",
"Minuten": "minutes",
"Mitspieler positiv unterstützen, Verantwortung übernehmen": "Supports teammates positively, takes responsibility",
"Mitteilungen blockiert": "Notifications blocked",
"Mittel": "Medium",
"Mittel/Gering": "Medium/Low",
"Mittel/Niedrig": "Medium/Low",
"Mo": "Mon",
"Modell-Info": "Model info",
"MÄR.": "MAR",
"März": "March",
"Möchtest du Trainer „{0}“ wirklich entfernen?": "Do you really want to remove coach “{0}”?",
"Münzwurf oder Schere-Stein-Papier. Gegner mind. 3 m entfernt in der eigenen Hälfte.": "Coin toss or rock-paper-scissors. Opponents at least 3 m away in their own half.",
"NOV.": "NOV",
"Nach Name": "By name",
"Nach Quote": "By rate",
"Nach Spieltagen": "By match days",
"Nach Stand A / B / C": "By level A / B / C",
"Nach der Hälfte der Runden ca. 10 Minuten Erholungspause. Das ganze Spielefest dauert höchstens 3 Stunden.": "After half of the rounds approx. 10 minutes break. The whole football festival lasts at most 3 hours.",
"Nach der Hälfte der Runden gibt es ca. 10 Minuten Erholungspause. Ein Spielefest dauert höchstens 3 Stunden.": "After half of the rounds there is a break of approx. 10 minutes. A football festival lasts at most 3 hours.",
"Nach einem Foul gibt es einen": "After a foul there is an",
"Nach einem Tor": "After a goal",
"Nach jedem Spiel wechseln die Gewinner ein Feld weiter, die Verlierer eins zurück. So spielen bald ähnlich starke Teams gegeneinander.": "After each game the winners move one pitch up, the losers one pitch down. So teams of similar strength soon play each other.",
"Nachricht für WhatsApp kopiert!": "Message for WhatsApp copied!",
"Nein": "No",
"Neue PIN erzeugen": "Generate new PIN",
"Neue Spielberichte, Infos und Fotos erscheinen hier.": "New match reports, info and photos will appear here.",
"Neue Team-News erstellen": "Create new team news",
"Neue Trainingsübung": "New training drill",
"Neuen Termin anlegen": "Create new event",
"Neuen Trainer hinzufügen": "Add new coach",
"Neues Kind anlegen": "Add new child",
"Neuigkeiten, Turnierberichte & Schnappschüsse": "News, tournament reports & snapshots",
"News löschen": "Delete news",
"News-Feed": "News feed",
"Nicht dabei": "Not attending",
"Niedrig": "Low",
"Noch kein Spielertyp zugeordnet": "No player type assigned yet",
"Noch keine Buchungen vorhanden.": "No entries yet.",
"Noch keine Kinder": "No kids yet",
"Noch keine Kleidergrößen hinterlegt": "No clothing sizes entered yet",
"Noch keine Team-News vorhanden": "No team news yet",
"Noch keine Trainer-Zusage!": "No coach confirmation yet!",
"Normalform für U8 und U9": "Standard format for U8 and U9",
"Notiz (z.B. kommt 5 Min. später / helfe am Feld)": "Note (e.g. arriving 5 min. late / helping on the pitch)",
"November": "November",
"Nr.": "No.",
"Nur Maik & Markus": "Maik & Markus only",
"Nur Spieltage & Turniere • Team-Bau nach Stand, Schema oder manuell": "Match days & tournaments only • Build teams by level, scheme or manually",
"Nur U9 (Jahrgang 2018). U8 spielt ausschließlich auf Minitore.": "U9 only (born 2018). U8 plays on mini goals only.",
"Nur eigener Eintrag": "Own entry only",
"Nur für Admins: anlegen, bearbeiten, herausnehmen, Eltern-PIN": "Admins only: add, edit, remove, parent PIN",
"OKT.": "OCT",
"Oben Kind wählen & Eltern-PIN eingeben zum Zu-/Absagen": "Select child above & enter parent PIN to reply",
"Oben rechts auf die": "At the top right, tap the",
"Offen": "Open",
"Ohne Schiedsrichter: Fair Play": "Without referee: fair play",
"Oktober": "October",
"OneSignal lädt noch oder wurde durch einen Werbeblocker blockiert.": "OneSignal is still loading or was blocked by an ad blocker.",
"Organisation von Training und Spielbetrieb der F2-Junioren, also Termine, Zu- und Absagen, Kaderplanung, Team-News, Ausrüstung und Mannschaftskasse.": "Organising training and games of the F2 Juniors, i.e. events, attendance, squad planning, team news, equipment and team cash box.",
"PIN per WhatsApp an die Eltern schicken": "Send PIN to the parents via WhatsApp",
"PIN per WhatsApp schicken": "Send PIN via WhatsApp",
"PIN per WhatsApp schicken (Kontakt auswählen)": "Send PIN via WhatsApp (choose contact)",
"PIN vergessen? Kurz bei Maik melden.": "Forgot your PIN? Just contact Maik.",
"PIN wird geprüft...": "Checking PIN...",
"Papa/Mama von {0}": "Parent of {0}",
"Passspiel": "Passing",
"Persönliche PIN eingeben (Trainer oder Kassiererin).": "Enter your personal PIN (coach or treasurer).",
"Physis ausgleichen, Fokus auf Technik & Kognition": "Balance out physique, focus on technique & cognition",
"Platz": "Pitch",
"Plätze bei Überbuchung steuern:": "Manage places when overbooked:",
"Positionsspiel & Raumgefühl": "Positional play & sense of space",
"Potenzial": "Potential",
"Pro Team steht ein Betreuer am Spielfeldrand und coacht sehr zurückhaltend, ohne Kommandos.": "One coach per team stands at the sideline and coaches very reservedly, without commands.",
"Prüfe...": "Checking...",
"Push-Benachrichtigung an alle Eltern senden": "Send push notification to all parents",
"Push-Mitteilungen": "push notifications",
"Push-Mitteilungen aktiv ✓": "Push notifications active ✓",
"Quellen": "Sources",
"Rasen": "Grass",
"Raus": "Out",
"Reaktion auf eigene Fehler, Rückstände oder harte Gegenspieler": "Reaction to own mistakes, being behind or tough opponents",
"Rechtsgrundlagen:": "Legal basis:",
"Regeln": "Rules",
"Regen": "Rain",
"Regenjacke": "Rain jacket",
"Regenjacken": "rain jackets",
"Registereintrag: Vereinsregister beim Amtsgericht Aachen, VR 2667": "Register entry: register of associations at the Aachen local court, VR 2667",
"Resilienz & Frustrationstoleranz": "Resilience & frustration tolerance",
"Rotation & Wechsel": "Rotation & substitutions",
"Rumpfstabilität, um sich in physischen Duellen durchzusetzen": "Core stability to win physical duels",
"Rückpässe darf er nicht mit den Händen aufnehmen, und er soll den Ball nicht ständig in die Hand nehmen. Das wird nicht bestraft, sondern von den Betreuern erklärt.": "He may not pick up back passes with his hands and should not keep taking the ball in his hands. This is not penalised but explained by the coaches.",
"SEP.": "SEP",
"SG Merkstein Ritzerfeld (Heim)": "SG Merkstein Ritzerfeld (home)",
"SG Merkstein Ritzerfeld – F2 Team-App": "SG Merkstein Ritzerfeld – F2 Team App",
"SV Union 1911 • Jugendabteilung": "SV Union 1911 • Youth Department",
"Sa": "Sat",
"Schließen": "Close",
"Schließen ▲": "Close ▲",
"Schnelligkeit": "Speed",
"Schussgenauigkeit, Variabilität und Ruhe vor dem Tor": "Shooting accuracy, variety and composure in front of goal",
"Schusszone": "shooting zone",
"Schusszone 6 m": "Shooting zone 6 m",
"Schwierigkeiten mit Positionsspiel, kann aber passen und annehmen.": "Struggles with positional play, but can pass and receive.",
"Scouting & Klassifizierung": "Scouting & classification",
"Scouting-Bogen speichern": "Save scouting sheet",
"Seit der Saison 2024/25 spielen alle F-Jugenden in Deutschland nach den neuen DFB-Spielformen: kleine Teams, viele kleine Felder, jedes Kind ist ständig am Ball. Statt Meisterschaft gibt es": "Since the 2024/25 season all F-youth teams in Germany play the new DFB game formats: small teams, many small pitches, every child is constantly on the ball. Instead of a league there are",
"Seitenaus": "Throw-in",
"September": "September",
"Sitz: Herzogenrath": "Registered office: Herzogenrath",
"So": "Sun",
"So läuft ein Spielefest": "How a football festival works",
"Sofort-Info bei neuen Spieltagen & Terminen": "Instant info on new match days & events",
"Sonstiges": "Other",
"Spaß am Spiel, Teamgeist & Grundlagen": "Fun of the game, team spirit & basics",
"Speichern": "Save",
"Speichern fehlgeschlagen:": "Saving failed:",
"Speichert...": "Saving...",
"Speicherung auf deinem Gerät:": "Storage on your device:",
"Spielefest mit vier Feldern nebeneinander, Gewinner wechseln ein Feld weiter, Verlierer eins zurück, Zuschauer mit 15 Meter Abstand": "Football festival with four pitches side by side, winners move one pitch up, losers one down, spectators 15 metres away",
"Spielefeste": "football festivals",
"Spieler": "Player",
"Spieler (z.B. 6-8)": "Players (e.g. 6-8)",
"Spieler-Ausrüstung": "Player equipment",
"Spielertyp": "Player type",
"Spielertyp wählen...": "Choose player type...",
"Spielfeld": "Pitch",
"Spielfeld 25 mal 20 Meter mit vier Minitoren und zwei Schusszonen von 6 Metern": "Pitch 25 by 20 metres with four mini goals and two shooting zones of 6 metres",
"Spielfeld 25 mal 20 Meter mit zwei Jugendtoren, Strafraum 10 mal 6 Meter, Tore nur aus der gegnerischen Hälfte": "Pitch 25 by 20 metres with two youth goals, penalty area 10 by 6 metres, goals only from the opponent's half",
"Spielfeld 3 gegen 3 auf 4 Minitore": "Pitch 3 vs 3 on 4 mini goals",
"Spielfeld vor der Ballannahme scannen, freie Räume & Gegner erkennen": "Scan the pitch before receiving, recognise free spaces & opponents",
"Spielfeldhelfer im Training:": "Pitch helpers at training:",
"Spielform & Mannschaft": "Game format & team",
"Spielform (Funino)": "Game format (Funino)",
"Spielgemeinschaft Concordia Merkstein": "Partner club Concordia Merkstein",
"Spielgemeinschaft • Freitags 17:00-18:00 Halle • Hallenschuhe (helle Sohle)": "Partner club • Fridays 17:00-18:00 indoor • indoor shoes (light soles)",
"Spieltag": "Match day",
"Spieltag / Event": "Match day / Event",
"Spieltag / Turnier": "Match day / Tournament",
"Spieltage / Events": "Match days / events",
"Spieltage:": "Match days:",
"Spieltags-Kader & Teams": "Match day squad & teams",
"Spieltagsbälle": "Match balls",
"Spielzeit & Pausen": "Playing time & breaks",
"Sponsoring der": "Sponsor of the",
"Sponsoring von": "Sponsor of",
"Sportanlage An der Waidmühl (Rasen)": "Sportanlage An der Waidmühl (grass)",
"Stand A": "Level A",
"Stand B": "Level B",
"Stand C": "Level C",
"Stand: Dezember 2026": "As of: December 2026",
"Start": "Home",
"Status: {3}": "Status: {3}",
"Stellungsspiel im 1-gegen-1, Anlaufen & Absichern von Mitspielern": "Positioning in 1-vs-1, pressing & covering teammates",
"Strafraum": "Penalty area",
"Strafraum 10 m breit, 6 m tief": "Penalty area 10 m wide, 6 m deep",
"Strafraum ca. 10 m breit und 6 m tief. Ein Foul darin gibt": "Penalty area approx. 10 m wide and 6 m deep. A foul inside it gives",
"Stärken, Entwicklungsziele, Beobachtungen...": "Strengths, development goals, observations...",
"Team / Kasse": "Team / Cash box",
"Team offen": "Team open",
"Team-Ausrüstung (Inventar)": "Team equipment (inventory)",
"Team-Ausrüstung hinzufügen": "Add team equipment",
"Team-Ausstatter": "Team outfitter",
"Team-Einteilung für WhatsApp kopiert!": "Team split copied for WhatsApp!",
"Team-Event": "Team event",
"Team-Info": "Team info",
"Team-News": "Team news",
"Team-News Foto": "Team news photo",
"Teamfähigkeit & Kommunikation": "Teamwork & communication",
"Teams leeren": "Clear teams",
"Teilen-Symbol": "Share icon",
"Teilnahme bestätigt!": "Attendance confirmed!",
"Teilnehmerliste Training:": "Training attendance list:",
"Telefon Eltern": "Parents' phone",
"Telefon: +49 176 22213453": "Phone: +49 176 22213453",
"Termin bearbeiten": "Edit event",
"Termin endgültig löschen (entfernt auch Statistik-Daten)": "Delete event permanently (also removes statistics)",
"Termin „{0}“ wirklich löschen? Alle Anmeldungen dieses Termins werden damit ebenfalls aus der Anwesenheits-Statistik entfernt.": "Really delete event “{0}”? All replies for this event will also be removed from the attendance statistics.",
"Termine & Spielorte": "Events & venues",
"Termine im Handykalender": "Events in your phone calendar",
"Terminserie angelegt ✓": "Event series created ✓",
"Titel (z.B. Training Ritzerfeld)": "Title (e.g. Training Ritzerfeld)",
"Titel der Übung": "Drill title",
"Toraus": "Goal kick",
"Tore zählen nur von dort": "goals only count from there",
"Torschuss": "Shooting",
"Torschuss & Abschluss": "Shooting & finishing",
"Torwart (nur 3 + TW in der U9)": "Goalkeeper (only 3 + GK in U9)",
"Torwart-Trainer": "Goalkeeper coach",
"Tr:": "Co:",
"Trainer": "Coach",
"Trainer Zu-/Absage melden": "Coach attendance",
"Trainer aus Stab entfernen": "Remove coach from staff",
"Trainer beim Training:": "Coaches at training:",
"Trainer entfernen": "Remove coach",
"Trainer- / Kassen-Bereich": "Coach / cash box area",
"Trainer-Anzahl × 7 Kinder • Übersicht der zugesagten Kinder": "Number of coaches × 7 kids • Overview of confirmed kids",
"Trainer-Notiz / Förder-Fokus:": "Coach note / development focus:",
"Trainer-Verfügbarkeit & Teams:": "Coach availability & teams:",
"Trainer: {0}": "Coach: {0}",
"Training": "Training",
"Training {0}/{1} ({2}%) · {3}× Spieltag": "Training {0}/{1} ({2}%) · {3}× match day",
"Trainings": "Trainings",
"Trainings-Planung & Kapazität": "Training planning & capacity",
"Trainingsanzug": "Tracksuit",
"Trainingsphilosophie Deutschland": "German FA training philosophy",
"Trainingsquote und Spieltage pro Kind (nur vergangene Termine)": "Training rate and match days per child (past events only)",
"Treffpunkt (z.B. 16:45 Uhr vor Ort)": "Meeting point (e.g. 16:45 on site)",
"Trikot- & Ausrüstungspartner": "Kit & equipment partner",
"Trikot-Nr.": "Shirt no.",
"Trikot-Sponsor": "Kit sponsor",
"Trikotsätze (Gr. 116–152)": "Kit sets (size 116–152)",
"Trinkflaschen": "Water bottles",
"Turnier": "Tournament",
"U8 (Jahrgang 2019):": "U8 (born 2019):",
"U9 (Jahrgang 2018):": "U9 (born 2018):",
"Ungültige PIN! Bitte persönliche PIN eingeben.": "Invalid PIN! Please enter your personal PIN.",
"Unser Trainer- & Team-Stab": "Our coaches & team staff",
"Unsere Partner & Sponsoren": "Our Partners & Sponsors",
"Unsere Philosophie & Teamregeln": "Our philosophy & team rules",
"Unten auf das": "At the bottom, tap the",
"Unter": "Under",
"Unter Gegnerdruck in kurzer Zeit die richtige Entscheidung treffen": "Make the right decision quickly under opponent pressure",
"Urlaub": "Holiday",
"Urlaub oder krank? Zeitraum eintragen, dann ist": "Holiday or ill? Enter the period, then",
"Variante U9: 3 + Torwart auf 2 Jugendtore": "U9 variant: 3 + goalkeeper on 2 youth goals",
"Verantwortlich": "Controller",
"Verbindungsfehler": "Connection error",
"Verein / Sportanlage wählen:": "Choose club / venue:",
"Vereinsname für Liste": "Club name for list",
"Verletzt": "Injured",
"Versteht das Positionsspiel, versteht das Passen und Annehmen.": "Understands positional play, understands passing and receiving.",
"Vertreten durch den 1. Vorsitzenden Wolfgang Hammes": "Represented by the 1st chairman Wolfgang Hammes",
"Veröffentlichen": "Publish",
"Vielen Dank für die Ausstattung unserer Mannschaft": "Many thanks for equipping our team",
"Vollbild ↗": "Full screen ↗",
"Vollständige Adresse": "Full address",
"Vom Hütchen der Schusszone eindribbeln oder einpassen. Kein direktes Tor.": "Dribble in or pass in from the cone of the shooting zone. No direct goal.",
"Von": "From",
"Von der Torauslinie eindribbeln oder einpassen.": "Dribble in or pass in from the goal line.",
"Von der Torauslinie eindribbeln oder einpassen. Kein Gegner in der Schusszone.": "Dribble in or pass in from the goal line. No opponent in the shooting zone.",
"Vor- und Nachname": "First and last name",
"Vor- und Nachname der Kinder, Zu- und Absagen, Telefonnummer der Eltern (nur für Trainer sichtbar), Geburtsdatum (nur für Admins zur Pflege; in der App erscheint nur ein Glückwunsch am Geburtstag), persönliche PINs, Namen und Fotos der Trainer, Fotos in Team-News sowie Buchungen der Mannschaftskasse. Ohne Anmeldung mit persönlicher PIN zeigt die App keine dieser Daten.": "First and last names of the children, attendance replies, parents' phone numbers (visible to coaches only), date of birth (for admins only; the app only shows a birthday greeting), personal PINs, names and photos of the coaches, photos in team news and entries in the team cash box. Without signing in with a personal PIN the app shows none of this data.",
"Vorname (z.B. Stefan)": "First name (e.g. Stefan)",
"Vororientierung (Schulterblick)": "Scanning (shoulder check)",
"Vorschau": "Preview",
"WECHSEL": "SUBSTITUTION",
"Wappen SG Merkstein Ritzerfeld": "SG Merkstein Ritzerfeld crest",
"Warteliste": "Waiting list",
"Wartet auf Bestätigung": "Waiting for confirmation",
"Weihnachtsfeier am 11.12.": "Christmas party on 11.12.",
"Weitere Bereiche": "More sections",
"Welche Daten wir verarbeiten:": "What data we process:",
"Wichtig:": "Important:",
"Wie lange:": "How long:",
"Wie sauber führt der Spieler Aktionen unter Zeit- & Gegnerdruck aus?": "How cleanly does the player perform actions under time & opponent pressure?",
"Wie schnell verarbeitet der Spieler Informationen auf dem Platz?": "How quickly does the player process information on the pitch?",
"Wieder aufnehmen": "Add back",
"Willkommen! Angemeldet für {0}.": "Welcome! Signed in for {0}.",
"Winterjacke": "Winter jacket",
"Winterjacken": "winter jackets",
"Wir arbeiten nach der neuen DFB-Trainingsphilosophie: kleine Spielformen wie 3v3, viele Ballaktionen und keine langen Wartezeiten.": "We work according to the new DFB training philosophy: small-sided games like 3v3, lots of ball contacts and no long waiting times.",
"Wir bitten euch Eltern um Vertrauen bei Gruppeneinteilungen – wir fördern jedes Kind nach seinen individuellen Fähigkeiten. Pünktlichkeit, Begrüßung und Verabschiedung sind Pflicht. Bei Regelverstößen nutzen wir eine 5-minütige Auszeit; grobes Fehlverhalten (Schlagen/Beschimpfen) führt zum Trainingsabbruch.": "We ask you parents to trust us with group allocations – we support every child according to their individual abilities. Punctuality, saying hello and goodbye are a must. For rule violations we use a 5-minute time-out; serious misconduct (hitting/insulting) leads to the end of training.",
"Wir feiern heute deinen": "Today we celebrate your",
"Wir sind die": "We are the",
"Wir speichern die Daten, solange das Kind in der Mannschaft spielt. Danach werden sie gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten (z. B. für Kassenbuchungen) bestehen.": "We store the data as long as the child plays in the team. After that it is deleted, unless there are legal retention obligations (e.g. for cash box entries).",
"Wir wollen jedes Kind individuell verbessern, den Spaß am Fußball fördern und gleichzeitig einen gesunden Ehrgeiz sowie Freude am Gewinnen entwickeln.": "We want to improve every child individually, encourage the fun of football and at the same time develop healthy ambition and joy in winning.",
"Wird optimiert...": "Optimising...",
"Wirklich eine neue PIN erzeugen? Die alte PIN funktioniert dann nicht mehr, und die Eltern müssen die neue einmal eingeben.": "Really generate a new PIN? The old PIN will stop working and the parents have to enter the new one once.",
"Wo die Daten liegen:": "Where the data is stored:",
"Wofür die App da ist:": "What the app is for:",
"Wöchentlich wiederholen bis (optional)": "Repeat weekly until (optional)",
"Z. B. jedes Training bis zu den Ferien in einem Schritt anlegen (max. 40 Termine).": "E.g. create every training until the holidays in one step (max. 40 events).",
"Zu jedem Team gehören 1 bis 3 Rotationsspieler. Spieler verschiedener Teams dürfen gemischt werden.": "Each team has 1 to 3 rotation players. Players of different teams may be mixed.",
"Zu wenige Zusagen für eine Team-Einteilung.": "Not enough confirmations for a team split.",
"Zu-/Absage": "Attendance",
"Zugeordnetes Kind (optional, z.B. Ben)": "Assigned child (optional, e.g. Ben)",
"Zum Aktualisieren runterziehen": "Pull down to refresh",
"Zusage": "Attending",
"Zusammenfassung in eigenen Worten, Grafiken selbst gezeichnet, Maße ca. Bei Abweichungen gilt die Ausschreibung des jeweiligen Spielefests. Hallenturniere haben oft eigene Regeln des Ausrichters.": "Summary in our own words, graphics drawn ourselves, dimensions approximate. In case of differences, the invitation of the respective festival applies. Indoor tournaments often have their own rules set by the organiser.",
"Zweck": "Purpose",
"Zweck (z.B. Elternbeitrag / Startgeld)": "Purpose (e.g. parent fee / entry fee)",
"[Archiv]": "[Archive]",
"an der Mittellinie.": "at the halfway line.",
"auf 4 Minitore, ohne Torwart": "on 4 mini goals, no goalkeeper",
"aufs Tor schießen": "at goal from here",
"belegt ({2} Trainer aktiv • min. {3} Kinder pro Team).": "taken ({2} coaches active • min. {3} kids per team).",
"belegt ({2} Trainer anwesend • {3} Plätze frei).": "taken ({2} coaches present • {3} places free).",
"ca. 15 m": "approx. 15 m",
"ca. 20 m": "approx. 20 m",
"ca. 25 m": "approx. 25 m",
"ca. 25 × 20 m": "approx. 25 × 20 m",
"dein Kind": "your child",
"die Push-Mitteilungen aktivieren.": "enable push notifications.",
"diesen Trainer": "this coach",
"dieses Kind": "this child",
"drei Punkte ⋮": "three dots ⋮",
"fliegend in der Wechselzone": "on the fly in the substitution zone",
"für Kinder & Trainer": "for kids & coaches",
"für alle Termine darin automatisch abgesagt, auch für neue.": "is automatically marked as absent for all events in it, also for new ones.",
"für die Kinder": "for the kids",
"für die Mannschaft": "for the team",
"für dieses Training angemeldet.": "signed up for this training.",
"gegnerischen Hälfte": "opponent's half",
"geschossen wurde (Mittellinie).": "(halfway line).",
"hinten, darf es einen Spieler mehr aufs Feld schicken. Ist der Abstand wieder bei 1 Tor, wird wieder mit gleich vielen Spielern gespielt.": "behind, it may put one more player on the pitch. Once the gap is back to 1 goal, teams play with equal numbers again.",
"indirekten Freistoß": "indirect free kick",
"ins Spiel. Gewechselt wird fliegend in der Wechselzone an der Mittellinie.": ". Substitutions are made on the fly in the substitution zone at the halfway line.",
"ist ca. 6 m tief (Hütchen am Rand). Ein Tor zählt nur, wenn aus der Schusszone geschossen wurde.": "is approx. 6 m deep (cones at the side). A goal only counts if it was shot from the shooting zone.",
"ist der Sportverein „UNION“ Ritzerfeld 1911 e.V. (Anschrift siehe Impressum), E-Mail: vorsitzender@union-ritzerfeld.de.": "is the Sportverein “UNION” Ritzerfeld 1911 e.V. (address see legal notice), e-mail: vorsitzender@union-ritzerfeld.de.",
"kein Geburtstag": "no birthday",
"keine Schusszone": "no shooting zone",
"keine Tabellen": "no tables",
"keinen Elfmeter": "no penalty",
"max. {0} Kinder": "max. {0} kids",
"oder": "or",
"oder Eindribbeln. Daraus kann kein direktes Tor fallen. Die Gegner halten mindestens 3 m Abstand.": "or dribble-in. No direct goal can be scored from it. Opponents keep at least 3 m away.",
"ohne Abschlag oder Abwurf über die Mittellinie": "without a goal kick or throw over the halfway line",
"ohne Tabellen und ohne Schiedsrichter.": "without tables and without referees.",
"pro Spiel, ca. 1 Min. Pause": "per game, approx. 1 min. break",
"spätestens nach 1 bis 2 Minuten": "onto the pitch after 1 to 2 minutes at the latest",
"tippen.": ".",
"und greift die zwei gegenüberliegenden an.": "and attacks the two opposite ones.",
"und trainieren nach der": "and we train according to the",
"von {0}": "by {0}",
"wählen und auf": "– select it and tap",
"wählen.": ".",
"z.B. 128": "e.g. 128",
"zum Spielfeld halten und nicht hinter den Toren stehen. Keine Anweisungen ins Spiel rufen: Die Kinder sollen selbst entscheiden. Anfeuern und Applaus für beide Teams sind natürlich willkommen.": "from the pitch and do not stand behind the goals. Don't shout instructions into the game: the kids should decide for themselves. Cheering and applause for both teams are of course welcome.",
"zwei Minitore": "two mini goals",
"{0} (Ausloggen)": "{0} (sign out)",
"{0} (ich)": "{0} (me)",
"{0} Kinder": "{0} kids",
"{0} Kinder angemeldet, aber {1} Trainer = max.": "{0} kids signed up, but {1} coaches = max.",
"{0} Kinder zugesagt, aber {1} Trainer = max.": "{0} kids confirmed, but {1} coaches = max.",
"{0} aus dem Team herausnehmen? Das Kind verschwindet aus allen Listen. Alte Zu- und Absagen bleiben gespeichert, und du kannst es jederzeit wieder aufnehmen.": "Remove {0} from the team? The child disappears from all lists. Old replies stay saved and you can add the child back at any time.",
"{0} von {1} Plätzen": "{0} of {1} places",
"{0} von {1} Trainingsplätzen": "{0} of {1} training places",
"{0} wieder ins Team aufnehmen?": "Add {0} back to the team?",
"{0} • Geburtstag eingetragen": "{0} • birthday entered",
"{0} • Nur eigener Eintrag": "{0} • Own entry only",
"{0} • kein Geburtstag": "{0} • no birthday",
"{0}× Gr. {1}": "{0}× size {1}",
"{13} Uhr": "{13}",
"{1} Min. • {2} Spieler": "{1} min. • {2} players",
"{2} Plätze": "{2} places",
"{2} Trainingsplätze": "{2} training places",
"Ø Training": "Ø training",
"Überbucht:": "Overbooked:",
"Überschrift (z.B. Toller Turniersieg in Herzogenrath!)": "Headline (e.g. Great tournament win in Herzogenrath!)",
"Überzahl bei 3 Toren Rückstand": "Extra player when 3 goals behind",
"Übungen": "Drills",
"öffnen.": ".",
"„App installieren“": "“Install app”",
"„Wiederholen bis“ muss nach dem ersten Datum liegen.": "“Repeat until” must be after the first date.",
"„Zum Home-Bildschirm“": "“Add to Home Screen”",
"„Zum Startbildschirm hinzufügen“": "“Add to Home screen”",
"• Treffpunkt: {0}": "• Meeting point: {0}",
"• von {0}": "• by {0}",
"↓ Alle in Handy-Kalender": "↓ All to phone calendar",
"≥ 3 Kinder/Team": "≥ 3 kids/team",
"━ Gewinner: ein Feld weiter": "━ Winners: one pitch up",
"┅ Verlierer: eins zurück": "┅ Losers: one pitch down",
"✓ Aktiv": "✓ Active",
"✓ Bin dabei": "✓ I'm in",
"✓ Dabei": "✓ In",
"✓ Zusagen": "✓ Attend",
"✕ Absagen": "✕ Decline",
"✕ Entfernen": "✕ Remove",
"✕ Foto entfernen": "✕ Remove photo",
"✕ Kann nicht": "✕ Can't make it",
"✕ Löschen": "✕ Delete",
"✕ Schließen": "✕ Close",
"📦 Archivierte Trainings & Spiele (0)": "📦 Archived trainings & games (0)",
"📦 Archivierte Trainings & Spiele ({0})": "📦 Archived trainings & games ({0})",
"📲 App auf den Startbildschirm holen": "📲 Add the app to your home screen"
};

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  var EXACT = {};
  var PATTERNS = [];
  Object.keys(DICT).forEach(function (k) {
    var nk = norm(k);
    if (/\{\d+\}/.test(nk)) {
      var names = [];
      var src = '^' + nk.split(/(\{\d+\})/).map(function (part) {
        var m = part.match(/^\{(\d+)\}$/);
        if (m) { names.push(m[1]); return '([\\s\\S]*?)'; }
        return esc(part).replace(/ /g, '\\s*');
      }).join('') + '$';
      PATTERNS.push({ re: new RegExp(src), names: names, out: DICT[k], weight: nk.replace(/\{\d+\}/g, '').length });
    } else {
      EXACT[nk] = DICT[k];
    }
  });
  PATTERNS.sort(function (a, b) { return b.weight - a.weight; });

  var MONTHS = { 'Januar': 'January', 'Februar': 'February', 'März': 'March', 'April': 'April', 'Mai': 'May', 'Juni': 'June', 'Juli': 'July', 'August': 'August', 'September': 'September', 'Oktober': 'October', 'November': 'November', 'Dezember': 'December' };
  function ordinal(n) {
    var s = ['th', 'st', 'nd', 'rd'], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }
  var RULES = [
    [/^(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember) (\d{4})$/, function (m) { return MONTHS[m[1]] + ' ' + m[2]; }],
    [/^(\d+)\. Geburtstag$/, function (m) { return ordinal(+m[1]) + ' birthday'; }],
    [/^(\d{1,2}[:.]\d{2}(?:\s*[-–]\s*\d{1,2}[:.]\d{2})?) Uhr$/, function (m) { return m[1]; }],
    [/^(\d+) Kinder$/, function (m) { return m[1] + (m[1] === '1' ? ' kid' : ' kids'); }]
  ];

  function translateCore(core, depth) {
    if (!core) return null;
    if (Object.prototype.hasOwnProperty.call(EXACT, core)) return EXACT[core];
    for (var r = 0; r < RULES.length; r++) {
      var rm = core.match(RULES[r][0]);
      if (rm) return RULES[r][1](rm);
    }
    if (depth > 2) return null;
    for (var i = 0; i < PATTERNS.length; i++) {
      var p = PATTERNS[i];
      var m = core.match(p.re);
      if (!m) continue;
      var out = p.out;
      p.names.forEach(function (name, idx) {
        var val = m[idx + 1];
        var inner = translateCore(norm(val), depth + 1);
        out = out.split('{' + name + '}').join(inner != null ? inner : val);
      });
      return out;
    }
    return null;
  }

  // Übersetzt einen Text; gibt null zurück, wenn es keine Übersetzung gibt.
  function tr(text) {
    if (text == null) return null;
    var s = String(text);
    var m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
    var core = norm(m[2]);
    if (!core || !/[A-Za-zÄÖÜäöüß]/.test(core)) return null;
    var out = translateCore(core, 0);
    if (out == null && /\n/.test(m[2])) {
      // mehrzeilig: Zeile für Zeile
      var changed = false;
      out = m[2].split('\n').map(function (line) {
        var t = tr(line);
        if (t != null) { changed = true; return t; }
        return line;
      }).join('\n');
      if (!changed) out = null;
    }
    return out == null ? null : m[1] + out + m[3];
  }
  function t(text) { var r = lang === 'en' ? tr(text) : null; return r == null ? text : r; }

  var DONE = new WeakMap();
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  function skipEl(el) {
    for (var e = el; e && e.nodeType === 1; e = e.parentElement) {
      if (SKIP_TAGS[e.tagName] || e.hasAttribute('data-no-i18n') || e.hasAttribute('data-ut') || e.isContentEditable) return true;
    }
    return false;
  }
  function doText(node) {
    var v = node.nodeValue;
    if (!v || DONE.get(node) === v) return;
    if (node.parentElement && skipEl(node.parentElement)) return;
    var out = tr(v);
    if (out != null && out !== v) { DONE.set(node, out); node.nodeValue = out; }
    else DONE.set(node, v);
  }
  function doAttrs(el) {
    if (skipEl(el)) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var v = el.getAttribute(a);
      var key = 'data-i18n-' + a;
      if (el.getAttribute(key) === v) continue;
      var out = tr(v);
      if (out != null && out !== v) { el.setAttribute(key, out); el.setAttribute(a, out); }
      else el.setAttribute(key, v);
    }
    if (el.tagName === 'INPUT' && (el.type === 'button' || el.type === 'submit') && el.value) {
      var o2 = tr(el.value);
      if (o2 != null) el.value = o2;
    }
  }
  // ---- Eigene Texte (News, Termin-Titel): Übersetzung über das Backend (Google) ----
  // Elemente mit data-ut werden nicht übers Wörterbuch, sondern maschinell übersetzt.
  var UT_KEY = 'sg_f2_ut_en';
  var UT = {};
  try { UT = JSON.parse(localStorage.getItem(UT_KEY) || '{}') || {}; } catch (e) { UT = {}; }
  var utQueue = [];
  var utTimer = null;
  var utBusy = false;
  function utSave() {
    try {
      var keys = Object.keys(UT);
      if (keys.length > 400) keys.slice(0, keys.length - 400).forEach(function (k) { delete UT[k]; });
      localStorage.setItem(UT_KEY, JSON.stringify(UT));
    } catch (e) {}
  }
  function utApply(el, en) {
    el.setAttribute('data-ut-done', en);
    el.textContent = en;
  }
  function doUserEl(el) {
    var cur = el.textContent;
    if (el.getAttribute('data-ut-done') === cur) return;
    var src = cur.trim();
    if (!src || !/[A-Za-zÄÖÜäöüß]{2,}/.test(src)) return;
    el.setAttribute('data-ut-orig', src);
    if (Object.prototype.hasOwnProperty.call(UT, src)) { utApply(el, UT[src]); return; }
    utQueue.push(el);
    if (!utTimer) utTimer = setTimeout(utFlush, 250);
  }
  function utFlush() {
    utTimer = null;
    if (utBusy || typeof window.SG_TRANSLATE_REMOTE !== 'function') return;
    var els = utQueue.filter(function (el) { return el.isConnected; });
    utQueue = [];
    var wanted = [];
    els.forEach(function (el) {
      var src = el.getAttribute('data-ut-orig');
      if (Object.prototype.hasOwnProperty.call(UT, src)) { utApply(el, UT[src]); return; }
      if (wanted.indexOf(src) < 0) wanted.push(src);
    });
    if (!wanted.length) return;
    var batch = wanted.slice(0, 20);
    utBusy = true;
    Promise.resolve(window.SG_TRANSLATE_REMOTE(batch)).then(function (res) {
      if (Array.isArray(res)) {
        batch.forEach(function (src, i) { if (typeof res[i] === 'string' && res[i]) UT[src] = res[i]; });
        utSave();
      }
    }).catch(function () {}).then(function () {
      utBusy = false;
      els.forEach(function (el) {
        var src = el.getAttribute('data-ut-orig');
        if (el.isConnected && el.textContent.trim() === src && Object.prototype.hasOwnProperty.call(UT, src)) utApply(el, UT[src]);
      });
      // Rest (mehr als 20 Texte) im nächsten Durchgang
      var rest = els.filter(function (el) { return el.isConnected && !Object.prototype.hasOwnProperty.call(UT, el.getAttribute('data-ut-orig')); });
      var failed = batch.some(function (src) { return !Object.prototype.hasOwnProperty.call(UT, src); });
      if (rest.length && !failed) { utQueue = utQueue.concat(rest); utTimer = setTimeout(utFlush, 50); }
    });
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      var pu = root.parentElement && root.parentElement.closest('[data-ut]');
      if (pu) doUserEl(pu); else doText(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) {
      var utEl = root.closest('[data-ut]');
      if (utEl) { doUserEl(utEl); return; }
      if (skipEl(root)) return;
      doAttrs(root);
    }
    var uts = root.querySelectorAll ? root.querySelectorAll('[data-ut]') : [];
    for (var u = 0; u < uts.length; u++) doUserEl(uts[u]);
    var all = root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label],[alt],input[type=button],input[type=submit]') : [];
    for (var i = 0; i < all.length; i++) doAttrs(all[i]);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n, list = [];
    while ((n = tw.nextNode())) list.push(n);
    for (var j = 0; j < list.length; j++) doText(list[j]);
  }

  var observer = null;
  function start() {
    document.documentElement.setAttribute('lang', lang);
    updateButtons(lang);
    if (lang !== 'en') return;
    var tt = tr(document.title); if (tt) document.title = tt;
    walk(document.body);
    observer = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var mu = muts[i];
        if (mu.type === 'childList') {
          for (var j = 0; j < mu.addedNodes.length; j++) walk(mu.addedNodes[j]);
        } else if (mu.type === 'characterData') {
          walk(mu.target);
        } else if (mu.type === 'attributes') {
          doAttrs(mu.target);
        }
      }
    });
    observer.observe(document.body, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ATTRS });
  }

  // Sprachwahl DE | EN: die übergebene Sprache als aktiv anzeigen
  function updateButtons(aktiv, busy) {
    var sws = document.querySelectorAll('[data-lang-switch]');
    for (var i = 0; i < sws.length; i++) {
      if (busy) sws[i].setAttribute('data-busy', ''); else sws[i].removeAttribute('data-busy');
      var btns = sws[i].querySelectorAll('[data-lang]');
      for (var j = 0; j < btns.length; j++) {
        btns[j].setAttribute('aria-pressed', btns[j].getAttribute('data-lang') === aktiv ? 'true' : 'false');
      }
    }
  }

  function setLang(l) {
    l = l === 'en' ? 'en' : 'de';
    if (l === lang) return;
    try {
      // Deutsch ist der Standard: Eintrag löschen klappt auch dann, wenn der Speicher voll ist
      if (l === 'de') localStorage.removeItem(LANG_KEY);
      else localStorage.setItem(LANG_KEY, l);
    } catch (e) {}
    // Sofort sichtbar reagieren, das Neuladen kann bei schlechtem Netz ein paar Sekunden dauern
    updateButtons(l, true);
    location.reload();
  }

  // Bestätigungs-Dialoge mit übersetzen
  var origConfirm = window.confirm.bind(window);
  var origAlert = window.alert.bind(window);
  var origPrompt = window.prompt.bind(window);
  window.confirm = function (m) { return origConfirm(t(m)); };
  window.alert = function (m) { return origAlert(t(m)); };
  window.prompt = function (m, d) { return origPrompt(t(m), d); };

  window.SG_I18N = {
    lang: function () { return lang; },
    t: t,
    set: setLang
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
