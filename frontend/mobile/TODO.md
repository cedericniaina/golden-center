# TODO — Audit UI / Mobile

> Mis à jour le 2026-12-06.
> Voir `ROLLBACK.md` pour annuler les correctifs de cette session.

---

## ✅ Corrigé dans cette session

- [x] **4. `Button` — `View`/`Svg` dans `<Text>`**
      Un `title` non-string est maintenant rendu tel quel (plus d'imbrication invalide).
- [x] **5. `Card` — bouton « + »**
      Utilise `cardButton + cardPlusIcon` en mode carte, `listButton` en mode liste.
      Suppression du `""` dans le tableau de styles et de `listPlusIcon` inutile.
- [x] **6. `Input.label` transmis au `TextInput`**
      `label` est maintenant destructuré : il n'est plus envoyé au natif.
- [x] **8. `CategoryItem` — contenu qui déborde**
      `padding: 10`, `minHeight: 90`, `gap: 4`, icône en `minHeight: 37`.
- [x] **9. `Card` — largeurs fixes du mode liste**
      `listActionBox` / `listTextTitle` ne sont plus figés en `140` / `120` ;
      `flex`, `minWidth: 0`, `flexShrink` et `gap` à la place.
- [x] **10. « unknown » → `N/A`**
- [x] **15. Dimensions uniformisées**
      `Hero` utilise `useWindowDimensions()` comme `Card` ; `MOBILE()` n'est plus utilisé.
- [x] **17. Fichier mort supprimé**
      `src/components/sections/CategorySection.tsx` (et le dossier vide).
- [x] **19. Type d'image**
      `Card` et `Hero` acceptent `ImageSource | string | number`
      (compatible `require(...)` et URL distante).
- [x] **20. Thème centralisé**
      Création de `src/constants/theme.ts` (`colors`, `spacing`), remplacement de
      toutes les couleurs en dur, `userInterfaceStyle: "light"`, splash et icône
      Android dans la palette crème.

Déjà corrigés avant cette session (vérifiés) :
- [x] **2.** `-card` → `card` dans `Card.tsx`.
- [x] **3.** `customStyle` n'est plus écrasé par `btnDefault` dans `Button.tsx`.
- [x] **11.** `Hero.btnAction` est bien branché sur `Button.pressEvent`.

> ⚠️ L'écran `src/app/test/index.tsx` est une **démo**. Ses « erreurs » de mise en page
> sont volontairement conservées (choix du propriétaire du projet).

---

## 🔴 À faire — Bugs / décisions

### [ ] 7. `TabName` ne correspond pas aux onglets réellement affichés
`src/components/navigation/BottomNavigationBar.tsx` déclare `"Recherche"` et
`"Paramètres"`, mais `tabs` n'affiche que Accueil / Explorer / Panier / Profil.
`SideBar` propose Recherche + Paramètres, donc `setActiveTab(screen as TabName)`
peut sélectionner un onglet inexistant (aucun onglet actif visuellement).

**Pistes :**
- Dériver `TabName` de `tabs` : `type TabName = (typeof tabs)[number]["name"]`.
- Ou ajouter les deux onglets manquants à `tabs`.
- Ou retirer Recherche + Paramètres de `SideBar`.
- Supprimer le cast `as TabName` dans `test/index.tsx`.

### [ ] 12. Double en-tête / double safe-area
`src/app/_layout.tsx` : `<Stack />` affiche le header natif.
`src/app/test/index.tsx` : ajoute son propre header + `SafeAreaView edges={["top"]}`.

**Piste :** `screenOptions={{ headerShown: false }}` dans le `Stack`, ou retirer
la safe-area locale / le header manuel de l'écran de test.

### [ ] 13. `BottomNavigationBar` sans inset bas
Sur iPhone avec home indicator, les libellés peuvent être masqués.
**Piste :** `useSafeAreaInsets()` ou `SafeAreaView edges={["bottom"]}`.

### [ ] 14. `src/app/index.tsx` — provider et StatusBar redondants
- `SafeAreaProvider` dans un écran alors qu'Expo Router en fournit déjà un.
- `StatusBar` importé de `react-native` au lieu de `expo-status-bar`.

**Piste :** utiliser `import { StatusBar } from "expo-status-bar";` et retirer
le `SafeAreaProvider` local.

### [ ] 18. Script npm cassé
`package.json` : `"reset-project": "node ./scripts/reset-project.js"` alors que
le dossier `scripts/` n'existe pas.
**Piste :** recréer le script ou retirer l'entrée.

### [ ] Dépendances non alignées avec le SDK Expo
`npx expo-doctor` signale 7 paquets en retard :
`expo`, `@expo/ui`, `expo-web-browser`, `expo-router`, `expo-image`,
`expo-splash-screen`, `expo-glass-effect`.

**Piste :**
```bash
npx expo install --check
npx expo install --fix
```

---

## 🟠 Dette / incohérences restantes

- [ ] `src/constants/Mobile.tsx` n'est plus utilisé (depuis le passage de `Hero`
      à `useWindowDimensions`). À supprimer ou à réutiliser volontairement.
