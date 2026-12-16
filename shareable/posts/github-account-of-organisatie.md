---
titel: GitHub-account of GitHub-organisatie: wat kies je?
datum: 2026-12-16
bijgewerkt: 2026-12-16
themas: git-github, samenwerken
samenvatting: Het verschil tussen een persoonlijk account en een organisatie, wat de plannen Free, Team en Enterprise kosten, en de voor- en nadelen per keuze. Om aan collega's uit te leggen waarom gedeelde kennis in een organisatie hoort.
status: afgerond
tools: github
---

## In één alinea

Iedereen heeft een **eigen GitHub-account** nodig: daarmee log je in en zet je je naam onder een wijziging. Gedeelde kennis zet je niet in iemands eigen account, maar in een **GitHub-organisatie**: een gedeelde plek die van het bedrijf is, met teams, rechten en één rekening. Een organisatie kost niets. Betalen doe je pas als je extra beveiliging wilt, zoals een verplichte review of inloggen via de bedrijfsaccount.

## Account en organisatie zijn twee verschillende dingen

| | Persoonlijk account | Organisatie |
| --- | --- | --- |
| Wat is het | Jij, als persoon | Een gedeelde werkplek van het bedrijf |
| Inloggen | Ja, met je eigen gebruikersnaam en tweestapsverificatie | Nee, je logt in met je eigen account en bent lid |
| Van wie zijn de repositories | Van jou | Van de organisatie |
| Rechten regelen | Per persoon, per repository | Per team, met rollen en standaardrechten |
| Als iemand vertrekt | Zijn repositories gaan mee | Je haalt hem uit de organisatie, de kennis blijft |
| Kosten | Gratis (Pro kost ongeveer $4 per maand) | Gratis, of per gebruiker per maand voor Team of Enterprise |

- Een persoon heeft **één account** en kan lid zijn van **meerdere organisaties**. Wie ook voor een ander team of bedrijf werkt, gebruikt hetzelfde account.
- Een organisatie heeft **eigenaren**. Maak altijd minstens twee mensen eigenaar, zodat niemand de organisatie alleen kan blokkeren of kwijtraken.
- De naam van de organisatie staat in elke link (`github.com/<organisatie>/...`). Kies een naam die blijft.

## Waarom niet gewoon een repository in je eigen account?

Het kan: je maakt een private repository en nodigt collega's uit. Voor twee mensen die een middag iets proberen is dat prima. Voor gedeelde kennis van een team werkt het niet goed:

- **Eigendom.** De kennis staat op naam van één persoon. Vertrekt die, dan moet de repository eerst worden overgedragen.
- **Rechten.** In een persoonlijke repository kun je collega's alleen uitnodigen met schrijfrechten. Lezers, bijdragers en beheerders onderscheiden kan niet.
- **Teams.** Er zijn geen teams. Elke nieuwe collega nodig je per repository apart uit.
- **Overzicht.** Er is geen gedeelde plek voor instellingen, beveiliging en kosten.

Een organisatie lost dat op, ook op het gratis plan.

## De plannen voor een organisatie

| | Free | Team | Enterprise Cloud |
| --- | --- | --- | --- |
| Prijs (december 2026) | $0 | ongeveer $4 per gebruiker per maand | ongeveer $21 per gebruiker per maand |
| Private repositories en leden | Onbeperkt | Onbeperkt | Onbeperkt |
| Teams en rechten per team | Ja | Ja | Ja |
| Tweestapsverificatie verplichten | Ja | Ja | Ja |
| Verplichte review en code owners in private repositories | Nee | Ja | Ja |
| Beschermde branches in private repositories | Nee | Ja | Ja |
| Inloggen via de bedrijfsaccount (SSO) en automatische in- en uitdienst | Nee | Nee | Ja |
| Uitgebreide auditlog, IP-beperking, data in een vaste regio | Nee | Nee | Ja |
| Rekentijd voor GitHub Actions per maand | $12 tegoed | $18 tegoed | $300 tegoed |
| Support | Community | E-mail | Enterprise-support met SLA |

