/**
 * Hub & Spoke der Gäste-Info: Jede Unterseite bedient genau eine Suchabsicht
 * (z. B. "Apotheke Ribnitz-Damgarten") mit eigenem Kontext und kurzen Antworten auf typische Gästefragen.
 * Fakten in den Texten stammen ausschließlich aus src/data/gaesteinfo.ts (geprüfte Einträge).
 */
export type Spoke = {
  slug: string;
  nav: string;
  sections: string[]; // Kategorie-IDs aus gaesteinfo.ts
  title: string;
  description: string;
  h1: string;
  context: string[];
  faq: { q: string; a: string }[];
  emergency: string[]; // Telefonnummern aus `emergency`, die hier relevant sind
  related: string[]; // slugs
};

export const spokes: Spoke[] = [
  {
    slug: 'apotheken',
    nav: 'Apotheken',
    sections: ['apotheken'],
    title: 'Apotheke Ribnitz-Damgarten: Notdienst & nächste Apotheke',
    description:
      'Alle 5 Apotheken in Ribnitz-Damgarten mit Adresse und Telefon. Die nächste liegt ca. 100 m von der Ferienwohnung Ascher. Plus: so finden Sie den Apotheken-Notdienst.',
    h1: 'Apotheken in Ribnitz-Damgarten',
    context: [
      'In Ribnitz-Damgarten gibt es fünf Apotheken. Im Ortsteil Damgarten, wo unsere Ferienwohnung liegt, ist die Linden-Apotheke in der Schillstraße 3 nur rund 100 Meter entfernt – Sie erreichen sie in wenigen Gehminuten.',
      'Vier weitere Apotheken befinden sich im Ortsteil Ribnitz rund um den Markt, die Lange Straße und das Ärztehaus in der Ulmenallee, jeweils etwa 2,5 bis 3 Kilometer entfernt.',
    ],
    faq: [
      {
        q: 'Welche Apotheke hat heute Notdienst?',
        a: 'Die diensthabende Notdienst-Apotheke erfahren Sie kostenlos aus dem Festnetz unter 0800 00 22833, mobil unter 22 8 33 (kostenpflichtig) oder online bei aponet.de. Außerdem hängt an jeder Apotheke ein Aushang mit der aktuellen Notdienst-Apotheke.',
      },
      {
        q: 'Wo ist die nächste Apotheke zur Ferienwohnung?',
        a: 'Die Linden-Apotheke in der Schillstraße 3 – in derselben Straße wie unsere Ferienwohnung, rund 100 Meter entfernt.',
      },
    ],
    emergency: ['0800 00 22833', '116117', '112'],
    related: ['aerzte', 'zahnaerzte'],
  },
  {
    slug: 'aerzte',
    nav: 'Ärzte & Krankenhaus',
    sections: ['aerzte', 'tieraerzte'],
    title: 'Arzt Ribnitz-Damgarten: Hausärzte, Krankenhaus & Tierarzt',
    description:
      'Hausärzte, Krankenhaus mit 24-h-Notaufnahme und Tierärzte in Ribnitz-Damgarten – mit Telefon und Entfernung. Ein Hausarzt praktiziert in der Schillstraße, direkt bei uns.',
    h1: 'Ärzte und Krankenhaus in Ribnitz-Damgarten',
    context: [
      'Krank im Urlaub? In Ribnitz-Damgarten sind Sie gut versorgt: Die Bodden-Kliniken in der Sandhufe 2 haben eine Notaufnahme, die rund um die Uhr geöffnet ist.',
      'Eine Hausarztpraxis der Bodden-Kliniken liegt in der Schillstraße 2 – in derselben Straße wie unsere Ferienwohnung. Eine weitere Allgemeinarztpraxis finden Sie in der Querstraße in Damgarten, die übrigen Praxen im Ortsteil Ribnitz.',
    ],
    faq: [
      {
        q: 'Kann ich als Urlaubsgast zum Hausarzt gehen?',
        a: 'Ja. Rufen Sie am besten vorher in der Praxis an. Gesetzlich Versicherte bringen ihre elektronische Gesundheitskarte mit.',
      },
      {
        q: 'Was tun, wenn die Praxen geschlossen sind?',
        a: 'Abends, nachts und am Wochenende erreichen Sie den ärztlichen Bereitschaftsdienst kostenlos unter 116117. Bei Lebensgefahr wählen Sie immer den Notruf 112.',
      },
      {
        q: 'Wo ist das nächste Krankenhaus?',
        a: 'Die Bodden-Kliniken Ribnitz-Damgarten, Sandhufe 2, rund 2,5 Kilometer von der Ferienwohnung – mit Notaufnahme rund um die Uhr. Telefon 03821 7000.',
      },
    ],
    emergency: ['112', '116117', '03821 7000', '0361 730730'],
    related: ['apotheken', 'zahnaerzte'],
  },
  {
    slug: 'zahnaerzte',
    nav: 'Zahnärzte',
    sections: ['zahnaerzte'],
    title: 'Zahnarzt Ribnitz-Damgarten: Praxen & zahnärztlicher Notdienst',
    description:
      'Zahnärzte in Ribnitz-Damgarten mit Telefon und Entfernung – eine Praxis direkt neben der Ferienwohnung Ascher. Plus: zahnärztlicher Notdienst in Mecklenburg-Vorpommern.',
    h1: 'Zahnärzte in Ribnitz-Damgarten',
    context: [
      'Zahnschmerzen im Urlaub sind besonders ärgerlich. Die gute Nachricht: Eine Zahnarztpraxis befindet sich direkt nebenan in der Schillstraße 12a.',
      'Die übrigen Zahnarztpraxen liegen im Ortsteil Ribnitz, vor allem rund um die Altstadt, die Fischerstraße und den Körkwitzer Weg.',
    ],
    faq: [
      {
        q: 'Wo finde ich am Wochenende einen Zahnarzt?',
        a: 'Den zahnärztlichen Notdienst in Mecklenburg-Vorpommern finden Sie über die Notdienstsuche der Zahnärztekammer (zaekmv.de) oder die Hotline 01806 123450 (0,20 € pro Anruf aus dem Festnetz).',
      },
    ],
    emergency: ['01806 123450', '112'],
    related: ['aerzte', 'apotheken'],
  },
  {
    slug: 'einkaufen',
    nav: 'Einkaufen',
    sections: ['einkaufen'],
    title: 'Einkaufen in Ribnitz-Damgarten: Supermarkt, Bäcker & Fisch',
    description:
      'Supermärkte, Bäcker und frischer Räucherfisch in Ribnitz-Damgarten. Der nächste Supermarkt liegt ca. 250 m, der Bäcker ca. 200 m von der Ferienwohnung Ascher.',
    h1: 'Einkaufen in Ribnitz-Damgarten',
    context: [
      'Für den täglichen Einkauf müssen Sie bei uns nicht ins Auto steigen: Der nächste Supermarkt (Netto in der Stralsunder Straße) ist rund 250 Meter entfernt, die Landbäckerei Kröger in der Barther Straße rund 200 Meter.',
      'Ein besonderer Tipp für Ostsee-Urlauber: frischer Räucherfisch aus eigener Räucherei bei Ronnys Anglerheim am Hafen Damgarten, nur wenige Gehminuten entfernt. Größere Märkte wie EDEKA, ALDI und famila erreichen Sie in wenigen Minuten mit dem Auto oder Fahrrad.',
    ],
    faq: [
      {
        q: 'Wo ist der nächste Supermarkt?',
        a: 'Netto Marken-Discount in der Stralsunder Straße 44, rund 250 Meter von der Ferienwohnung – gut zu Fuß erreichbar.',
      },
      {
        q: 'Wo bekomme ich frischen Fisch?',
        a: 'Räucherfisch gibt es bei Ronnys Anglerheim am Hafen Damgarten und beim Ribnitzer Fischhafen. Fangfrischen Fisch verkauft Fischer Norbert Willbrandt – am besten vorher anrufen.',
      },
    ],
    emergency: [],
    related: ['restaurants', 'bahn-bus-fahrrad'],
  },
  {
    slug: 'restaurants',
    nav: 'Restaurants & Cafés',
    sections: ['essen'],
    title: 'Restaurants Ribnitz-Damgarten: Fisch, Hafen & Cafés',
    description:
      'Restaurant-Tipps in Ribnitz-Damgarten: Fischrestaurants am Hafen, Fischbrötchen vom Kutter, Italiener und Grieche am Markt – ausgewählt von Ihren Gastgebern.',
    h1: 'Restaurants und Cafés in Ribnitz-Damgarten',
    context: [
      'Das nächste Restaurant ist Ronnys Gaststätte Anglerheim am Sportboothafen Damgarten, rund 100 Meter von unserer Ferienwohnung: Hausmannskost und Räucherfisch mit Terrasse am Wasser.',
      'Die meisten Restaurants liegen im Ortsteil Ribnitz am Hafen und am Markt. Am Ribnitzer See gibt es Fisch in allen Varianten – vom Fischbrötchen am Kutter bis zum Restaurant mit Seeblick.',
    ],
    faq: [
      {
        q: 'Wo isst man in Ribnitz-Damgarten am besten Fisch?',
        a: 'Am Hafen Ribnitz: im Fischrestaurant Ribnitzer Fischhafen, im DE ZEES mit Blick auf den See oder ganz unkompliziert ein Fischbrötchen am Fischkutter „Elfriede“. In Damgarten bietet Ronnys Anglerheim Räucherfisch aus eigener Räucherei.',
      },
    ],
    emergency: [],
    related: ['einkaufen', 'bahn-bus-fahrrad'],
  },
  {
    slug: 'bahn-bus-fahrrad',
    nav: 'Bahn, Bus & Fahrrad',
    sections: ['mobilitaet'],
    title: 'Ribnitz-Damgarten ohne Auto: Bahnhof, Bus & Fahrradverleih',
    description:
      'Bahnhof Ribnitz-Damgarten Ost ca. 900 m von der Ferienwohnung: RE 9 nach Rostock und Stralsund. Dazu Bus, Fahrradverleih mit Bringservice, Bodden-Schiff und Tankstellen.',
    h1: 'Bahn, Bus und Fahrrad in Ribnitz-Damgarten',
    context: [
      'Ribnitz-Damgarten hat zwei Bahnhöfe. Der Bahnhof Ribnitz-Damgarten Ost liegt nur rund 900 Meter von unserer Ferienwohnung entfernt; dort hält der RE 9 zwischen Rostock und Stralsund. Am Bahnhof West halten zusätzlich einzelne ICE.',
      'Für Ausflüge in die Boddenlandschaft und an die Ostsee ist das Fahrrad ideal. Steffis Fahrradverleih in Damgarten bringt die Räder auf Wunsch bis zur Unterkunft. In der Saison fährt außerdem ein Schiff vom Hafen Ribnitz nach Dierhagen und Wustrow.',
    ],
    faq: [
      {
        q: 'Welcher Bahnhof ist der nächste?',
        a: 'Ribnitz-Damgarten Ost, rund 900 Meter von der Ferienwohnung. Hier hält der RE 9 Rostock–Stralsund. Aktuelle Fahrzeiten finden Sie auf bahn.de.',
      },
      {
        q: 'Wo kann ich in Ribnitz-Damgarten ein Fahrrad leihen?',
        a: 'Bei Steffis Fahrradverleih in der Karl-Liebknecht-Straße 22 (mit Bringservice, Saison April bis September) oder beim Radcenter Hess in der Fritz-Reuter-Straße 11, auch E-Bikes.',
      },
    ],
    emergency: [],
    related: ['einkaufen', 'restaurants'],
  },
];