- [ ] `Card` mode carte : `width / 2.3` n'est pas plafonné → très large sur tablette.
      Envisager `Math.min(width / 2.3, 220)` ou une prop `cardWidth?: number`.
- [ ] `Hero` : `heroBox.width: "100%"` + `width / 1.1` : vérifier le rendu sur très
      petits écrans (< 320 px).
- [ ] `Card` : `cardImage` utilise `width: "auto"` ; préférer `alignSelf: "stretch"`.
- [ ] `Search` réimplémente un `TextInput` au lieu de réutiliser `Input`.
- [ ] `BottomNavigationBar` et `SideBar` utilisent des glyphes texte (`⌂`, `◎`…)
      alors que le reste du projet utilise `lucide-react-native`.
- [ ] Accessibilité : ajouter `accessibilityLabel` aux boutons icônes de `Card`
      (Save / Plus / Heart) et à `Button`.
- [ ] Tests : `app/test` est une démo visuelle ; ajouter `jest-expo` +
      `@testing-library/react-native` pour de vrais tests unitaires.
- [ ] `Dropdown` : utiliser `setOpen(prev => !prev)` et rendre le menu scrollable
      si beaucoup d'options.
- [ ] Nettoyer les commentaires morts (`// borderRadius: 10`,
      `// backgroundColor: "purple"`, etc.).
- [ ] Dépendances probablement inutilisées : `@expo/ui`, `@tanstack/react-form`,
      `@tanstack/react-query`, `zod`, `expo-device`, `expo-font`, `expo-symbols`,
      `expo-web-browser`, `expo-glass-effect`. À vérifier avant suppression.

---

## 🟡 Suggestions

- [ ] Ajouter `"typecheck": "tsc --noEmit"` dans les scripts `package.json`.
- [ ] Créer un composant `Screen`/`Page` commun (header + safe-area + scroll)
      pour éviter la duplication entre écrans.
- [ ] Utiliser `spacing` de `theme.ts` dans les styles (marges/paddings) pour
      finir la centralisation.
- [ ] Documenter les tailles de police dans `theme.ts` (`fontSizes`).
- [ ] Envisager `expo-status-bar` partout et `react-native-safe-area-context`
      de façon cohérente.

---

## 📘 Note — `...props` (rest operator)

`...props` récupère **toutes les props non explicitement destructurées** :

```tsx
function Input({ error, style, ...props }: InputProps) {
  // props = { label, placeholder, value, onChangeText, ... }
}
```

Si `label` n'est pas extrait, `<TextInput {...props}>` l'envoie à la vue native
alors que ce n'est pas une prop native de `TextInput`. La correction consiste à
écrire `function Input({ error, style, label, ...props })` pour que `label` soit
consommé par le composant et **retiré** de `props`.
