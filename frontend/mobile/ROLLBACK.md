# ROLLBACK — Correctifs du 2026-12-06

Ce fichier documente **uniquement les modifications effectuées lors de cette session**
(correctifs 4, 5, 8, 9, 10, 15, 17, 19, 20).

> ⚠️ Important : plusieurs fichiers avaient **déjà** des modifications non commitées
> (travail précédent). `git checkout -- <fichier>` annule **tout** depuis le dernier
> commit, pas seulement mes changements. Utilise `git diff -- <fichier>` avant.

---

## 1. Fichiers créés (à supprimer pour revenir en arrière)

```bash
rm src/constants/theme.ts
rm ROLLBACK.md
rm TODO.md
```

## 2. Fichier supprimé (à restaurer)

```bash
git checkout -- src/components/sections/CategorySection.tsx
```

Le dossier vide `src/components/sections/` peut être recréé automatiquement.

## 3. Fichiers modifiés

### `app.json`
| Avant | Après |
|---|---|
| `"userInterfaceStyle": "automatic"` | `"userInterfaceStyle": "light"` |
| `android.adaptiveIcon.backgroundColor: "#E6F4FE"` | `"#F7F4ED"` |
| `expo-splash-screen.backgroundColor: "#208AEF"` | `"#F7F4ED"` |

### `src/components/ui/Button.tsx`
- Ajout de `import { colors } from "@/constants/theme";`.
- Le titre est maintenant conditionnel (correctif 4) :
  ```tsx
  // Avant
  <Text style={style.btnText} numberOfLines={1} ellipsizeMode="tail">
    {title}
  </Text>

  // Après
  const isTextTitle = typeof title === "string";
  {isTextTitle ? (
    <Text style={style.btnText} numberOfLines={1} ellipsizeMode="tail">
      {title}
    </Text>
  ) : (
    title
  )}
  ```
- **Correctif de centrage des icônes** : quand le titre n'est pas une chaîne
  (icône Save/Plus/Heart, `View` du Hero…), `style.btnContent`
  (`alignItems: "center"`, `justifyContent: "center"`) est ajouté au `Pressable`.
  Sans ça, les SVG se collaient en haut à gauche du bouton.
- Couleurs remplacées par `colors.*` (`border`, `goldDark`, `warning`, `success`,
  `errorStrong`, `surfaceMuted`, `borderDark`).
- JSDoc « Remarques » mise à jour.

### `src/components/layout/Card.tsx`
- Import de `colors` et du type `ImageSource`.
- Type `imagesrc` : `string | { uri: string }` → `ImageSource | string | number`.
- Prix absent : `"unknown"` → `"N/A"` (correctif 10).
- Bouton « + » (correctif 5) :
  ```tsx
  // Avant
  customStyle={[style.cardButton, card ? style.cardPlusIcon : ""]}

  // Après
  customStyle={
    card ? [style.cardButton, style.cardPlusIcon] : style.listButton
  }
  ```
- Mode liste responsive (correctif 9) : suppression de `width: 140`
  (`listActionBox`) et `width: 120` (`listTextTitle`), ajout de `flex: 1`,
  `minWidth: 0`, `flexShrink` et `gap`. Suppression de `listPlusIcon` devenu inutile.
- Couleurs `"white"` → `colors.textOnDark`.
- Fonds ajoutés (demande utilisateur) :
   ```diff
   card: {
     borderWidth: 1,
   + borderColor: colors.border,
   + backgroundColor: colors.surface,
   ...
   cardButton/listButton: {
   + borderColor: colors.goldDark,
   + backgroundColor: colors.gold,
   }
   ```
   Les boutons Save / Plus / Heart ne sont plus transparents, et la carte en mode
   carte a maintenant un fond blanc (`colors.surface`).

### `src/components/layout/Hero.tsx`
- Suppression de `MOBILE()` et de `const mobile = MOBILE();` (correctif 15).
- Ajout de `const { width } = useWindowDimensions();` et de
  `style={[style.hero, { width: width / 1.1 }]}`.
- Type `imagesrc` : `ImageSource | string | number` (correctif 19).
- Couleurs `"white"` → `colors.textOnDark`.
- JSDoc mise à jour.

