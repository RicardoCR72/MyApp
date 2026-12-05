# Evidencias de Pruebas y Entrega — Versión 3.0

**Proyecto:** MiApp · GeoSport Radar `v3.0.0`  
**Framework:** Ionic 9 + Angular 22 (NgModules) + Capacitor 8 + Vitest 4

---

## 1. Matriz de Evidencias Técnicas (v3.0)

| Requisito | Evidencia Directa en el Proyecto |
| :--- | :--- |
| **Ionic + Angular + TypeScript** | `package.json` (`v3.0.0`), `src/app/` con NgModules y TypeScript estricto |
| **Navegación** | `src/app/app-routing.module.ts`, `AuthGuard`, 5 pestañas en `src/app/tabs/tabs.page.html` |
| **Persistencia local** | `@capacitor/preferences`, `CacheService`, `AuthService`, `ConnectionService` |
| **CRUD Remoto y API REST** | `UserService` (GET, POST, PUT, PATCH, DELETE) ↔ `backend/php-api/users.php` |
| **Base de datos remota** | `backend/php-api/database.sql` (MySQL/MariaDB con PDO y tokens Bearer) |
| **Trabajo offline y Recuperación** | `ngsw-config.json` (Service Worker), `SyncService`, `NetworkService`, `CacheService` |
| **Multimedia** | Narrador de voz/audio IA + gráficas (`Tab3Page`), selector de avatar/foto (`Tab1Page`) |
| **Geolocalización** | `GeoService` (GNSS + Haversine), Leaflet + `backend/generate_leafmap.py` (`Tab4Page`) |
| **Sensores físicos** | `SensorService` (Acelerómetro 3 ejes, Giroscopio/Nivel 3D, Hápticos, Batería) en `Tab5Page` |
| **Reglas de contexto** | `ContextRulesService` (4 variables, 3 reglas: Fan VIP, Offline, Eco-Ahorro) + probador en `Tab5Page` |
| **Manejo de permisos y errores** | `ACCESS_FINE_LOCATION`, `GeolocationPositionError` (1, 2, 3), `ApiDiagnosticService`, `ApiErrorModalService` |
| **Diagrama de arquitectura** | `README.md` y `docs/arquitectura-v3.md` |
| **Bitácora de IA** | `BITACORA_IA.md` (Fases 1 a 9) y `Reporte_Final_Proyecto_Integrado.pdf` |
| **APK Instalable** | `apk/app-debug.apk` (`MiApp-GeoSport.apk`, `versionName "3.0.0"`) |

---

## 2. Pruebas Unitarias Automatizadas (Vitest)

Ejecutadas mediante `npm test -- --watch=false`:

| Suite de Pruebas | Cobertura | Estado |
| :--- | :--- | :---: |
| `src/app/app.component.spec.ts` | Inicialización de aplicación raíz | ✅ PASS |
| `src/app/services/cache.service.spec.ts` | Persistencia local en `@capacitor/preferences` | ✅ PASS |
| `src/app/services/network.service.spec.ts` | Detección de eventos `offline` / `online` | ✅ PASS |
| `src/app/services/user-offline.spec.ts` | Fallback offline del CRUD sin bloquear la UI | ✅ PASS |
| `src/app/services/context-rules.service.spec.ts` | **Regla 1 (VIP), Regla 2 (Offline), Regla 3 (Eco-Ahorro)** | ✅ PASS |
| `src/app/tabs/tabs.page.spec.ts` | Navegación y barra de 5 pestañas | ✅ PASS |
| `src/app/tab1/` .. `src/app/tab5/` (`.spec.ts`) | Instanciación de todas las vistas (Sesión, Usuarios, Oráculo, Mapa, Contexto) | ✅ PASS |

---

## 3. Escenarios de Pruebas Funcionales en Dispositivo (v3.0)

| ID | Módulo / Escenario | Acción Ejecutada | Resultado Verificado |
| :-: | :--- | :--- | :--- |
| **P1** | Login y Persistencia | Iniciar sesión (o *Modo Demo*) y reiniciar la app | La sesión y el avatar multimedia persisten en Preferences |
| **P2** | CRUD Usuarios + REST | Crear (`POST`), editar (`PATCH`) y eliminar (`DELETE`) en Tab 2 | Respuestas HTTP 201/200 y actualización en MySQL y caché |
| **P3** | Offline y Recuperación | Activar Modo Avión, consultar Tab 2/3 y reconectar | Datos servidos desde caché local; `SyncService` re-sincroniza al volver la red |
| **P4** | Multimedia | Reproducir narrador de voz IA y ver gráficas en Tab 3 | Síntesis de voz `es-MX`, ecualizador animado y gráfico Over/Under |
| **P5** | Geolocalización + Leafmap | Aceptar permiso GPS en Tab 4 y activar switch *Leafmap* | Coordenadas reales + mapa satelital Esri/Leafmap sin error 403 |
| **P6** | Sensores Físicos | Mover, inclinar y agitar el celular en Tab 5 → *Sensores* | Acelerómetro a 60 Hz, nivel de burbuja 3D, vibración háptica y batería |
| **P7** | Reglas de Contexto | Pulsar *Escenario 1*, *Escenario 2* y *Escenario 3* en Tab 5 | Activación inmediata de Fan Zone VIP, Brújula Offline y Modo Eco Black OLED |

---

## 4. Guion Recomendado para el Video Demostrativo (2–3 minutos)

1. **Login y Persistencia (20 s):** Abre `MiApp` v3.0, muestra la IP configurable del servidor, inicia sesión (o pulsa *Modo Demo*) y muestra tu perfil/avatar en **Tab 1 (Sesión)**.
2. **CRUD y Offline/Recuperación (30 s):** Entra a **Tab 2 (Usuarios)**, muestra el listado REST, apaga el Wi-Fi/datos para evidenciar el **banner offline** y los datos persistidos en caché, y vuelve a encender la red para mostrar la **recuperación automática**.
3. **Multimedia (25 s):** Pasa a **Tab 3 (Oráculo)**, muestra las gráficas interactivas de proyecciones y presiona **Play** en el narrador de audio/voz IA para evidenciar el ecualizador y audio.
4. **Geolocalización y Leafmap (25 s):** Abre **Tab 4 (Mapa)**, muestra tus coordenadas GPS reales, los marcadores de estadios y pulsa el conmutador **🍃 Leafmap** para mostrar la vista satelital de Python.
5. **Sensores y Reglas de Contexto (40 s):** Entra a **Tab 5 (Contexto)**:
   - En **Reglas Contexto**, presiona **Escenario 1** (muestra Fan Zone VIP + Check-in háptico), **Escenario 2** (Modo Offline) y **Escenario 3** (Modo Eco-Ahorro Black OLED).
   - Cambia a **Sensores Físicos**, inclina el celular (nivel de burbuja 3D), agítalo (contador de sacudidas + vibración) y muestra el medidor de batería.
