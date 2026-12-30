# my-bills-client

App de MyBills (Expo + Expo Router) para iOS, Android y web.

La documentación compartida y los scripts del entorno completo están en
[my_bills](https://github.com/tin-gprieto/my_bills).

## Desarrollo

Requiere Node 22 o superior.

```bash
cp .env.example .env
npm install
npm run web      # navegador, http://localhost:8081
npm run android  # compila e instala la app en el emulador o teléfono
```

## Variables de entorno

| Variable | Uso |
|---|---|
| `EXPO_PUBLIC_API_URL` | Dirección de la API (`http://localhost:8088` por defecto) |

## Colores y temas

Todos los colores están en `src/theme/themes.json`. `app.config.js` toma de ahí los
del splash, así que un cambio en ellos requiere volver a generar
la app nativa (Expo Go no los muestra).

- **En un componente:** `useThemedStyles(createStyles)` para estilos y `useTheme()`
  para usar un color suelto. `npm run lint` rechaza colores escritos en el código.
- **Tema nuevo:** agregar otra entrada en `themes.json` con los mismos colores que
  `light` y elegirlo con `<ThemeProvider name="...">` en `src/app/_layout.tsx`.

## Ícono

Las variantes están en `assets/images/`: `icon.png` (iOS), las capas
`android-icon-*.png`, `splash-icon.png`, `favicon.png` y `logo.png`, que usa el
componente `Brand` en las pantallas. Un cambio de ícono, splash o identificador requiere
volver a generar la app nativa:

```bash
npx expo prebuild --clean -p android
npm run android
```

## Verificación

```bash
npm run typecheck
npm run lint
```