### `src/components/ui/CategoryItem.tsx`
- Correctif 8 (débordement) :
  ```diff
  - padding: 15,
  - width: 80,
  - height: 70,
  + padding: 10,
  + width: 80,
  + minHeight: 90,
  + gap: 4,
  ```
- `CategoryIcon` : `height: 37` / `padding: "auto"` → `minHeight: 37`,
  `alignItems: "center"`.
- Couleurs par `colors.border` / `colors.surface`.

### `src/components/ui/Badge.tsx`
- Couleurs remplacées par `colors.gold`, `colors.text`, `colors.successSoft`,
  `colors.successText`, `colors.textOnDark`, `colors.neutralSoft`,
  `colors.neutralText`.

### `src/components/ui/Dropdown.tsx`
- Couleurs remplacées par `colors.surface`, `colors.borderLight`, `colors.text`,
  `colors.goldArrow`, `colors.borderSoft`.

### `src/components/ui/Input.tsx`
- Couleurs remplacées par `colors.textSubtle`, `colors.textSecondary`,
  `colors.surface`, `colors.borderLight`, `colors.error`.
- Correctif 6 appliqué (après validation) : `label` est destructuré pour ne plus
  être transmis au `TextInput` natif.
  ```tsx
  // Avant
  export default function Input({ error = false, style, ...props }: InputProps) {
    {props.label && <Text style={styles.textLabel}>{props.label} : </Text>}

  // Après
  export default function Input({
    error = false,
    style,
    label,
    ...props
  }: InputProps) {
    {label && <Text style={styles.textLabel}>{label} : </Text>}
  ```
- JSDoc mise à jour (ajout de `label`).

### `src/components/navigation/BottomNavigationBar.tsx`
- Couleurs remplacées par `colors.surface`, `colors.borderNav`,
  `colors.textSubtle`, `colors.goldText`.

### `src/components/navigation/SideBar.tsx`
- Couleurs remplacées par `colors.text`, `colors.overlay`, `colors.gold`,
  `colors.textOnDark`.

### `src/components/navigation/Search.tsx`
- Couleurs remplacées par `colors.textSubtle`, `colors.surface`,
  `colors.borderSearch`, `colors.text`, `colors.gold`.

### `src/app/test/index.tsx`
- Ajout de `import { colors } from "@/constants/theme";`.
- Ajout d'un tableau `cards` (6 cartes, dont une sans prix → affiche `N/A`).
- Section « Card — mode carte » : `ScrollView horizontal` + `cards.map(...)`
  + `contentContainerStyle={styles.cardRow}` (plus de `View` interne).
- `styles.cardRow` : suppression de `flexWrap: "wrap"`, `alignItems: "center"`,
  `justifyContent: "center"` ; ajout de `alignItems: "flex-start"`.
- Couleurs remplacées par `colors.*`.

---

## 4. Annulation rapide (fichiers suivis)

```bash
git diff -- app.json \
  src/components/ui/Button.tsx \
  src/components/layout/Card.tsx \
  src/components/layout/Hero.tsx \
  src/components/ui/CategoryItem.tsx \
  src/components/ui/Badge.tsx \
  src/components/ui/Dropdown.tsx \
  src/components/ui/Input.tsx \
  src/components/navigation/BottomNavigationBar.tsx \
  src/components/navigation/SideBar.tsx \
  src/components/navigation/Search.tsx

# Puis, si le diff confirme que tout doit être annulé :
git checkout -- app.json \
  src/components/ui/Button.tsx \
  src/components/layout/Card.tsx \
  src/components/layout/Hero.tsx \
  src/components/ui/CategoryItem.tsx \
  src/components/ui/Badge.tsx \
  src/components/ui/Dropdown.tsx \
  src/components/ui/Input.tsx \
  src/components/navigation/BottomNavigationBar.tsx \
  src/components/navigation/SideBar.tsx \
  src/components/navigation/Search.tsx
```

`src/app/test/index.tsx` est **non suivi** par git : le supprimer suffit.

```bash
rm src/app/test/index.tsx
```

---

## 5. Vérifications après correctifs

- `npx tsc --noEmit` → ✅ 0 erreur
- `npx expo lint` → ✅ 0 erreur / 0 warning