- Prijzen zijn in dollars, zonder btw, bij betaling per maand. Kijk voor je beslist op [github.com/pricing](https://github.com/pricing): prijzen en tegoeden veranderen.
- Bij Team en Enterprise betaal je **per lid**. Externe medewerkers met toegang tot een private repository tellen ook mee.
- GitHub Copilot en andere AI-functies zijn een **apart abonnement**, los van het plan.
- Voor gedeelde kennis heb je weinig Actions-tegoed nodig: de controle van een kennisvoorstel duurt seconden.

## Wat kost dat voor een team?

| Situatie | Plan | Ongeveer per maand |
| --- | --- | --- |
| Twee mensen die alles samen doen | Free | $0 |
| Team van 8, iedereen mag goedkeuren | Free | $0 |
| Team van 8, eigenaren moeten verplicht goedkeuren | Team | 8 × $4 = $32 |
| Organisatie van 60, inloggen via de bedrijfsaccount | Enterprise Cloud | 60 × $21 = $1.260 |

Bij een grote organisatie is er vaak al een Enterprise-omgeving. Dan maak je geen nieuwe organisatie, maar vraag je IT om een plek binnen de bestaande.

## Voor- en nadelen per keuze

### Free

- **Voordelen:** geen kosten, onbeperkt private repositories en leden, teams en rechten per team, tweestapsverificatie verplichten.
- **Nadelen:** een review is een afspraak, geen slot. Iedereen met schrijfrechten kan in een private repository zelf mergen. Geen e-mailsupport.
- **Past bij:** een duo of een klein team waarin iedereen elkaar vertrouwt en voorstellen samen bespreekt.

### Team

- **Voordelen:** je kunt een review verplicht maken, per map vastleggen wie goedkeurt (code owners) en `main` beschermen. Lage prijs per persoon.
- **Nadelen:** je betaalt voor elk lid, ook voor wie alleen leest. Nog geen inloggen via de bedrijfsaccount: bij uitdienst haal je iemand met de hand uit de organisatie.
- **Past bij:** een team met eigenaren die bewust goedkeuren, of met kennis waarover per vakgebied iemand beslist.

### Enterprise Cloud

- **Voordelen:** inloggen via de bedrijfsaccount, accounts die vanzelf verdwijnen bij uitdienst, uitgebreide auditlog, IP-beperking en data in een vaste regio. Past bij strenge eisen van IT en privacy.
- **Nadelen:** ongeveer vijf keer zo duur als Team, en de inrichting vraagt tijd van IT.
- **Past bij:** een grote organisatie of een organisatie met strenge toegangseisen, vaak al aanwezig.

## Advies per profiel

| Profiel | Advies |
| --- | --- |
| Duo, lichte toegang | Free. Maak jullie allebei eigenaar. |
| Klein team, lichte toegang | Free. Spreek in de review af wie goedkeurt. |
| Klein team, gemiddelde toegang | Begin op Free. Stap over op Team zodra eigenaren verplicht moeten goedkeuren. |
| Klein team, strenge toegang | Team. |
| Grote organisatie | De bestaande Enterprise-omgeving van IT. |

Overstappen kan later altijd. De repositories, teams en geschiedenis blijven gewoon staan.

## Zo begin je

1. Iedereen maakt een eigen GitHub-account en zet tweestapsverificatie aan.
2. Eén persoon maakt de organisatie aan en maakt een tweede persoon eigenaar.
3. Kies het plan uit het advies hierboven.
4. Maak de private kennisrepository en geef de juiste mensen toegang.

De stappen met commando's staan in [GitHub inrichten voor gedeelde kennis](#instructie-github-inrichten). Bij strenge toegang volg je daarna [Strenge toegang inrichten in GitHub](#instructie-github-strenge-toegang).

## Bronnen

- [GitHub's plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans)
- [Types of GitHub accounts](https://docs.github.com/en/get-started/learning-about-github/types-of-github-accounts)
- [GitHub pricing](https://github.com/pricing)
