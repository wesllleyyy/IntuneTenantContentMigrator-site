'use strict';
const dictionary={
 "ITCM — Multi-tenant Intune migration for MSPs": "ITCM — Intune-migratie voor MSP’s",
 "Skip to content": "Naar de inhoud",
 "Support matrix": "Ondersteuning",
 "Changelog": "Wijzigingen",
 "Private preview": "Besloten preview",
 "Intune Tenant Content Migrator · For MSPs": "Intune Tenant Content Migrator · Voor MSP’s",
 "One source.": "Eén bron.",
 "Many tenants.": "Veel tenants.",
 "One batch.": "Eén batch.",
 "Select your Intune apps, scripts and policies once. Copy them to multiple customer tenants in a single batch and review results for each customer. Assignments stay off.": "Kies je Intune-apps, scripts en beleidsregels één keer. Kopieer ze in één batch naar meerdere klanttenants en bekijk het resultaat per klant. Toewijzingen blijven uit.",
 "Try a multi-tenant batch": "Probeer een batch",
 "Check support": "Bekijk ondersteuning",
 "Windows desktop app": "Windows-app",
 "Delegated access": "Gedelegeerde toegang",
 "Configuration types": "Configuratietypen",
 "Stable types": "Stabiele typen",
 "Preview types": "Previewtypen",
 "Assignments copied": "Toewijzingen gekopieerd",
 "Enable JavaScript for the demo, gallery controls and support matrix.": "Schakel JavaScript in voor de demo, galerij en zoekfilters.",
 "Inside the app": "In de app",
 "See the migration workspace": "Bekijk de migratiewerkplek",
 "Illustrations of the Windows interface with fictional data. The desktop interface is in Dutch.": "Illustraties van de Windows-app met fictieve gegevens. De voorbeelden tonen de Nederlandse interface.",
 "02   Profiles": "02   Profielen",
 "03   Reports": "03   Rapporten",
 "Expand ↗": "Vergroten ↗",
 "Choose one source and multiple customers": "Kies één bron en meerdere klanten",
 "Check the signed-in account and select the tenants that should receive a copy.": "Controleer het aangemelde account en selecteer de tenants die een kopie moeten krijgen.",
 "Close ×": "Sluiten ×",
 "Interactive demo": "Interactieve demo",
 "Try a multi-tenant migration": "Probeer een migratie naar meerdere tenants",
 "Start with three objects and three customers. ITCM processes the selected tenants one at a time in a single batch. This browser simulation never connects to Microsoft Graph.": "Begin met drie objecten en drie klanten. ITCM verwerkt de geselecteerde tenants één voor één in dezelfde batch. Deze simulatie draait in je browser zonder verbinding met Microsoft Graph.",
 "Customer tenants": "Klanttenants",
 "Contoso Lab · Same tenant": "Contoso Lab · Zelfde tenant",
 "Source content · Contoso Lab": "Broninhoud · Contoso Lab",
 "Windows baseline": "Windows-baseline",
 "Company browser": "Bedrijfsbrowser",
 "Win32 application": "Win32-app",
 "Device inventory": "Apparaatinventaris",
 "Inventory policy · Preview": "Inventarisbeleid · Preview",
 "Batch overview": "Batchoverzicht",
 "Review plan →": "Plan controleren →",
 "Reset": "Opnieuw",
 "What can you migrate?": "Wat kun je migreren?",
 "These 30 configuration types sit alongside app, platform script and remediation workflows. Support varies by subtype and dependency.": "Naast apps, platformscripts en remediations zijn er 30 configuratietypen. De mogelijkheden verschillen per subtype en afhankelijkheid.",
 "Stable": "Stabiel",
 "Established ITCM handler. Check the limits for your object.": "Bestaande ITCM-functie. Controleer de beperkingen per object.",
 "Tested offline with sample data. Live Intune acceptance is pending.": "Offline getest met fictieve data. Praktijktests in Intune volgen nog.",
 "All": "Alle",
 "Show all types ↓": "Alle typen tonen ↓",
 "Development roadmap": "Ontwikkelplanning",
 "Private preview 5.0": "Besloten preview 5.0",
 "The Windows app is in private testing. There is no public download or release date.": "De Windows-app zit in een besloten testfase. Er is nog geen openbare download of releasedatum.",
 "01   Complete": "01   Afgerond",
 "Offline checks": "Offline controles",
 "Windows checks cover ten WPF windows, the existing unit suite and simulated export and import for all 23 preview types.": "De Windows-tests omvatten tien WPF-vensters, de bestaande unittests en gesimuleerde export en import voor alle 23 previewtypen.",
 "02   Next": "02   Volgende stap",
 "Live Intune testing": "Testen in Intune",
 "Verify permissions, returned settings, cross-tenant references and recovery in test tenants. Check existing workflows for regressions.": "Controleer rechten, teruggelezen instellingen, verwijzingen en herstel in testtenants. Test ook bestaande processen opnieuw.",
 "03   Planned": "03   Gepland",
 "Review each type": "Beoordeling per type",
 "Use live results to decide which types can move to Stable. Document remaining limits for each supported platform.": "Praktijktests bepalen welke typen stabiel zijn. We leggen resterende beperkingen per platform vast.",
 "What changed in v5": "Wat is er nieuw in v5?",
 "Latest changes": "Laatste wijzigingen",
 "Verify new preview objects": "Nieuwe previewobjecten controleren",
 "ITCM reads back submitted fields and flags differences for review. It checks dependency IDs per destination and stops when a required reference is ambiguous.": "ITCM leest verzonden velden terug en meldt afwijkingen. De app controleert afhankelijkheden per doeltenant en stopt bij onduidelijke verwijzingen.",
 "Workspace": "Werkplek",
 "Find failed imports faster": "Mislukte imports sneller vinden",
 "Search reports by object or tenant, show only failed actions and inspect available Graph error details. Shorter local export paths help with long profile names.": "Zoek op object of tenant, filter op fouten en bekijk de beschikbare Graph-details. Kortere lokale exportpaden helpen bij lange profielnamen.",
 "Copy within a tenant": "Kopiëren binnen één tenant",
 "Give supported copies a unique name. Manage tenant settings and package locations in one private configuration file, with sign-in state stored separately.": "Geef ondersteunde kopieën een unieke naam. Beheer tenants en pakketlocaties in één privéconfiguratie. Aanmeldgegevens blijven apart.",
 "Independent project. Not affiliated with or endorsed by Microsoft.": "Onafhankelijk project zonder banden met of goedkeuring van Microsoft.",
 "Back to top ↑": "Naar boven ↑",
 "One source tenant feeds three customer tenants in one batch.": "Eén bron levert één batch voor drie klanten.",
 "Contoso Lab as source with Northwind, Fabrikam and Adventure Works selected": "Contoso Lab met Northwind, Fabrikam en Adventure Works",
 "Select configuration profiles": "Selecteer configuratieprofielen",
 "Compare platforms and setting counts before reviewing the proposed copies.": "Vergelijk platformen en aantallen instellingen en controleer de kopieën.",
 "Two Windows profiles selected in the configuration list": "Twee Windows-profielen geselecteerd",
 "Inspect the batch results": "Bekijk de resultaten",
 "Filter failed actions and inspect the server message. The error in this example is fictional.": "Filter op mislukte acties en bekijk de servermelding. De fout is fictief.",
 "Report with one successful import and one example HTTP 400 error": "Eén geslaagde import en een fictieve HTTP 400-fout",
 "Interface illustration": "Illustratie van het scherm",
 "Enlarge current illustration": "Illustratie vergroten",
 "Previous illustration": "Vorige illustratie",
 "Next illustration": "Volgende illustratie",
 "Expanded illustration": "Vergrote illustratie",
 "Close illustration": "Illustratie sluiten",
 "Search configuration types": "Configuratietypen zoeken",
 "Search e.g. ADMX, compliance, update…": "Zoek op ADMX, compliance, update…",
 "Filter by support level": "Filter op ondersteuning",
 "Read-only drift detection": "Drift opsporen zonder wijzigingen",
 "In development": "In ontwikkeling",
 "Compare a reference tenant with multiple customers. Review individual differences and record temporary exceptions for specific values. Rescan after manual fixes.": "Vergelijk een referentietenant met meerdere klanten. Bekijk verschillen per instelling en leg tijdelijk een uitzondering vast voor specifieke waarden. Scan opnieuw na handmatig herstel.",
 "Illustrations of the Windows interface with fictional data. These examples use the Dutch interface.": "Illustraties van de Windows-app met fictieve gegevens. De voorbeelden tonen de Nederlandse interface.",
 "Review individual settings and any reusable dependencies in the destination.": "Controleer elke instelling en herbruikbare afhankelijkheden in de doeltenant.",
 "Check the baseline template and platform before copying an endpoint security policy.": "Controleer de baselinesjabloon en het platform voor het kopiëren.",
 "Custom ADMX-backed profiles depend on the correct definitions being available.": "Aangepaste ADMX-profielen vereisen de juiste definities.",
 "Uses the ADMX import and recovery workflow. Renaming a file does not create a new ADMX identity.": "Gebruikt ADMX-import en herstel. Een andere bestandsnaam geeft geen nieuwe ADMX-identiteit.",
 "Check platform-specific values and any references to tenant resources.": "Controleer platformwaarden en verwijzingen naar tenantbronnen.",
 "Verify the reusable setting and its references before deploying related policies.": "Controleer de herbruikbare instelling en verwijzingen vóór uitrol.",
 "App targeting depends on the platform and supported app identifiers. Group assignments stay off.": "Appselectie hangt af van platform en ondersteunde app-ID’s. Groepstoewijzingen blijven uit.",
 "Include referenced scripts and notification templates in the same migration. Cross-tenant CC group references block creation.": "Neem gekoppelde scripts en meldingssjablonen mee. CC-groepen uit een andere tenant blokkeren aanmaak.",
 "Check nested settings and counts. Empty or incomplete settings are rejected.": "Controleer geneste instellingen en aantallen. Lege of onvolledige instellingen worden geweigerd.",
 "Check script content, version and execution context. Read-back may take time.": "Controleer inhoud, versie en uitvoeringscontext. Teruglezen kan tijd kosten.",
 "Copies the filter rule and platform without applying assignments.": "Kopieert de filterregel zonder toewijzingen.",
 "Review the enrollment experience and language. Device associations are excluded.": "Controleer taal en OOBE. Apparaatkoppelingen en managementServiceAppId gaan niet mee.",
 "Default profiles are excluded. Selected apps need verified destination IDs across tenants.": "Standaardprofielen vallen buiten de selectie. Controleer doel-ID’s van geselecteerde apps.",
 "Only supported platform and device-limit restrictions. Default profiles and priority ordering are excluded.": "Alleen ondersteunde platform- en apparaatlimieten. Geen standaardprofielen of prioriteitsvolgorde.",
 "Check Windows and iOS separately. Pause and rollback state are excluded.": "Controleer Windows en iOS apart. Pauze- en terugdraaistatus gaan niet mee.",
 "Verify the target release and rollout options. Server-generated support dates are excluded.": "Controleer doelversie en uitrolopties. Door de server aangemaakte supportdatums gaan niet mee.",
 "Review expedited update settings and restart timing.": "Controleer versnelde updates en het herstartmoment.",
 "Compare the configured update options, including hotpatch where available.": "Vergelijk updateopties, inclusief hotpatch waar beschikbaar.",
 "Check approval mode. Device inventory and individual driver approvals are excluded.": "Controleer de goedkeuringsmodus. Geen apparaatinventaris of afzonderlijke goedkeuringen.",
 "Verify the number of settings and all pages of results.": "Controleer het aantal instellingen en alle resultaatpagina’s.",
 "Requires file name and content. Check the OEM format before use.": "Bestandsnaam en inhoud zijn vereist. Controleer het OEM-formaat.",
 "OEMConfig is excluded. Cross-tenant app references require a verified mapping or a unique exact app identity.": "Geen OEMConfig. Verwijzingen vereisen een geverifieerde koppeling of unieke app-identiteit.",
 "Selected public iOS and Android apps can use their platform identifiers. Other bindings may require the same tenant.": "Openbare iOS- en Android-apps kunnen hun platform-ID gebruiken. Andere koppelingen vereisen soms dezelfde tenant.",
 "Only supported item types with verified references can move between tenants. Check final processing in Intune.": "Alleen ondersteunde items met gecontroleerde verwijzingen. Controleer de verwerking in Intune.",
 "Custom tags only. Creating a tag does not automatically apply it to other objects.": "Alleen eigen tags. De tag wordt niet automatisch toegepast.",
 "Check each localized message and the default language.": "Controleer het onderwerp, de inhoud en de standaardtaal van elk bericht.",
 "Custom profiles only. Check logos, images and colors in the destination.": "Alleen aangepaste profielen. Controleer logo’s, afbeeldingen en kleuren.",
 "Check title, body, acceptance message and language. Acceptance history stays in the source.": "Controleer titel, tekst, acceptatiemelding en taal. Acceptatiegeschiedenis blijft bij de bron.",
 "Copies category details without changing device associations.": "Kopieert de categorie zonder apparaatkoppelingen te wijzigen.",
 "Custom role definitions only. Role assignments, members and built-in roles are excluded.": "Alleen eigen rollen. Geen roltoewijzingen, leden of ingebouwde rollen.",
 "Simulated results": "Gesimuleerde resultaten",
 "New copy": "Nieuwe kopie",
 "Unassigned": "Niet toegewezen",
 "Review": "Controleren",
 "Imported": "Geïmporteerd",
 "Select at least one tenant.": "Selecteer minstens één tenant.",
 "Select at least one object.": "Selecteer minstens één object.",
 "One batch. Assignments stay off. Changing the selection resets the plan.": "Eén batch. Toewijzingen blijven uit. Als je de selectie wijzigt, begint het plan opnieuw.",
 "Check each destination and name. This example assumes all dependencies are available.": "Controleer elke bestemming en naam. In dit voorbeeld zijn alle afhankelijkheden beschikbaar.",
 "Simulate batch →": "Batch simuleren →",
 "Edit selection": "Selectie wijzigen",
 "Show fewer types ↑": "Minder typen tonen ↑",
 "Show all 30 types ↓": "Alle 30 typen tonen ↓",
 "No matches. Try another term or select All.": "Geen resultaten. Kies Alle of probeer een ander zoekwoord."
};
function preference(key,fallback){
  try{return localStorage.getItem('itcm.'+key)||fallback}catch{return fallback}
}
function savePreference(key,value){
  try{localStorage.setItem('itcm.'+key,value)}catch{}
}
let dutch=preference('language','en')==='nl';
const tr=text=>dutch && Object.hasOwn(dictionary,text)?dictionary[text]:text;
const language=document.getElementById('language'),theme=document.getElementById('theme');
function setTheme(mode){
  document.documentElement.dataset.theme=mode;
  const light=mode==='light';
  theme.textContent=light?'☾':'☀';
  theme.title=light?(dutch?'Donker thema':'Dark mode'):(dutch?'Licht thema':'Light mode');
  theme.setAttribute('aria-label',theme.title);
  document.querySelector('meta[name=theme-color]').content=light?'#f5f8fc':'#090f1d';
}
const edits=[];
const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){
  const node=walker.currentNode,original=node.data,key=original.trim();
  if(Object.hasOwn(dictionary,key))edits.push(()=>node.data=original.replace(key,tr(key)));
}
for(const el of document.querySelectorAll('[alt],[aria-label],[placeholder]')){
  for(const name of ['alt','aria-label','placeholder']){
    const orig=el.getAttribute(name);
    if(orig && Object.hasOwn(dictionary,orig))edits.push(()=>el.setAttribute(name,tr(orig)));
  }
}
function applyLanguage(){
  document.documentElement.lang=dutch?'nl':'en';
  language.textContent=dutch?'EN':'NL';
  language.lang=dutch?'en':'nl';
  language.title=dutch?'English':'Nederlands';
  language.setAttribute('aria-label',language.title);
  edits.forEach(edit=>edit());
  setTheme(document.documentElement.dataset.theme||preference('theme','dark'));
}
theme.onclick=()=>{
  setTheme(document.documentElement.dataset.theme==='light'?'dark':'light');
  savePreference('theme',document.documentElement.dataset.theme);
};
applyLanguage();
