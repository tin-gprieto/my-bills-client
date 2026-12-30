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
npm start        # Expo: escanear el QR con el teléfono
```

## Variables de entorno

| Variable | Uso |
|---|---|
| `EXPO_PUBLIC_API_URL` | Dirección de la API (`http://localhost:8088` por defecto) |

## Verificación

```bash
npm run typecheck
npm run lint
```
