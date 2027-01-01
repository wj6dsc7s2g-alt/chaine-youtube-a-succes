"""Génère 3-script.md, 4-storyboard.md et chapitres.txt depuis film.json + timing.json. Usage : python documents.py <documentaire>"""
import json, sys, re
D = sys.argv[1]; F = json.load(open(D + '/film.json', encoding='utf8')); T = {s['id']: s for s in json.load(open(D + '/timing.json'))['scenes']}
NB = json.load(open(D + '/nombres.json', encoding='utf8'))
def ch(x):
    for k, r in NB: x = re.sub(k, r, x, flags=re.I)
    return x
hm = lambda x: '%02d:%02d' % (int(x) // 60, int(x) % 60); net = lambda x: str(x).replace('*', '').replace('|', '/')
def vis(s):
    p, t = s['p'], s['t']; g = lambda k: net(p.get(k, ''))
    return {
     'Photo': lambda: (f"Archive plein écran : {g('place')}, {g('date')} (`{g('src')}`)", "Zoom lent continu, teinte nuit unifiée ; date et lieu montent" + (' ; chiffres : ' + ', '.join(f"{x['t']} {x['l']}" for x in p['stats']) if 'stats' in p else '') + (' ; mots un par un : ' + ', '.join(p['words']) if 'words' in p else '')),
     'City': lambda: (f"Ville des années 1920 : {g('title')}", 'Les fenêtres s’allument une à une, voitures, antenne radio ; mots : ' + ', '.join(p['words'])),
     'Split': lambda: (f"Écran partagé {p['a']['label']} / {p['b']['label']}", f"Les deux moitiés se croisent, filet émeraude, étiquette « {g('gap')} »"),
     'Stat': lambda: (f"Chiffre géant : {g('pre')}{str(p['to']).replace('.', ',')}{g('suffix')}. {g('label')}, {g('sub')}", ('Contexte « ' + net(p['avant']['t']) + ' » puis ' if 'avant' in p else '') + 'compteur, trait qui se déploie' + (', flèche dessinée' if 'dir' in p else '') + (', planisphère en fond' if 'map' in p else '')),
     'Key': lambda: ('Phrase clé : ' + ' / '.join(map(net, p['lines'])), 'Mots révélés un à un, mot clé souligné' + (', étiquettes barrées en rouge' if 'tags' in p else '')),
     'Intro': lambda: ('Logo Capital Insight et signature', 'La barre monte, le C se trace, le nom se révèle'),
     'Outro': lambda: ('Fin : prochain documentaire, abonnement, 2 emplacements vidéo', 'Apparitions échelonnées, 10 s libres pour les éléments de fin YouTube'),
     'Cycle': lambda: ('Le cycle en cinq actes (motif conducteur)', "L'anneau se parcourt, l'acte en cours s'allume" + (', « Le calme » au centre' if p.get('calm') else '')),
     'Timeline': lambda: ('Frise : ' + ' → '.join(net(i['y']) for i in p['items']), 'La ligne avance à chaque phrase'),
     'Chapter': lambda: (f"Titre de partie {g('n')} : {g('title')}", 'Grand chiffre en contour, titre révélé'),
     'Line': lambda: (f"Courbe : {g('title')} ({g('unit')})", 'Tracé progressif calé sur la voix' + (f", compteur {net(p['big'].get('pre',''))}{p['big']['to']}{net(p['big'].get('suffix',''))}" if 'big' in p else '') + (f", étiquette « {net(p['tag']['t'])} »" if 'tag' in p else '')),
     'Bars': lambda: (f"Barres : {g('title')}", 'Barres et compteurs montent ensemble, une seule barre colorée' + (f", étiquette « {net(p['tag']['t'])} »" if 'tag' in p else '')),
     'Margin': lambda: ("Schéma : 10 $ d'apport, 90 $ empruntés", 'La valeur monte puis baisse de 10 % ; la mise double puis disparaît'),
     'Loop': lambda: (f"Boucle : {g('title')} ({' → '.join(p['nodes'])})", 'Un maillon par phrase, puis la boucle tourne seule'),
     'Flow': lambda: (f"Mécanisme : {' → '.join(x['t'] for x in p['steps'])}", f"Étapes enchaînées, tampon « {g('stamp')} »"),
     'Map': lambda: (f"Planisphère : {g('title')}", 'Les flux partent de New York, ville après ville'),
     'Leverage': lambda: (f"{p['n']} carrés d'actifs, 1 seul de fonds propres", 'Remplissage carré par carré, puis le carré vert disparaît'),
     'Crisis': lambda: (f"{g('date')} : {g('title')}", 'Le nœud central vire au rouge, onde de choc, les liens entre banques se coupent'),
     'Trio': lambda: ('Trois chiffres : ' + ', '.join(f"{i['l']} {i['to']}{i['suffix']}" for i in p['items']), 'Un compteur par phrase'),
     'Overlay': lambda: (f"Deux courbes superposées : {g('title')}", 'Tracé commun, arrêt, puis divergence'),
     'Compare': lambda: (f"Deux colonnes : {p['a']['t']} / {p['b']['t']}", 'Lignes révélées par paires'),
     'Lessons': lambda: ('Trois réflexes à garder', "La leçon en cours s'allume"),
     'Pie': lambda: (f"Anneau : {g('title')} ({', '.join(str(i['v']) + ' % ' + i['l'] for i in p['items'])})", 'L’anneau se remplit, part principale en émeraude'),
     'Wealth': lambda: (f"Barres horizontales : {g('title')}", 'Les barres s’allongent, compteurs'),
     'Quote': lambda: (f"Citation : « {g('t')} » {g('who')}", 'Texte révélé mot à mot, auteur et date'),
     'Compte': lambda: (f"Écran de compte : {g('nom')}", 'Le solde passe de zéro au montant, curseur qui clignote' + (f", puis « {g('fin')} »" if 'fin' in p else '')),
     'Etages': lambda: (f"Schéma à deux étages : {g('title')}", 'Banque centrale en haut, banques, public en bas ; les liens se tracent'),
     'Bilan': lambda: (f"Bilan en deux colonnes : {g('title')}", 'Chaque colonne se remplit à sa phrase' + (', puis les deux s’effacent' if p.get('efface') else '')),
     'Achat': lambda: ('Achat d’obligation : fonds, banque, banque centrale', 'Le titre monte vers la banque centrale, la monnaie redescend'),
     'Billet': lambda: ('Billet fictif dont les zéros se multiplient', 'Les zéros s’ajoutent un à un'),
     'Deux': lambda: (f"Deux courbes d’épargne : {g('title')}", 'Départ à 20 ans contre 30 ans, écart final chiffré'),
     'Plages': lambda: (f"Plages du pire au meilleur : {g('title')}", 'Les barres se resserrent quand la durée augmente'),
     'Nuee': lambda: (f"Nuée d’entreprises : {g('title')}", 'Une seule case s’éteint, puis un panier où une case s’éteint sans effet'),
     'Ticket': lambda: ('Ticket de caisse : le même panier, avant et après', 'Le ticket s’imprime, les nouveaux prix tombent ligne par ligne' if 'fin' not in p else 'Le ticket revient, face à « ' + ' '.join(map(net, p['fin'])) + ' »'),
     'Suspects': lambda: (f"Tableau des quatre suspects : {g('title')}", 'Cartes posées une à une' if p.get('intro') else f"Une carte s’éclaire, le verdict « {p['verdict']['t']} » est tamponné"),
     'Fonte': lambda: (f"1 000 € en cent cases : {g('title')}", 'Les cases s’éteignent à chaque taux d’inflation'),
     'Addition': lambda: (f"Une facture passe de main en main : {g('title')}", 'La facture saute de l’entreprise au client, puis à l’employeur'),
    }[t]()
SON = {'Chapter': 'Montée, souffle, impact grave', 'Intro': 'Montée, souffle, impact grave', 'Photo': 'Souffle et impact feutré', 'Split': 'Souffle et impact feutré', 'Crisis': 'Montée puis impact fort, pouls maximal', 'Outro': 'La nappe se retire'}
NIV = {'h': 'tension', 'a': 'calme, attente', 'b': 'pouls montant', 'p': 'calme, attente', 'c': 'pouls montant', 'd': 'pouls soutenu', 'e': 'nappe ouverte', 'f': 'suspendu', 'g': 'tension retenue', 'z': 'ampleur finale', 'l': 'plein'}
sc = ['# Script final, prêt à enregistrer', '', f"Durée : {hm(json.load(open(D + '/timing.json'))['total'])}. Les nombres sont écrits en toutes lettres : c'est le texte exact lu par la voix. Une ligne vide correspond à une respiration.", '']
sb = ['# Storyboard scène par scène', '', 'Généré depuis `film.json` et la durée réelle des prises de voix : il correspond exactement à la vidéo. Minutage au format minutes:secondes.', '', '| TIMESTAMP | NARRATION | VISUEL | ANIMATION | MUSIQUE / SON | TRANSITION |', '|---|---|---|---|---|---|']
cp = []
for i, s in enumerate(F):
    z = T[s['id']]; nx = F[i + 1]['t'] if i + 1 < len(F) else None; v, a = vis(s)
    if s['t'] == 'Chapter': sc += ['', f"## {hm(z['start'])}  {s['p']['title']}", '']; cp.append(f"{hm(z['start'])} {s['p']['title']}")
    elif i == 0: sc += ['## 00:00  Accroche', '']; cp.append('00:00 ' + s['chap'])
    elif s['id'] == 'p1': sc += ['', f"## {hm(z['start'])}  La promesse", '']; cp.append(f"{hm(z['start'])} {s['chap']}")
    elif s['id'] == 'z1': sc += ['', f"## {hm(z['start'])}  Conclusion", '']; cp.append(f"{hm(z['start'])} {s['chap']}")
    if s['l']: sc += [' '.join(s['l']), '']
    if s.get('s'): v += '<br>*' + net(s['s']) + '*'
    sb.append(f"| {hm(z['start'])} – {hm(z['start'] + z['dur'])}<br>({z['dur']:.1f} s) | {net(ch(' '.join(s['l']))) or '(sans voix)'} | {v} | {a} | {SON.get(s['t'], 'Souffle léger')} ; {NIV[s['id'][0]]} | {'Volet émeraude' if nx == 'Chapter' else 'Fin' if nx is None else 'Fondu enchaîné 0,35 s'} |")
open(D + '/3-script.md', 'w', encoding='utf8').write('\n'.join(sc) + '\n'); open(D + '/4-storyboard.md', 'w', encoding='utf8').write('\n'.join(sb) + '\n')
f = D + '/8-seo.md'; t = open(f, encoding='utf8').read(); t = re.sub(r'(?s)CHAPITRES\n.*?\n\nSOURCES', lambda m: 'CHAPITRES\n' + '\n'.join(cp) + '\n\nSOURCES', t); open(f, 'w', encoding='utf8').write(t); print('\n'.join(cp))
