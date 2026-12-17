#!/usr/bin/env bash
# Vérifie les règles de la base Supabase de MOKATI SOUKI, sans rien y ajouter.
# À lancer depuis la racine du projet : bash plugins/mokati-souki/skills/securite-avant-lancement/verifier-supabase.sh
set -u
APP="${1:-livrable-final/app.js}"
URL=$(grep -oE 'SUPABASE_URL = "[^"]+"' "$APP" | cut -d'"' -f2)
KEY=$(grep -oE 'SUPABASE_KEY = "[^"]+"' "$APP" | cut -d'"' -f2)
if [ -z "$URL" ] || [ -z "$KEY" ]; then echo "Adresse ou clé Supabase introuvable dans $APP"; exit 1; fi
case "$KEY" in *secret*|*service_role*) echo "ALERTE : la clé dans $APP ressemble à une clé secrète !"; exit 1;; esac
R="$URL/rest/v1"
H=(-H "apikey: $KEY" -H "Content-Type: application/json")

code() { curl -s -o /tmp/mokati_rep.txt -w "%{http_code}" "$@"; }
ligne() { printf '%-48s %s\n' "$1" "$2"; }

c=$(code "${H[@]}" "$R/liste_attente?select=id&limit=1")
if [ "$c" = "526" ] || grep -q hibernation /tmp/mokati_rep.txt 2>/dev/null; then
  ligne "Projet Supabase réveillé" "NON : en veille. Relancer dans 1 minute ; si ça dure, Restore project dans Supabase"; exit 2
fi
ligne "Projet Supabase réveillé" "OUI (code $c)"

lecture() { c=$(code "${H[@]}" "$R/$1?select=*&limit=1"); b=$(cat /tmp/mokati_rep.txt)
  if [ "$c" -ge 400 ] || [ "$b" = "[]" ]; then ligne "Lecture publique de $1 refusée" "OK"; else ligne "Lecture publique de $1" "PROBLÈME : $b"; fi; }
lecture liste_attente
lecture candidatures_fondateurs

c=$(code -X PATCH "${H[@]}" "$R/liste_attente?id=eq.-1" -d '{"ville":"x"}')
[ "$c" -ge 400 ] && ligne "Modification refusée" "OK ($c)" || ligne "Modification" "À VÉRIFIER (code $c)"
c=$(code -X DELETE "${H[@]}" "$R/candidatures_fondateurs?id=eq.-1")
[ "$c" -ge 400 ] && ligne "Suppression refusée" "OK ($c)" || ligne "Suppression" "À VÉRIFIER (code $c)"

LONG=$(printf 'a%.0s' $(seq 1 200))
c=$(code -X POST "${H[@]}" "$R/liste_attente" -d "{\"prenom\":\"$LONG\",\"email\":\"t@t\",\"ville\":\"x\",\"consentement\":true}")
[ "$c" -ge 400 ] && ligne "Texte trop long refusé" "OK ($c)" || ligne "Texte trop long" "PROBLÈME : accepté (code $c)"
c=$(code -X POST "${H[@]}" "$R/liste_attente" -d '{"prenom":"","email":"t@t","ville":"x","consentement":false}')
[ "$c" -ge 400 ] && ligne "Inscription sans consentement refusée" "OK ($c)" || ligne "Sans consentement" "PROBLÈME : acceptée (code $c)"
c=$(code -X POST "${H[@]}" "$R/candidatures_fondateurs" -d '{"prenom":"TEST-SECURITE","nom":"TEST-SECURITE","email":"test@exemple.fr","specialite":"x","ville":"x","consentement":true,"statut":"validé"}')
# Si ce test échoue, une ligne « TEST-SECURITE » a été ajoutée : la supprimer dans Supabase > Table Editor.
[ "$c" -ge 400 ] && ligne "Statut « validé » forcé refusé" "OK ($c)" || ligne "Statut forcé" "PROBLÈME : accepté (code $c)"
