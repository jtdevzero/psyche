// Krízisblokk angolul és németül (10.25). Nem validált fordítás; a magyar 116-123 „(Hungary)” / „(Ungarn)” jelöléssel szerepel.
// A src/features/crisis.mjs csak en/de nyelven tölti be (loadCrisisLang).
export const CRISIS_I18N={
 en:{title:'You are not alone with this',aria:'Support and help',
  lead:{'self-harm':'If you are having thoughts of hurting yourself, or thoughts that it would be better to be dead, you do not have to stay alone with them.',
   'severe-mood':'The result shows a frequency of symptoms that points to severe low mood. This is not a diagnosis, but it is worth talking to a professional about it.',
   'substance':'The result points to a risky pattern of alcohol use. This is not a diagnosis, but it is worth talking it over with a professional.',
   'dissociation':'Your average reaches the value of 30 used for screening dissociative experiences. This is not a diagnosis, only a signal: many things can cause it, and the Hungarian translation is not validated. It is worth talking it over with a professional.'},
  lead_t:{'self-harm':"The client's answer points to thoughts of self-harm or a wish to be dead. The score alone is not a risk assessment.",
   'severe-mood':'The score indicates a heavy symptom burden. The score does not replace a clinical assessment.',
   'substance':'The score points to risky alcohol use. The score does not replace a clinical assessment.',
   'dissociation':'The average reaches the value of 30 used for screening with the DES-II. This is not a diagnosis, and the Hungarian translation is not validated. The score does not replace a clinical assessment.'},
  self:(h,n,e,l)=>`<p>You can ask for help today. The <strong>${h}</strong> (the Hungarian mental first aid helpline) can be reached on <strong>${n} (Hungary)</strong>, ${l}. If you are in immediate danger, or you are afraid you will hurt yourself, call <strong>${e}</strong>. If you are outside Hungary, call your local emergency number (112 in the EU).</p><p>Talk to your family doctor, a psychologist or a psychiatrist as well. If there is someone you trust, tell them how you feel.</p>`,
  therapist:(h,n,e,l)=>`<p>Consider talking it through directly, reviewing the safety plan and taking the necessary professional steps. Available to the client: ${h}: <strong>${n} (Hungary)</strong> (${l}); in immediate danger: <strong>${e}</strong>. If the client is outside Hungary, the local emergency number applies (112 in the EU).</p>`,
  hours:'free of charge, around the clock'},
 de:{title:'Du bist damit nicht allein',aria:'Unterstützung und Hilfe',
  lead:{'self-harm':'Wenn du daran denkst, dir etwas anzutun, oder Gedanken hast, dass es besser wäre, tot zu sein, musst du damit nicht allein bleiben.',
   'severe-mood':'Das Ergebnis zeigt eine Häufigkeit von Beschwerden, die auf eine schwere gedrückte Stimmung hinweist. Das ist keine Diagnose, aber es lohnt sich, mit einer Fachperson darüber zu sprechen.',
   'substance':'Das Ergebnis weist auf ein riskantes Muster beim Alkoholkonsum hin. Das ist keine Diagnose, aber es lohnt sich, mit einer Fachperson darüber zu sprechen.',
   'dissociation':'Dein Durchschnitt erreicht den Wert 30, der zum Screening dissoziativer Erlebnisse verwendet wird. Das ist keine Diagnose, nur ein Hinweis: Vieles kann die Ursache sein, und die ungarische Übersetzung ist nicht validiert. Es lohnt sich, mit einer Fachperson darüber zu sprechen.'},
  lead_t:{'self-harm':'Die Antwort der Klientin oder des Klienten weist auf Gedanken an Selbstverletzung oder einen Todeswunsch hin. Der Punktwert allein ist keine Risikoeinschätzung.',
   'severe-mood':'Der Punktwert zeigt eine hohe Symptombelastung an. Er ersetzt keine klinische Beurteilung.',
   'substance':'Der Punktwert weist auf riskanten Alkoholkonsum hin. Er ersetzt keine klinische Beurteilung.',
   'dissociation':'Der Durchschnitt erreicht den Wert 30, der beim DES-II zum Screening verwendet wird. Das ist keine Diagnose, und die ungarische Übersetzung ist nicht validiert. Der Punktwert ersetzt keine klinische Beurteilung.'},
  self:(h,n,e,l)=>`<p>Du darfst dir heute Hilfe holen. Die <strong>${h}</strong> (ungarische Telefonseelsorge für seelische Erste Hilfe) ist unter <strong>${n} (Ungarn)</strong> erreichbar, ${l}. Wenn du in akuter Gefahr bist oder fürchtest, dir etwas anzutun, ruf die <strong>${e}</strong> an. Wenn du dich außerhalb Ungarns befindest, wähle die örtliche Notrufnummer (in der EU 112).</p><p>Sprich auch mit deiner Hausärztin oder deinem Hausarzt, einer Psychologin, einem Psychologen oder einer Psychiaterin, einem Psychiater. Wenn es einen Menschen gibt, dem du vertraust, erzähl ihm, wie es dir geht.</p>`,
  therapist:(h,n,e,l)=>`<p>Erwäge ein direktes Gespräch, die Durchsicht des Sicherheitsplans und die nötigen fachlichen Schritte. Für die Klientin oder den Klienten erreichbar: ${h}: <strong>${n} (Ungarn)</strong> (${l}); bei akuter Gefahr: <strong>${e}</strong>. Befindet sich die Person außerhalb Ungarns, gilt die örtliche Notrufnummer (in der EU 112).</p>`,
  hours:'kostenlos, rund um die Uhr'}
}
